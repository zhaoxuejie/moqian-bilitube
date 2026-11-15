/* 仅在七条静态样本内筛选，让配色原型中的控件可以实际体验。 */
const videos = window.previewVideos;
const search = document.getElementById("search");
const sort = document.getElementById("sort");
const topicControls = document.getElementById("topic-controls");
const feature = document.getElementById("feature");
const grid = document.getElementById("video-grid");
let selectedTopic = "";

const schemes = {
  sage: { name: "鼠尾草绿", layout: "editorial", description: "暖白与鼠尾草绿，左右分栏首屏搭配三列内容网格。", palette: "暖白 · 鼠尾草绿 · 雾蓝灰" },
  blue: { name: "雾蓝灰", layout: "library", description: "冷白与雾蓝灰，左侧阅读引导搭配双列视频目录，清晰有序。", palette: "冷白 · 雾蓝灰 · 石灰绿" },
  oat: { name: "燕麦米", layout: "reading", description: "燕麦米与暖褐色，居中开场搭配纵向图文列表，适合慢慢挑选。", palette: "燕麦米 · 暖褐色 · 橄榄灰" },
  plum: { name: "灰紫", layout: "spotlight", description: "雾白与灰紫色，推荐视频进入首屏，双列大图让内容更突出。", palette: "雾白 · 灰紫 · 鼠尾草灰" },
};
const layoutNames = { editorial: "A · 疏朗编辑式", library: "B · 侧栏目录式", reading: "C · 纵向阅读式", spotlight: "D · 首屏大图式" };
const schemeOptions = document.getElementById("scheme-options");
const layoutChoice = document.getElementById("layout-choice");
const initialParams = new URLSearchParams(window.location.search);
let currentScheme = Object.hasOwn(schemes, initialParams.get("scheme")) ? initialParams.get("scheme") : "sage";
let currentLayout = Object.hasOwn(layoutNames, initialParams.get("layout")) ? initialParams.get("layout") : schemes[currentScheme].layout;

function escapeHtml(value) {
  return String(value ?? "").replace(/[&<>"']/g, (character) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
  })[character]);
}

function cover(video) {
  const minutes = Math.floor(video.duration / 60);
  const seconds = String(video.duration % 60).padStart(2, "0");
  const url = video.cover.replace(/^http:/, "https:").split("@")[0];
  return `<div class="cover">
    <img src="${escapeHtml(url)}@960w_540h_1c.webp" alt="${escapeHtml(video.title)}的视频封面" loading="lazy" referrerpolicy="no-referrer" />
    <span class="cover-fallback">${escapeHtml(video.card.topics[0])}</span>
    <span class="duration">${minutes}:${seconds}</span>
  </div>`;
}

function videoCard(video) {
  return `<article class="video-item">
    <a class="video-link block" href="https://www.bilibili.com/video/${encodeURIComponent(video.bvid)}" target="_blank" rel="noreferrer">
      ${cover(video)}
      <div class="video-copy">
      <div class="mb-2 mt-5 flex items-center gap-2 text-[11px] text-accent"><span>${escapeHtml(video.card.verdict)}</span><span aria-hidden="true">·</span><span>${escapeHtml(video.card.topics[0])}</span></div>
      <h3 class="line-clamp-2 min-h-13 text-base font-medium leading-[1.65]">${escapeHtml(video.title)}</h3>
      <p class="mt-2 line-clamp-2 text-[13px] leading-6 text-muted">${escapeHtml(video.card.why)}</p>
      <div class="mt-4 flex items-center justify-between gap-3 text-xs"><span class="truncate text-muted">${escapeHtml(video.up)}</span><span class="score shrink-0">${Math.round(video.scores.total)} <span class="text-[11px] text-muted">综合</span></span></div>
      </div>
    </a>
  </article>`;
}

