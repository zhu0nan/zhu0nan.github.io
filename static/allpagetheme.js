// Shared theme for the journal, posts and tag search.
const journalStyle = document.createElement('style');
journalStyle.textContent = `
:root {
  --paper: #fff;
  --ink: #30283b;
  --muted: #72667d;
  --accent: #804695;
  --rose: #ab3467;
  --line: #ebdfef;
  --wash: #f7f1fc;
  --pink: #fff1f6;
  --serif: "Songti SC","STSong","Noto Serif CJK SC","Source Han Serif SC","SimSun",serif;
  --art: url("https://zhu0nan-images-r2.tsl020908.workers.dev/api/rfile/138c1335-1802-4177-bf10-a14890bb9feb.png");
  background: var(--paper);
}
:root[data-color-mode="dark"] {
  --paper:#191620; --ink:#f5ebfa; --muted:#c2b5cb; --accent:#dcb2ff;
  --rose:#ffabca; --line:#40334c; --wash:#32263f; --pink:#402432;
}
html::before {
  content:""; position:fixed; inset:0; pointer-events:none;
  background:var(--art) center / 100% auto no-repeat;
  mask-image:linear-gradient(transparent,black 9% 91%,transparent);
}
html[data-color-mode="dark"]::before {opacity:.23}
html body {
  position:relative; z-index:1; color:var(--ink); background:transparent;
  max-width:900px; width:64%; margin:0 auto; padding:44px 24px 32px;
  font-family:system-ui,"PingFang SC","Microsoft YaHei",sans-serif;
}
#header {align-items:center;gap:16px;border-color:var(--line);padding-bottom:20px;margin-bottom:28px}
#header:has(.blogTitle), #header .title-left {display:flex;align-items:center;flex-direction:column;gap:15px}
#header:has(.blogTitle) {border:0;margin:0;padding:0}
#header #avatarImg {
  width:clamp(100px,10vw,138px); height:auto; aspect-ratio:1; object-fit:cover;
  padding:4px; border:2px solid transparent; border-radius:50%;
  background:linear-gradient(var(--paper),var(--paper)) padding-box,linear-gradient(120deg,#f56899,#b08aee) border-box;
  box-shadow:0 8px 30px #79376920; transform:none; transition:none;
}
#header .blogTitle,.postTitle,.tagTitle {
  display:block; margin:0; font:700 clamp(26px,3vw,36px)/1.4 var(--serif);
  letter-spacing:.055em; color:var(--ink); overflow-wrap:anywhere;
}
#header .blogTitle {letter-spacing:.14em;padding-left:.14em;white-space:nowrap}
#header .title-right {display:flex;align-items:center;justify-content:center;gap:10px;margin:0 0 0 auto;flex-shrink:0}
#header:has(.blogTitle) .title-right {margin:0}
#header .title-right a.btn {
  margin:0;display:inline-flex;align-items:center;justify-content:center;
  width:38px;height:38px;padding:0;border:1px solid var(--line);
  background:var(--paper);color:var(--accent);border-radius:50%;box-shadow:none;
}
#header .title-right a.btn:hover {color:var(--rose);background:var(--pink)}
#header .title-right svg {fill:currentColor}
#header:has(.blogTitle) + #content > div:first-child {
  margin:16px auto 28px!important;text-align:center;letter-spacing:.08em;
  color:var(--muted);font:16px/1.8 var(--serif);
}
#header:has(.blogTitle) + #content > div:first-child::after {
  content:"✦";display:block;margin:16px auto 0;width:148px;
  background:linear-gradient(90deg,transparent,#ee96b7 39%,transparent 39% 61%,#bd9cea 61%,transparent) center/100% 1px no-repeat;
  color:#be77ad;font-size:13px;
}
#content .SideNav {min-width:0;border:0!important;background:transparent}
#content .SideNav-item {
  padding:17px 12px; gap:10px; color:var(--ink); background:transparent;
  border:0; border-bottom:1px solid var(--line);transition:background-color .18s;
}
#content .SideNav-item:hover {background-color:var(--wash);color:var(--accent)}
.SideNav-item .SideNav-icon {color:var(--accent);margin-right:13px;flex-shrink:0}
.SideNav-item:has(.svgTop1) .SideNav-icon {color:var(--rose)}
.SideNav-item .listTitle {font-size:17px;font-weight:500;line-height:1.65}
.SideNav-item .listLabels {align-items:center;gap:12px}
.SideNav-item .Label {border:0;font-size:12px;font-weight:500;line-height:20px;margin:0}
.SideNav-item .LabelName {background:var(--wash)!important;color:var(--accent)!important;padding:2px 10px}
.SideNav-item .LabelName:has(a[href*="记录"]) {background:var(--pink)!important;color:var(--rose)!important}
.SideNav-item .LabelName a {color:inherit!important}
.SideNav-item .LabelTime {background:none!important;color:var(--muted)!important;font-variant-numeric:tabular-nums;padding:0}
#postBody {background:transparent;color:var(--ink);font-size:17px;line-height:1.95;overflow-wrap:anywhere}
#postBody p {margin-bottom:1.35em;text-align:justify}
#postBody img {max-width:100%;height:auto;border-radius:10px}
#postBody a,#footer a,.pagination a {color:var(--accent)}
#postBody blockquote {border-color:var(--rose);color:var(--muted)}
#footer {font-size:13px;line-height:1.9;margin-top:48px;color:var(--muted)}
#taglabel .Label {border:0;border-radius:18px;padding:5px 12px;cursor:pointer}
#header .subnav-search {display:flex;width:auto;min-width:0;margin:0}
#header .subnav-search-input {min-width:0;flex:1}
#header:has(.tagTitle) {flex-wrap:wrap}
#header:has(.tagTitle) .title-right {max-width:100%;flex-shrink:1}
@media(max-width:1050px){
  html body {width:94%;padding:32px 20px;background:color-mix(in srgb,var(--paper) 94%,transparent)}
  html::before {display:none}
  html:has(.blogTitle)::before {
    display:block;position:absolute;inset:0 0 auto;height: min(56.25vw,340px);
    background-position:top center;mask-image:linear-gradient(black 48%,transparent);
  }
  html body:has(.blogTitle){background:none}
  #header:has(.blogTitle){min-height:min(56.25vw,340px);justify-content:center}
}
@media(max-width:700px){
  html body {width:100%;padding:24px 16px}
  #header {flex-direction:column;align-items:center;text-align:center;gap:12px}
  #header .title-right {margin:0;gap:8px}
  #header .title-left {gap:10px}
  #header:has(.blogTitle) + #content > div:first-child {font-size:14px;margin-bottom:12px!important}
  #content .SideNav-item {padding:14px 3px}
  .SideNav-item .listTitle {font-size:16px;white-space:normal;overflow-wrap:anywhere}
  .SideNav-item .SideNav-icon {margin-right:8px}
  .SideNav-item .LabelTime {display:none}
  #postBody {font-size:16px;line-height:1.9}
  #header .subnav-search {flex:1}
  #header .subnav-search button {flex-shrink:0}
  #header .subnav-search-input {width:100px}
  #header .title-right a.btn {flex-shrink:0}
}

/* 首页和分页共用一块磨砂面板，保留页头和题记的留白。 */
.journal-panel {
  --glass: rgb(255 255 255 / .85);
  --tint: linear-gradient(125deg, #fff0f780, transparent 38%, #f1ebff80);
  padding: 10px clamp(16px, 2vw, 30px) 18px;
  border: 1px solid color-mix(in srgb, var(--line) 85%, transparent);
  border-radius: 20px;
  background: var(--tint), var(--glass);
  -webkit-backdrop-filter: blur(16px);
  backdrop-filter: blur(16px);
  box-shadow: inset 0 1px 0 #ffffff80, 0 12px 42px #80579616, 0 2px 8px #bc558309;
}
html[data-color-mode="dark"] .journal-panel {
  --glass: rgb(37 30 49 / .88);
  --tint: linear-gradient(125deg, #67284930, transparent 38%, #54358236);
  box-shadow: inset 0 1px 0 #ffffff0a, 0 14px 42px #0904104d;
}
#content .journal-panel .SideNav-item:is(:hover,:focus-visible) {
  background: linear-gradient(105deg, var(--pink), var(--wash));
  border-radius: 10px;
}
.journal-panel .paginate-container {margin: 18px 0 0}
.journal-panel .pagination {display:flex;justify-content:center;gap:14px}
.journal-panel .pagination :is(a,span) {
  margin:0; padding:8px 18px; border:1px solid var(--line);
  border-radius:24px; font-size:14px; line-height:22px;
}
.journal-panel .pagination span {color:var(--muted);opacity:.7}
.journal-panel .pagination a {background:var(--wash);color:var(--accent)}
.journal-panel .pagination a:hover {background:var(--pink);color:var(--rose)}
@media(max-width:700px) {
  .journal-panel {padding:5px 12px 14px;border-radius:16px}
  .journal-panel .pagination {gap:8px}
  .journal-panel .pagination :is(a,span) {padding:8px 14px}
}
@media(prefers-reduced-motion:reduce){#content .SideNav-item{transition:none}}
`;
document.addEventListener('DOMContentLoaded', () => {
  document.head.appendChild(journalStyle);
  const list = document.querySelector('#header:has(.blogTitle) + #content > nav.SideNav');
  if (list) {
    const pages = list.nextElementSibling;
    const panel = document.createElement('div');
    panel.className = 'journal-panel';
    list.before(panel);
    panel.append(list);
    if (pages?.matches('nav.paginate-container')) panel.append(pages);
  }
  document.querySelectorAll('.title-right a[title]').forEach(link => {
    link.setAttribute('aria-label', link.title);
    if (!link.hasAttribute('href')) {
      link.tabIndex = 0;
      link.setAttribute('role', 'button');
      link.addEventListener('keydown', event => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          link.click();
        }
      });
    }
  });
  const search = document.querySelector('.subnav-search-input');
  search?.addEventListener('keydown', event => {
    if (event.key === 'Enter' && !event.isComposing) {
      event.preventDefault();
      search.closest('.subnav-search').querySelector('button').click();
    }
  });
});
