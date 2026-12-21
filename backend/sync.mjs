import { execFile } from 'node:child_process';
import { createCipheriv, createDecipheriv, randomBytes } from 'node:crypto';
import { accessSync, constants, realpathSync, statSync } from 'node:fs';
import { delimiter, dirname, isAbsolute, join, relative } from 'node:path';

const FILE = 'codexpp-sidebar.enc.txt';
const PREFIX = 'codexpp-sidebar:v1:aes-256-gcm:';
const AAD = Buffer.from(FILE + '\n' + PREFIX);
const MAX_DATA = 32 * 1024;
const MAX_RESPONSE = 512 * 1024;
const INVALID = '同步数据格式无效';
const DAMAGED = '同步文件格式无效或已损坏';
const CONFLICT = '同步版本冲突，请重新读取';
const TIMEOUT = 'GitHub 请求超时，请先核对云端状态';
const AUTH = 'GitHub CLI 未登录或登录已过期';
const SCOPE = '请为 GitHub CLI 授予 gist 权限';

class SyncError extends Error {}
function fail(message) { throw new SyncError(message); }
const record = value => value !== null && typeof value === 'object' && !Array.isArray(value);
const validId = value => typeof value === 'string' && /^[a-f0-9]{16,32}$/.test(value);
const validRevision = value => typeof value === 'string' && /^[a-f0-9]{20,64}$/.test(value);
const validLogin = value => typeof value === 'string' && /^[a-z0-9_-]{1,100}$/i.test(value);

// Keep the packaged backend independent of the renderer. Tests use its real pack() and icon registry.
const ICONS = {
  main: ['cube', 'arc', 'code', 'cloud', 'panel', 'clover', 'pages', 'compass', 'corner', 'terminal',
    'double', 'spark', 'house', 'book', 'minimal', 'original'],
  tasks: ['check', 'list', 'stack', 'board', 'done', 'calendar', 'flag', 'timer', 'minimal', 'original'],
  extensions: ['modules', 'puzzle', 'layers', 'add', 'shapes', 'plug', 'nodes', 'sliders', 'minimal', 'original'],
};
const GROUPS = Object.keys(ICONS);
const ENTRIES = [...GROUPS, 'recommendations'];
const CHOICES = {
  layout: ['rows', 'one', 'auto', 'focus'], density: ['tight', 'regular', 'loose'],
  marks: ['native', 'color', 'simple'], weight: ['thin', 'normal', 'bold'],
  size: ['system', 'small', 'medium', 'large'], ink: ['system', 'accent', 'custom'],
};
const LEGACY_FIELDS = [...Object.keys(CHOICES), 'order', 'aliases', 'visibility', 'icons', 'connectedDot', 'customIcons', 'color'];
const RUNNING_GROUP_FIELDS = ['sidebarRunningGroup', 'sidebarRunningGroupKeepUnread', 'sidebarRunningGroupKeepRead'];
const FIELDS = [...LEGACY_FIELDS, ...RUNNING_GROUP_FIELDS];
const exact = (obj, keys) => record(obj) && Object.keys(obj).length === keys.length && keys.every(k => Object.hasOwn(obj, k));

function validAlias(name) {
  return typeof name === 'string' && name.trim() === name && Array.from(name).length <= 24 &&
    !/[\u0000-\u001f\u007f-\u009f\u200b-\u200f\u2028-\u202e\u2066-\u2069\ufeff]/u.test(name);
}

function validProfile(p) {
  const known = exact(p, LEGACY_FIELDS) || (exact(p, FIELDS) && RUNNING_GROUP_FIELDS.every(k => typeof p[k] === 'boolean'));
  return known && Object.entries(CHOICES).every(([k, values]) => values.includes(p[k])) &&
    typeof p.connectedDot === 'boolean' && typeof p.customIcons === 'boolean' &&
    typeof p.color === 'string' && /^#[a-f0-9]{6}$/i.test(p.color) &&
    Array.isArray(p.order) && p.order.length === ENTRIES.length && ENTRIES.every(k => p.order.includes(k)) &&
    exact(p.aliases, ENTRIES) && ENTRIES.every(k => validAlias(p.aliases[k])) &&
    exact(p.visibility, ENTRIES) && ENTRIES.every(k => ['show', 'more', 'hidden'].includes(p.visibility[k])) &&
    exact(p.icons, GROUPS) && GROUPS.every(k => ICONS[k].includes(p.icons[k]));
}