function featuredVideo(video) {
  return `<article class="featured-card grid items-center gap-7 rounded-lg bg-brand-soft p-5 md:grid-cols-2 md:gap-10 md:p-7">
    <a class="feature-media" href="https://www.bilibili.com/video/${encodeURIComponent(video.bvid)}" target="_blank" rel="noreferrer">${cover(video)}</a>
    <div class="feature-copy py-2 md:pr-5">
      <p class="mb-4 flex items-center gap-2 text-[11px] tracking-wider text-brand"><span class="h-px w-5 bg-brand" aria-hidden="true"></span>本期推荐</p>
      <a class="video-link" href="https://www.bilibili.com/video/${encodeURIComponent(video.bvid)}" target="_blank" rel="noreferrer"><h3 class="text-xl font-medium leading-relaxed md:text-[25px]">${escapeHtml(video.title)}</h3></a>
      <p class="feature-reason mt-4 text-sm leading-7 text-muted">${escapeHtml(video.card.why)}</p>
      <div class="feature-byline mt-5 flex flex-wrap items-center gap-3 text-xs text-muted"><span>${escapeHtml(video.up)}</span><span aria-hidden="true">·</span><span>${Math.floor(video.duration / 60)} 分钟</span></div>
      <div class="feature-score mt-6 flex items-center justify-between gap-3"><span class="rounded bg-accent-soft px-3 py-1.5 text-xs text-accent">适合深入理解原理</span><span class="score text-xl">${Math.round(video.scores.total)}<span class="ml-1 text-xs text-muted">/ 100</span></span></div>
    </div>
  </article>`;
}

function render() {
  const query = search.value.trim().toLowerCase();
  const filtered = videos.filter((video) => {
    const text = [video.title, video.up, video.card.summary, ...video.card.topics].join(" ").toLowerCase();
    return text.includes(query) && (!selectedTopic || text.includes(selectedTopic.toLowerCase()));
  });
  filtered.sort((a, b) => sort.value === "duration"
    ? a.duration - b.duration
    : b.scores[sort.value] - a.scores[sort.value]);

  const showFeature = !query && !selectedTopic && sort.value === "total";
  document.body.dataset.hasFeature = String(showFeature);
  feature.innerHTML = showFeature ? featuredVideo(filtered[0]) : "";
  grid.innerHTML = (showFeature ? filtered.slice(1) : filtered).map(videoCard).join("");
  document.getElementById("empty").hidden = filtered.length > 0;
  document.getElementById("result-count").textContent = `预览样本 ${filtered.length} / ${videos.length} 条`;

  document.querySelectorAll(".cover img").forEach((img) => {
    img.addEventListener("error", () => {
      img.hidden = true;
      img.parentElement.classList.add("failed");
    }, { once: true });
  });
}

search.addEventListener("input", render);
sort.addEventListener("change", render);
topicControls.addEventListener("click", (event) => {
  const button = event.target.closest("button[data-topic]");
  if (!button) return;
  selectedTopic = button.dataset.topic;
  topicControls.querySelectorAll("button").forEach((item) => item.setAttribute("aria-pressed", String(item === button)));
  render();
});

/* 配色和布局独立，URL 保留组合，方便直接分享或再次打开比较。 */
function applyDesign() {
  const scheme = schemes[currentScheme];
  document.body.dataset.scheme = currentScheme;
  document.body.dataset.layout = currentLayout;
  document.title = `BiliTube · ${scheme.name} · ${layoutNames[currentLayout]}`;
  layoutChoice.value = currentLayout;
  schemeOptions.querySelectorAll("button").forEach((button) => {
    button.setAttribute("aria-pressed", String(button.dataset.scheme === currentScheme));
  });
  document.getElementById("scheme-description").textContent = currentLayout === scheme.layout
    ? scheme.description
    : `${scheme.palette}，搭配${layoutNames[currentLayout].slice(4)}。`;
  document.getElementById("palette-title").textContent = scheme.palette;
  document.getElementById("palette-subtitle").textContent = `${layoutNames[currentLayout]} / 临时静态预览`;
  const colors = getComputedStyle(document.body);
  document.getElementById("palette-swatches").innerHTML = [
    ["主色", "--brand"], ["辅助色", "--accent"], ["背景", "--page"], ["正文", "--ink"],
  ].map(([label, token]) => `<div class="flex items-center gap-2"><span class="swatch" style="background:var(${token})"></span><span>${label}<br />${escapeHtml(colors.getPropertyValue(token).trim().toUpperCase())}</span></div>`).join("");

  if (currentLayout === "spotlight") document.getElementById("intro").append(feature);
  else document.getElementById("discover").insertBefore(feature, document.getElementById("list-heading"));
  const url = new URL(window.location.href);
  url.searchParams.set("scheme", currentScheme);
  url.searchParams.set("layout", currentLayout);
  window.history.replaceState(null, "", url);
  render();
}

schemeOptions.addEventListener("click", (event) => {
  const button = event.target.closest("button[data-scheme]");
  if (!button) return;
  currentScheme = button.dataset.scheme;
  currentLayout = schemes[currentScheme].layout;
  applyDesign();
});
layoutChoice.addEventListener("change", () => {
  currentLayout = layoutChoice.value;
  applyDesign();
});
applyDesign();
