codexPlus.extension((ctx) => {
  // 页面更新可能移除 head 中的样式节点，使用独立的文档样式表。
  const sheet = new CSSStyleSheet();
  const selectors = {
    main: [
      '#codex-plus-sidebar-nav > button[aria-label="Codex++"]',
      '[data-codex-plus-sidebar-entry="codex-plus-rail-nav"]',
      "#codex-plus-rail-nav",
    ],
    extensions: [
      "#codex-plus-rail-extensions",
      '[data-codex-plus-sidebar-entry="codex-plus-rail-extensions"]',
    ],
    recommendations: [
      "#codex-plus-rail-sponsor",
      '[data-codex-plus-sidebar-entry="codex-plus-rail-sponsor"]',
    ],
    tasks: [
      "#codex-plus-rail-tasks",
      '[data-codex-plus-sidebar-entry="codex-plus-rail-tasks"]',
    ],
  };

  // 只控制主页状态点的外观，不改变后端检测或按钮状态。
  const dot = `:is(${selectors.main.join(", ")}) .codex-plus-sidebar-nav-status`;
  // 侧栏重绘可能用后端原始 ok 覆盖 degraded，但仍保留桥接降级的提示。
  const bridgeWarning = ':is([title*="桥接降级"], [title*="bridge degraded" i])';
  // 收起后图标栏可能只收到后端原始状态，展开栏仍保留桥接告警。
  const sidebarWarning = `#codex-plus-sidebar-nav .codex-plus-sidebar-nav-status:is([data-status="degraded"], [data-status="ok"]${bridgeWarning})`;
  selectors.connectedDot = [`${dot}[data-status="ok"]:not(${bridgeWarning})`];
  const alertStyles = `
    ${dot}:is([data-status="checking"], [data-status="degraded"]),
    ${dot}[data-status="ok"]${bridgeWarning},
    :root:has(${sidebarWarning}) #codex-plus-rail-nav .codex-plus-sidebar-nav-status[data-status="ok"] {
      display: block !important;
      background: var(--codex-plus-warning, #d97706);
      box-shadow: none;
      border-radius: 50%;
    }
    ${dot}[data-status="failed"] {
      background: var(--codex-plus-danger, #dc2626);
      border-radius: 50%;
    }
  `;

  // 让宿主决定展开栏和图标栏尺寸。蒙版放在独立图层，避免在 SVG 上叠加背景。
  function iconRule(key, width, shapes) {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="none" stroke="black" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round">${shapes}</svg>`;
    const target = `:is(${selectors[key].join(", ")}) :is(.codex-plus-sidebar-nav-icon, .codex-plus-rail-icon)`;
    return `
      ${target} { position: relative; }
      ${target}::before {
        content: "";
        position: absolute;
        inset: 0;
        pointer-events: none;
        background-color: currentColor;
        --codexpp-sidebar-glyph: url("data:image/svg+xml,${encodeURIComponent(svg)}") center / contain no-repeat;
        -webkit-mask: var(--codexpp-sidebar-glyph);
        mask: var(--codexpp-sidebar-glyph);
      }
      ${target} > svg { visibility: hidden; }
    `;
  }

  const iconRules = [
    iconRule("main", 1.32, `
      <path d="M8.72 2.94a2.79 2.79 0 0 1 2.56 0l4.38 2.27a2.43 2.43 0 0 1 1.31 2.16v5.26a2.43 2.43 0 0 1-1.31 2.16l-4.38 2.27a2.79 2.79 0 0 1-2.56 0l-4.38-2.27a2.43 2.43 0 0 1-1.31-2.16V7.37a2.43 2.43 0 0 1 1.31-2.16ZM3.51 6.03 10 9.46l6.49-3.43M10 9.46v7.7"/>
    `),
    iconRule("tasks", 1.34, `
      <path d="M10.48 3.17H5.83a2.66 2.66 0 0 0-2.66 2.66v8.34a2.66 2.66 0 0 0 2.66 2.66h8.34a2.66 2.66 0 0 0 2.66-2.66v-4.54M7.05 9.46l2.83 2.83 7.05-7.13"/>
    `),
    iconRule("extensions", 1.27, `
      <rect x="3.15" y="3.15" width="5.35" height="5.35" rx="1.38"/>
      <rect x="3.15" y="11.5" width="5.35" height="5.35" rx="1.38"/>
      <rect x="11.5" y="11.5" width="5.35" height="5.35" rx="1.38"/>
      <rect x="11.96" y="3.15" width="4.94" height="4.94" rx="1.18" transform="rotate(45 14.43 5.62)"/>
    `),
  ].join("\n");
  const iconStyles = `
    @supports (mask-image: url("")) or (-webkit-mask-image: url("")) {
      ${iconRules}
    }
  `;

  function applyConfig(config) {
    const hiddenSelectors = Object.entries(selectors)
      .filter(([key]) => config?.[key] === true)
      .flatMap(([, ids]) => ids);

    const hideStyles = hiddenSelectors.length
      ? `${hiddenSelectors.join(",\n")} { display: none !important; }`
      : "";
    sheet.replaceSync(
      hideStyles +
      (config?.connectedDot === true ? alertStyles : "") +
      (config?.customIcons === true ? iconStyles : "")
    );
  }

  ctx.effect(() => {
    applyConfig(ctx.config);
    document.adoptedStyleSheets.push(sheet);

    return () => {
      const sheets = document.adoptedStyleSheets;
      const index = sheets.indexOf(sheet);
      if (index !== -1) sheets.splice(index, 1);
    };
  });

  ctx.onConfigUpdate((next) => {
    applyConfig(next);
    return true;
  });
});