// In valid JSON, each colon outside a string denotes one property. JSON.parse silently drops
// duplicate properties, but we encrypt the original bytes, so reject any such loss.
const propertyCount = text => text.replace(/"(?:[^"\\]|\\.)*"/g, '').split(':').length - 1;

function validate(data) {
  if (typeof data !== 'string') fail(INVALID);
  if (Buffer.byteLength(data) > MAX_DATA) fail('同步数据超过 32 KiB');
  if (Buffer.from(data).toString() !== data) fail(INVALID);
  let doc;
  try { doc = JSON.parse(data); } catch { fail(INVALID); }
  if (!exact(doc, ['type', 'version', 'profiles']) || doc.type !== 'codexpp-sidebar' ||
      doc.version !== 1 || !record(doc.profiles)) fail(INVALID);
  const keys = Object.keys(doc.profiles);
  if (!keys.length || !keys.every(k => (k === 'windows' || k === 'mac') && validProfile(doc.profiles[k]))) fail(INVALID);
  if (propertyCount(data) !== propertyCount(JSON.stringify(doc))) fail(INVALID);
  return data;
}

function decode(text, error) {
  const bytes = Buffer.from(text, 'base64url');
  if (bytes.toString('base64url') !== text) fail(error);
  return bytes;
}

function recoveryKey(text) {
  const error = '恢复密钥格式无效';
  if (typeof text !== 'string' || text.length !== 43) fail(error);
  return decode(text, error);
}

// One ASCII line: fixed header + base64url(96-bit nonce || ciphertext || 128-bit tag).
function seal(data, key) {
  const nonce = randomBytes(12);
  const cipher = createCipheriv('aes-256-gcm', key, nonce).setAAD(AAD);
  const body = Buffer.concat([nonce, cipher.update(data, 'utf8'), cipher.final(), cipher.getAuthTag()]);
  return PREFIX + body.toString('base64url');
}

function open(content, key) {
  if (!content.startsWith(PREFIX) || content.length > PREFIX.length + Math.ceil((MAX_DATA + 28) * 4 / 3)) fail(DAMAGED);
  const body = decode(content.slice(PREFIX.length), DAMAGED);
  if (body.length <= 28 || body.length > MAX_DATA + 28) fail(DAMAGED);
  let plain;
  try {
    const cipher = createDecipheriv('aes-256-gcm', key, body.subarray(0, 12), { authTagLength: 16 });
    cipher.setAAD(AAD).setAuthTag(body.subarray(-16));
    plain = Buffer.concat([cipher.update(body.subarray(12, -16)), cipher.final()]);
  } catch { fail('恢复密钥错误或同步文件已损坏'); }
  const data = plain.toString('utf8');
  if (!Buffer.from(data).equals(plain)) fail(INVALID);
  return validate(data);
}

function findGh() {
  const win = process.platform === 'win32';
  const dirs = win
    ? [process.env.ProgramW6432, process.env.ProgramFiles, process.env['ProgramFiles(x86)']]
        .filter(Boolean).map(root => join(root, 'GitHub CLI'))
    : ['/opt/homebrew/bin', '/usr/local/bin', '/usr/bin'];
  if (win && process.env.LOCALAPPDATA) dirs.push(join(process.env.LOCALAPPDATA, 'Programs', 'GitHub CLI', 'bin'));
  const cwd = realpathSync(process.cwd());
  for (const dir of new Set([...dirs, ...(process.env.PATH || '').split(delimiter)])) {
    if (!isAbsolute(dir) || (win && !/^[a-z]:[\\/]/i.test(dir))) continue;
    try {
      // Reject a cwd PATH entry even if its gh is a symlink pointing elsewhere.
      const root = realpathSync(dir);
      if (!relative(cwd, root)) continue;
      const exe = realpathSync(join(root, win ? 'gh.exe' : 'gh'));
      if (!relative(cwd, dirname(exe)) || !statSync(exe).isFile()) continue;
      accessSync(exe, constants.X_OK);
      return exe;
    } catch { /* Try the next absolute installation path. */ }
  }
  fail('未找到 GitHub CLI，请安装 gh');
}

