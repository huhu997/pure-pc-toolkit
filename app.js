// 1. 变现链接统一配置口（你在任推邦/联盟拿到 CPA 推广链接后，只需替换下方网址即可全站生效）
const TOOLKIT_CONFIG = {
  quarkUrl: "https://pan.quark.cn/s/e497a90a4de4",
  passcode: "Tfay"
};

const CPA_LINKS = {
  quark: "https://pan.quark.cn/s/e497a90a4de4",   // 替换为你的任推邦夸克网盘/浏览器拉新链接
  doubao: "https://www.doubao.com/download/desktop", // 替换为你的豆包 PC 版拉新链接
  qianwen: "https://assets.qwenwork.cn/release/latest/qwenworkcn-setup-x64.exe?response-content-disposition=attachment%3Bfilename%3Dqwenworkcn-rentuibangdownload3410_setup-x64.exe", // 千问办公推广下载链接
  huorong: "https://www.huorong.cn/",             // 火绒安全官方（零弹窗口碑引流）
  wps: "https://www.wps.cn/",                     // 替换为你的 WPS 会员 CPS 推广链接
  ventoy: "https://pan.quark.cn/s/e497a90a4de4"   // 引导至夸克懒人工具包
};

function showToast(msg) {
  let el = document.getElementById("site-toast");
  if (!el) {
    el = document.createElement("div");
    el.id = "site-toast";
    el.className = "toast";
    document.body.appendChild(el);
  }
  el.textContent = msg;
  el.classList.add("show");
  setTimeout(() => el.classList.remove("show"), 2400);
}

function copyPasscode() {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(TOOLKIT_CONFIG.passcode).then(() => {
      showToast("已复制夸克提取码：" + TOOLKIT_CONFIG.passcode);
    });
  } else {
    showToast("夸克提取码：" + TOOLKIT_CONFIG.passcode);
  }
}

// 2. 首页「30秒旧电脑选系统」互动诊断器
function initSystemAdvisor() {
  const ramEl = document.getElementById("ram-select");
  const cpuEl = document.getElementById("cpu-select");
  const useEl = document.getElementById("use-select");
  const outTitle = document.getElementById("advisor-title");
  const outDesc = document.getElementById("advisor-desc");
  const outWarn = document.getElementById("advisor-warn");
  if (!ramEl || !cpuEl || !useEl) return;

  function evaluate() {
    const ram = ramEl.value;
    const cpu = cpuEl.value;
    const use = useEl.value;

    let title = "";
    let desc = "";
    let warn = "";

    if (cpu === "arm") {
      title = "⚠️ 无法安装常规 Windows 10/11（ARM/自研架构）";
      desc = "飞腾、鲲鹏、龙芯等国产非 x86 处理器无法直接安装普通 Windows ISO 镜像，请勿白买 U 盘折腾或盲目格盘。";
      warn = "避坑提示：建议保留原厂麒麟/统信系统，或咨询品牌售后获取专用兼容方案。";
    } else if (ram === "4g") {
      title = "✅ 强烈推荐：Win10 LTSC 2019（64位官方原版）";
      desc = "4G 内存老本子最吃后台占用，LTSC 2019 开机内存可压在 1.1G 左右，零广告弹窗、不强制大更新，日常办公看网页最丝滑。";
      warn = "提速建议：如果目前还是老机械硬盘，花百元换一块 SATA 固态硬盘提速最明显！";
    } else if (ram === "8g" && use === "office") {
      title = "✅ 首选推荐：Win10 LTSC 2021 (21H2 官方原版)";
      desc = "微软官方长期服务版，没有预装垃圾和强制大更新，8G 内存老笔记本跑表格、浏览器、网课风扇不再狂转。";
      warn = "注意：LTSC 默认不带微软商店，如需用 Microsoft Store 请改选 Win10 22H2 专业纯净版。";
    } else if (cpu === "new" && ram === "16g") {
      title = "✅ 首选推荐：Win11 24H2 专业纯净版";
      desc = "12~14 代新 CPU + 16G 及以上内存，Win11 对大小核调度、高分屏缩放与新驱动支持最完整。讨厌广告可选 Win11 24H2 IoT LTSC。";
      warn = "避坑提示：11~14代新本重装前记得提前准备 Intel VMD 驱动，或在 BIOS 关闭 VMD。";
    } else if (use === "game") {
      title = "✅ 首选推荐：Win10 22H2 专业纯净版";
      desc = "组件完整（自带微软商店与 Xbox 服务），老显卡与各类网游/单机兼容性最稳，帧率波动比 Win11 更小。";
      warn = "避坑提示：千万别在广告站下“Ghost 极速游戏版”，认准官方原版 .iso 镜像！";
    } else {
      title = "✅ 推荐方案：Win10 22H2 专业纯净版 或 LTSC 2021";
      desc = "日常办公追求极度干净省心选 Win10 LTSC 2021；需要微软商店和全功能组件选 Win10 22H2 专业纯净版。";
      warn = "装前必做：把桌面/文档/微信聊天记录移到 D 盘，检查磁盘是否有 BitLocker 小锁头。";
    }

    outTitle.textContent = title;
    outDesc.textContent = desc;
    outWarn.textContent = warn;
  }

  ramEl.addEventListener("change", evaluate);
  cpuEl.addEventListener("change", evaluate);
  useEl.addEventListener("change", evaluate);
  evaluate();
}

// 3. 首页品牌 U 盘启动快捷键实时搜索
function initBootKeyFilter() {
  const input = document.getElementById("brand-search");
  const rows = document.querySelectorAll("#boot-key-table tbody tr");
  if (!input || !rows.length) return;
  input.addEventListener("input", () => {
    const q = input.value.trim().toLowerCase();
    rows.forEach((tr) => {
      tr.style.display = tr.innerText.toLowerCase().includes(q) ? "" : "none";
    });
  });
}

// 4. 站内文章实时搜索过滤 & 自动绑定 CPA 链接
function initArticleSearchAndCpa() {
  document.querySelectorAll("[data-cpa]").forEach((a) => {
    const key = a.getAttribute("data-cpa");
    if (CPA_LINKS[key]) a.href = CPA_LINKS[key];
  });
  const searchEl = document.getElementById("article-search");
  const cards = document.querySelectorAll("#article-grid .article-card");
  if (!searchEl || !cards.length) return;
  searchEl.addEventListener("input", () => {
    const q = searchEl.value.trim().toLowerCase();
    cards.forEach((card) => {
      card.style.display = card.innerText.toLowerCase().includes(q) ? "" : "none";
    });
  });
}

document.addEventListener("DOMContentLoaded", () => {
  initSystemAdvisor();
  initBootKeyFilter();
  initArticleSearchAndCpa();
});
