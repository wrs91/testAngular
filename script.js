const stepButtons = document.querySelectorAll(".step");
const stepPanels = document.querySelectorAll(".step-panel");

stepButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const nextStep = button.dataset.step;

    stepButtons.forEach((item) => {
      const isActive = item === button;
      item.classList.toggle("is-active", isActive);
      item.setAttribute("aria-selected", String(isActive));
    });

    stepPanels.forEach((panel) => {
      panel.classList.toggle("is-active", panel.dataset.panel === nextStep);
    });
  });
});

const ruleExamples = [
  ["价格规则", "成人票价高于 1200 元时，辅营包展示在推荐位第一屏"],
  ["库存规则", "行李权益库存低于 20% 时，自动切换为积分兑换提醒"],
  ["渠道规则", "OTA 渠道仅展示基础权益，App 渠道展示完整产品包"],
  ["审批规则", "折扣力度超过 25% 时，进入收益管理审批队列"],
];

const ruleList = document.querySelector("#ruleList");
const addRuleButton = document.querySelector("#addRuleButton");
let nextRuleIndex = 0;

addRuleButton.addEventListener("click", () => {
  const [title, description] = ruleExamples[nextRuleIndex % ruleExamples.length];
  const rule = document.createElement("div");
  rule.className = "rule-item";
  rule.innerHTML = `<strong>${title}</strong><span>${description}</span>`;
  ruleList.appendChild(rule);
  nextRuleIndex += 1;
});

const mappingData = {
  layer: {
    title: "分层策略迁移",
    items: [
      ["旧系统字段", "会员等级、旅客画像、渠道偏好"],
      ["新系统承载", "标签包 + 适用条件"],
      ["兼容方式", "保留旧分层编号，生成 offer 条件表达式"],
      ["风险控制", "按客群灰度，监控命中率与转化率偏差"],
    ],
  },
  shelf: {
    title: "货架能力迁移",
    items: [
      ["旧系统字段", "展示位、排序权重、渠道素材"],
      ["新系统承载", "4P 策略 + 产品单元列表"],
      ["兼容方式", "货架位映射为渠道推荐策略和展示优先级"],
      ["风险控制", "对比新旧货架曝光、点击和加购表现"],
    ],
  },
  product: {
    title: "产品中心迁移",
    items: [
      ["旧系统字段", "产品内容、产品编码、适用限制"],
      ["新系统承载", "商业产品单元 + Offer 产品包单元"],
      ["兼容方式", "产品编码升级为产品索引，规则包继承限制条件"],
      ["风险控制", "发布前执行价格、库存、互斥和适用性试算"],
    ],
  },
};

const mappingTitle = document.querySelector("#mappingTitle");
const mappingGrid = document.querySelector("#mappingGrid");
const legacySources = document.querySelectorAll(".legacy-source");

function renderMapping(source) {
  const mapping = mappingData[source];
  mappingTitle.textContent = mapping.title;
  mappingGrid.innerHTML = mapping.items
    .map(
      ([label, value]) => `
        <article class="mapping-item">
          <span>${label}</span>
          <strong>${value}</strong>
        </article>
      `,
    )
    .join("");
}

legacySources.forEach((sourceButton) => {
  sourceButton.addEventListener("click", () => {
    legacySources.forEach((item) => item.classList.remove("is-active"));
    sourceButton.classList.add("is-active");
    renderMapping(sourceButton.dataset.source);
  });
});

renderMapping("layer");