// Let gh use its own saved login. Do not inherit token overrides, debug flags or pagers.
function ghEnv() {
  const env = { GH_PROMPT_DISABLED: '1', GH_NO_UPDATE_NOTIFIER: '1', GH_TELEMETRY: '0', NO_COLOR: '1' };
  for (const name of ['HOME', 'USERPROFILE', 'APPDATA', 'LOCALAPPDATA', 'SystemRoot', 'PATH',
    'TEMP', 'TMP', 'TMPDIR', 'GH_CONFIG_DIR', 'XDG_CONFIG_HOME', 'XDG_RUNTIME_DIR',
    'DBUS_SESSION_BUS_ADDRESS', 'HTTPS_PROXY', 'HTTP_PROXY', 'NO_PROXY', 'SSL_CERT_FILE', 'SSL_CERT_DIR']) {
    if (process.env[name] !== undefined) env[name] = process.env[name];
  }
  return env;
}

function response({ error, stdout, stderr }, method, path) {
  if (error?.code === 'ENOENT') fail('未找到 GitHub CLI，请安装 gh');
  if (error?.code === 'ERR_CHILD_PROCESS_STDIO_MAXBUFFER' || Buffer.byteLength(stdout) > MAX_RESPONSE) fail('GitHub 响应过大');
  if (error?.killed || error?.code === 'ETIMEDOUT') fail(TIMEOUT);
  // gh api --include emits LF after the status line but CRLF for headers and the blank line.
  const head = /^HTTP\/\d+(?:\.\d+)?[ \t]+(\d{3})(?:[ \t][^\r\n]*)?\r?\n((?:[^\r\n]+\r?\n)*)\r?\n/i.exec(stdout);
  const status = Number(head?.[1] || /HTTP (\d{3})\b/.exec(stderr)?.[1]);
  if (status === 401 || error?.code === 4 || (error && /gh auth login/i.test(stderr))) fail(AUTH);
  if (status === 408 || status === 504) fail(TIMEOUT);
  if (status === 403 || status === 429) fail('GitHub 拒绝访问，请检查 gist 权限或请求限额');
  if (status === 404) fail('Gist 不存在或无权访问');
  if (status === 409 || status === 412) fail(CONFLICT);
  if (error || !head || status !== (method === 'POST' ? 201 : 200)) fail('GitHub 请求失败，请检查登录和网络');
  let json;
  try { json = JSON.parse(stdout.slice(head[0].length)); } catch { fail('GitHub 响应无效'); }
  if (path === '/user') {
    if (!Number.isSafeInteger(json?.id) || json.id <= 0 || !validLogin(json.login)) fail(AUTH);
    const scopes = /^x-oauth-scopes:[ \t]*(.*)$/im.exec(head[2])?.[1];
    if (!scopes?.split(',').some(scope => scope.trim() === 'gist')) fail(SCOPE);
  }
  return json;
}

function client(execute, locate) {
  // Reserve a little of the host's 20 seconds to deliver the result over IPC.
  const deadline = performance.now() + 20_000 - 250;
  let gh;
  return async (method, path, body) => {
    gh ??= locate();
    const args = ['api', '--hostname', 'github.com', '--method', method, '--include', path];
    if (body) args.push('--input', '-');
    const timeout = Math.floor(deadline - performance.now());
    if (timeout <= 0) fail(TIMEOUT);
    const options = { cwd: dirname(gh), shell: false, windowsHide: true, env: ghEnv(),
      timeout, killSignal: 'SIGKILL', maxBuffer: MAX_RESPONSE, encoding: 'utf8' };
    const result = await new Promise(resolve => {
      const child = execute(gh, args, options, (error, stdout = '', stderr = '') => resolve({ error, stdout, stderr }));
      // gh can close stdin early on authentication or network errors.
      child.stdin.on('error', () => {});
      child.stdin.end(body ? JSON.stringify(body) : undefined);
    });
    return response(result, method, path);
  };
}

