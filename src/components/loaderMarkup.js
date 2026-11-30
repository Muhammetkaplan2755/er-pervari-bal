// Inline LOADER_CSS in <head>; place LOADER_HTML outside #root at body start.
// Session gating runs from public/loader-boot.js (same-origin classic script, CSP 'self').
const bee = `<svg viewBox="0 0 32 24" aria-hidden="true"><g class="bee-loader__wings" fill="currentColor" opacity=".46"><ellipse cx="13" cy="6" rx="6" ry="4" transform="rotate(-24 13 6)"/><ellipse cx="18" cy="7" rx="5" ry="3" transform="rotate(22 18 7)"/></g><ellipse cx="15" cy="14" rx="10" ry="6" fill="var(--bee-gold)"/><path d="M11 9v10m6-10v10" stroke="var(--bee-dark)" stroke-width="3"/><circle cx="25" cy="13" r="4" fill="var(--bee-dark)"/><path d="m4 13-3 1 3 1" fill="var(--bee-dark)"/></svg>`

export const LOADER_HTML = `<script src="/loader-boot.js"></script><div id="er-bee-loader" class="bee-loader" aria-hidden="true"><div class="bee-loader__flight"><span class="bee-loader__bee">${bee}</span><span class="bee-loader__bee">${bee}</span><span class="bee-loader__bee">${bee}</span><span class="bee-loader__bee">${bee}</span><span class="bee-loader__bee">${bee}</span></div><div class="bee-loader__brand">Er Pervari Bal</div></div>`

// Critical and hydrated versions deliberately share one CSS source.
export const LOADER_CSS = `
:root{--bee-dark:#140800;--bee-ground:#2b1203;--bee-gold:#f2a516;--bee-light:#ffcf5c;--bee-cream:#e9c48f;--bee-display:var(--font-display,'Instrument Serif',Georgia,serif)}
.bee-loader{position:fixed;inset:0;z-index:10000;display:none;place-content:center;background:var(--bee-ground);color:var(--bee-cream);pointer-events:none;overflow:clip;contain:layout paint;opacity:1}
html[data-bee-loader="show"] .bee-loader{display:grid;animation:bee-loader-deadline 350ms 2150ms forwards}
.bee-loader__brand{font-family:var(--bee-display);font-size:clamp(2.5rem,7vw,4.5rem);line-height:1.1;text-align:center;padding:24px;overflow-wrap:break-word}
.bee-loader__flight{position:absolute;inset:0;direction:ltr}
.bee-loader__bee{position:absolute;left:-100px;top:44%;width:46px;height:34px;animation:bee-loader-cross 2100ms linear infinite}
.bee-loader__bee:nth-child(2){top:38%;animation-delay:-680ms;animation-duration:2400ms}
.bee-loader__bee:nth-child(3){top:56%;animation-delay:-1350ms;animation-duration:2700ms}
.bee-loader__bee:nth-child(4){top:30%;width:34px;height:25px;animation-delay:-300ms;animation-duration:2900ms;opacity:.75}
.bee-loader__bee:nth-child(5){top:64%;width:38px;height:28px;animation-delay:-1900ms;animation-duration:2250ms;opacity:.85}
.bee-loader__bee::before{content:"";position:absolute;width:120px;height:2px;right:calc(100% + 4px);top:55%;border-top:2px dotted var(--bee-light);opacity:.35}
.bee-loader svg{display:block;width:100%;height:100%;overflow:visible}
.bee-loader__wings{transform-box:fill-box;transform-origin:center bottom;animation:bee-loader-flap 85ms linear infinite alternate}
html[data-bee-loader="show"] .bee-loader--leaving{opacity:0;transition:opacity 350ms cubic-bezier(.16,1,.3,1)}
@keyframes bee-loader-cross{0%{transform:translate(0,8px) rotate(-4deg)}25%{transform:translate(calc(25vw + 50px),-12px) rotate(3deg)}50%{transform:translate(calc(50vw + 100px),4px) rotate(-3deg)}75%{transform:translate(calc(75vw + 150px),-8px) rotate(2deg)}100%{transform:translate(calc(100vw + 200px),8px) rotate(-4deg)}}
@keyframes bee-loader-flap{to{transform:scaleY(.3)}}
@keyframes bee-loader-deadline{to{opacity:0;visibility:hidden}}
@media(prefers-reduced-motion:reduce){html[data-bee-loader="show"] .bee-loader{animation:bee-loader-deadline 120ms 180ms forwards}.bee-loader__bee{animation:none;left:calc(50% - 16px);top:34%}.bee-loader__bee:nth-child(2){transform:translate(-52px,8px);top:34%}.bee-loader__bee:nth-child(3){transform:translate(52px,8px);top:34%}.bee-loader__wings{animation:none}.bee-loader__bee::before{display:none}html[data-bee-loader="show"] .bee-loader--leaving{transition-duration:120ms}}
`