function inspect(gist, user, id, createdContent) {
  if (!validId(id) || gist?.id !== id) fail('Gist 标识不匹配');
  if (gist.public !== false) fail('仅支持非公开的 Secret Gist');
  if (gist.owner?.id !== user.id || gist.owner.login !== user.login) fail('Gist 不属于当前 GitHub 账号');
  const file = gist.files?.[FILE];
  if (gist.truncated || file?.truncated) fail('Gist 内容已截断');
  if (!record(gist.files) || Object.keys(gist.files).length !== 1 || !record(file) ||
      file.filename !== FILE || typeof file.content !== 'string' ||
      (file.encoding !== undefined && file.encoding !== 'utf-8') ||
      (file.size !== undefined && file.size !== Buffer.byteLength(file.content))) fail(DAMAGED);
  if (createdContent !== undefined) {
    if (file.content !== createdContent) fail('无法确认 Gist 创建结果');
    if (gist.history == null || (Array.isArray(gist.history) && !gist.history.length)) return { revision: '' };
  }
  const revision = gist.history?.[0]?.version;
  if (!Array.isArray(gist.history) || !validRevision(revision)) fail('无法确认 Gist 版本');
  return { content: file.content, revision };
}

const files = content => ({ [FILE]: { content } });

// Tests replace only the executable lookup and the child process, including its stdin.
export function createSyncBackend({ execute = execFile, locate = findGh } = {}) {
  const pending = new Set();
  const method = fn => async params => {
    try { return await fn(params ?? {}, client(execute, locate)); }
    catch (error) {
      if (error instanceof SyncError) throw error;
      fail('同步失败，请检查 GitHub CLI 和网络');
    }
  };

  async function transfer({ id, key, data, revision }, api, update) {
    if (!validId(id)) fail('Gist ID 无效');
    if (update) {
      validate(data);
      if (!validRevision(revision) || pending.has(id)) fail(CONFLICT);
    }
    const secret = recoveryKey(key);
    if (update) pending.add(id);
    try {
      const user = await api('GET', '/user');
      const path = '/gists/' + id;
      const current = inspect(await api('GET', path), user, id);
      if (update && current.revision !== revision) fail(CONFLICT);
      const previous = open(current.content, secret);
      if (!update) return { data: previous, revision: current.revision };

      // Gist PATCH has no documented atomic compare-and-swap. Check the returned head and parent.
      const content = seal(data, secret);
      const saved = await api('PATCH', path, { files: files(content) });
      const next = inspect(saved, user, id);
      if (next.content !== content || next.revision === revision ||
          (saved.history.length > 1 && saved.history[1]?.version !== revision)) fail(CONFLICT);
      return { revision: next.revision };
    } finally {
      secret.fill(0);
      if (update) pending.delete(id);
    }
  }

  return {
    syncStatus: method(async (_, api) => ({ login: (await api('GET', '/user')).login })),
    syncCreate: method(async ({ data, login, key }, api) => {
      validate(data);
      if (!validLogin(login)) fail('请先检查并确认 GitHub 登录账号');
      // The caller saves its recovery key before creation. Only the nonce is generated here.
      const secret = recoveryKey(key);
      let content;
      try { content = seal(data, secret); }
      finally { secret.fill(0); }
      const user = await api('GET', '/user');
      if (user.login !== login) fail('GitHub 登录账号已变更，请重新检查并确认');
      const gist = await api('POST', '/gists', { public: false, files: files(content) });
      const id = gist?.id;
      let { revision } = inspect(gist, user, id, content);
      if (!revision) {
        // Only a verified 201 may take this path. Never replay POST or update without a revision.
        let fresh;
        try { fresh = await api('GET', '/gists/' + id); }
        catch { return { id, revision: '' }; }
        revision = inspect(fresh, user, id, content).revision;
      }
      return { id, revision };
    }),
    syncRead: method((params, api) => transfer(params, api, false)),
    syncUpdate: method((params, api) => transfer(params, api, true)),
  };
}

export default () => createSyncBackend();
