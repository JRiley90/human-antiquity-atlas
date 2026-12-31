/* lane9 v339: assets/lab.css inlined verbatim (sha256 4fa6032760c06be43493445f859cdabefa28b812980f00c9a9d98f1929150a38); injected before lab mount, same cascade position class. */
(function(){var s=document.createElement("style");s.setAttribute("data-atlas-lab-css","inlined-v339");s.textContent="/* Atlas Writing Lab \u2014 dark bronze, phone-first 390px, 0 overflow. */\n.lab-root{box-sizing:border-box;max-width:100%;overflow-x:hidden;background:var(--bg-canvas);color:var(--ink-primary);\n  font-family:var(--serif,Georgia,'Times New Roman',serif);padding:12px;line-height:1.45}\n.lab-root *{box-sizing:border-box;min-width:0}\n.lab-root h1{font-size:var(--fs-h2);margin:4px 0;color:var(--accent-primary)}\n.lab-root h2{font-size:var(--fs-h4);margin:14px 0 8px;color:var(--accent-primary)}\n.lab-root h3{font-size:var(--fs-body);margin:12px 0 6px;color:var(--ink-secondary)}\n.lab-sub{color:var(--ink-secondary);font-size:var(--fs-small);margin:0 0 10px}\n.lab-banner{border:1px solid var(--border-hairline);background:var(--bg-surface);border-radius:10px;padding:10px 12px;margin:10px 0;font-size:var(--fs-small)}\n.lab-lock{border-color:var(--border-hairline);background:var(--bg-subtle)}\n.lab-hub{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin:12px 0}\n.lab-card-btn{min-height:44px;text-align:left;background:var(--bg-surface);color:var(--ink-primary);border:1px solid var(--border-hairline);\n  border-radius:12px;padding:12px;font:inherit;cursor:pointer;width:100%}\n.lab-card-btn b{display:block;color:var(--accent-primary);font-size:var(--fs-body-sm)}\n.lab-card-btn span{font-size:var(--fs-caption);color:var(--ink-secondary)}\n.lab-card-btn.lab-major{border-color:var(--accent-primary);box-shadow:0 0 0 1px var(--accent-primary) inset}\n.lab-nav{display:flex;flex-wrap:wrap;gap:8px;margin:10px 0}\n.lab-chip{min-height:44px;min-width:44px;padding:10px 12px;border-radius:999px;border:1px solid var(--border-hairline);\n  background:var(--bg-surface);color:var(--ink-primary);font:inherit;font-size:var(--fs-small);cursor:pointer}\n.lab-chip[aria-pressed=\"true\"]{background:var(--accent-primary);color:var(--accent-on);font-weight:bold}\n.lab-search{width:100%;min-height:44px;border-radius:10px;border:1px solid var(--border-hairline);background:var(--bg-canvas);\n  color:var(--ink-primary);padding:10px 12px;font:inherit;font-size:var(--fs-body)}\n.lab-grid{display:grid;grid-template-columns:1fr;gap:10px;margin:10px 0}\n@media(min-width:640px){.lab-grid{grid-template-columns:1fr 1fr}.lab-hub{grid-template-columns:repeat(4,1fr)}}\n.lab-rec{border:1px solid var(--border-hairline);border-radius:12px;background:var(--bg-surface);padding:10px;overflow:hidden}\n.lab-rec img{width:100%;height:150px;object-fit:cover;border-radius:8px;display:block;background:var(--bg-canvas)}\n.lab-rec h3{margin:8px 0 4px;font-size:var(--fs-body);overflow-wrap:anywhere}\n.lab-meta{font-size:var(--fs-caption);color:var(--ink-secondary);overflow-wrap:anywhere}\n.lab-pills{display:flex;flex-wrap:wrap;gap:6px;margin:6px 0}\n.lab-pill{font-size:var(--fs-caption);border:1px solid var(--border-hairline);border-radius:999px;padding:3px 8px;color:var(--accent-primary)}\n.lab-pill.lab-disputed{border-color:var(--border-hairline);color:var(--ink-secondary)}\n.lab-pill.lab-locked{border-color:var(--border-hairline);color:var(--ink-secondary)}\n.lab-actions{display:flex;flex-wrap:wrap;gap:8px;margin-top:8px}\n.lab-btn{min-height:44px;min-width:44px;padding:10px 14px;border-radius:10px;border:1px solid var(--accent-primary);\n  background:var(--bg-surface);color:var(--ink-primary);font:inherit;font-size:var(--fs-small);cursor:pointer}\n.lab-btn:disabled{opacity:.45;cursor:not-allowed}\n.lab-select,.lab-input,.lab-textarea{width:100%;min-height:44px;border-radius:10px;border:1px solid var(--border-hairline);\n  background:var(--bg-canvas);color:var(--ink-primary);padding:10px;font:inherit;font-size:var(--fs-body);margin:4px 0 10px}\n.lab-textarea{min-height:72px}\n.lab-row{display:flex;flex-wrap:wrap;gap:8px;align-items:center}\n.lab-row>.lab-btn{flex:1 1 auto}\n.lab-slider{flex:1 1 140px;min-height:44px}\n.lab-stage-wrap{position:relative;width:100%;max-width:100%;overflow:hidden;border:1px solid var(--border-hairline);\n  border-radius:12px;background:var(--bg-canvas);touch-action:none;aspect-ratio:4/3}\n.lab-stage{position:absolute;inset:0;display:flex;align-items:center;justify-content:center}\n.lab-stage img{max-width:100%;max-height:100%;display:block;user-select:none;-webkit-user-drag:none}\n.lab-seg{position:absolute;border:2px solid var(--accent-primary);background:rgba(207,162,91,.18);color:#fff;\n  font-size:var(--fs-caption);padding:1px 4px;cursor:pointer}\n.lab-seg[aria-selected=\"true\"]{border-color:#E8C87A;background:rgba(212,170,99,.22)}\n.lab-seg-draft{position:absolute;border:2px dashed #E8C87A;background:rgba(212,170,99,.15)}\n.lab-layer{border:1px solid var(--border-hairline);border-radius:12px;padding:12px;margin:10px 0;background:var(--bg-surface);overflow-wrap:anywhere}\n.lab-layer h3{margin-top:0}\n.lab-kv{font-size:var(--fs-small);margin:4px 0;overflow-wrap:anywhere}\n.lab-kv b{color:var(--ink-secondary)}\n.lab-list{margin:6px 0;padding-left:20px;font-size:var(--fs-small)}\n.lab-list li{margin:4px 0;overflow-wrap:anywhere}\n.lab-details{border:1px solid var(--border-hairline);border-radius:10px;padding:8px 12px;margin:8px 0;background:var(--bg-surface)}\n.lab-details summary{min-height:44px;display:flex;align-items:center;cursor:pointer;color:var(--accent-primary);overflow-wrap:anywhere}\n/* Fixed, not sticky-at-page-end: confirmation must be visible wherever\n   the editor is scrolled, above the app bottom nav, and must not change page\n   height (that shifted everything under his finger). */\n.lab-toast{position:fixed;left:12px;right:12px;z-index:30;\n  bottom:calc(76px + max(env(safe-area-inset-bottom,0px),var(--bottom-padding,0px)));\n  background:var(--accent-primary);color:var(--accent-on);border-radius:10px;\n  padding:12px;font-weight:bold;box-shadow:0 10px 28px rgba(0,0,0,.55)}\n.lab-small{font-size:var(--fs-caption);color:var(--ink-secondary)}\n.lab-compare-cols{display:grid;grid-template-columns:1fr;gap:10px}\n@media(min-width:640px){.lab-compare-cols{grid-template-columns:1fr 1fr}}\n.lab-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)}\n/* Auto-Transcribe reading-order overlay + synced panel */\n.lab-mode{margin:10px 0 4px}\n.lab-mode .lab-chip{flex:1 1 140px}\n.lab-at-band{position:absolute;left:0;width:100%;border-top:1px dashed rgba(207,162,91,.85);\n  border-bottom:1px dashed rgba(207,162,91,.45);background:rgba(207,162,91,.10);\n  pointer-events:none;overflow:hidden}\n.lab-at-band.in-view{background:rgba(207,162,91,.22);border-top:2px solid var(--accent-primary)}\n.lab-at-band.selected{background:rgba(212,170,99,.20);border-top:2px solid #E8C87A;border-bottom-color:#E8C87A}\n.lab-at-band-label{position:absolute;left:0;top:0;max-width:100%;background:rgba(16,12,8,.82);\n  color:var(--ink-primary);font-size:var(--fs-micro);line-height:1.25;padding:2px 6px;border-radius:0 0 8px 0;\n  white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n.lab-at-token-band{position:absolute;top:0;height:100%;border-left:1px dotted rgba(212,170,99,.7);\n  color:rgba(245,231,200,.95);font-size:var(--fs-micro);padding:16px 2px 2px;overflow:hidden;\n  white-space:nowrap;text-overflow:ellipsis;background:rgba(212,170,99,.05)}\n.lab-at-token-band.selected{background:rgba(212,170,99,.28)}\n.lab-at-hud{position:absolute;right:8px;bottom:8px;background:rgba(16,12,8,.88);color:var(--accent-primary);\n  border:1px solid var(--border-hairline);border-radius:999px;padding:6px 10px;font-size:var(--fs-caption);pointer-events:none;max-width:92%}\n.lab-at-panel{max-height:40vh;overflow-y:auto;border:1px solid var(--border-hairline);border-radius:12px;background:#14100b}\n.lab-at-row{display:block;width:100%;min-height:44px;text-align:left;background:transparent;color:var(--ink-primary);\n  border:0;border-bottom:1px solid #332712;border-left:4px solid transparent;padding:10px 12px;\n  font:inherit;font-size:var(--fs-small);cursor:pointer;overflow-wrap:anywhere}\n.lab-at-row.in-view{border-left-color:var(--accent-primary);background:rgba(207,162,91,.14)}\n.lab-at-row.selected{background:rgba(212,170,99,.14);border-left-color:#E8C87A}\n.lab-at-conf{color:var(--ink-secondary);font-size:var(--fs-caption);white-space:nowrap}\n.lab-at-gloss{color:var(--ink-secondary)}\n.lab-at-token{font-size:var(--fs-h4);color:var(--ink-primary);overflow-wrap:anywhere;margin:6px 0}\n.lab-at-detail h3{margin-top:0}\n.lab-at-ai{border:1px dashed #c98a2b;background:#241a0c;border-radius:10px;padding:10px 12px;margin:10px 0;overflow-wrap:anywhere}\n@media(min-width:900px){.lab-at-panel{max-height:52vh}}\n/* Lab update: division scroller, dashboard, reader hover/tokens, pipeline, discovery */\n.lab-divnav{flex-wrap:nowrap;overflow-x:auto;scroll-snap-type:x proximity;-webkit-overflow-scrolling:touch;scrollbar-width:none;max-width:100%}\n.lab-divnav::-webkit-scrollbar{display:none}\n.lab-divnav .lab-chip{flex:0 0 auto;scroll-snap-align:start;white-space:nowrap}\n.lab-dash{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin:12px 0}\n@media(min-width:640px){.lab-dash{grid-template-columns:repeat(4,1fr)}}\n.lab-dash-tile b{font-size:var(--fs-lead)}\n.lab-bar{height:10px;border:1px solid var(--border-hairline);border-radius:999px;background:var(--bg-canvas);overflow:hidden;margin:2px 0 8px}\n.lab-bar>i{display:block;height:100%;background:var(--accent-primary)}\n.lab-token-chips{display:flex;flex-wrap:wrap;gap:6px;align-items:center;padding:8px 12px;background:#14100b}\n.lab-token-chip{min-height:44px;padding:10px 12px;border-radius:999px;border:1px solid var(--border-hairline);background:var(--bg-surface);color:var(--ink-primary);font:inherit;font-size:var(--fs-body-sm);cursor:pointer;overflow-wrap:anywhere}\n.lab-token-chip[aria-pressed=\"true\"]{background:#E8C87A;color:#201A12;font-weight:bold}\n.lab-token-chip.hover,.lab-at-row.hover{background:rgba(255,248,230,.20);outline:2px solid var(--accent-on);outline-offset:-2px}\n.lab-at-band.hover{border-top:2px solid var(--accent-on);border-bottom:2px solid var(--accent-on);background:rgba(255,248,230,.16)}\n.lab-at-token-band.hover{background:rgba(255,248,230,.34);color:#fff}\n.lab-seg.hover{border-color:var(--accent-on);background:rgba(255,248,230,.30)}\n.lab-at-gloss-block{border-left:4px solid transparent;padding-left:8px}\n.lab-at-gloss-active{border-left-color:var(--accent-on);background:rgba(255,248,230,.12)}\n.lab-at-row:focus-visible,.lab-token-chip:focus-visible,.lab-chip:focus-visible,.lab-btn:focus-visible,.lab-card-btn:focus-visible{outline:2px solid #E8C87A;outline-offset:2px}\n.lab-pipe-dots{display:flex;flex-wrap:wrap;gap:5px;margin:8px 0}\n.lab-pipe-dot{display:inline-flex;align-items:center;justify-content:center;width:28px;height:28px;border-radius:50%;border:1px solid var(--border-hairline);font-size:var(--fs-caption);color:var(--ink-primary);background:var(--bg-surface)}\n.lab-pipe-sourced{background:#2e4a22}.lab-pipe-partial{background:var(--border-hairline)}.lab-pipe-locked{background:#5a171a}\n.lab-pipe-not_in_atlas{background:var(--bg-surface);color:var(--ink-secondary)}.lab-pipe-lab_draft{background:#5E4A27}\n.lab-pipe-hypothesis{background:#5C3A28}.lab-pipe-disputed{background:#6b2a1a}.lab-pipe-not_applicable{background:#333}\n.lab-disc-card .lab-pipe-dots{margin:6px 0}\n.lab-baseline{border-color:var(--accent-primary)}\n/* Global Tablet Catalogue */\n.lab-gtdn-card h3,.lab-gtdn-card .lab-meta{overflow-wrap:anywhere}\n.lab-gtdn-pill{overflow-wrap:anywhere}\n.lab-gtdn-licence{border-radius:10px;overflow-wrap:anywhere;line-height:1.4}\n.lab-gtdn-filters .lab-chip{text-align:left;overflow-wrap:anywhere}\n.lab-gtdn-open{min-height:44px;font-weight:bold}\n.lab-gtdn-detail{margin:10px 0 0}\n.lab-gtdn-atf{border:1px solid var(--border-hairline);border-radius:10px;background:var(--bg-canvas);padding:10px;overflow-wrap:anywhere}\n.lab-gtdn-line{margin:6px 0;line-height:1.9;font-size:var(--fs-body-sm)}\n.lab-gtdn-tr{color:#a8d8a8;border-left:3px solid #4a7a4a;padding-left:8px}\n.lab-gtdn-token{display:inline-block;border:1px solid var(--border-hairline);border-radius:6px;padding:1px 6px;margin:1px 0;background:var(--bg-surface);overflow-wrap:anywhere}\n.lab-gtdn-card .lab-actions .lab-btn{display:inline-flex;align-items:center;justify-content:center;text-decoration:none}\n\nhtml[data-theme=\"paper\"] .lab-root{background:var(--bg-canvas);color:var(--ink-primary)}\nhtml[data-theme=\"paper\"] .lab-root h1,html[data-theme=\"paper\"] .lab-root h2,html[data-theme=\"paper\"] .lab-root h3{color:var(--accent-primary)}\nhtml[data-theme=\"paper\"] .lab-sub,html[data-theme=\"paper\"] .lab-card-btn span{color:var(--ink-secondary)}\nhtml[data-theme=\"paper\"] .lab-banner,html[data-theme=\"paper\"] .lab-card-btn,html[data-theme=\"paper\"] .lab-chip{background:var(--bg-surface);color:var(--ink-primary);border-color:var(--border-hairline)}\nhtml[data-theme=\"paper\"] .lab-card-btn b{color:var(--accent-primary)}\nhtml[data-theme=\"paper\"] .lab-chip[aria-pressed=\"true\"]{background:var(--accent-primary);color:var(--bg-surface)}\n\n/* review: 4-workspace Plain|Scholarly Lab \u2014 calm phone-first chrome */\n.lab-head h1{margin-top:0}\n.lab-mode-toggle{display:inline-flex;gap:6px}\n.lab-tabbar{display:flex;gap:6px;margin:12px 0 4px;max-width:100%}\n.lab-tab{flex:1 1 0;min-height:48px;min-width:44px;padding:10px 4px;border-radius:12px;\n  border:1px solid var(--border-hairline);background:var(--bg-surface);color:var(--ink-primary);font:inherit;font-size:var(--fs-body-sm);cursor:pointer}\n.lab-tab[aria-pressed=\"true\"]{background:var(--accent-primary);color:var(--accent-on);font-weight:bold}\n.lab-field{display:block;margin:8px 0}\n.lab-field>span{display:block;font-size:var(--fs-small);color:var(--ink-secondary);margin-bottom:4px}\n.lab-active-line{position:absolute;left:4px;right:4px;border:1.5px solid var(--accent-primary);\n  border-radius:6px;pointer-events:none;background:rgba(207,162,91,.08)}\n.lab-seg-active{pointer-events:none}\n.lab-pin{position:absolute;width:44px;height:44px;min-width:44px;min-height:44px;border:0;\n  background:transparent;cursor:pointer;padding:0;display:flex;align-items:center;justify-content:center}\n.lab-pin span{display:flex;align-items:center;justify-content:center;width:24px;height:24px;\n  border-radius:50%;background:var(--accent-primary);color:var(--accent-on);font-size:var(--fs-caption);font-weight:bold;\n  border:2px solid var(--accent-on)}\n.lab-sheet-tabs,.lab-token-row{display:flex;flex-wrap:wrap;gap:8px;margin:10px 0}\n.lab-token{display:inline-flex;align-items:center;min-height:44px;padding:8px 12px;border-radius:999px;\n  border:1px solid var(--border-hairline);background:var(--bg-surface);color:var(--ink-primary);font-size:var(--fs-body-sm);overflow-wrap:anywhere}\n.lab-line{display:flex;gap:10px;padding:10px 0;border-bottom:1px solid #332712;align-items:flex-start}\n.lab-line-ref{flex:0 0 auto;color:var(--accent-primary);font-weight:bold;min-width:44px}\n.lab-line-sound{color:var(--ink-primary);overflow-wrap:anywhere}\n.lab-line-btn{display:flex;gap:10px;width:100%;min-height:44px;text-align:left;background:transparent;\n  color:var(--ink-primary);border:0;border-bottom:1px solid #332712;padding:12px 4px;font:inherit;font-size:var(--fs-body-sm);cursor:pointer}\n.lab-line-btn[aria-pressed=\"true\"]{background:rgba(207,162,91,.16)}\n.lab-steps{display:flex;gap:6px;margin:8px 0 12px;max-width:100%}\n.lab-step{flex:1 1 0;min-height:48px;min-width:44px;padding:8px 2px;border-radius:12px;\n  border:1px solid var(--border-hairline);background:var(--bg-surface);color:var(--ink-primary);font:inherit;font-size:var(--fs-caption);cursor:pointer}\n.lab-step[aria-pressed=\"true\"]{background:var(--accent-primary);color:var(--accent-on);font-weight:bold}\n.lab-primary{background:var(--accent-primary);color:var(--accent-on);font-weight:bold}\n.lab-link{color:var(--accent-primary);overflow-wrap:anywhere;display:inline-flex;align-items:center;min-height:44px;padding:4px 2px}\n.lab-actions a.lab-btn{display:inline-flex;align-items:center;justify-content:center;text-decoration:none}\n.lab-note{border:1px solid var(--border-hairline);border-radius:12px;padding:12px;margin:10px 0;background:var(--bg-surface)}\n.lab-amber{display:inline-block;background:#8a5a12;color:#fff3d6;border-radius:999px;\n  padding:6px 10px;font-size:var(--fs-caption);font-weight:bold}\n.lab-root select,.lab-root input,.lab-root textarea{max-width:100%}\n.lab-root button{max-width:100%}\n.lab-view-controls .lab-btn{flex:1 1 30%}\nhtml[data-theme=\"paper\"] .lab-tab,html[data-theme=\"paper\"] .lab-step{background:var(--bg-surface);color:var(--ink-primary);border-color:var(--border-hairline)}\nhtml[data-theme=\"paper\"] .lab-tab[aria-pressed=\"true\"],html[data-theme=\"paper\"] .lab-step[aria-pressed=\"true\"]{background:var(--accent-primary);color:var(--bg-surface)}\n\n/* prior ruling professional pass */\n.lab-stage-wrap{touch-action:pan-y;cursor:grab}\n.lab-stage-wrap:active{cursor:grabbing}\n.lab-overlay-layer{position:absolute;inset:0;pointer-events:none}\n.lab-overlay-layer .lab-pin{pointer-events:auto}\n.lab-tabbar{position:sticky;top:0;z-index:5;background:var(--bg-canvas);padding:4px 0}\n.lab-caption{margin:8px 2px}\n.lab-caption span{color:#a89372}\n.lab-line-detail{border-color:var(--border-hairline)}\n.lab-token-btn{cursor:pointer;font:inherit}\n.lab-token-btn[aria-pressed=\"true\"]{background:var(--accent-primary);color:var(--accent-on);font-weight:bold}\n.lab-token-pair{display:inline-flex;flex-wrap:wrap;gap:6px}\n.lab-pre{white-space:pre-wrap;overflow-wrap:anywhere;background:var(--bg-canvas);border:1px solid var(--border-hairline);\n  border-radius:8px;padding:10px;font-size:var(--fs-caption);line-height:1.5;color:#e6d9bd;max-width:100%}\n.lab-import{display:inline-flex;align-items:center;justify-content:center;cursor:pointer}\n.lab-picker{border:1px solid var(--border-hairline);border-radius:12px;padding:12px;margin:10px 0;background:#1a140d}\n.lab-method ol{margin:6px 0;padding-left:22px}\n.lab-method li{margin:6px 0}\n.lab-root button:focus-visible,.lab-root a:focus-visible,.lab-root select:focus-visible,\n.lab-root input:focus-visible,.lab-root textarea:focus-visible,.lab-root summary:focus-visible{\n  outline:2px solid #E8C87A;outline-offset:2px}\n.lab-root h1{letter-spacing:.01em}\n.lab-head .lab-sub{max-width:72ch}\n@media (prefers-reduced-motion:reduce){.lab-root *{transition:none!important;animation:none!important}}\n/* Paper theme: complete coverage, nothing left dark-on-light */\nhtml[data-theme=\"paper\"] .lab-tabbar{background:var(--bg-canvas)}\nhtml[data-theme=\"paper\"] .lab-layer,html[data-theme=\"paper\"] .lab-rec,\nhtml[data-theme=\"paper\"] .lab-details,html[data-theme=\"paper\"] .lab-picker,\nhtml[data-theme=\"paper\"] .lab-note{background:var(--bg-surface);color:var(--ink-primary);border-color:var(--border-hairline)}\nhtml[data-theme=\"paper\"] .lab-meta,html[data-theme=\"paper\"] .lab-small,\nhtml[data-theme=\"paper\"] .lab-field>span{color:var(--ink-secondary)}\nhtml[data-theme=\"paper\"] .lab-kv b{color:var(--accent-primary)}\nhtml[data-theme=\"paper\"] .lab-btn{background:var(--bg-surface);color:#4A3510;border-color:var(--border-hairline)}\nhtml[data-theme=\"paper\"] .lab-btn.lab-primary{background:var(--accent-primary);color:var(--bg-surface)}\nhtml[data-theme=\"paper\"] .lab-line-btn{color:var(--ink-primary);border-bottom-color:var(--border-hairline)}\nhtml[data-theme=\"paper\"] .lab-line-btn[aria-pressed=\"true\"]{background:var(--bg-subtle)}\nhtml[data-theme=\"paper\"] .lab-line{border-bottom-color:var(--border-hairline)}\nhtml[data-theme=\"paper\"] .lab-line-ref{color:var(--accent-primary)}\nhtml[data-theme=\"paper\"] .lab-line-sound{color:var(--ink-primary)}\nhtml[data-theme=\"paper\"] .lab-token{background:var(--bg-surface);color:#4A3510;border-color:var(--border-hairline)}\nhtml[data-theme=\"paper\"] .lab-token-btn[aria-pressed=\"true\"]{background:var(--accent-primary);color:var(--bg-surface)}\nhtml[data-theme=\"paper\"] .lab-select,html[data-theme=\"paper\"] .lab-input,\nhtml[data-theme=\"paper\"] .lab-textarea,html[data-theme=\"paper\"] .lab-search{\n  background:var(--bg-surface);color:var(--ink-primary);border-color:var(--border-hairline)}\nhtml[data-theme=\"paper\"] .lab-pill{color:var(--accent-primary);border-color:var(--border-hairline)}\nhtml[data-theme=\"paper\"] .lab-pill.lab-locked{color:var(--ink-secondary);border-color:var(--border-hairline)}\nhtml[data-theme=\"paper\"] .lab-banner{background:var(--bg-subtle);color:var(--ink-primary)}\nhtml[data-theme=\"paper\"] .lab-lock{background:var(--bg-subtle);border-color:var(--border-hairline)}\nhtml[data-theme=\"paper\"] .lab-link{color:var(--accent-primary)}\nhtml[data-theme=\"paper\"] .lab-pre{background:var(--bg-canvas);color:var(--ink-primary);border-color:var(--border-hairline)}\nhtml[data-theme=\"paper\"] .lab-details summary{color:var(--accent-primary)}\nhtml[data-theme=\"paper\"] .lab-caption span{color:var(--ink-secondary)}\nhtml[data-theme=\"paper\"] .lab-bar{background:var(--bg-subtle);border-color:var(--border-hairline)}\nhtml[data-theme=\"paper\"] .lab-bar>i{background:var(--accent-primary)}\nhtml[data-theme=\"paper\"] .lab-toast{background:var(--accent-primary);color:var(--bg-surface)}\n.lab-tab{white-space:nowrap;font-size:var(--fs-small);padding:10px 2px}\n@media(max-width:400px){.lab-tab{font-size:var(--fs-caption)}}\n\n/* 19 Dec scroll fix: tab bar sticks (direct child of .lab-root now).\n   overflow-x:hidden on .lab-root created a scroll container that\n   trapped position:sticky; clip does not (host html,body use clip\n   for the same reason). The bar sticks to the very top of the screen\n   (top:0): the host top bar is NOT sticky in practice\n   (header.topbar{position:relative} outranks .topbar{position:sticky}),\n   so offsetting by --topbar-h left a see-through gap above the stuck\n   tabs where scrolling text showed through and the bar floated\n   mid-screen \u2014 the editor's \"clicks scroll me off\". */\n.lab-root{overflow-x:hidden;overflow-x:clip}\n.lab-tabbar{top:0}\n.lab-root [data-lab-tabbar]{scroll-margin-top:0}\n.lab-tab-hint{margin:2px 2px 10px}\n.lab-details .lab-details{margin:8px 0;background:var(--bg-canvas)}\nhtml[data-theme=\"paper\"] .lab-details .lab-details{background:var(--bg-subtle)}\n/* We manage Lab scroll position explicitly in render(); browser\n   scroll-anchoring adjusting on top of that caused Show-more jumps. */\n.lab-root,.lab-root *{overflow-anchor:none}\n/* 19 Dec sticky backdrop: fully opaque, full-bleed. The bar background\n   was opaque but its 12px top margin, 4px bottom margin and the root's\n   12px side padding left transparent strips/gutters where scrolling\n   text showed through around the stuck tabs. Negative side margins +\n   matching padding make the backdrop span the full width; zero top\n   margin + an opaque upward shadow seal the strip under the host top\n   bar. Height unchanged (48px tabs + 4px padding = 56px budget). */\n.lab-tabbar{margin:0 -12px;padding:4px 12px;max-width:none;background:var(--bg-canvas);opacity:1;\n  z-index:20;box-shadow:0 6px 12px rgba(0,0,0,.35)}\nhtml[data-theme=\"paper\"] .lab-tabbar{background:var(--bg-canvas);opacity:1;\n  box-shadow:0 6px 12px rgba(36,30,22,.18)}\n/* Full Cuneiform Reader (20 Dec 2026) */\n.lab-fc-card{align-items:flex-start;border-bottom:1px solid #332712}\n.lab-fc-jumped{background:rgba(207,162,91,.18);border-radius:8px}\nhtml[data-theme=\"paper\"] .lab-fc-card{border-bottom-color:var(--border-hairline)}\nhtml[data-theme=\"paper\"] .lab-fc-jumped{background:var(--bg-subtle)}\n\n/* Reader update (20 Dec 2026): English-first continuous text.\n   No sticky reader chrome (only the opaque tab bar sticks), wide\n   column at 390px, gloss tagged + side-barred, legend once. */\n.lab-head-compact{padding-bottom:10px}\n.lab-head-compact h1{font-size:var(--fs-h4);line-height:1.3;margin:0}\n.lab-fc-reader{padding:10px 4px;margin:8px -18px}\n.lab-fc-entry{padding:12px}\n.lab-fc-reader-h{margin:0;font-size:var(--fs-lead)}\n.lab-fc-detail-head{display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap}\n.lab-fc-font{display:inline-flex;gap:6px}\n.lab-fc-font .lab-chip{min-width:52px;font-weight:bold}\n.lab-fc-title{font-size:var(--fs-h4);margin:10px 0 4px;overflow-wrap:anywhere}\n.lab-fc-badge{margin:2px 0;font-size:var(--fs-small);color:var(--accent-primary)}\n.lab-fc-meta{margin:2px 0 8px}\n.lab-fc-controls{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin:8px 0}\n.lab-fc-legend{font-size:var(--fs-caption);color:var(--ink-secondary);margin:8px 0;line-height:1.5}\n.lab-fc-tag{display:inline-block;border:1px solid var(--border-hairline);border-radius:999px;\n  padding:1px 8px;font-size:var(--fs-caption);color:var(--accent-primary);vertical-align:baseline}\n.lab-fc-text{margin:6px 0}\n.lab-fc-surface{margin:14px 0 6px;font-size:var(--fs-caption);letter-spacing:.08em;\n  text-transform:uppercase;color:#a89372}\n.lab-fc-line{position:relative;padding:3px 0 3px 26px;scroll-margin-top:72px}\n.lab-fc-ref{position:absolute;left:0;top:7px;width:22px;text-align:right;\n  font-size:var(--fs-caption);color:var(--accent-primary);font-weight:bold}\n.lab-fc-en{margin:0;font-size:var(--fc-size,19px);line-height:1.65;color:#f2e8d5;overflow-wrap:anywhere}\n.lab-fc-gloss{margin:0;font-size:calc(var(--fc-size,19px) - 2px);line-height:1.6;\n  color:#d8c9a8;border-left:3px solid var(--border-hairline);padding-left:8px;overflow-wrap:anywhere}\n.lab-fc-none{margin:0;font-size:var(--fs-body-sm);line-height:1.55;color:#a89372;font-style:italic}\n.lab-fc-sound{margin:1px 0 0;font-size:var(--fs-body-sm);line-height:1.5;color:#b7a67f;overflow-wrap:anywhere}\n.lab-fc-source{border-top:1px solid var(--border-hairline);margin-top:16px;padding-top:8px}\n.lab-fc-chiprow{display:flex;gap:8px;overflow-x:auto;padding:4px 0 8px;max-width:100%;\n  scrollbar-width:none;-webkit-overflow-scrolling:touch}\n.lab-fc-chiprow::-webkit-scrollbar{display:none}\n.lab-fc-chiprow .lab-chip{flex:0 0 auto;white-space:nowrap}\n.lab-fc-sort{flex:1 1 200px;margin:0}\n.lab-fc-famous-h{margin:10px 0 6px}\n.lab-fc-famous-row{display:flex;gap:10px;overflow-x:auto;padding:2px 2px 10px;\n  scroll-snap-type:x proximity;scrollbar-width:none;-webkit-overflow-scrolling:touch}\n.lab-fc-famous-row::-webkit-scrollbar{display:none}\n.lab-fc-famous-card{flex:0 0 228px;scroll-snap-align:start;display:flex;flex-direction:column;\n  gap:4px;min-height:96px;text-align:left;background:var(--bg-surface);color:var(--ink-primary);\n  border:1px solid var(--border-hairline);border-radius:12px;padding:12px;font:inherit;\n  font-size:var(--fs-body-sm);cursor:pointer;text-decoration:none;overflow-wrap:anywhere}\n.lab-fc-famous-card span{font-size:var(--fs-caption);color:var(--ink-secondary)}\n.lab-fc-famous-go{color:var(--accent-primary)!important;font-weight:bold;margin-top:auto}\n.lab-fc-list{display:block}\n.lab-fc-card{display:flex;flex-direction:column;gap:2px;width:100%;min-height:44px;\n  text-align:left;background:transparent;color:var(--ink-primary);border:0;\n  border-bottom:1px solid #332712;padding:12px 4px;font:inherit;cursor:pointer;\n  scroll-margin-top:72px}\n.lab-fc-card-t{font-size:var(--fs-body);overflow-wrap:anywhere}\n.lab-fc-card-m{font-size:var(--fs-caption);color:var(--ink-secondary);overflow-wrap:anywhere}\n.lab-fc-card-b{font-size:var(--fs-caption);color:var(--accent-primary);overflow-wrap:anywhere}\n.lab-fc-card-en{font-size:calc(var(--fc-size,19px) - 2px);line-height:1.55;\n  color:#e6d9bd;overflow-wrap:anywhere;display:-webkit-box;\n  -webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}\n.lab-photo-details{margin:12px 0}\nhtml[data-theme=\"paper\"] .lab-fc-en{color:var(--ink-primary)}\nhtml[data-theme=\"paper\"] .lab-fc-gloss{color:var(--ink-secondary);border-left-color:var(--border-hairline)}\nhtml[data-theme=\"paper\"] .lab-fc-none,html[data-theme=\"paper\"] .lab-fc-sound,\nhtml[data-theme=\"paper\"] .lab-fc-legend,html[data-theme=\"paper\"] .lab-fc-card-m{color:var(--ink-secondary)}\nhtml[data-theme=\"paper\"] .lab-fc-badge,html[data-theme=\"paper\"] .lab-fc-card-b,\nhtml[data-theme=\"paper\"] .lab-fc-ref{color:var(--accent-primary)}\nhtml[data-theme=\"paper\"] .lab-fc-tag{color:var(--accent-primary);border-color:var(--border-hairline)}\nhtml[data-theme=\"paper\"] .lab-fc-famous-card{background:var(--bg-subtle);color:var(--ink-primary);border-color:var(--border-hairline)}\nhtml[data-theme=\"paper\"] .lab-fc-famous-card span{color:var(--ink-secondary)}\nhtml[data-theme=\"paper\"] .lab-fc-famous-go{color:var(--accent-primary)!important}\nhtml[data-theme=\"paper\"] .lab-fc-card{color:var(--ink-primary);border-bottom-color:var(--border-hairline)}\nhtml[data-theme=\"paper\"] .lab-fc-card-en{color:var(--ink-primary)}\nhtml[data-theme=\"paper\"] .lab-fc-source{border-top-color:var(--border-hairline)}\nhtml[data-theme=\"paper\"] .lab-fc-surface{color:var(--ink-secondary)}\n\n/* Reader navigation rebuild (20 Dec 2026): Texts is the reader.\n   Sticky opaque breadcrumb replaces Lab H1/tabs in the reader;\n   famous texts are vertical rows; chips wrap (no sideways scroll);\n   photo controls are a 2-column grid with short labels that fit. */\n.lab-root-reader{padding:8px}\n.lab-crumb{position:sticky;top:56px;z-index:20;display:flex;align-items:center;gap:8px;\n  margin:0 -8px;padding:6px 8px;background:var(--bg-canvas);opacity:1;\n  box-shadow:0 6px 12px rgba(0,0,0,.35);scroll-margin-top:0}\n.lab-crumb-here{flex:1 1 auto;font-size:var(--fs-lead);font-weight:bold;color:var(--accent-primary);min-width:0}\n.lab-crumb-toggle{display:inline-flex;gap:6px;flex:none}\n.lab-crumb-toggle .lab-chip{min-height:44px;padding:8px 12px}\n.lab-crumb-detail{flex-wrap:wrap}\n.lab-crumb-back{flex:none;padding:8px 12px;white-space:nowrap}\n.lab-crumb-detail .lab-crumb-toggle{margin-left:auto}\n.lab-crumb-path{flex:1 1 100%;margin:0;font-size:var(--fs-small);color:var(--ink-secondary);\n  white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n.lab-crumb-title{color:var(--ink-primary)}\n.lab-fc-reader{margin:0 -8px;padding:10px 2px;border:0;background:transparent}\n.lab-fc-reader-h{font-size:var(--fs-h3);margin:4px 0 4px;color:var(--accent-primary)}\n.lab-fc-sub{margin:0 0 6px}\n.lab-fc-chiprow{flex-wrap:nowrap;overflow-x:auto;scroll-snap-type:x proximity;scrollbar-width:none;-webkit-mask-image:linear-gradient(90deg,#000 92%,transparent);mask-image:linear-gradient(90deg,#000 92%,transparent)}\n.lab-fc-chiprow .lab-chip{flex:0 0 auto;white-space:nowrap;scroll-snap-align:start}\n.lab-chip{white-space:normal;overflow-wrap:anywhere}\n.lab-fc-famous-row{display:flex;flex-direction:column;gap:8px;overflow-x:visible;padding:2px 0 10px}\n.lab-fc-famous-card{flex:none;width:100%;min-height:56px}\n.lab-fc-line{display:grid;grid-template-columns:32px minmax(0,1fr);column-gap:6px;padding:3px 0;scroll-margin-top:168px}\n.lab-fc-line>*:not(.lab-fc-ref){grid-column:2;min-width:0}\n.lab-fc-ref{position:static;width:auto;white-space:nowrap;font-variant-numeric:tabular-nums;text-align:right;font-size:var(--fs-caption)}\n.lab-fc-card{scroll-margin-top:72px}\n.lab-fc-highlight{background:rgba(207,162,91,.20);border-radius:8px;\n  outline:2px solid var(--accent-primary);outline-offset:-2px}\n.lab-fc-end{text-align:center;color:var(--ink-secondary);margin:18px 0 10px;font-size:var(--fs-body-sm)}\n.lab-view-controls{display:grid;grid-template-columns:1fr 1fr;gap:8px}\n.lab-view-controls .lab-btn{flex:none;width:100%;white-space:normal;\n  overflow-wrap:anywhere;text-align:center;padding:10px 6px}\n.lab-row>.lab-btn{white-space:normal;overflow-wrap:anywhere}\n.lab-tab,.lab-step{white-space:normal;overflow-wrap:anywhere;line-height:1.2}@media(max-width:400px){.lab-tab{font-size:min(12px,3.4vw);padding:10px 1px;white-space:nowrap;overflow-wrap:normal;word-break:normal}}\nhtml[data-theme=\"paper\"] .lab-crumb{background:var(--bg-canvas);opacity:1;\n  box-shadow:0 6px 12px rgba(36,30,22,.18)}\nhtml[data-theme=\"paper\"] .lab-crumb-here{color:var(--accent-primary)}\nhtml[data-theme=\"paper\"] .lab-crumb-path{color:var(--ink-secondary)}\nhtml[data-theme=\"paper\"] .lab-crumb-title{color:var(--ink-primary)}\nhtml[data-theme=\"paper\"] .lab-fc-reader-h{color:var(--accent-primary)}\nhtml[data-theme=\"paper\"] .lab-fc-highlight{background:var(--bg-subtle);outline-color:var(--accent-primary)}\n.lab-fc-collections{display:flex;flex-direction:column;gap:8px;padding:2px 0 12px}\n.lab-fc-collection-card{display:flex;flex-direction:column;gap:4px;width:100%;min-height:56px;text-align:left;padding:12px;border:1px solid var(--border-hairline);border-radius:10px;background:#1d1710;color:var(--ink-primary);font:inherit;cursor:pointer}\n.lab-fc-collection-card b{font-size:var(--fs-lead);color:var(--accent-primary);overflow-wrap:anywhere}\n.lab-fc-collection-card span{font-size:var(--fs-caption);line-height:1.5;color:var(--ink-secondary);overflow-wrap:anywhere}\nhtml[data-theme=\"paper\"] .lab-fc-collection-card{background:var(--bg-subtle);color:var(--ink-primary);border-color:var(--border-hairline)}\nhtml[data-theme=\"paper\"] .lab-fc-collection-card b{color:var(--accent-primary)}\nhtml[data-theme=\"paper\"] .lab-fc-collection-card span{color:var(--ink-secondary)}\n\n/* 8-round D FC-LAB-ZERO-OVERLAP: when tabbar and breadcrumb co-exist,\n   the crumb sticks below the 56px tabbar instead of covering it.\n   Reader-only crumb (no tabbar) still sticks at top:0. */\n.lab-root:has(>.lab-tabbar) .lab-crumb{top:56px}\n\n/* integrator 26Dec2026 legC D5 lab header compact */\n@media (max-width:640px){.lab-head-compact{padding-bottom:6px}.lab-head-compact h1{font-size:var(--fs-h3);margin:0 0 4px}.lab-head .lab-small{margin:2px 0 6px}.lab-row{gap:6px}.lab-tab-hint{margin:2px 2px 6px}.lab-picker{padding:9px;margin:6px 0}}\n\n/* ===== Ultimate redesign (27 Dec 2026): Night Slate Lab,\n   Archival Limestone Texts, calm NC pill, 52px Texts bar, exact-photo\n   or typographic plate. No red boxes anywhere. ===== */\n.lab-root{background:var(--bg-canvas);color:var(--ink-primary);font-family:system-ui,-apple-system,\"Segoe UI\",Roboto,sans-serif}\n.lab-root h1,.lab-root h2,.lab-root h3{font-family:Georgia,\"Palatino Linotype\",serif;color:var(--ink-primary)}\n.lab-sub,.lab-small,.lab-meta{color:var(--ink-secondary)}\n.lab-layer,.lab-details,.lab-rec,.lab-fc-collection-card{background:var(--bg-surface);border:1px solid var(--border-hairline);border-radius:12px}\n.lab-chip,.lab-btn,.lab-card-btn{background:var(--bg-surface);border:1px solid var(--border-hairline);color:var(--ink-primary);border-radius:999px}\n.lab-chip[aria-pressed=\"true\"]{background:var(--accent-primary);border-color:var(--accent-primary);color:var(--accent-on)}\n.lab-select,.lab-input,.lab-textarea,.lab-search{background:var(--bg-canvas);border:1px solid var(--border-hairline);color:var(--ink-primary)}\n.lab-tabbar{background:var(--bg-canvas);border-bottom:1px solid var(--border-hairline)}\n/* calm provenance pill \u2014 replaces every red LINK_ONLY box */\n.lab-pill{background:var(--bg-subtle);border:1px solid var(--border-hairline);color:var(--ink-secondary)}\n.lab-pill.lab-locked,.lab-pill.lab-disputed{background:var(--bg-subtle);border:1px solid var(--border-hairline);color:var(--ink-secondary)}\n.lab-lock{border-color:var(--border-hairline);background:var(--bg-subtle)}\n.lab-banner{border:1px solid var(--border-hairline);background:var(--bg-surface);border-radius:12px}\n.lab-details summary{color:var(--accent-primary)}\n.lab-link{color:var(--accent-primary)}\n/* Texts reader: Archival Limestone */\n.lab-root-reader{background:var(--bg-canvas);color:var(--ink-primary);padding:0 12px 24px}\n.lab-root-reader h1,.lab-root-reader h2,.lab-root-reader h3{color:var(--ink-primary)}\n.lab-root-reader .lab-fc-reader{background:transparent;border:0}\n.lab-root-reader .lab-fc-reader-h{font-family:Georgia,serif;font-size:24px;color:var(--ink-primary)}\n.lab-root-reader .lab-small,.lab-root-reader .lab-fc-sub{color:var(--ink-secondary)}\n.lab-root-reader .lab-fc-en{color:var(--ink-primary)}\n.lab-root-reader .lab-fc-gloss{color:var(--ink-secondary);border-left-color:var(--accent-primary)}\n.lab-root-reader .lab-fc-sound,.lab-root-reader .lab-fc-none,.lab-root-reader .lab-fc-legend{color:var(--ink-secondary)}\n.lab-root-reader .lab-fc-badge,.lab-root-reader .lab-fc-card-b,.lab-root-reader .lab-fc-ref{color:var(--accent-primary)}\n.lab-root-reader .lab-fc-card{color:var(--ink-primary);border-bottom:1px solid var(--border-hairline)}\n.lab-root-reader .lab-fc-card-m{color:var(--ink-secondary)}\n.lab-root-reader .lab-fc-card-en{color:var(--ink-primary)}\n.lab-root-reader .lab-fc-famous-card,.lab-root-reader .lab-fc-collection-card{background:var(--bg-surface);border:1px solid var(--border-hairline);color:var(--ink-primary)}\n.lab-root-reader .lab-fc-famous-card span,.lab-root-reader .lab-fc-collection-card span{color:var(--ink-secondary)}\n.lab-root-reader .lab-fc-collection-card b{color:var(--ink-primary)}\n.lab-root-reader .lab-fc-famous-go{color:var(--accent-primary)!important}\n.lab-root-reader .lab-chip,.lab-root-reader .lab-btn{background:var(--bg-surface);border:1px solid var(--border-hairline);color:var(--ink-primary)}\n.lab-root-reader .lab-chip[aria-pressed=\"true\"]{background:var(--accent-primary);border-color:var(--accent-primary);color:var(--accent-on)}\n.lab-root-reader .lab-btn.lab-primary{background:var(--accent-primary);border-color:var(--accent-primary);color:var(--accent-on)}\n.lab-root-reader .lab-input,.lab-root-reader .lab-select{background:var(--bg-surface);border:1px solid var(--border-hairline);color:var(--ink-primary)}\n.lab-root-reader .lab-details{background:var(--bg-surface);border:1px solid var(--border-hairline)}\n.lab-root-reader .lab-details summary{color:var(--accent-primary)}\n.lab-root-reader .lab-link{color:var(--accent-primary)}\n.lab-root-reader .lab-banner{background:var(--bg-surface);border:1px solid var(--border-hairline);color:var(--ink-primary)}\n.lab-root-reader .lab-fc-highlight{background:var(--bg-subtle);outline-color:var(--accent-primary)}\n.lab-root-reader .lab-fc-source{border-top:1px solid var(--border-hairline)}\n/* 52px single-row sticky Texts bar: Back | Texts (never wraps) | Search */\n.lab-crumb{position:sticky;top:0;z-index:20;height:52px;min-height:52px;display:flex;align-items:center;gap:8px;flex-wrap:nowrap;margin:0 -12px;padding:4px 12px;background:var(--bg-canvas);border-bottom:1px solid var(--border-hairline);box-shadow:none}\n.lab-crumb-back{flex:0 0 auto;white-space:nowrap;min-height:44px;background:transparent;border:1px solid var(--border-hairline);color:var(--ink-primary)}\n.lab-crumb-here{flex:1 1 auto;min-width:0;text-align:center;font-size:16px;font-weight:700;color:var(--ink-primary);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n.lab-crumb-search{flex:0 0 44px;width:44px;height:44px;border-radius:999px;border:1px solid var(--border-hairline);background:transparent;color:var(--ink-primary);font-size:20px;cursor:pointer}\n.lab-crumb-path{margin:8px 0 0;color:var(--ink-secondary);font-size:13px;white-space:normal;overflow:visible}\n.lab-crumb-title{color:var(--ink-primary)}\n/* Plain | Scholarly: 44px scrollable sub-bar below, never in the 52px bar */\n.lab-mode-sub{display:flex;gap:8px;align-items:center;min-height:44px;padding:6px 0;overflow-x:auto;scrollbar-width:none;-webkit-overflow-scrolling:touch}\n.lab-mode-sub::-webkit-scrollbar{display:none}\n.lab-mode-sub .lab-chip{flex:0 0 auto;white-space:nowrap;min-height:44px}\n/* tablet picture slot: 64x80 thumb on cards, full plate on detail */\n.lab-fc-card{flex-direction:row;align-items:flex-start;gap:12px;padding:12px 4px}\n.lab-fc-famous-card{flex-direction:row;align-items:flex-start;gap:12px}\n.lab-fc-card-main{display:flex;flex-direction:column;gap:2px;flex:1 1 auto;min-width:0}\n.lab-fc-card-t{font-size:16px}\n.lab-fc-card-m{font-size:13px}\n.lab-tablet-slot{flex:0 0 64px;width:64px;height:80px;border-radius:8px;overflow:hidden;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3px;text-align:center;padding:5px;background:var(--bg-surface);border:1px solid var(--border-hairline);color:var(--ink-secondary)}\n.lab-tablet-slot img{width:100%;height:100%;object-fit:cover;display:block}\n.lab-root-reader .lab-tablet-plate{background:var(--bg-surface);border:1px solid var(--border-hairline);color:var(--ink-secondary)}\n.lab-tablet-plate-ref{font-family:Georgia,serif;font-size:12px;font-weight:700;line-height:1.25;color:var(--accent-primary);overflow-wrap:anywhere;display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden}\n.lab-tablet-plate-meta{display:none}\n.lab-tablet-plate-note{font-size:9px;line-height:1.3;color:var(--ink-secondary)}\n.lab-tablet-slot-big{flex:none;width:100%;height:auto;min-height:150px;padding:18px 16px;margin:10px 0;border-radius:12px;gap:6px}\n.lab-tablet-slot-big img{max-height:420px;object-fit:contain}\n.lab-tablet-slot-big .lab-tablet-plate-ref{font-size:24px;-webkit-line-clamp:2}\n.lab-tablet-slot-big .lab-tablet-plate-meta{display:block;font-size:13px;color:var(--ink-secondary)}\n.lab-tablet-slot-big .lab-tablet-plate-note{font-size:13px}\n.lab-tablet-cap{font-size:13px;color:var(--ink-secondary)}\n@media (prefers-reduced-motion:reduce){.lab-root *{transition:none!important;animation:none!important}}\nhtml[data-theme=\"paper\"] .lab-pill.lab-locked,html[data-theme=\"paper\"] .lab-pill.lab-disputed{background:var(--bg-subtle);border:1px solid var(--border-hairline);color:var(--ink-secondary)}\n.lab-pill{border-radius:12px;display:inline-block;line-height:1.35}\n.lab-tablet-plate-ref{-webkit-line-clamp:2;font-size:11px}\n.lab-tablet-plate-note{font-size:8.5px}\n.lab-tablet-slot-big .lab-tablet-plate-ref{font-size:24px}\n.lab-tablet-slot-big .lab-tablet-plate-note{font-size:13px}\n\n/* ===== Tablet photos top-50 gallery (27 Dec 2026) ===== */\n.lab-tp{margin:14px 0 6px}\n.lab-tp h3{margin:0 0 4px}\n.lab-tp-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;margin-top:10px}\n.lab-tp-card{margin:0;display:flex;flex-direction:column;gap:8px;background:var(--bg-surface);border:1px solid var(--border-hairline);border-radius:12px;padding:10px;min-width:0}\n.lab-tp-card figcaption{display:flex;flex-direction:column;gap:4px;font-size:12.5px;line-height:1.45;color:var(--ink-secondary);overflow-wrap:anywhere}\n.lab-tp-card figcaption b{color:var(--ink-primary)}\n.lab-tp-img{display:block;border-radius:8px;overflow:hidden;background:var(--bg-canvas)}\n.lab-tp-img img{width:100%;aspect-ratio:4/5;object-fit:contain;display:block}\n.lab-tp-plate{min-height:120px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;text-align:center;padding:14px 10px;border-radius:8px;background:var(--bg-subtle);border:1px solid var(--border-hairline);color:var(--ink-secondary);font-size:13px;line-height:1.4}\n.lab-tp-plate-label{font-family:Georgia,serif;font-weight:700;color:var(--accent-primary);overflow-wrap:anywhere}\n.lab-tp-plate-lead{font-size:12px;color:var(--ink-secondary);overflow-wrap:anywhere}\n.lab-tp-fallback{display:none}\n.lab-tp-failed .lab-tp-img{display:none}\n.lab-tp-failed .lab-tp-fallback{display:flex}\n.lab-tp-nc{align-self:flex-start}\n.lab-tp-side{align-self:flex-start;font-weight:700}\n.lab-tp-source{display:inline-flex;align-items:center;min-height:44px}\n.lab-tp-notes summary{min-height:44px;display:flex;align-items:center;cursor:pointer;color:var(--accent-primary)}\n.lab-tp-notes p{margin:4px 0 0}\n/* Texts reader (limestone): gallery + neutral provenance pills, no red boxes */\n.lab-root-reader .lab-tp-card{background:var(--bg-surface);border-color:var(--border-hairline)}\n.lab-root-reader .lab-tp-card figcaption{color:var(--ink-secondary)}\n.lab-root-reader .lab-tp-card figcaption b{color:var(--ink-primary)}\n.lab-root-reader .lab-tp-img{background:var(--bg-subtle)}\n.lab-root-reader .lab-tp-plate{background:var(--bg-surface);border-color:var(--border-hairline);color:var(--ink-secondary)}\n.lab-root-reader .lab-tp-plate-label{color:var(--accent-primary)}\n.lab-root-reader .lab-tp-plate-lead{color:var(--ink-secondary)}\n.lab-root-reader .lab-tp-notes summary{color:var(--accent-primary)}\n.lab-root-reader .lab-pill,.lab-root-reader .lab-pill.lab-locked,.lab-root-reader .lab-pill.lab-disputed{background:var(--bg-subtle);border:1px solid var(--border-hairline);color:var(--ink-secondary)}\n.lab-root-reader .lab-lock{background:var(--bg-subtle);border-color:var(--border-hairline)}\n@media(max-width:360px){.lab-tp-grid{grid-template-columns:1fr 1fr;gap:8px}}\n.lab-root-reader .lab-tablet-slot{background:var(--bg-subtle);border-color:var(--border-hairline);color:var(--ink-secondary);font-size:11px}\n.lab-mode-toggle{display:flex;flex-wrap:wrap;gap:6px}\n.lab-mode-toggle .lab-chip{flex:0 1 auto;white-space:normal}\n\n/* ===== Round 36 judge fixes ===== */\n/* Plain can never crush to Plai/n; the long toggle wraps, Plain does not */\n.lab-mode-toggle{display:flex;flex-wrap:nowrap;gap:6px;align-items:stretch}\n.lab-mode-toggle .lab-chip:first-child{flex:0 0 auto;flex-shrink:0;white-space:nowrap}\n.lab-mode-toggle .lab-chip:last-child{flex:1 1 auto;white-space:normal;text-align:center}\n.lab-mode-sub{overflow-x:visible}\n.lab-mode-sub .lab-chip:first-child{flex:0 0 auto;flex-shrink:0;white-space:nowrap}\n.lab-mode-sub .lab-chip:last-child{flex:1 1 auto;white-space:normal;text-align:center}\n/* LINK_ONLY pill: dark slate, verbatim, in both themes */\n.lab-pill[data-link-only],.lab-pill[data-transliteration-access-mode],\n.lab-root-reader .lab-pill[data-link-only],.lab-root-reader .lab-pill[data-transliteration-access-mode]{\n  background:#F3EDE0!important;border:1px solid #8A7D6B!important;color:#2E2A24!important;\n  font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:12px;font-weight:700}\n.lab-crumb{position:static;height:auto;min-height:0;margin:0 0 4px;padding:0;background:transparent;border:0}\n.lab-tabbar{top:var(--topbar-h,52px)}\n.lab-stage-wrap{aspect-ratio:4/3;max-height:46dvh}\n@media (max-width:640px){\n  /* plate above the fold: compact head, no hint walls */\n  .lab-head .lab-small,.lab-tab-hint,.lab-swipe-hint{display:none}\n  .lab-head-compact{padding:6px 0}\n  .lab-head .lab-row{flex-wrap:wrap}\n  .lab-mode-toggle{flex:1 1 100%}\n  .lab-picker{padding:8px;margin:6px 0}\n  .lab-picker .lab-field span{font-size:12px}\n  .lab-root h2{font-size:20px;line-height:1.2;margin:6px 0 2px}\n  .lab-stage-wrap{aspect-ratio:4/3;max-height:42dvh}\n}\n\n@media (max-width:640px){\n  .lab-head .lab-row>.lab-btn{flex:1 1 40%;white-space:normal}\n  .lab-picker .lab-pills{margin:6px 0}\n  .lab-picker .lab-pill{padding:5px 9px}\n}\n\n.lab-stage-wrap{background:var(--bg-surface)}\n.lab-stage{z-index:1}\n@media (max-width:640px){\n  .lab-head h1{font-size:20px!important}\n  .lab-head .lab-row>.lab-btn:last-child{display:none} /* glossary lives inside Filters & Glossary */\n  .lab-picker .lab-field>span{display:none}\n  .lab-picker .lab-pill{font-size:11px;line-height:1.3;padding:4px 8px}\n  .lab-picker .lab-details summary{min-height:44px;padding:8px 10px}\n  .lab-picker .lab-btn{min-height:44px!important}\n  .lab-tabbar{margin-top:6px}\n}\n\n/* Phone pass 27 Dec 2026: collection picture, toggle never crushed */\n.lab-fc-coll-photo{display:block;margin:-4px -4px 8px}\n.lab-fc-coll-photo img{display:block;width:100%;height:150px;object-fit:cover;border-radius:8px}\n.lab-fc-coll-photo span{display:block;margin-top:5px;font-size:12px;color:var(--ink-secondary)}\n.lab-mode-sub{display:grid;grid-template-columns:auto 1fr;overflow:visible}\n.lab-mode-sub .lab-chip{white-space:normal;text-align:center;line-height:1.3;padding:8px 12px}\n.lab-root-reader{padding-bottom:calc(96px + var(--bottom-pad,0px));min-height:calc(100dvh - 130px)}\n@media (max-width:640px){.lab-fc-coll-photo img{height:132px}.lab-tp-grid{grid-template-columns:1fr 1fr}}\n.lab-fc-shelf-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:.6rem;margin:.5rem 0 1rem}\n.lab-fc-shelf-card{display:flex;flex-direction:column;gap:.25rem;align-items:flex-start;text-align:left;min-height:64px;padding:.7rem .8rem;border-radius:.7rem;border:1px solid rgba(128,110,70,.45);background:rgba(255,252,244,.85);color:inherit;cursor:pointer;font:inherit}\n.lab-fc-shelf-card b{font-size:.95rem;line-height:1.25}\n.lab-fc-shelf-card span{font-size:.8rem;opacity:.8}\n.lab-fc-shelf-card:active{transform:scale(.98)}\n.lab-fc-shelf-card{background:var(--bg-surface)}\n\n/* ===== Round 41 final layer ===== */\n.lab-reader-bar{position:sticky;top:52px;z-index:30;display:flex;gap:8px;align-items:center;flex-wrap:wrap;padding:8px 0;background:inherit}\n.lab-seg{display:flex;flex:1 1 220px;border:1px solid var(--border-hairline);border-radius:999px;overflow:hidden;padding:0}\n.lab-seg .lab-chip{flex:1 1 50%;border:0;border-radius:0;min-height:44px;white-space:nowrap;text-align:center}\n.lab-wing-jump{position:sticky;top:52px;z-index:29;display:flex;gap:6px;padding:8px 0;background:inherit}\n.lab-wing-jump .lab-chip{flex:1 1 0;min-height:44px;white-space:nowrap}\n.lab-read-progress{height:3px;background:var(--bg-subtle);border-radius:2px;overflow:hidden;margin-bottom:8px}\n.lab-read-progress span{display:block;height:100%;width:0;background:var(--accent-primary)}\n.lab-fc-meta4{color:var(--ink-secondary);font-weight:600}\n.lab-fc-shelf-card{position:relative;padding-right:34px;align-items:stretch}\n.lab-shelf-arrow{position:absolute;right:12px;top:50%;transform:translateY(-50%);font-size:18px}\n.lab-gap-badge{display:inline-block;font-size:11.5px;font-weight:700}\n.lab-fc-shelf-grid{align-items:stretch}\n.lab-tp-card{width:100%}\n.lab-tp-img{display:block;width:100%}\n.lab-tp-img img{width:100%;aspect-ratio:4/3;object-fit:cover;display:block;border-radius:8px;background:var(--bg-subtle)}\n.lab-tp-grid{grid-template-columns:1fr}\n@media (min-width:700px){.lab-tp-grid{grid-template-columns:1fr 1fr}}\n.lab-tablet-slot-big{min-height:0;padding:10px 14px;flex-direction:row;flex-wrap:wrap;justify-content:flex-start;text-align:left;gap:4px 10px}\n.lab-tablet-slot-big img{width:100%;aspect-ratio:4/3;object-fit:cover;max-height:none}\n.lab-tablet-slot-big .lab-tablet-plate-ref{font-size:17px}\n.lab-fc-surface{font-size:12px;letter-spacing:.09em;text-transform:uppercase;color:var(--accent-primary);font-weight:800;margin:14px 0 4px}\n.lab-fc-en{line-height:1.55}\n.lab-link{min-height:44px;display:inline-flex;align-items:center}\n.sr-only{position:absolute!important;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)}\n@media (max-width:820px){.lab-root{padding-bottom:calc(40px + max(env(safe-area-inset-bottom,0px),var(--bottom-padding,0px)))}}\n.lab-mode-sub.lab-seg{display:flex!important;width:100%;max-width:520px;margin:6px 0 10px;position:static}\n.lab-mode-sub.lab-seg .lab-chip{flex:1 1 50%!important;white-space:nowrap}\n.lab-wing-jump .lab-chip{font-size:13px;padding:8px 4px;min-width:0}\n.lab-fc-reader-h{clear:both}\n.lab-reader-bar{background:var(--bg-canvas);box-shadow:0 6px 12px -8px rgba(0,0,0,.18)}\n.lab-seg .lab-chip{font-size:13.5px;padding:8px 4px}\n.lab-fc-title{scroll-margin-top:170px}\n\n/* Round 42: shelf/collection labels never break mid-word (pseudepigrapha) */\n.lab-fc-shelf-card,.lab-fc-shelf-card b,.lab-fc-shelf-card span,.lab-fc-collection-card,.lab-fc-collection-card b,.lab-fc-collection-card span{overflow-wrap:break-word;hyphens:none}\n.lab-fc-shelf-card{padding-right:28px}\n.lab-fc-shelf-card b{font-size:.88rem}\n\n/* ===== Round 43: reader shares the one theme; sticky bars stack cleanly ===== */\n.lab-root,.lab-root-reader{background:var(--bg-canvas);color:var(--ink-primary)}\n.lab-reader-bar,.lab-wing-jump{background:var(--bg-canvas);border-bottom:1px solid var(--border-hairline);box-shadow:none}\n.lab-reader-bar{top:52px;z-index:30}\n.lab-wing-jump{top:52px;z-index:29}\n.lab-wing-jump .lab-chip[aria-pressed=\"true\"]{background:var(--accent-primary);border-color:var(--accent-primary);color:var(--accent-on);font-weight:700}\n#wing-1,#wing-2,#wing-3{scroll-margin-top:124px}\n.lab-fc-title{scroll-margin-top:124px}\n.lab-fc-shelf-grid{grid-template-columns:repeat(auto-fill,minmax(158px,1fr))}\n.lab-fc-shelf-card{min-width:0;padding-right:26px}\n.lab-fc-shelf-card b,.lab-fc-shelf-card span{overflow-wrap:break-word;hyphens:none;word-break:normal}\n.lab-reader-photo{margin:10px 0}\n.lab-reader-photo img{width:100%;max-height:140px;object-fit:cover;border-radius:12px;display:block}.lab-reader-photo.expanded img{max-height:none;object-fit:contain}\n.lab-reader-photo figcaption{color:var(--ink-secondary);font-size:13px;margin-top:6px}\n.lab-fc-meta4{color:var(--ink-secondary)}\n.lab-shelf-cover{width:100%;height:84px;object-fit:cover;object-position:center 30%;border-radius:8px;display:block}\n.lab-wing-cover{width:100%;max-height:180px;object-fit:cover;border-radius:10px;display:block;margin:6px 0}\n.lab-wing-cover-cap{font-size:.8rem;color:var(--ink-secondary);margin:0 0 8px}\n\n/* ===== Round 46: compact rows, typographic edition cards, pager ===== */\n.lab-compact-row{display:flex;align-items:center;gap:10px;width:100%;min-height:56px;\n  padding:8px 10px;text-align:left;background:var(--bg-surface);color:var(--ink-primary);\n  border:1px solid var(--border-hairline);border-radius:10px;margin:0 0 6px;cursor:pointer;font:inherit}\n.lab-compact-row:active{transform:scale(.995)}\n.lab-compact-main{flex:1 1 auto;min-width:0;display:flex;flex-direction:column;gap:1px}\n.lab-compact-main b{font-size:15px;line-height:1.3;overflow-wrap:anywhere}\n.lab-compact-meta{font-size:12.5px;color:var(--ink-secondary);overflow-wrap:anywhere;\n  display:-webkit-box;-webkit-line-clamp:1;-webkit-box-orient:vertical;overflow:hidden}\n.lab-compact-badge{flex:0 0 92px;font-size:11.5px;color:var(--accent-primary);text-align:right;text-wrap:balance;white-space:normal}\n.lab-compact-chev{flex:none;font-size:22px;color:var(--ink-secondary);line-height:1}\n.lab-fc-pager{display:flex;align-items:center;justify-content:space-between;gap:10px;margin:14px 0 6px}\n.lab-fc-pager .lab-btn{min-height:48px;flex:1 1 0}\n.lab-fc-pager .lab-btn:disabled{opacity:.45}\n.lab-shelf-typo{background:var(--bg-surface);border:1px solid var(--border-hairline)}\n.lab-shelf-typo-mark{display:flex;align-items:center;justify-content:center;height:64px;\n  font-family:Georgia,serif;font-size:30px;font-weight:700;letter-spacing:.08em;\n  color:var(--accent-primary);border-bottom:1px solid var(--border-hairline);margin-bottom:8px}\n.lab-wing-jump{display:flex;gap:6px;flex-wrap:nowrap;overflow-x:auto;padding:8px 0;scrollbar-width:none}\n.lab-wing-jump .lab-chip{flex:1 1 auto;min-height:48px}\n.lab-fc-home-hint{margin:14px 0}\n@media (prefers-reduced-motion:reduce){.lab-compact-row:active{transform:none}}\n\n/* ===== Round 47 ===== */\n.lab-reader-bar{margin:0 -12px;padding:8px 12px;background:var(--bg-canvas)}\n.lab-compact-row{height:56px;min-height:56px;padding:6px 10px;overflow:hidden}\n.lab-compact-main b{white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font-size:14.5px}\n.lab-compact-meta{white-space:nowrap;overflow:hidden;text-overflow:ellipsis;display:block}\n.lab-compact-badge{max-width:30%;font-size:11px;line-height:1.25}\n.lab-tp-nc{display:inline-block;margin:4px 6px 2px 0}\n.lab-tablet-slot .lab-tp-attr,.lab-fc-shelf-card .lab-tp-attr{font-size:11px;color:var(--ink-secondary)}\n.lab-fc-title,.lab-fc-surface,.lab-fc-line{scroll-margin-top:168px}\n\n/* Round 49: sticky reader mini-title, chapter row, reader bottom padding */\n.lab-reader-bar{flex-wrap:wrap}\n.lab-reader-mini{order:3;flex:1 1 100%;min-width:0;overflow:visible;text-overflow:clip;white-space:normal;overflow-wrap:break-word;line-height:1.3;font-weight:700;color:var(--ink-primary);display:none}\n.lab-reader-mini.lab-mini-show{display:block}\n.lab-wing-covers{display:block}.lab-wing-cover{max-height:120px}.lab-wing-cover-pano{height:auto;max-height:none;object-fit:contain}\n.lab-wing-covers .lab-wing-cover{width:100%;object-fit:cover}\n.lab-wing-covers .lab-wing-cover-cap{font-size:11px;line-height:1.35}\n.lab-reader-bar .lab-mode-sub{flex:1 1 0;min-width:0;margin-left:auto}\n.lab-reader-bar .lab-mode-sub .lab-chip{flex:1 1 0;min-width:0;padding:8px 4px;font-size:12px;line-height:1.25;white-space:normal;overflow:visible;text-overflow:clip;min-height:44px}\n.lab-reader-bar .lab-crumb-back{padding:8px 10px;font-size:13px}\n.lab-chapter-row{display:flex;gap:8px;align-items:end;flex-wrap:wrap}\n.lab-fc-detail{padding-bottom:16px}\n\n/* Round 53 */\n.lab-part-badge{display:inline-block;padding:1px 8px;border:1px solid var(--border-hairline,#999);border-radius:999px;font-size:11px;font-weight:700;white-space:nowrap;vertical-align:1px}\n.lab-root button:focus-visible,.lab-root a:focus-visible,.lab-root select:focus-visible,.lab-root input:focus-visible,.lab-root textarea:focus-visible,.lab-root summary:focus-visible{outline:2px solid var(--accent-primary,#c9a227);outline-offset:-2px}\n.lab-crumb{top:var(--topbar-h,52px)}\n\n/* ===== Round 55 (Gemini video overlap audit) =====\n   H1 below the 52px sticky bar, height reserves against blank canvas,\n   NC credit below the tablet thumbnail never inside it, compact-row\n   titles wrap to two lines, reader bottom padding wins the cascade. */\nhtml{scroll-padding-top:64px}\n.lab-fc-reader-h{scroll-margin-top:168px}\n.lab-fc-list{min-height:240px}\n.lab-wing-cover{aspect-ratio:16/6;height:auto;max-height:120px}\n.lab-wing-covers .lab-wing-cover{aspect-ratio:auto;height:96px}\n.lab-shelf-cover{aspect-ratio:21/10}\n.lab-root-reader{padding-bottom:calc(96px + max(env(safe-area-inset-bottom,0px),var(--bottom-padding,0px)))}\n@media (max-width:820px){.lab-root-reader{padding-bottom:calc(96px + max(env(safe-area-inset-bottom,0px),var(--bottom-padding,0px)))}}\n.lab-compact-row{height:auto;min-height:56px;overflow:visible}\n.lab-compact-main b{white-space:normal;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}\n.lab-compact-meta{white-space:normal;display:-webkit-box;-webkit-line-clamp:1;-webkit-box-orient:vertical;overflow:hidden}\n.lab-tablet-fig{flex:0 0 96px;display:flex;flex-direction:column;gap:4px;min-width:0}\n.lab-tablet-fig .lab-tablet-slot{flex:none}\n.lab-tablet-fig-big{flex:1 1 100%}\n.lab-tablet-fig .lab-tp-nc{font-size:10px;line-height:1.3;overflow-wrap:anywhere;margin:0}\n.lab-tablet-fig .lab-tp-attr{font-size:10px;line-height:1.35;overflow-wrap:anywhere;color:var(--ink-secondary)}\n.lab-fc-shelf-card .lab-tp-nc{font-size:10.5px;line-height:1.3;overflow-wrap:anywhere}\n.lab-fc-shelf-card .lab-tp-attr{font-size:10.5px;line-height:1.35;overflow-wrap:anywhere}\n[data-fc-loading]{min-height:44px;display:flex;align-items:center}\n\n/* Round 56 */\n.lab-wing-jump{margin:0!important;padding:8px 0;display:flex;gap:6px;flex-wrap:nowrap;box-sizing:border-box;width:100%}\n.lab-wing-jump .lab-chip{flex:1 1 0;min-width:0;white-space:nowrap;min-height:44px;padding:8px 4px}\n.lab-reader-photo{margin:10px 0;max-height:none;overflow:visible}\n.lab-reader-photo img{width:100%;max-height:220px;object-fit:cover;display:block}\n.lab-reader-photo.expanded img{max-height:none;object-fit:contain}\n.lab-reader-photo figcaption{display:block;padding:6px 0;overflow-wrap:anywhere}\n.lab-fc-shelf-grid{align-items:stretch}\n.lab-fc-shelf-card{height:100%}\n.lab-shelf-cover{width:100%;height:110px;object-fit:cover;display:block}\n.lab-wing-cover{width:100%;max-height:180px;object-fit:cover;display:block}\n.lab-fc-reader{padding-bottom:calc(96px + max(env(safe-area-inset-bottom,0px),var(--bottom-padding,0px)))}\n.lab-compact-meta{overflow-wrap:anywhere}\n.lab-fc-chiprow{flex-wrap:nowrap;overflow-x:auto;scroll-snap-type:x proximity;scrollbar-width:none;-webkit-mask-image:linear-gradient(90deg,#000 92%,transparent);mask-image:linear-gradient(90deg,#000 92%,transparent)}\n.lab-honest-plate{min-height:120px;height:auto;max-height:none;overflow:visible;overflow-wrap:anywhere;padding:12px;border:1px dashed var(--border-hairline);border-radius:8px;background:var(--bg-subtle)}\n.lab-decipher-plate{margin:10px 0}\n.lab-decipher-plate img{width:100%;max-height:200px;object-fit:cover;display:block;border-radius:8px}\n.lab-decipher-plate figcaption{font-size:12px;padding:6px 0;overflow-wrap:anywhere}\n.lab-shelf-typo-mark{font-size:28px;font-family:Georgia,serif;min-height:56px;display:flex;align-items:center}\n.lab-motif-plate{min-height:110px;display:flex;align-items:center;justify-content:center;border:1px dashed var(--border-hairline);border-radius:8px;padding:10px;text-align:center}\n.lab-select{white-space:normal}\ninput[type=range]{accent-color:#6E4E1B}\n\n.lab-fc-shelf-grid>*:last-child:nth-child(odd){grid-column:1/-1}\n.lab-wing-covers img{object-fit:contain;max-height:150px;background:var(--bg-subtle)}\nimg[src$=\"cover-hammurabi.webp\"]{object-position:center 20%}\n.lab-fc-shelf-card{padding-bottom:14px}\n\n/* Round 58 */\n.lab-reader-bar{padding:4px 12px}\n.lab-reader-mini.lab-mini-show{display:block;order:3;flex:1 1 100%;font-size:13px;line-height:1.25}\n.lab-fc-ref{font-size:11px;overflow:visible}\n.lab-reader-photo img{object-fit:contain;background:var(--bg-subtle)}\n.lab-chapter-row .lab-field{flex:1 1 170px;min-width:0;margin:0}\n.lab-chapter-row .lab-btn{flex:1 1 130px}\n.lab-details.lab-covers-details{padding:2px 12px;margin:4px 0}\n.lab-details.lab-covers-details summary{min-height:44px}\n.lab-fc-filters summary{min-height:44px}\n.lab-details[data-fc-filters-compact]{padding:2px 12px;margin:4px 0}\n.lab-shelf-arrow{top:14px}\n.lab-motif-plate{min-height:84px;display:flex;align-items:center;justify-content:center;text-align:center}\n.lab-wing-cover{object-position:center 18%}\nhtml[data-theme=\"night\"] .lab-tp-img{background:#211D18;padding:8px}\n.lab-plate-mat{background:#211D18;padding:8px}\n[data-fc-shelf-banner],.lab-fc-reader h3{scroll-margin-top:120px}\n.lab-wing-jump .lab-chip{line-height:1.15;min-height:48px}\n.lab-wing-jump .lab-chip small{display:block;font-size:10px;font-weight:600}\n.lab-wing-jump .lab-chip{white-space:normal!important;font-size:12px;padding:6px 2px;height:auto}\n\n/* Round 59 */\n.lab-shelf-typo-mark{height:56px;min-height:56px;justify-content:center}\n.lab-wing-cover{object-fit:contain;background:var(--bg-subtle);aspect-ratio:auto;height:150px;max-height:150px}\n.lab-wing-cover-pano{height:auto;max-height:150px}\n.lab-shelf-cover{object-position:center 12%}\n.lab-details{padding:2px 12px;margin:4px 0}\n.lab-banner{padding:8px 10px;margin:6px 0}\n.lab-reader-photo{text-align:center}\n.lab-reader-photo img{width:auto;max-width:100%;max-height:300px;margin:0 auto;background:transparent}\n.lab-reader-photo.expanded img{width:100%;max-height:none}\n.lab-motif-plate{height:84px;min-height:84px;box-sizing:border-box}\n.lab-compact-badge{flex-basis:104px}\n.lab-fc-chiprow{flex-wrap:wrap;overflow:visible;-webkit-mask-image:none;mask-image:none}\n.lab-fc-shelf-card{padding-right:12px}\n.lab-coll-cap{display:block;font-size:12px;color:var(--ink3)}\n[data-decipher-tools-first]{display:grid;grid-template-columns:1fr 1fr;gap:6px}\n[data-decipher-tools-first] .lab-chip{min-height:44px;white-space:normal}\n.lab-stage{max-height:32dvh;background:var(--bg2,var(--bg-subtle))}\n.lab-head .lab-small{display:block}\n\n/* Round 60 */\n.lab-reader-bar{flex-wrap:nowrap}.lab-crumb-back{flex:1 1 auto;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;text-align:left;min-height:44px}.lab-reader-bar .lab-mode-sub{flex:0 0 auto}\n.lab-reader-mini{display:none!important}\n/*data-r60-lab-tabgap*/.lab-tabbar{margin-bottom:14px;box-shadow:none}.lab-sub{padding-top:6px}\n.lab-wing-cover{height:150px;max-height:150px;object-fit:contain;background:var(--bg-subtle)}.lab-wing-cover-pano{height:auto;max-height:150px}\n.lab-shelf-typo-mark{height:56px;min-height:56px;flex-direction:column;gap:2px;border:1px dashed var(--border-hairline);border-radius:8px;margin-bottom:8px;justify-content:center}\n.lab-shelf-typo-mark b{font-size:26px;line-height:1}.lab-shelf-typo-mark small{font-size:10.5px;letter-spacing:.04em;text-transform:uppercase;color:var(--ink-secondary)}\n.lab-fc-shelf-grid{align-items:start}\n.lab-fc-coll-photo img{height:150px;object-fit:contain;background:var(--bg-subtle);width:100%}\n.lab-motif-plate{height:auto;min-height:64px}\n.lab-wing-jump{background:var(--bg-canvas);box-shadow:0 6px 8px -6px rgba(0,0,0,.25)}\n.lab-banner[data-fc-shelf-banner]{display:flex;flex-wrap:wrap;gap:8px;align-items:flex-start}.lab-banner[data-fc-shelf-banner]>p{flex:1 1 210px;margin:0}.lab-banner[data-fc-shelf-banner] .lab-details{flex:1 1 100%;order:3;margin:0}.lab-banner .lab-chip{float:none;flex:none;margin:0;min-height:44px}/*data-r61-clear-shelf*/\n[data-fc-shelf-banner],.lab-fc-reader h3{scroll-margin-top:164px}\n.lab-chapter-row .lab-btn{flex:0 1 auto}\n.lab-reader-photo img{max-height:260px}\n.lab-chapter-row .lab-field span{text-wrap:balance}\n.lab-tp-capwrap summary{text-align:left}\n.lab-fc-reader-h{font-size:1.35rem;margin:6px 2px 8px}\n.lab-mode-sub.lab-seg{margin:4px 0 6px}\n.lab-details summary{min-height:44px;display:flex;align-items:center}\n.lab-seg{overflow:hidden}.lab-seg .lab-chip{border-radius:0;margin:0}\n.lab-compact-badge{flex-basis:88px}\nhtml{scroll-padding-bottom:96px}\n/*data-r60-fold-pad*/.lab-fc-shelf-card,.lab-compact-row,.lab-fc-card{scroll-margin-bottom:96px}\n\n/*data-r61-sticky-pad data-r61-nocover-compact data-r61-motifs data-r61-tall-cap*/\n.lab-wing-jump,.lab-reader-bar{box-shadow:none;border-bottom:1px solid var(--border-hairline)}\n#wing-1,#wing-2,#wing-3,[data-fc-shelf-banner]{scroll-margin-top:128px}\n.lab-fc-line,.lab-compact-row,.lab-fc-shelf-card{scroll-margin-bottom:110px}\n.lab-reader-bar{flex-wrap:nowrap!important;overflow-x:visible!important;padding:4px 12px}\n.lab-crumb-back{flex:0 0 auto;min-height:44px}\n.lab-reader-bar .lab-mode-sub{flex:1 1 auto;width:auto;margin:0}\n.lab-reader-bar .lab-chip[disabled]{opacity:.72;font-weight:600}\nhtml[data-theme=\"paper\"] .lab-tabbar,.lab-tabbar{box-shadow:none;border-bottom:1px solid var(--border-hairline)}\n/*data-r63-wing-cover*/.lab-wing-cover{height:132px;max-height:132px;object-fit:contain;object-position:center;background:var(--bg-subtle)}\n.lab-wing-cover-pano{object-fit:contain;height:auto;max-height:130px}\n/*data-r64-reader-column*/.lab-reader-head{display:grid;grid-template-columns:minmax(0,1fr) 124px;gap:10px;align-items:start}.lab-reader-head.no-photo{grid-template-columns:minmax(0,1fr)}.lab-reader-photo{float:none;width:100%;box-sizing:border-box;margin:0;background:var(--bg-subtle);border-radius:12px;padding:6px;text-align:center;cursor:pointer}.lab-reader-photo img{width:100%;height:170px;object-fit:contain!important;display:block}.lab-reader-photo.expanded{grid-column:1/-1;order:2}.lab-reader-photo.expanded img{height:auto;max-height:52dvh}.lab-reader-photo .lab-pill{display:inline-block;margin-top:6px;white-space:nowrap;font-size:11px}.lab-tp-capwrap{margin:2px 0 6px}.lab-tp-capwrap summary{min-height:44px;display:flex;align-items:center;font-size:13px}.lab-fc-title{margin:4px 0 2px}.lab-fc-translator{margin:2px 0;font-size:12.5px;line-height:1.4;color:var(--ink-secondary);overflow-wrap:anywhere}.lab-fc-en{text-wrap:pretty}.lab-fc-line{grid-template-columns:28px minmax(0,1fr)}\n.lab-compact-badge{flex-basis:88px;text-wrap:balance}\n.lab-compact-meta{-webkit-line-clamp:2}\n\n\n/*data-r62-sticky-slice data-r62-shelf-chrome data-r62-card-balance*/\n.lab-wing-jump{margin:0 -12px!important;padding:8px 12px;top:51px;width:calc(100% + 24px);background:var(--bg-canvas);box-shadow:0 -2px 0 var(--bg-canvas),0 6px 8px -6px rgba(0,0,0,.25)}\n.lab-fc-chiprow .lab-chip[aria-pressed=\"true\"]{background:var(--accent-primary);border-color:var(--accent-primary);color:var(--accent-on);font-weight:700}\n.lab-banner[data-fc-shelf-banner]{display:flex;flex-wrap:wrap;gap:6px 10px;align-items:center}\n.lab-banner[data-fc-shelf-banner]>p{flex:1 1 200px;margin:0}\n.lab-banner[data-fc-shelf-banner] .lab-details{flex:1 1 100%;order:3;margin:0}\n.lab-compact-badge span{display:block;white-space:nowrap}\n.lab-tp-capwrap summary{text-wrap:balance}\n.lab-fc-pager{margin-bottom:24px}\n.lab-motif-credit{display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden;font-size:10.5px;line-height:1.35;color:var(--ink-secondary)}\n.lab-fc-shelf-card>span:last-child{margin-top:auto}\n.wing-cap,.lab-motif-cap{display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden}\n@media (max-width:640px){.lab-stage-wrap{max-height:40dvh}.lab-stage{max-height:40dvh}}\n/*data-r63-texts-chrome*/.lab-fc-collections{display:grid;grid-template-columns:1fr 1fr;gap:8px}.lab-fc-coll-photo img{height:96px}.lab-wing-jump{margin:0!important;width:auto}.lab-fc-reader-h{margin:4px 2px 6px}@media(max-width:640px){.lab-stage-wrap{aspect-ratio:auto;max-height:38dvh}.lab-stage{position:static;max-height:38dvh}.lab-stage img{width:100%;max-height:34dvh;object-fit:contain}}\n\n/*data-r64-shelves*/.lab-wing-cover{height:88px;max-height:88px}\n.lab-motif-plate{height:110px;min-height:110px;box-sizing:border-box}\n.lab-fc-shelf-card{height:auto}\n.lab-search-clear{min-width:44px;min-height:44px;flex:none}\n.lab-search-row{display:flex;gap:6px;align-items:stretch}\n.lab-search-row .lab-field{flex:1 1 auto;min-width:0}\ninput[type=\"search\"]::-webkit-search-cancel-button{-webkit-appearance:none;appearance:none}\n.lab-compact-badge span{white-space:normal}\n.lab-reader-photo .lab-nc-pill{white-space:normal;text-align:center;max-width:100%;box-sizing:border-box}\n\n/* Regression fixes 29 Dec: verbatim text on first screen; pills never clip. */\n.lab-pill,.lab-chip{white-space:normal;overflow-wrap:break-word;word-break:normal;max-width:100%;box-sizing:border-box;text-align:left;flex:0 1 auto;min-width:min-content}\n.lab-pills{display:flex;flex-wrap:wrap;gap:6px;max-width:100%}\n.lab-reader-photo .lab-pill{white-space:normal;overflow-wrap:break-word;word-break:normal;max-width:100%;box-sizing:border-box}\n.lab-reader-photo{overflow:visible;max-height:none}\n/* 29 Dec blocker: Shared Motifs licence never ellipsis-truncated and\n   the NC pill always visible on the card (was 3-line clamped away). */\n.lab-motif-credit{display:block;-webkit-line-clamp:unset;overflow:visible;overflow-wrap:anywhere}\n.lab-motif-credit .lab-tp-nc{display:inline-block;margin:4px 0 0;white-space:normal;overflow-wrap:anywhere;max-width:100%;box-sizing:border-box}\n@media(max-width:640px){\n .lab-reader-head{grid-template-columns:minmax(0,1fr) 104px;gap:8px}\n .lab-reader-head.no-photo{grid-template-columns:minmax(0,1fr)}\n .lab-reader-photo img{height:104px;max-height:104px}\n .lab-reader-photo.expanded img{height:auto;max-height:52dvh}\n .lab-fc-badge,.lab-fc-translator{margin:2px 0}\n}\n\n/* overnight patch: Night Slate reader licence stays visible */\nhtml[data-theme=\"night\"] .lab-pill,html[data-theme=\"night\"] .lab-gtdn-licence,html[data-theme=\"night\"] .lab-fc-translator{color:#F0EDE6}\nhtml[data-theme=\"night\"] .lab-pill{background:rgba(240,237,230,.14);border:1px solid rgba(240,237,230,.55)}\n.lab-fc-layers{margin:6px 0;padding:8px 10px;border:1px dashed var(--bronze-dim,#b49b6d);border-radius:10px}\n\n/* 29 Dec self-audit: verbatim text on the first 390px screen for every\n   reader. Compact head (title + badge + exact photograph), one whole\n   licence line under it \u2014 text licence and photograph licence as\n   separate pills, never clipped \u2014 then the chapter row and the text.\n   Translator / five-layer metadata sit in About this edition. */\n.lab-reader-licences{display:flex;flex-wrap:wrap;gap:6px;margin:6px 0 2px}\n.lab-reader-licences .lab-pill{flex:1 1 150px;min-width:0;box-sizing:border-box;padding:5px 9px;border-radius:12px;font-size:11.5px;line-height:1.35;white-space:normal;overflow-wrap:anywhere}\nhtml[data-theme=\"night\"] .lab-reader-licences .lab-pill{color:#F0EDE6;background:rgba(240,237,230,.14);border:1px solid rgba(240,237,230,.55)}\n.lab-reader-catalogue{margin:2px 0}\n@media(max-width:640px){\n .lab-fc-reader{padding-top:6px;margin-top:4px}\n .lab-reader-head{grid-template-columns:minmax(0,1fr) 96px;gap:8px}\n .lab-reader-head.no-photo{grid-template-columns:minmax(0,1fr)}\n .lab-reader-photo{padding:4px}\n .lab-reader-photo img{height:88px;max-height:88px}\n .lab-reader-photo.expanded{grid-column:1/-1}\n .lab-reader-photo.expanded img{height:auto;max-height:52dvh}\n .lab-fc-title{font-size:1.08rem;line-height:1.25;margin:2px 0}\n .lab-fc-badge{font-size:12.5px;line-height:1.35;margin:2px 0}\n .lab-chapter-row{flex-wrap:nowrap;align-items:center;gap:6px;margin:6px 0 2px}\n .lab-chapter-row .lab-field{flex:1 1 auto;min-width:0;display:flex;align-items:center;gap:6px;margin:0}\n .lab-chapter-row .lab-field>span{flex:0 1 auto;margin:0;font-size:12.5px;line-height:1.25}\n .lab-chapter-row .lab-select{flex:1 1 auto;width:auto;min-width:0;min-height:44px}\n .lab-chapter-row .lab-btn{flex:0 0 auto;min-height:44px!important;padding:6px 10px}\n .lab-fc-detail .lab-fc-surface{margin-top:8px}\n .lab-fc-text{margin-top:2px}\n}\n";document.head.appendChild(s);})();
/* Atlas Ancient Visual Language & Writing Laboratory (Lab).
 * Drop-in module: AtlasLab.mount(el, {data, onOpenDossier, onOpenMap}).
 * Data = atlas-vlwl.json (Lab census subset; line readings 64 specimens / 128 lines + 90 tablet lines = 218 Reader lines).
 * Full Cuneiform Reader (20 Dec 2026, famous+all English pass):
 * main shard assets/data/atlas-cuneiform-full.json + search index
 * assets/data/atlas-reader-index.json fetched only on tap; Kanesh
 * beyond the first 400 and royal inscriptions sit in lazy
 * atlas-reader-*.json shards fetched only when a tablet is opened.
 * editorial direction 20 Dec 2026 supersedes prior ruling link-only: every
 * famous text reads here in full English — Gilgamesh/Enuma II-VII
 * public-domain (Thompson 1928/King 1902), Kumarbi/Ullikummi CC0
 * provisional, the rest original provisional AI-assisted English
 * labelled as such, never a scholarly edition. No NC edition English
 * is copied; NC transliteration/lineation (eBL/ETCSL/CUC) is NOT bundled:
 * LINK_ONLY external at the exact per-text source URL, badged
 * "LINK_ONLY \u00b7 External NC source (no full text bundled)";
 * original provisional English stays readable here, counts preserved.
 * Royal inscriptions CC BY-SA 3.0 conservative, attributed. Kanesh
 * complete CDLI English pool, automated labelled per tablet.
 * Rimanum AI-assisted English from CC0 gloss, labelled. ePSD2: project licence unchecked (ORACC default CC BY-SA 3.0 assumed conservatively, not CC0); AI-assisted English from gloss, labelled.
 * Sealed licence register computed from shard + index. Gaps are gap
 * lines, never invented; gloss is labelled gloss, never translation.
Reader update
 * (20 Dec 2026, editorial feedback: huge zoomed text, sticky overlaps, narrow
 * columns, buried reader, controls wall): reader is its own focused
 * view, English-first continuous text, Plain = English only by
 * default, Scholarly adds the sound/reading under each line,
 * famous texts are searchable cards at the top with deep links,
 * photograph collapsed, source below the text, no sticky reader
 * chrome, zoom capped, list auto-appends.
 * No invented signs/records/translations. Comparison: field-derived only,
 * VISUAL-unaudited by default, no numeric match value, no contact inference.
 * Undeciphered: translation/transliteration locked, reading labels disabled.
 * Drafts: in-memory first; browser storage only behind a write-read probe.
 * No fullscreen API.
 * editorial redesign: four workspaces Read | Transcribe |
 * Decipher | Archive, Plain (default) | Scholarly toggle. Read stage has
 * ZERO overlays by default; optional single active-line outline is
 * reading-order only, never glyph-aligned (no facsimile boxes sourced).
 * AI suggestions stay in their own labelled lane, never auto-inserted.
 * Undeciphered: sign-shape only, zero English, readings stripped at ingest.
 * AI Decipherment Research: hypothesis workspace only; a candidate reading
 * is never presented as accepted decipherment.
 * prior ruling professional pass: searchable/filterable specimen picker, drag-pan
 * stage with transform-aligned overlays and inverse-coordinate marking,
 * active-line and word-occurrence detail, Kanesh lines in a closed drawer,
 * autosaved drafts, custom-tablet drafts keyed to that tablet, version
 * snapshots + local draft files, repeated-sequence tool, evidence worksheet,
 * full catalogue-entry details, complete Paper theme.
 */
(function (global) {
  "use strict";
  var LABELS = ["Rock Art Atlas", "Symbol Dictionary", "Visual Comparison Engine",
    "Writing Systems", "Writing Materials + Tools", "Transcription Laboratory",
    "Undeciphered / Fragment Reconstruction", "Global Discovery Map",
    "AI Decipherment Research", "Tablet Discovery Catalogue", "Global Tablet Catalogue"];
  var SIMILARITY_CLASSES = ["VISUAL", "TECHNICAL", "CONTEXTUAL", "DOCUMENTED", "HYPOTHETICAL"];
  var CHAR_STATUSES = ["CLEARLY_VISIBLE", "PARTIALLY_VISIBLE", "DAMAGED", "MISSING",
    "UNCERTAIN", "RECONSTRUCTED", "DISPUTED", "UNDECIPHERED"];
  var UNDECIPHERED_STATUSES = ["CLEARLY_VISIBLE", "PARTIALLY_VISIBLE", "DAMAGED",
    "MISSING", "UNCERTAIN", "UNDECIPHERED"];
  var DISCLAIMER = "Visual resemblance only \u2014 independent invention / geometric " +
    "convergence is common; this does not imply cultural contact, migration or " +
    "shared origin. No similarity score is given.";
  var DRAFT_KEY = "atlas_lab_drafts_v1";
  var TRANSMISSION_TYPES = ["technological_development_from", "phylogenetic_or_ancestry_link"];

  function labAlt(m, r) {
    var s = String((m && m.caption) || (r && r.title) || "").replace(/\s+/g, " ").trim();
    if (s.length > 140) { s = s.slice(0, 139); var i = s.lastIndexOf(" "); if (i > 60) s = s.slice(0, i); s = s.replace(/[,;:]+$/, "") + "\u2026"; }
    return esc(s);
  }
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function media(r) { return (r && r.media) || []; }
  function inspectAttrs(o, title) {
    o = o || {};
    var lic = o.licence || o.licence_code || "";
    var pairs = [["data-inspect-title", title || o.title || o.work || ""],
      ["data-inspect-caption", o.caption || o.alt || ""],
      ["data-inspect-credit", o.attribution || o.credit_line || o.credit || ""],
      ["data-inspect-licence", lic],
      ["data-inspect-source", o.source_page_url || o.source_url || ""],
      ["data-inspect-hires", o.hires_url || ""],
      ["data-inspect-accession", o.accession || ""],
      ["data-inspect-museum", o.museum || o.holding_institution || ""]];
    return pairs.filter(function (x) { return x[1]; }).map(function (x) {
      return " " + x[0] + '="' + esc(x[1]) + '"';
    }).join("");
  }
  function tm(r) { return (r && r.text_metadata) || null; }
  function isUndec(r) { var t = tm(r); return !!t && t.decipherment_status === "undeciphered"; }
  function isDisputedLane(r) {
    return ["DISPUTED", "RETRACTED", "UNKNOWN"].indexOf(r.evidence_classification) >= 0;
  }
  function counts(data) {
    var m = data.memberships, recs = data.records;
    var tmIds = m.text_metadata;
    var scripts = {}, mediums = {};
    tmIds.forEach(function (id) {
      var t = tm(recs[id]); if (!t) return;
      scripts[t.script_system] = 1; mediums[t.medium] = 1;
    });
    return {
      rock: m.rock_core.length + m.rock_context.length,
      symbols: m.symbols_core.length + m.symbols_context.length,
      labUnion: m.lab_union.length,
      writingRecords: tmIds.length,
      scriptGroups: Object.keys(scripts).length,
      mediumFacets: Object.keys(mediums).length,
      materialsCore: m.materials_core.length,
      technology: m.technology.length,
      specimens: tmIds.filter(function (id) { return media(recs[id]).length; }).length,
      tierA: tmIds.filter(function (id) { var t = tm(recs[id]); return t && t.verified_translation; }).length,
      undeciphered: tmIds.filter(function (id) { return isUndec(recs[id]); }).length,
      partially: tmIds.filter(function (id) {
        var t = tm(recs[id]); return t && t.decipherment_status === "partially_deciphered";
      }).length,
      disputedSigns: m.disputed_signs.length,
      autoSpecimens: Object.keys(data.line_readings || {}).length,
      autoLines: Object.keys(data.line_readings || {}).reduce(function (n, id) {
        return n + ((data.line_readings[id].lines || []).length);
      }, 0),
      tabletLines: (data.tablet_lines || []).length,
      tabletTablets: Object.keys((data.tablet_lines || []).reduce(function (o, l) {
        o[l.p_number] = 1; return o; }, {})).length,
      labPins: m.lab_union.filter(function (id) { return recs[id].coordinates; }).length,
      textPins: tmIds.filter(function (id) { return recs[id].coordinates; }).length
    };
  }

  /* ---- Lab update: licence / provenance / pipeline / dashboard / discovery ---- */
  function licenceClass(code) {
    /* Exact match only. The old /PD|CC0|CC_BY/ regex wrongly matched
     * CC_BY_SA and CC_BY_NC_SA. */
    if (code === "PD" || code === "CC0") return "public-domain";
    if (code === "CC_BY") return "open-attribution";
    if (code === "CC_BY_SA") return "open-sharealike";
    if (code === "CC_BY_NC_SA") return "noncommercial-sharealike";
    return "unknown";
  }
  function licenceClassLabel(cls) {
    return { "public-domain": "Public domain (PD/CC0)",
      "open-attribution": "Open — attribution (CC BY)",
      "open-sharealike": "Open — share-alike (CC BY-SA)",
      "noncommercial-sharealike": "Noncommercial share-alike (CC BY-NC-SA) — not counted open",
      "unknown": "Licence unknown — treated as most restrictive" }[cls] || cls;
  }
  /* Queue "open" = PD/CC0/CC BY exact (public-domain + open-attribution).
   * Share-alike is open for the Discovery open-image filter, labelled as
   * such, but is not silently folded into this queue. NC never open. */
  function isOpenQueueLicence(code) {
    var c = licenceClass(code);
    return c === "public-domain" || c === "open-attribution";
  }
  function isOpenImageLicence(code) {
    var c = licenceClass(code);
    return c === "public-domain" || c === "open-attribution" || c === "open-sharealike";
  }
  function specimenIdsOf(data) {
    return data.memberships.text_metadata.filter(function (id) {
      return media(data.records[id]).length;
    });
  }
  function lineReadingsOf(data, id) {
    var r = data.records[id];
    if (!r || isUndec(r)) return null; /* undeciphered lock, even if sabotaged data carries lines */
    var a = (data.line_readings || {})[id];
    return (a && Array.isArray(a.lines) && a.lines.length) ? a : null;
  }
  function hasTranscriptionOrTransliteration(data, id) {
    var r = data.records[id], t = tm(r);
    if (!r || isUndec(r)) return false;
    if (t && t.transliteration) return true;
    var a = lineReadingsOf(data, id);
    return !!(a && a.lines.some(function (l) { return l.transcription || l.transliteration; }));
  }
  function tokenSourceField(line) {
    if (!line) return null;
    if (line.transcription) return "transcription";
    if (line.transliteration) return "transliteration";
    return null;
  }
  function tokenKindOf(line) {
    var f = tokenSourceField(line);
    return f === "transcription" ? "sign" : f === "transliteration" ? "word" : null;
  }
  function tokensOfLine(line) {
    var f = tokenSourceField(line);
    if (!f) return [];
    return String(line[f]).split(/\s+/).filter(function (x) { return x && x !== "/"; });
  }
  function editionOf(r) {
    var e = r && r.edition;
    if (!e || typeof e !== "object") return { status: "not_checked", confirmedUnedited: false,
      label: "Edition: not recorded in Atlas — not checked" };
    var confirmed = e.status === "none_found_after_check" && !!e.checked_by && !!e.checked_at && !!e.check_source;
    return { status: e.status || "not_checked", confirmedUnedited: confirmed,
      label: confirmed ? "Edition: none found after check by " + e.checked_by + " (" + e.checked_at + ", " + e.check_source + ")"
        : e.status === "published" ? "Edition: published" + (e.citation ? " — " + e.citation : "")
        : "Edition: not recorded in Atlas — not checked" };
  }
  function provenanceMode(data, id) {
    if (lineReadingsOf(data, id)) return "SCHOLARLY_REFERENCE_ALIGNED";
    return "ATLAS_RECORD_ONLY";
  }
  function provenanceLabel(mode) {
    return mode === "SCHOLARLY_REFERENCE_ALIGNED"
      ? "Provenance: SCHOLARLY_REFERENCE_ALIGNED (sourced edition lines, reading-order only)"
      : mode === "USER_HUMAN_STUDIO_DRAFT"
        ? "Provenance: LOCAL_WORKSHEET_DRAFT (stored in this browser only)"
        : "Provenance: ATLAS_RECORD_ONLY (no sourced line readings in Atlas)";
  }
  var PIPELINE_STATUSES = ["sourced", "partial", "lab_draft", "hypothesis", "locked",
    "not_in_atlas", "disputed", "not_applicable"];
  function pipelineOf(data, id, device) {
    device = device || {};
    var r = data.records[id] || {}, t = tm(r) || {}, undec = isUndec(r);
    var a = lineReadingsOf(data, id), lines = a ? a.lines : [];
    var meds = media(r), segs = device.segments || [];
    var edges = (data.relationships || []).filter(function (e) { return e.from === id || e.to === id; });
    var licClasses = meds.map(function (m) { return licenceClass(m.licence_code); });
    function st(stage, label, status, evidence, detail) {
      return { stage: stage, label: label, status: status, evidence: evidence, detail: detail || "" };
    }
    var out = [];
    out.push(st(1, "Identity & catalogue",
      t.catalogue_id && t.holding_institution ? "sourced" : (t.catalogue_id || t.holding_institution) ? "partial" : "not_in_atlas",
      "text_metadata.catalogue_id=" + (t.catalogue_id || "not recorded") +
        "; holding_institution=" + (t.holding_institution || "not recorded")));
    out.push(st(2, "Provenance & dating",
      isDisputedLane(r) ? "disputed" : r.dating && r.coordinates && r.coordinates.point_represents ? "sourced"
        : r.dating ? "partial" : "not_in_atlas",
      "dating=" + (r.dating || "not recorded") + "; coordinates.point_represents=" +
        (r.coordinates && r.coordinates.point_represents ? "recorded" : "not recorded") +
        "; evidence_classification=" + (r.evidence_classification || "not recorded")));
    out.push(st(3, "Imaging",
      meds.length && meds.every(function (m) { return m.licence_code && m.credit_line; }) ? "sourced"
        : meds.length ? "partial" : "not_in_atlas",
      meds.length + " image(s); licence_code+credit_line on " +
        meds.filter(function (m) { return m.licence_code && m.credit_line; }).length +
        "; hires_url on " + meds.filter(function (m) { return m.hires_url; }).length +
        "; width/height on " + meds.filter(function (m) { return m.width && m.height; }).length +
        ". Image licence is not text/edition rights."));
    var langUnknown = !t.language || /^unknown/i.test(t.language);
    out.push(st(4, "Script & language ID",
      t.script_system && !langUnknown ? "sourced" : t.script_system ? "partial" : "not_in_atlas",
      "script_system=" + (t.script_system || "not recorded") + "; language=" + (t.language || "not recorded")));
    out.push(st(5, "Decipherment status",
      undec ? "locked" : t.decipherment_status === "partially_deciphered" ? "partial"
        : t.decipherment_status ? "sourced" : "not_in_atlas",
      "text_metadata.decipherment_status=" + (t.decipherment_status || "not recorded") +
        (undec ? "; stages 7–9 locked" : "")));
    var sourcedTokens = lines.some(function (l) { return Array.isArray(l.tokens) && l.tokens.length; });
    var tokCount = lines.reduce(function (n, l) { return n + tokensOfLine(l).length; }, 0);
    out.push(st(6, "Segmentation / sign list",
      sourcedTokens ? "sourced" : segs.length ? "lab_draft" : "not_in_atlas",
      sourcedTokens ? "sourced line.tokens present"
        : segs.length ? segs.length + " draft sign mark(s) in this browser (LOCAL_WORKSHEET_DRAFT)"
        : "no sourced sign list in Atlas; " + tokCount +
          " edition token(s) in line readings are edition tokens, not a sign list"));
    out.push(st(7, "Transcription (signs)",
      undec ? "locked" : lines.some(function (l) { return l.transcription; }) ? "sourced"
        : device.draftTranscription ? "lab_draft" : "not_in_atlas",
      undec ? "undeciphered — locked, zero transcription shown"
        : lines.filter(function (l) { return l.transcription; }).length + " of " + lines.length +
          " sourced line(s) carry transcription"));
    out.push(st(8, "Transliteration",
      undec ? "locked" : (t.transliteration || lines.some(function (l) { return l.transliteration; })) ? "sourced"
        : device.draftTransliteration ? "lab_draft" : "not_in_atlas",
      undec ? "undeciphered — locked, zero transliteration shown"
        : "text_metadata.transliteration=" + (t.transliteration ? "present" : "not recorded") + "; " +
          lines.filter(function (l) { return l.transliteration; }).length + " of " + lines.length +
          " sourced line(s) carry transliteration"));
    out.push(st(9, "Translation (English)",
      undec ? "locked"
        : t.verified_translation && t.translator_citation && t.decipherment_status !== "partially_deciphered" ? "sourced"
        : (t.verified_translation || lines.some(function (l) { return l.english; })) ? "partial" : "not_in_atlas",
      undec ? "undeciphered — locked, zero English shown"
        : t.verified_translation ? "verified_translation present; translator_citation=" +
            (t.translator_citation ? "present" : "missing — withheld") +
            (t.decipherment_status === "partially_deciphered" ? "; partially deciphered, sourced portion only" : "")
        : lines.some(function (l) { return l.english; })
          ? "line English present without verified_translation in Atlas — partial, not English"
          : "no English and no line English in Atlas (absence in Atlas, not in the world)"));
    var apparatus = lines.some(function (l) { return (l.alternatives || []).length; }) ||
      (r.disputes || []).length || (r.uncertainties || []).length;
    out.push(st(10, "Apparatus & disputes",
      apparatus ? "sourced" : "not_in_atlas",
      "line alternatives on " + lines.filter(function (l) { return (l.alternatives || []).length; }).length +
        " line(s); disputes=" + (r.disputes || []).length + "; uncertainties=" + (r.uncertainties || []).length +
        (apparatus ? "" : "; none recorded in Atlas — not a claim no disputes exist")));
    out.push(st(11, "Context, comparison & reuse",
      edges.length ? "sourced" : meds.length ? "partial" : "not_in_atlas",
      edges.length + " Atlas relationship edge(s) touch this record; image licence class(es): " +
        (licClasses.length ? licClasses.join(", ") : "none") +
        (licClasses.indexOf("noncommercial-sharealike") >= 0
          ? "; noncommercial image present — excluded from every open count" : "") +
        (device.hypotheses ? "; " + device.hypotheses + " worksheet hypothesis(es) in this browser (HYPOTHESIS — not accepted)" : "")));
    return out;
  }
  function dashboardCounts(data) {
    var spec = specimenIdsOf(data), recs = data.records;
    var byStatus = { deciphered: 0, partially_deciphered: 0, undeciphered: 0 };
    var licenceMedia = {}, licenceSpecimensAny = {};
    var lineSpecimens = 0, lineEntries = 0, linesWithEnglish = 0, linesTranscription = 0,
      linesTransliteration = 0, lineStatus = {}, confidence = {}, tokens = 0, englishOnlyLines = 0;
    spec.forEach(function (id) {
      var r = recs[id], t = tm(r) || {};
      if (byStatus.hasOwnProperty(t.decipherment_status)) byStatus[t.decipherment_status]++;
      var seen = {};
      media(r).forEach(function (m) {
        licenceMedia[m.licence_code || "unknown"] = (licenceMedia[m.licence_code || "unknown"] || 0) + 1;
        seen[licenceClass(m.licence_code)] = 1;
      });
      Object.keys(seen).forEach(function (c) { licenceSpecimensAny[c] = (licenceSpecimensAny[c] || 0) + 1; });
      var a = lineReadingsOf(data, id);
      if (a) { lineSpecimens++; a.lines.forEach(function (l) {
        lineEntries++; if (l.english) linesWithEnglish++;
        if (l.transcription) linesTranscription++;
        if (l.transliteration) linesTransliteration++;
        if (!tokenSourceField(l)) englishOnlyLines++;
        tokens += tokensOfLine(l).length;
        lineStatus[l.status || "not_recorded"] = (lineStatus[l.status || "not_recorded"] || 0) + 1;
        confidence[l.confidence || "not_recorded"] = (confidence[l.confidence || "not_recorded"] || 0) + 1;
      }); }
    });
    var readable = spec.filter(function (id) { return !isUndec(recs[id]); });
    var tablet = spec.filter(function (id) { return /tablet/i.test((tm(recs[id]) || {}).medium || ""); });
    var tabletByStatus = { deciphered: 0, partially_deciphered: 0, undeciphered: 0 };
    tablet.forEach(function (id) { var st = (tm(recs[id]) || {}).decipherment_status;
      if (tabletByStatus.hasOwnProperty(st)) tabletByStatus[st]++; });
    var base = counts(data);
    return {
      specimens: spec.length, byStatus: byStatus,
      verifiedEnglish: spec.filter(function (id) { return !isUndec(recs[id]) && (tm(recs[id]) || {}).verified_translation; }).length,
      lineSpecimens: lineSpecimens, lineEntries: lineEntries, linesWithEnglish: linesWithEnglish,
      tabletLines: (data.tablet_lines || []).length,
      tabletTablets: Object.keys((data.tablet_lines || []).reduce(function (o, l) { o[l.p_number] = 1; return o; }, {})).length,
      linesTranscription: linesTranscription, linesTransliteration: linesTransliteration,
      lineStatus: lineStatus, confidence: confidence, tokens: tokens, englishOnlyLines: englishOnlyLines,
      noVerifiedEnglishAll: spec.filter(function (id) { return !(tm(recs[id]) || {}).verified_translation; }).length,
      noVerifiedEnglishQueue: readable.filter(function (id) { return !(tm(recs[id]) || {}).verified_translation; }).length,
      openQueue: readable.filter(function (id) { return !(tm(recs[id]) || {}).verified_translation &&
        media(recs[id]).some(function (m) { return isOpenQueueLicence(m.licence_code); }); }).length,
      readable: readable.length,
      strictUntranscribed: readable.filter(function (id) { return !hasTranscriptionOrTransliteration(data, id); }).length,
      tmTransliteration: spec.filter(function (id) { return (tm(recs[id]) || {}).transliteration; }).length,
      catalogueId: spec.filter(function (id) { return (tm(recs[id]) || {}).catalogue_id; }).length,
      missingCatalogue: spec.filter(function (id) { return !(tm(recs[id]) || {}).catalogue_id; }).length,
      coordinates: spec.filter(function (id) { return recs[id].coordinates; }).length,
      mediaItems: spec.reduce(function (n, id) { return n + media(recs[id]).length; }, 0),
      hiresMedia: spec.reduce(function (n, id) { return n + media(recs[id]).filter(function (m) { return m.hires_url; }).length; }, 0),
      licenceMedia: licenceMedia, licenceSpecimensAny: licenceSpecimensAny,
      openImageSpecimens: spec.filter(function (id) { return media(recs[id]).some(function (m) { return isOpenImageLicence(m.licence_code); }); }).length,
      tabletLike: tablet.length, tabletByStatus: tabletByStatus,
      tabletVerifiedEnglish: tablet.filter(function (id) { return (tm(recs[id]) || {}).verified_translation; }).length,
      tabletLineReadings: tablet.filter(function (id) { return !!lineReadingsOf(data, id); }).length,
      confirmedUnedited: spec.filter(function (id) { return editionOf(recs[id]).confirmedUnedited; }).length,
      offlinePipelineMeasured: 0,
      relationships: (data.relationships || []).length,
      relTouchingSpecimens: (data.relationships || []).filter(function (e) {
        return spec.indexOf(e.from) >= 0 || spec.indexOf(e.to) >= 0; }).length,
      scriptGroups: base.scriptGroups, mediumFacets: base.mediumFacets,
      disputedSigns: base.disputedSigns, rock: base.rock, symbols: base.symbols,
      labUnion: base.labUnion, writingRecords: base.writingRecords,
      labPins: base.labPins, textPins: base.textPins
    };
  }
  function discoveryPool(data, opts) {
    opts = opts || {};
    var scope = opts.scope || "tablet", filter = opts.filter || "all",
      q = String(opts.query || "").trim().toLowerCase();
    return specimenIdsOf(data).filter(function (id) {
      var r = data.records[id], t = tm(r) || {};
      if (scope === "tablet" && !/tablet/i.test(t.medium || "")) return false;
      if (filter === "no_english" && (isUndec(r) || t.verified_translation)) return false;
      if (filter === "untranscribed" && (isUndec(r) || hasTranscriptionOrTransliteration(data, id))) return false;
      if (filter === "undeciphered" && !isUndec(r)) return false;
      if (filter === "partial" && t.decipherment_status !== "partially_deciphered") return false;
      if (filter === "open_image" && !media(r).some(function (m) { return isOpenImageLicence(m.licence_code); })) return false;
      if (filter === "unedited" && !editionOf(r).confirmedUnedited) return false;
      if (q) {
        var hay = (r.title + " " + (r.alternate_names || []).join(" ") + " " + (t.script_system || "") +
          " " + (t.language || "") + " " + (t.medium || "") + " " + (t.catalogue_id || "") +
          " " + (t.holding_institution || "")).toLowerCase();
        if (hay.indexOf(q) < 0) return false;
      }
      return true;
    }).sort(function (x, y) { return data.records[x].title.localeCompare(data.records[y].title); });
  }
  /* Spec 2 measured baseline — historical measurement, verbatim figures.
   * Not a benchmark; no image recognition was run. */
  var BASELINE = {
    specimens: ["enuma-elish", "code-of-hammurabi", "sumerian-king-list"],
    lineEntries: 6, scoredSignTokens: 81,
    top1: "1/81", top1Pct: "1.2%", wilson95: "0.2%–6.7%",
    top5: "2/81", top5Pct: "2.5%", majority: "1/81",
    oov: "69/81", oovPct: "85.2%", context: "9/74", contextPct: "12.2%",
    wordTop1: "0/30", split: "leave-one-specimen-out (LOSO), each specimen held out exactly once",
    random_seed: null, negativeControl: "NOT_RUN",
    inputHashes: { "atlas-vlwl.json": "f682f4cadc46f86b5085a65d6fc2e726e06a4e83e97a4a00f77c8520ad6544c2",
      "line_data.json": "8735d0204a95ddd8a64e9e11e9b75074e9f6f8a895fc1aca3d20f281b921cdf4" },
    notRun: ["line_segmentation_f1", "sign_detection_f1", "sign_error_rate_ser",
      "determinative_recovery_f1", "reading_disambiguation_top1_top5"]
  };
  function baselineCardHtml() {
    var b = BASELINE;
    return '<div class="lab-layer lab-baseline"><h3>Cuneiform measured baseline — not a benchmark</h3>' +
      '<p><b>Measured baseline — not a benchmark, no image recognition, teacher-forced ' +
      'next-token prediction on editors\u2019 transliteration.</b> This measures how little ' +
      'aligned data Atlas holds (vocabulary/encoding mismatch), not transcription or decipherment ability.</p>' +
      '<div class="lab-kv"><b>Specimens:</b> 3 primary specimens (' + b.specimens.join(", ") +
      '), 6 line entries, 81 scored sign tokens. Two are composites and one is a stele excerpt — ' +
      'not single tablets, so no whole-tablet split is claimed.</div>' +
      '<div class="lab-kv"><b>Split:</b> ' + esc(b.split) + '; deterministic, random_seed: null (no seed invented).</div>' +
      '<div class="lab-kv"><b>Bigram next-token top-1:</b> 1/81 = 1.2% (Wilson 95% CI 0.2%–6.7%)</div>' +
      '<div class="lab-kv"><b>Top-5:</b> 2/81 = 2.5% · <b>Unigram majority:</b> 1/81</div>' +
      '<div class="lab-kv"><b>Out-of-vocabulary:</b> 69/81 = 85.2% · <b>Context coverage:</b> 9/74 = 12.2% · ' +
      '<b>Word-token top-1:</b> 0/30</div>' +
      '<div class="lab-kv"><b>Negative control (shuffled):</b> NOT_RUN — gate status PARTIAL, not PASS.</div>' +
      '<div class="lab-kv"><b>Not measured (NOT_RUN):</b> ' + b.notRun.join(", ") +
      '. The top-1/top-5 above is next-token prediction given the true previous token, ' +
      'not reading disambiguation, and is not renamed as such.</div>' +
      '<p class="lab-small">Manifest input hashes as measured: atlas-vlwl.json f682f4ca… ' +
      '(full sha256 ' + b.inputHashes["atlas-vlwl.json"] + '); line_data.json 8735d020… ' +
      '(full sha256 ' + b.inputHashes["line_data.json"] + '). ' +
      'OFFLINE_PIPELINE_MEASURED specimens in Atlas: 0 — no image model has run on Atlas specimens. ' +
      'The external MaiCuBeDa sign-crop baseline below is separate and is not tablet OCR.</p></div>';
  }
  /* OCR-C measured baseline v2 (19 Dec 2026): isolated sign-crop classification
   * on licence-cleared MaiCuBeDa Hilprecht. NOT whole-tablet OCR. */
  function ocrCardHtml() {
    return '<div class="lab-layer lab-baseline"><h3>Cuneiform sign-crop classification — measured baseline</h3>' +
      '<div class="lab-pills"><span class="lab-pill">MEASURED BASELINE — NOT TABLET OCR</span></div>' +
      '<p><b>Isolated sign-crop classification on MaiCuBeDa Hilprecht (licence stated CC BY-SA 4.0 (as recorded)): ' +
      'top-1 42.9% (385/898 held-out signs, whole-tablet split, same test set as v1 24.7%), ensemble top-5 64.1%, majority baseline 3.5%. ' +
      'This is NOT whole-tablet OCR: no sign detection, segmentation or line reading is measured.</b></p>' +
      '<div class="lab-kv"><b>Top-1 (ensemble):</b> 385/898 = 42.9% (Wilson 95% CI 39.7–46.1%) · <b>ensemble top-5:</b> 64.1% · ' +
      '<b>majority baseline:</b> 3.5% · <b>reading via predicted sign:</b> 37.3% · <b>class coverage:</b> 97.9% · ' +
      '<b>ablation:</b> 1NN 36.5% · 5NN weighted 40.8% · centroid 38.1% (multi-scale HOG v2)</div>' +
      '<div class="lab-kv"><b>Split:</b> train 5,983 crops (414 tablets, 364 classes) / test 898 (82 tablets), whole-tablet CDLI P-number split, zero tablet overlap, test sample identical to v1; ' +
      'results sha256 55feec4ca0ea6000000d5d087ddc13779a0bd8c1fcc525dad6b116a95e698ab3. Gain vs v1 confounds larger train (2,394 to 5,983) with feature/classifier change; v1-feature ablation on enlarged train not run.</div>' +
      '<div class="lab-kv"><b>Dataset:</b> MaiCuBeDa Hilprecht — Mara &amp; Homburg 2023, CC BY-SA 4.0, doi:10.11588/DATA/QSNIQ2. ' +
      'No sign images are bundled in this app.</div>' +
      '<div class="lab-kv"><b>Licence register:</b> MaiCuBeDa CC BY-SA 4.0 (commercial use allowed, share-alike); ' +
      'eBL annotated sign crops CC BY-NC 4.0 (commercial_use: false, segregated, not downloaded for this baseline); ' +
      'CDLI photographs/line art under CDLI terms, per-image licence required, LINK_ONLY; ' +
      'SumTablets_Photos rejected (declared Apache-2.0 over CDLI-sourced images, upstream rights not cleared).</div>' +
      '<p class="lab-small"><b>Honest limits:</b> isolated pre-segmented sign crops from 3D renderings, not photographs ' +
      'and not whole-tablet OCR — no detection, segmentation or line ordering is measured. Sign-name accuracy is not ' +
      'transliteration accuracy; the reading score maps the predicted sign to its majority train reading. Corpus skew: ' +
      'Ur III administrative material dominates; per-period samples outside Ur III are small. A CNN/transformer would be ' +
      'expected to beat this HOG ensemble baseline substantially; this is a lawful-data harness baseline, not a state-of-art claim. ' +
      'Next lawful upgrade: CNN on full MaiCuBeDa+HT (both CC BY-SA 4.0); any eBL NonCommercial sample stays segregated.</p></div>';
  }
  function haversineKm(a, b) {
    var R = 6371, dLa = (b.latitude - a.latitude) * Math.PI / 180;
    var dLo = (b.longitude - a.longitude) * Math.PI / 180;
    var la1 = a.latitude * Math.PI / 180, la2 = b.latitude * Math.PI / 180;
    var h = Math.sin(dLa / 2) * Math.sin(dLa / 2) +
      Math.cos(la1) * Math.cos(la2) * Math.sin(dLo / 2) * Math.sin(dLo / 2);
    return Math.round(2 * R * Math.asin(Math.sqrt(h)));
  }
  /* Field-derived comparison. Never assigns DOCUMENTED unless an existing
   * Atlas relationship edge of a transmission type supports it. */
  function compareRecords(data, idA, idB) {
    var a = data.records[idA], b = data.records[idB];
    if (!a || !b) return null;
    var shared = [], divergent = [];
    function field(label, va, vb) {
      if (va == null && vb == null) return;
      if (va != null && va === vb) shared.push(label + ": " + va);
      else divergent.push(label + ": " + (va || "not recorded") + "  vs  " + (vb || "not recorded"));
    }
    field("Collection", a.collection, b.collection);
    field("Evidence classification", a.evidence_classification, b.evidence_classification);
    field("Dating (as stored, not parsed)", a.dating, b.dating);
    var ta = tm(a), tb = tm(b);
    field("Script system", ta && ta.script_system, tb && tb.script_system);
    field("Language", ta && ta.language, tb && tb.language);
    field("Medium", ta && ta.medium, tb && tb.medium);
    field("Decipherment status", ta && ta.decipherment_status, tb && tb.decipherment_status);
    var matA = a.materials || [], matB = b.materials || [];
    var overlap = matA.filter(function (x) { return matB.indexOf(x) >= 0; });
    if (overlap.length) shared.push("Materials overlap: " + overlap.join(", "));
    else divergent.push("Materials: " + (matA.join(", ") || "not recorded") +
      "  vs  " + (matB.join(", ") || "not recorded"));
    if (a.coordinates && b.coordinates) {
      divergent.push("Record-coordinate distance: about " +
        haversineKm(a.coordinates, b.coordinates) + " km (record pins, not claimed findspots)");
    } else {
      divergent.push("Geography: " + (a.coordinates ? "pinned" : "unlocated") +
        "  vs  " + (b.coordinates ? "pinned" : "unlocated"));
    }
    var edges = (data.relationships || []).filter(function (e) {
      return (e.from === idA && e.to === idB) || (e.from === idB && e.to === idA);
    });
    var transmission = edges.filter(function (e) {
      return TRANSMISSION_TYPES.indexOf(e.relationship_type) >= 0;
    });
    return {
      a: idA, b: idB, shared: shared, divergent: divergent, edges: edges,
      similarity_class: transmission.length ? "DOCUMENTED" : "VISUAL",
      audited: transmission.length > 0,
      disclaimer: DISCLAIMER
    };
  }
  /* Draft-file builder: undeciphered specimens include no translation, no
   * transliteration and no user reading labels. */
  function buildExport(data, specimenId, segments) {
    var r = data.records[specimenId], t = tm(r), undec = isUndec(r);
    var segs = (segments || []).map(function (s, i) {
      var allowed = undec ? UNDECIPHERED_STATUSES : CHAR_STATUSES;
      return {
        index: i + 1, bbox_norm: s.bbox_norm,
        coordinate_space: "stage_box_normalised",
        status: allowed.indexOf(s.status) >= 0 ? s.status : "UNDECIPHERED",
        sign_label: undec ? null : (s.label || null),
        sign_note: s.note || null
      };
    });
    return {
      kind: "atlas_lab_lab_draft",
      header: "Local working draft \u2014 not a checked Atlas edition.",
      record_id: specimenId, title: r.title,
      evidence_classification: r.evidence_classification,
      decipherment_status: t ? t.decipherment_status : null,
      script_system: t ? t.script_system : null,
      catalogue_id: t ? (t.catalogue_id || null) : null,
      holding_institution: t ? (t.holding_institution || null) : null,
      transliteration: null,
      verified_translation: undec ? null : (t ? (t.verified_translation || null) : null),
      translation_locked: undec,
      segments: segs,
      line_readings_ref: undec ? { locked: true, line_count: 0 }
        : { line_count: ((data.line_readings || {})[specimenId] || { lines: [] }).lines.length,
            alignment: "reading_order_only_no_facsimile_bbox" },
      evidence_pipeline: pipelineOf(data, specimenId, { segments: segments || [] }),
      provenance_mode: provenanceMode(data, specimenId),
      offline_pipeline_measured: false,
      edition: editionOf(r),
      image_licence_classes: media(r).map(function (m) {
        return { licence_code: m.licence_code || null, licence_class: licenceClass(m.licence_code) };
      }),
      disclaimer: DISCLAIMER,
      provenance: "Seed " + data.meta.seed + " sha256 " + data.meta.seed_sha256
    };
  }
  function exportMarkdown(exp) {
    var lines = ["# " + exp.title + " \u2014 Lab working draft", "",
      exp.header, "", "- Record: " + exp.record_id,
      "- Evidence classification: " + exp.evidence_classification,
      "- Decipherment status: " + (exp.decipherment_status || "not recorded"),
      "- Script system: " + (exp.script_system || "not recorded"),
      "- Catalogue: " + (exp.catalogue_id || "not recorded"),
      "- Holding institution: " + (exp.holding_institution || "not recorded"), "",
      "## Transcription (draft sign marks)"];
    if (!exp.segments.length) lines.push("No draft sign marks yet.");
    exp.segments.forEach(function (s) {
      lines.push("- Segment " + s.index + " [" + s.status + "] bbox " +
        s.bbox_norm.map(function (n) { return n.toFixed(3); }).join(", ") +
        ((s.sign_label||s.user_label) ? " draft label: " + (s.sign_label||s.user_label) : "") +
        ((s.sign_note||s.user_note) ? " draft note: " + (s.sign_note||s.user_note) : ""));
    });
    lines.push("", "## Transliteration",
      exp.translation_locked ? "Locked \u2014 undeciphered." : "Not in Atlas seed; none supplied.",
      "", "## Checked translation (basis stated in the item)",
      exp.verified_translation || (exp.translation_locked
        ? "Locked \u2014 undeciphered. No translation exists in this draft file."
        : "No quoted translation excerpt in Atlas seed for this record."),
      "", "## Evidence pipeline — 11 checks (derived, statuses travel with this draft file)");
    (exp.evidence_pipeline || []).forEach(function (p) {
      lines.push("- " + p.stage + ". " + p.label + " [" + p.status + "] " + p.evidence);
    });
    lines.push("", "Provenance mode: " + (exp.provenance_mode || "not recorded") +
      "; OFFLINE_PIPELINE_MEASURED: no.", "", exp.disclaimer, "", exp.provenance);
    return lines.join("\n");
  }
  /* Storage: probed write-read; any failure falls back to memory only. */
  function probeStorage() {
    try {
      var store = global.localStorage;
      if (!store) return null;
      var k = "__atlas_lab_probe__";
      store.setItem(k, "1");
      var ok = store.getItem(k) === "1";
      store.removeItem(k);
      return ok ? store : null;
    } catch (e) { return null; }
  }
  function guardedDownload(filename, text, mime) {
    try {
      if (typeof Blob === "undefined" || !global.URL ||
          typeof global.URL.createObjectURL !== "function") return false;
      var url = global.URL.createObjectURL(new Blob([text], { type: mime }));
      var a = document.createElement("a");
      a.href = url; a.download = filename;
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(function () { try { global.URL.revokeObjectURL(url); } catch (e) {} }, 4000);
      return true;
    } catch (e) { return false; }
  }
  function guardedCopy(text, done) {
    try {
      if (global.navigator && global.navigator.clipboard &&
          typeof global.navigator.clipboard.writeText === "function") {
        global.navigator.clipboard.writeText(text).then(
          function () { done(true); }, function () { done(false); });
        return;
      }
    } catch (e) { /* fall through */ }
    done(false);
  }

  /* ---- editorial: 4-workspace Plain|Scholarly Lab ---- */
  var LAB_TABS = ["read", "transcribe", "decipher", "archive"];
  var LAB_TAB_LABELS = { read: "Read", transcribe: "Transcribe",
    decipher: "Decipher", archive: "Archive" };
  var LAB_BOXES_DEFAULT = "off";
  var MODE_KEY = "atlas_lab_mode_v1";
  var GLOSSARY = [
    ["Transcription", "Copying the signs themselves, sign by sign, exactly as they appear — including damage. It records what is there, not what it means."],
    ["Transliteration", "Writing the sounds of a deciphered text in our alphabet, sign by sign (for example e-nu-ma). Only possible once a script can be read."],
    ["Translation", "Turning the understood words into English. A separate step from transcription — never guess it for an undeciphered script."],
    ["Determinative", "In cuneiform, a silent sign placed before or after a word to show its class — a god, a place, a material. It is not pronounced."],
    ["Logogram", "A sign standing for a whole word rather than a sound. Cuneiform mixes logograms with sound signs in the same line."],
    ["Decipherment", "Recovering the language and readings of an unknown or unread writing system."],
    ["Epigraphy", "Studying inscriptions on their physical surface — clay, stone, bronze or papyrus — including layout, damage and exact sign forms."],
    ["Palaeography", "How handwriting, wedge shapes and sign styles change across periods, regions and individual scribes."],
    ["Philology", "Reconstructing grammar, vocabulary and historical meaning from texts that survive."],
    ["Assyriology", "The specialist study of Mesopotamian languages (Sumerian, Akkadian, Elamite), cuneiform tablets and Near Eastern archives."],
    ["Cryptanalysis", "Mathematical and statistical methods — sign frequency, patterns, neighbours — used to find hidden structure in unread scripts."],
    ["Grammatology", "The comparative study of writing systems themselves: how signs encode speech and how they evolve."]
  ];
  var PLAIN_LABELS = {
    CLEARLY_VISIBLE: "Clear", PARTIALLY_VISIBLE: "Faint / partial",
    DAMAGED: "Damaged", MISSING: "Missing", UNCERTAIN: "Uncertain",
    RECONSTRUCTED: "Scholarly reconstruction", DISPUTED: "Disputed reading",
    UNDECIPHERED: "Undeciphered",
    ESTABLISHED: "Established", STRONGLY_SUPPORTED: "Strongly supported",
    PROVISIONAL: "Provisional", HYPOTHESIS: "Hypothesis", UNKNOWN: "Unknown",
    RETRACTED: "Retracted", SUPERSEDED: "Superseded",
    deciphered: "Deciphered — can be read",
    partially_deciphered: "Partly deciphered",
    undeciphered: "Undeciphered — cannot be read yet",
    VISUAL: "Looks similar — not audited",
    TECHNICAL: "Made the same way — not assessed here",
    CONTEXTUAL: "Same setting — not assessed here",
    DOCUMENTED: "Documented link in the Atlas",
    HYPOTHETICAL: "Hypothetical — not assessed here",
    sourced: "Sourced", partial: "Partly sourced", lab_draft: "Local draft",
    hypothesis: "Hypothesis", locked: "Locked", not_in_atlas: "Not in the Atlas",
    disputed: "Disputed", not_applicable: "Not applicable",
    image_status_unknown: "Image status unknown",
    sources_checked_cdli_only: "Sources checked: CDLI only so far",
    completeness_not_assessed: "Completeness not assessed",
    check_oracc_ebl_for_transcription: "Check ORACC / eBL for a transcription",
    translation_completeness_not_assessed: "Translation completeness not assessed",
    edition_line_aligned: "Matched to a published edition, line by line",
    high: "High confidence", medium: "Medium confidence", low: "Low confidence"
  };
  function humanise(code) {
    var s = String(code == null ? "" : code).replace(/_/g, " ").trim();
    if (!s) return "Not recorded";
    if (s === s.toUpperCase() && /[A-Z]/.test(s)) s = s.toLowerCase();
    return s.charAt(0).toUpperCase() + s.slice(1);
  }
  /* Single plain-label path: every stored code shown in Plain mode goes
   * through here, so raw internal strings cannot leak into the DOM. */
  function plainLabel(code) {
    return PLAIN_LABELS[code] || humanise(code);
  }
  var GTDN_LABELS = { A: "CATALOGUED", B: "IMAGE AVAILABLE",
    C: "NO TRANSCRIPTION FOUND IN SOURCES CHECKED", D: "PARTIALLY TRANSCRIBED",
    E: "TRANSCRIBED", F: "TRANSLATED", G: "UNDECIPHERED SCRIPT",
    H: "DAMAGED OR INCOMPLETE", I: "RESEARCH REQUIRED" };
  var TRACK_B = [
    ["proto-elamite-script", "Proto-Elamite"],
    ["indus-script-decipherment-claims", "Indus script"],
    ["linear-a-script", "Linear A"],
    ["phaistos-disc", "Phaistos Disc"],
    ["byblos-syllabary", "Byblos syllabary"],
    ["rongorongo-tablets-rapa-nui", "Rongorongo"]
  ];

  function mount(el, opts) {
    opts = opts || {};
    var data = opts.data;
    var C = counts(data);
    var storage = probeStorage();
    var state = {
      section: 0, query: "", detailId: null, toast: "",
      tab: "read", plain: true, glossary: false, evidenceOpen: false, controlsOpen: false,
      resumedDraft: false, draftSavedAt: "", draftSaveFailed: false, plateSyncNote: "",
      readSheet: "translation", boxes: LAB_BOXES_DEFAULT, activeLine: 0,
      step: 1, archiveView: "catalogue", decipherTool: "queue",
      queueShown: 12, metShown: 6, catalogueShown: 24, catalogueLabel: "all",
      catalogueQuery: "", discoveryFilter: "all", discoveryShown: 12,
      freqMode: "empty", zipfSource: "locked", contextToken: "", tokenQuery: "", tokenShown: 0,
      notebookId: "", notebookText: "", scriptSel: "proto-elamite-script",
      pickQuery: "", pickFilter: "all", tokenSel: "", markMode: "mark",
      queueQuery: "", archiveShown: 24, archiveQuery: "", seqSource: "mine",
      nbFor: "", nbAgainst: "", nbTest: "", nbConfidence: "low",
      customStage: null, compareNote: "",
      rockLane: "all", symCollection: "all", symClass: "all",
      writingStatus: "all", writingQuery: "",
      materialFacet: null, materialQuery: "", showTech: false,
      compareA: "", compareB: "",
      specimenId: "", mediaIdx: 0, useHires: false,
      scale: 1, rotate: 0, tx: 0, ty: 0,
      brightness: 100, contrast: 100, invert: false, grayscale: false,
      annotate: false, segments: {}, selectedSeg: -1, work: {}, queue: "all",
      mapSection: "all", mapStatus: "all", mapClass: "all",
      mode: null, autoSel: -1, autoToken: -1, autoInView: -1,
      autoFollow: true, panelScrollAt: 0,
      researchFilter: "undeciphered", researchQuery: "", researchId: "",
      research: {},
      researchDraft: { title: "", reading: "", evidenceFor: "", evidenceAgainst: "",
        confidence: "low", author: "mine", joinType: "none", joinWith: "" },
      readerHoverLine: -1, readerHoverToken: -1, readerHoverSeg: -1,
      discoveryScope: "tablet", discoveryQuery: "",
      discoveryOpenId: "",
      gtdn: null, gtdnLoading: false, gtdnError: "", gtdnView: "catalogue",
      gtdnQuery: "", gtdnLabels: [], gtdnMode: "any", gtdnOpenId: "", gtdnShown: 24,
      fcData: null, fcLoading: false, fcError: "", fcQuery: "",
      fcIndex: null, fcIndexError: "", fcStubs: [], fcLazy: {},
      fcShardLoading: "", fcOpenError: "", fcFilterKey: "", fcFilterCache: null,
      fcColl: "all", fcPage: 0, fcWing: "wing-1", fcOpen: "", fcMode: false,
      fcEnglishOnly: false, fcSort: "literary", fcSound: null,
      fcFont: 19, fcJump: "", fcJumpLine: -1, fcWindow: 400,
      intent: opts.intent === "reader" ? "reader" : "lab",
      fcListScroll: 0, fcLastOpen: "", fcHighlight: ''
    };
    if (state.intent === "reader") { state.plain = true; state.fcMode = true; state.fcSound = false; }
    if (storage) {
      try {
        var savedMode = storage.getItem(MODE_KEY);
        if (savedMode === "scholarly" && state.intent !== "reader") state.plain = false;
        var saved = storage.getItem(DRAFT_KEY);
        if (saved) { var sv = JSON.parse(saved) || {}; if (sv.segments) { state.segments = sv.segments; state.work = sv.work || {}; state.research = sv.research || {}; } else state.segments = sv;
          /* 4-step Transcribe resume: validated, never trusted blindly. */
          try { var rs = sv && sv.resume;
            if (rs && typeof rs === "object") {
              if (rs.specimenId && data.records[rs.specimenId]) state._resumeSpecimen = rs.specimenId;
              if ([1,2,3,4].indexOf(+rs.step) >= 0) state.step = +rs.step;
              if (rs.markMode === "mark" || rs.markMode === "move") state.markMode = rs.markMode;
              if (typeof rs.selectedSeg === "number") state.selectedSeg = rs.selectedSeg;
              state.draftSavedAt = String(rs.updatedAt || "");
              state.resumedDraft = !!(state._resumeSpecimen || state.step > 1);
            } } catch (e2) { state.resumedDraft = false; }
        }
      } catch (e) { storage = null; }
    }
    var specimenIds = data.memberships.text_metadata.filter(function (id) {
      return media(data.records[id]).length;
    }).sort(function (x, y) {
      var tx = tm(data.records[x]), ty = tm(data.records[y]);
      var ax = tx && tx.verified_translation ? 0 : 1;
      var ay = ty && ty.verified_translation ? 0 : 1;
      return ax - ay || data.records[x].title.localeCompare(data.records[y].title);
    });
    var lineIds = specimenIds.filter(function (id) { return lineReadingsOf(data, id); });
    state.specimenId = (lineIds.indexOf("enuma-elish") >= 0 ? "enuma-elish" : lineIds[0]) || specimenIds[0] || "";
    if (state._resumeSpecimen && specimenIds.indexOf(state._resumeSpecimen) >= 0) state.specimenId = state._resumeSpecimen;
    delete state._resumeSpecimen;
    state.notebookId = TRACK_B[0][0];
    state.researchId = TRACK_B[0][0];
    var comparePool = data.memberships.lab_union.slice().sort(function (x, y) {
      return data.records[x].title.localeCompare(data.records[y].title);
    });
    state.compareA = comparePool[0] || ""; state.compareB = comparePool[1] || "";

    function toast(msg) { state.toast = msg; render(); }
    function notifyReader() {
      window.__atlasReaderOpen = !!state.fcOpen;
      if (opts.onReaderMode) { try { opts.onReaderMode(!!(state.fcMode && state.tab === "read"), !!state.fcOpen); } catch (e) {} }
    }
    function clearReader() { state.fcMode = false; state.fcOpen = ""; state.fcHighlight = ""; }
    /* Round 57: Explore search bridge lands here with the query set. */
    window.__atlasOpenText = function (p) {
      p = p || {};
      state.tab = "read"; state.fcMode = true; state.plain = true;
      if (p.openId) { state.fcOpen = p.openId; state.fcLastOpen = p.openId; state.fcQuery = ""; }
      else if (p.shelf) { state.fcOpen = ""; state.fcColl = p.shelf; state.fcQuery = ""; state.fcPage = 0; }
      else if (p.query) { state.fcOpen = ""; state.fcQuery = p.query; state.fcColl = "all"; state.fcPage = 0; }
      notifyReader(); fcEnsure(); render("top");
    };
    if (!window.__fullRecordWired) { window.__fullRecordWired = true; document.addEventListener("click", function (e) { var b = e.target && e.target.closest ? e.target.closest("[data-full-record]") : null; if (b && window.__atlasOpenRecord) window.__atlasOpenRecord(b.getAttribute("data-full-record")); }); }
    window.__atlasTextsSearch = function (q) {
      state.tab = "read"; state.fcMode = true; state.fcOpen = "";
      state.fcQuery = String(q || ""); state.fcColl = "all";
      state.fcEnglishOnly = false; state.fcPage = 0; state.fcHighlight = "";
      notifyReader(); fcEnsure(); render("top");
    };
    function resetReaderList() {
      state.fcQuery = ""; state.fcColl = "all"; state.fcEnglishOnly = false;
      state.fcSort = "literary"; state.fcPage = 0;
      state.fcListScroll = 0; state.fcHighlight = ""; state.fcJump = "";
      state.fcJumpLine = -1;
    }
    function saveDrafts(silent) {
      if (!storage) { if (!silent) toast("Kept in this session only (browser storage unavailable). Download a draft file to keep it."); return false; }
      try {
        state.draftSavedAt = new Date().toISOString();
        storage.setItem(DRAFT_KEY, JSON.stringify({segments: state.segments, work: state.work, research: state.research,
          resume: { step: state.step, specimenId: state.customStage ? "" : state.specimenId,
            selectedSeg: state.selectedSeg, markMode: state.markMode, updatedAt: state.draftSavedAt }}));
        state.draftSaveFailed = false;
        if (!silent) toast("Local draft stored in this browser. Atlas records are unchanged.");
        return true;
      } catch (e) {
        storage = null; state.draftSaveFailed = true;
        if (!silent) toast("Storage write failed; kept in this session only. Download a draft file to keep it.");
        return false;
      }
    }
    function workKey() { return state.customStage ? state.customStage.key : state.specimenId; }
    function workOf(id) { return state.work[id] || (state.work[id] = {transcription:"",transliteration:"",translation:"",notes:"",ai:"",status:"",versions:[]}); }
    function currentSegments() { var k = workKey(); return state.segments[k] || (state.segments[k] = []); }
    function isCuneiform(r) {
      var t = tm(r) || {};
      return /cuneiform|sumerian|akkadian|elamite/i.test((t.script_system || "") + " " + (t.language || ""));
    }
    function pickIds() {
      var q = state.pickQuery.trim().toLowerCase();
      return specimenIds.filter(function (id) {
        var r = data.records[id], t = tm(r) || {};
        if (state.pickFilter === "readable" && t.decipherment_status !== "deciphered") return false;
        if (state.pickFilter === "partial" && t.decipherment_status !== "partially_deciphered") return false;
        if (state.pickFilter === "undeciphered" && !isUndec(r)) return false;
        if (state.pickFilter === "cuneiform" && !isCuneiform(r)) return false;
        if (state.pickFilter === "lines" && !lineReadingsOf(data, id)) return false;
        if (q) {
          var hay = (r.title + " " + (r.alternate_names || []).join(" ") + " " +
            (t.script_system || "") + " " + (t.language || "") + " " +
            (t.catalogue_id || "") + " " + (t.holding_institution || "")).toLowerCase();
          if (hay.indexOf(q) < 0) return false;
        }
        return true;
      });
    }
    function researchOf(id) { return state.research[id] || (state.research[id] = []); }
    function rec() { return data.records[state.specimenId] || {}; }
    function linesOf(id) { var a = lineReadingsOf(data, id); return a ? a.lines : []; }
    function label(code) { return state.plain ? plainLabel(code) : String(code == null ? "Not recorded" : code); }
    function statusPill(r) {
      var t = tm(r); if (!t) return "";
      return '<span class="lab-pill' + (isUndec(r) ? " lab-locked" : "") + '">' +
        esc(label(t.decipherment_status)) + "</span>";
    }
    function pills(r) {
      return '<div class="lab-pills"><span class="lab-pill">Evidence: ' +
        esc(label(r.evidence_classification)) + "</span>" + statusPill(r) +
        (isDisputedLane(r) ? '<span class="lab-pill lab-disputed">Disputed / uncertain</span>' : "") + "</div>";
    }
    /* LINK_ONLY is an exact data state. True external rows carry
       access_mode LINK_ONLY. The 13 famous texts whose NC
       transliteration was stripped 26 Dec 2026 stay readable here
       in original provisional English (IN_APP) while their
       transliteration lane is LINK_ONLY external, badged with the
       exact access badge in dropdown, card and detail header. */
    function isLinkOnlyRow(x) { return !!x && x.access_mode === "LINK_ONLY"; }
    function safeHttps(u) { return /^https:\/\/[^\s]+$/.test(String(u || "")) ? String(u) : ""; }
    function safeHttp(u) { return /^http:\/\/[^\s]+$/.test(String(u || "")) ? String(u) : ""; }
    var NC_BADGE = "Link only \u00b7 transliteration at the source, not copied here \u2192";
    function linkOnlyBadgeHtml() {
      return '<div class="lab-pills"><span class="lab-pill lab-locked" data-link-only="1">' +
        NC_BADGE + "</span></div>";
    }
    function translitLinkOnlyBadgeHtml(x) {
      if (!x) return "";
      var name = [x.des, x.title, x.id].filter(Boolean).join(" ");
      if (/enuma/i.test(name))
        return '<div class="lab-pills"><span class="lab-pill lab-locked" data-transliteration-access-mode="LINK_ONLY">' +
          "Transliteration Tablets II\u2013VII \u2014 " + NC_BADGE + "</span>" +
          '<span class="lab-pill">Text licence: Tablet I CDLI Terms \u00b7 II\u2013VII King 1902 public-domain English (as recorded)</span></div>';
      var hay = [x.note, x.licence, x.lic, x.source, x.complete, x.url].filter(Boolean).join(" ");
      var derived = /ebl\.lmu\.de|CC BY-NC|modern eBL edition/i.test(hay);
      if (x.transliteration_access_mode !== "LINK_ONLY" && !derived) return "";
      var extra = /gilgamesh/i.test(name)
        ? '<span class="lab-pill">Text licence: Thompson 1928 public-domain translation (as recorded)</span>' : "";
      return '<div class="lab-pills"><span class="lab-pill lab-locked" data-transliteration-access-mode="LINK_ONLY">' +
        "Transliteration \u2014 " + NC_BADGE + "</span>" + extra + "</div>";
    }
    function linkOnlyHay(r) {
      return isLinkOnlyRow(r) ? " link only link_only external ebl non-commercial nc " +
        (r.ebl_key || "") + " " + (r.ebl_url || "") : "";
    }
    function jumpToPlate() {
      try {
        var w = el.querySelector("#lab-stage-wrap");
        if (w && w.scrollIntoView) w.scrollIntoView({ block: "center", behavior: "instant" });
      } catch (e) {}
    }
    function specimenSelect(act, value, ids, compact) {
      var matched = pickIds(), shown = matched.slice(), keptCurrent = false;
      if (shown.indexOf(value) < 0 && ids.indexOf(value) >= 0) { shown = [value].concat(shown); keptCurrent = true; }
      var filters = [["all", "All"], ["cuneiform", "Cuneiform"], ["lines", "Line-by-line reading"],
        ["readable", "Can be read"], ["partial", "Partly deciphered"], ["undeciphered", "Undeciphered"]];
      /* Control drawer: search + filter chips collapse away so the
         plate reaches the first 390px screen; the chooser itself and
         every target stay >=44px (lab.css). */
      return '<div class="lab-picker" data-lab-picker>' +
        '<label class="lab-field"><span>Choose a tablet or inscription</span>' +
        '<select class="lab-select" style="min-height:44px" aria-label="Choose a tablet or inscription" data-change="' + act + '">' + shown.map(function (id) {
          var r = data.records[id];
          return '<option value="' + esc(id) + '"' + (id === value ? " selected" : "") + ">" +
            esc(String(r.title || "").replace(/\s*\([^)]*\)\s*$/, "")) + (isUndec(r) ? " — undeciphered, locked" : "") + "</option>";
        }).join("") + "</select></label>" +
        (data.records[value] ? translitLinkOnlyBadgeHtml({ des: data.records[value].title, title: data.records[value].title }) +
          (isLinkOnlyRow(data.records[value]) ? linkOnlyBadgeHtml() : "") : "") +
        '<details class="lab-details lab-fc-filters" data-details="lab-filters" data-fc-filters-compact data-lab-control-drawer>' +
        '<summary style="min-height:44px">Filters &amp; search' +
        (state.pickQuery || state.pickFilter !== "all" ? " (active)" : "") + "</summary>" +
        '<label class="lab-field"><span>Find a tablet or inscription</span>' +
        '<input type="search" autocomplete="off" class="lab-input" style="min-height:44px" data-input="pick-query" value="' + esc(state.pickQuery) +
        '" placeholder="Search…" aria-label="Search tablets and inscriptions"></label>' +
        (compact ? "" : '<div class="lab-token-row" role="group" aria-label="Filter tablets">' + filters.map(function (f) {
          return '<button type="button" class="lab-chip" style="min-height:44px;min-width:44px" data-act="pick-filter" data-v="' + f[0] +
            '" aria-pressed="' + (state.pickFilter === f[0]) + '">' + f[1] + "</button>";
        }).join("") + "</div>") +
        '<p class="lab-small" data-lab-pickcount>' + matched.length + " of " + ids.length + " match" +
        (matched.length === 0 ? " \u2014 nothing matches that search" : "") +
        (keptCurrent ? "; current specimen kept in the list so the picker stays usable" : "") + ".</p>" +
        "</details>" +
        '<div class="lab-row" role="group" aria-label="Previous and next tablet"><button type="button" class="lab-btn" style="min-height:48px;flex:1" data-act="pick-prev">\u2190 Previous tablet</button>' +
        '<button type="button" class="lab-btn" style="min-height:48px;flex:1" data-act="pick-next">Next tablet \u2192</button></div>' +
        '<p class="lab-small lab-swipe-hint">Swipe the title sideways, tap Previous/Next, or use \u2190 \u2192 keys.</p></div>';
    }
    function stageHtml(opts2) {
      var r = rec(), meds = media(r);
      var m = meds[Math.min(state.mediaIdx, Math.max(0, meds.length - 1))] || {};
      var imgUrl = state.customStage && opts2.custom ? state.customStage.img
        : (state.useHires && m.hires_url ? m.hires_url : m.url);
      var alt = state.customStage && opts2.custom ? esc(state.customStage.title) : labAlt(m, r);
      var filter = "brightness(" + state.brightness + "%) contrast(" + state.contrast + "%)" +
        (state.invert ? " invert(1)" : "") + (state.grayscale ? " grayscale(1)" : "");
      var transform = "translate(" + state.tx + "px," + state.ty + "px) scale(" +
        state.scale + ") rotate(" + state.rotate + "deg)";
      var overlays = "";
      if (opts2.read && state.boxes === "active") {
        var lines = linesOf(state.specimenId), n = Math.max(1, lines.length);
        var top = Math.min(n - 1, Math.max(0, state.activeLine)) * 100 / n;
        overlays += '<div class="lab-active-line" data-lab-overlay="active-line" style="top:' +
          top + "%;height:" + (100 / n) + '%" aria-hidden="true"></div>';
      }
      if (opts2.mark) {
        overlays += currentSegments().map(function (s, i) {
          var b = s.bbox_norm || [0, 0, 0.1, 0.1];
          var active = i === state.selectedSeg;
          return (active ? '<div class="lab-seg lab-seg-active" data-lab-overlay="segment" style="left:' +
            b[0] * 100 + "%;top:" + b[1] * 100 + "%;width:" + b[2] * 100 + "%;height:" + b[3] * 100 + '%"></div>' : "") +
            '<button type="button" class="lab-pin" data-act="seg-select" data-i="' + i +
            '" aria-label="Marked sign ' + (i + 1) + '" style="left:calc(' + b[0] * 100 +
            "% - 22px);top:calc(" + b[1] * 100 + '% - 22px)"><span>' + (i + 1) + "</span></button>";
        }).join("");
      }
      var _remote = imgUrl && /^https?:\/\//.test(imgUrl);
      if (_remote) {
        /* Round 57: exact picture everywhere — if the Atlas already
           bundles an exact photograph of this work (Texts reader
           TABLET_PHOTOS), the Lab stage shows that, with caption,
           credit, licence and NC label. Honest plate only where no
           exact picture exists anywhere in the Atlas. */
        var _map = { "enuma-elish": "enuma_elish_complete",
          "sumerian-king-list": "sumerian_king_list",
          "gilgamesh": "gilgamesh_thompson" };
        var _rid = _map[state.specimenId] ||
          String(state.specimenId || "").replace(/-/g, "_");
        var _ftp = (typeof firstTabletPhoto === "function") ? firstTabletPhoto(_rid) : null;
        if (_ftp && _ftp.photo && _ftp.photo.image_url) {
          var _ph = _ftp.photo;
          if (/NC|NonCommercial/i.test(_ph.licence || "") && /^assets\/rm-/.test(_ph.image_url)) {
            return '<div class="lab-honest-plate" data-honest-plate data-nc-segregated="1"><p class="lab-small"><b>Exact photograph held under a NonCommercial licence — not bundled in this public package.</b> ' +
              esc(_ph.caption || "") + (_ph.attribution ? " " + esc(_ph.attribution) : "") +
              ' Photograph licence: ' + esc(_ph.licence || "NonCommercial") + ' (as recorded). No substitute picture is shown.</p></div>';
          }
          var _nc = /NC|NonCommercial/i.test(_ph.licence || "")
            ? '<span class="lab-pill lab-tp-nc" data-nc-label="1">Photograph licence: Non-commercial (NC) (as recorded)</span>' : "";
          return '<div class="lab-stage-wrap" data-lab-stage="' + (opts2.read ? "read" : "transcribe") +
            '" id="lab-stage-wrap" aria-label="Exact tablet photograph. Drag to move when zoomed."><div class="lab-stage" id="lab-stage" style="transform:' +
            transform + '"><img alt="' + esc(_ph.caption || alt) + '" src="' + esc(_ph.image_url) + '"' + inspectAttrs(_ph, _ftp.work) +
            '" style="filter:' + filter + '" draggable="false"></div>' +
            '<div class="lab-overlay-layer" style="transform:' + transform + '">' + overlays + "</div></div>" +
            '<p class="lab-small" data-lab-exact-credit>' + _nc + esc(_ph.caption || "") +
            (_ph.attribution ? " " + esc(_ph.attribution) : "") +
            (_ph.licence ? " \u00b7 Photograph licence: " + esc(_ph.licence) + " (as recorded)" : " \u00b7 Photograph licence: not recorded") + "</p>";
        }
        if (state.specimenId === "code-of-hammurabi") {
          return '<div class="lab-stage-wrap" data-lab-stage="' + (opts2.read ? "read" : "transcribe") +
            '" id="lab-stage-wrap" aria-label="Exact stele photograph"><div class="lab-stage" id="lab-stage" style="transform:' +
            transform + '"><img alt="Code of Hammurabi stele, Louvre — exact stele" src="assets/cover-hammurabi.webp"' + inspectAttrs({caption:"Code of Hammurabi stele, Louvre",attribution:"Mbzt, via Wikimedia Commons",licence:"CC BY 3.0",museum:"Louvre"},"Code of Hammurabi") + ' style="filter:' +
            filter + '" draggable="false"></div>' +
            '<div class="lab-overlay-layer" style="transform:' + transform + '">' + overlays + "</div></div>" +
            '<p class="lab-small" data-lab-exact-credit>Code of Hammurabi stele, Louvre. Mbzt, CC BY 3.0 via Wikimedia Commons (as recorded).</p>';
        }
        var _host = /wikimedia|wikipedia/.test(imgUrl) ? "Wikimedia Commons" : "the source";
        return '<div class="lab-honest-plate" data-honest-plate><p class="lab-small"><b>Honest plate \u2014 no exact photograph of this tablet is held in the Atlas</b>, so none is fetched or substituted. ' +
          '<a class="lab-link" style="min-height:44px" href="' + esc(m.source_url || imgUrl) + '" target="_blank" rel="noopener">View at ' + _host + ' \u2192</a></p></div>';
      }
      return '<div class="lab-stage-wrap" data-lab-stage="' + (opts2.read ? "read" : "transcribe") +
        '" id="lab-stage-wrap" aria-label="Tablet photograph. Drag to move when zoomed."><div class="lab-stage" id="lab-stage" style="transform:' +
        transform + '">' + (imgUrl
          ? '<img alt="' + alt + '" src="' + esc(imgUrl) + '"' + inspectAttrs(m, r && r.title) + ' style="filter:' + filter + '" draggable="false">'
          : '<p class="lab-small">No photograph in the Atlas for this record.</p>') +
        '</div><div class="lab-overlay-layer" style="transform:' + transform + '">' +
        overlays + "</div></div>";
    }
    function viewControls() {
      return '<div class="lab-row lab-view-controls" role="group" aria-label="Tablet view controls">' +
        '<button type="button" class="lab-btn" data-inspect-image="1">⌕ Inspect + loupe</button>' +
        '<button type="button" class="lab-btn" data-act="zoom-in">Zoom in</button>' +
        '<button type="button" class="lab-btn" data-act="zoom-out">Zoom out</button>' +
        '<button type="button" class="lab-btn" data-act="rotate">Rotate 90°</button>' +
        '<button type="button" class="lab-btn" data-act="contrast" aria-pressed="' + (state.contrast !== 100) + '">Contrast</button>' +
        '<button type="button" class="lab-btn" data-act="bright-down">Darker</button>' +
        '<button type="button" class="lab-btn" data-act="bright-up">Brighter</button>' +
        '<button type="button" class="lab-btn" data-act="grayscale" aria-pressed="' + state.grayscale + '">Black &amp; white</button>' +
        '<button type="button" class="lab-btn" data-act="invert" aria-pressed="' + state.invert + '">Invert</button>' +
        '<button type="button" class="lab-btn" data-act="view-reset">Reset view</button></div>' +
        '<p class="lab-small" data-lab-viewstate>Zoom ' + Math.round(state.scale * 100) +
        "% · turned " + state.rotate + "° · contrast " + state.contrast + "% · brightness " +
        state.brightness + "%" + (state.invert ? " · inverted" : "") +
        (state.grayscale ? " · black & white" : "") +
        ". Drag the photograph sideways to move around it when zoomed; scroll up and down as normal.</p>";
    }
    function headerHtml() {
      var _mb = function (v, label, pressed, attrs) {
        return '<button type="button" class="lab-chip"' + (attrs || "") +
          ' data-act="mode" data-v="' + v + '" aria-pressed="' + pressed + '">' + label + "</button>";
      };
      var hints = { read: "Look at a tablet and read its published English.",
        transcribe: "Copy the signs yourself, step by step.",
        decipher: "Tablets waiting to be copied, and scripts nobody can read.",
        archive: "Browse everything: tablets, symbols, rock art, materials." };
      if (state.fcMode && state.tab === "read") {
        var openIt = fcOpenItem();
        var _hasSound = !!(openIt && ((openIt.lines && openIt.lines.some(function(l){ return !!l[1]; })) || openIt.english_kind === "greek"));
        var _hasEng = !!(openIt && ((openIt.lines && openIt.lines.some(function(l){ return !!l[2]; })) || (openIt.stub && openIt.ec > 0)));
        /* One honest pill when the item holds only one mode: a Greek-only
           item must never show "English" selected, and an English-only
           item must not offer transliteration it does not have. */
        var sub;
        if (openIt && _hasSound && !_hasEng) {
          var _origLabel = (openIt.english_kind === "greek" || /greek/i.test(openIt.kind_label || ""))
            ? "Greek only \u2014 no English in this item"
            : "Original text only \u2014 no English in this item";
          sub = '<div class="lab-mode-sub lab-seg" data-r61-plain-toggle role="group" aria-label="Reading level">' +
            '<button type="button" class="lab-chip lab-single-mode" aria-pressed="true" disabled aria-disabled="true">' +
            _origLabel + "</button></div>";
        } else if (openIt && _hasEng && !_hasSound) {
          sub = '<div class="lab-mode-sub lab-seg" data-r61-plain-toggle role="group" aria-label="Reading level">' +
            '<button type="button" class="lab-chip lab-single-mode" aria-pressed="true" disabled aria-disabled="true">' +
            "English only \u2014 no transliteration in this item</button></div>";
        } else {
          sub = '<div class="lab-mode-sub lab-seg" data-r61-plain-toggle role="group" aria-label="Reading level">' +
            _mb("plain", "English", state.plain || (openIt && !_hasSound), ' aria-label="English only"') +
            _mb("scholarly", "English + transliteration", !state.plain && _hasSound, ' aria-label="English plus transliteration"') + "</div>";
        }
        /* Round 36: the top bar carries the one Back and one Search.
           Texts adds no second header — only the reading-level toggle,
           and, inside a text, its own Back to Texts list button. */
        if (openIt) {
          return '<div class="lab-reader-bar" data-fc-crumb data-r61-reader-back>' +
            '<button type="button" class="lab-btn lab-crumb-back" data-act="fc-close" aria-label="Back to Texts" title="' + esc(openIt.des) + '">' +
            "← Texts</button>" + sub + "</div>" +
            "";
        }
        return sub;
      }
      /* Collapsible control drawer (closed by default): intro, reading
         level and glossary no longer push the plate off a 390px screen.
         The drawer button, tabs and every control are >=44px. */
      return '<div class="lab-head lab-head-compact">' +
        '<p class="lab-small">' + C.specimens + " tablets and inscriptions with photographs · " +
        (C.autoLines + C.tabletLines) + " specimen reading lines · " + C.undeciphered +
        " scripts nobody can read yet — locked, no invented translations.</p>" +
        '<div class="lab-row"><div class="lab-mode-toggle" data-lab-mode="' +
        (state.plain ? "plain" : "scholarly") + '" role="group" aria-label="Reading level">' +
        _mb("plain", "Plain English", state.plain, ' style="min-height:44px;min-width:44px"') +
        _mb("scholarly", "English + transliteration", !state.plain, ' style="min-height:44px;min-width:44px"') + "</div>" +
        '<button type="button" class="lab-btn" style="min-height:44px;min-width:44px" data-act="controls" ' +
        'aria-expanded="' + state.controlsOpen + '" data-lab-controls-toggle>' +
        (state.controlsOpen ? "Hide glossary &amp; about" : "Glossary &amp; about") + "</button>" +
        '</div>' +
        (state.glossary && !state.controlsOpen ? '<div class="lab-glossary"><h2>The words scholars use, in plain English</h2>' + GLOSSARY.map(function (g) { return '<div class="lab-kv"><b>' + esc(g[0]) + ":</b> " + esc(g[1]) + "</div>"; }).join("") + "</div>" : "") +
        (state.controlsOpen ? '<div class="lab-layer" data-lab-control-drawer>' +
        '<p class="lab-sub"><b>Tap one of the four tabs below.</b> Read a tablet in English, ' +
        "copy its signs yourself, investigate scripts nobody can read, or browse everything. " +
        "Tablet search and filters sit in the Filters drawer under the tablet chooser.</p>" +
        (state.glossary ? '<div class="lab-glossary"><h2>The words scholars use, in plain English</h2>' +
          GLOSSARY.map(function (g) {
            return '<div class="lab-kv"><b>' + esc(g[0]) + ":</b> " + esc(g[1]) + "</div>";
          }).join("") + "</div>" : "") + "</div>" : "") + "</div>" +
        /* Tab bar is a direct child of .lab-root, NOT inside .lab-head:
           a sticky element can only stick within its parent, so inside
           the header it scrolled away and the editor could not change
           workspace from deep in the page. */
        '<nav class="lab-tabbar" data-lab-tabbar aria-label="Laboratory workspaces">' +
        LAB_TABS.map(function (t) {
          return '<button type="button" class="lab-tab" data-lab-tab="' + t +
            '" data-act="tab" data-v="' + t + '" aria-pressed="' + (state.tab === t) + '">' +
            LAB_TAB_LABELS[t] + "</button>";
        }).join("") + "</nav>" +
        '<p class="lab-small lab-tab-hint">' + hints[state.tab] + "</p>";
    }
    function sourceList(r) {
      var srcs = r.sources || [];
      if (!srcs.length) return '<p class="lab-small">No sources recorded for this record in the Atlas.</p>';
      return '<ul class="lab-list">' + srcs.map(function (s) {
        var txt = esc(s.title || "Untitled source") +
          (s.publisher ? " — " + esc(s.publisher) : "") + (s.year ? " (" + esc(s.year) + ")" : "");
        return "<li>" + ((safeHttps(s.url) || safeHttp(s.url)) ? '<a class="lab-link" href="' + esc(safeHttps(s.url) || safeHttp(s.url)) +
          '" target="_blank" rel="noopener">' + txt + "</a>" : txt) + "</li>";
      }).join("") + "</ul>";
    }
    /* ---- Full Cuneiform Reader (deferred shard, tap to load) ---- */
    var FC_CHUNK = 30; /* Doc cap: no full-list DOM dumps over 30 cards */
    var FC_FONTS = [17, 19, 21];
    function fcEnsure() {
      if (state.fcData || state.fcLoading) return;
      state.fcLoading = true; state.fcError = "";
      var main = fetch("assets/data/atlas-cuneiform-full.json?v="+(window.__ATLAS_BUILD_ID||"v285"))
        .then(function (r) {
          if (!r.ok) throw new Error("reader " + r.status);
          return r.json();
        });
      var index = fetch("assets/data/atlas-reader-index.json?v="+(window.__ATLAS_BUILD_ID||"v285"))
        .then(function (r) {
          if (!r.ok) throw new Error("index " + r.status);
          return r.json();
        }).catch(function (e) {
          state.fcIndexError = "The Texts library search index could not load (" +
            (e && e.message ? e.message : "error") +
            "); the main cuneiform collections still work.";
          return null;
        });
      Promise.all([main, index]).then(function (both) {
        state.fcData = both[0]; state.fcIndex = both[1];
        state.fcStubs = both[1] ? both[1].entries.map(function (e) {
          return { id: e[0], coll: e[1], des: e[2], p: e[3], shard: e[4],
            lc: e[5], ec: e[6], auto: e[7], english_kind: e[8], stub: 1,
            per: e[9] || "", prov: e[10] || "", lic: e[11] || "", shelves: e[12] || "",
            status_token: (both[1].status_tokens || [])[e[13]] || "",
            status_prov: (both[1].status_provenance || [])[e[14]] || "", lines: [] };
        }) : [];
        state.fcFilterKey = ""; state.fcFilterCache = null;
        state.fcLoading = false; render();
      }).catch(function (e) {
        state.fcLoading = false;
        state.fcError = "The Texts library could not load (" +
          (e && e.message ? e.message : "error") + ").";
        render();
      });
    }
    function fcAllItems() {
      return (state.fcData ? state.fcData.items : []).concat(state.fcStubs);
    }
    function fcWingOf(it) {
      var sh = Array.isArray(it.shelves) ? it.shelves : String(it.shelves || "").split(/\s+/);
      if (sh.indexOf("mythology") >= 0) return 1;
      if (it.coll === "bible" || it.coll === "apocrypha" || sh.indexOf("apocrypha") >= 0 ||
          sh.indexOf("wing2-religious") >= 0 || sh.some(function (x) { return x.indexOf("bible-") === 0; })) return 2;
      return 3;
    }
    function fcWingCounts() {
      var w = [0, 0, 0, 0];
      fcAllItems().forEach(function (it) { w[fcWingOf(it)]++; });
      return w;
    }
    /* Round 57: raw edition-file provenance stays in About/licence
       register; display titles carry the clean year only. */
    /*data-r62-microcopy*/function fcDes(it) {
      return String((it && it.des) || "")
        .replace("(1898 edition file)", "(1898)")
        .replace("(eBible file dated 1871/1884)", "(1871/1884)")
        .replace(/;\s*$/, "");
    }
    function fcStubOf(id) {
      return state.fcStubs.filter(function (it) { return it.id === id; })[0] || null;
    }
    function fcOpenItem() {
      if (!state.fcData || !state.fcOpen) return null;
      return state.fcData.items.filter(function (it) {
        return it.id === state.fcOpen;
      })[0] || state.fcLazy[state.fcOpen] || null;
    }
    /* Lazy shard load: only when a Kanesh-beyond / royal tablet is opened. */
    function fcEnsureShard(stub) {
      if (!stub || state.fcLazy[stub.id] || state.fcShardLoading === stub.shard) return;
      state.fcShardLoading = stub.shard; state.fcOpenError = "";
      window.__atlasFetchReaderShard(state.fcIndex, stub.shard).then(function (d) {
          (d.items || []).forEach(function (it) {
            var st = fcStubOf(it.id);
            if (st && st.status_token) { it.status_token = st.status_token; it.status_prov = st.status_prov; }
            state.fcLazy[it.id] = it;
          });
          state.fcShardLoading = ""; render();
        }).catch(function (e) {
          state.fcShardLoading = "";
          state.fcOpenError = "This text could not load (" +
            (e && e.message ? e.message : "error") + ").";
          render();
        });
    }
    /*data-r62-plural*/function fcPlural(n, one, many) { return Number(n).toLocaleString("en-GB") + " " + (n === 1 ? one : many); }
    function fcCounts(items) {
      var lines = 0, eng = 0, gloss = 0, noEng = 0, autoEng = 0, catLines = 0;
      items.forEach(function (it) {
        if (it.stub) {
          lines += it.lc;
          if (it.english_kind === "catalogue") { catLines += it.lc; return; }
          eng += it.ec;
          if (it.auto) autoEng += it.ec;
          if (!it.ec) noEng++;
          return;
        }
        lines += it.lines.length;
        if (it.english_kind === "catalogue") { noEng++; return; }
        var hasEng = false;
        it.lines.forEach(function (l) {
          if (l[2] && l[5] !== "de") { eng++; hasEng = true; if (it.auto) autoEng++; }
          else if (l[3]) gloss++;
        });
        if (!hasEng) noEng++;
      });
      return { items: items.length, lines: lines, eng: eng, gloss: gloss,
        neither: lines - eng - gloss - catLines, noEng: noEng, autoEng: autoEng };
    }
    function fcGrandCounts() {
      /* Counted live from every item (index entries + cuneiform-full);
         catalogue placeholder lines are never counted as English. */
      return fcCounts(fcAllItems());
    }
    /* Completeness badge: computed from this item's own lines (or its
       index counts for lazy stubs), never a stored claim. Automated,
       provisional and AI-assisted English carry their label here. */

    /* Honesty taxonomy: exactly one honesty_state (1-10) per text,
       derived from the item's own fields at render so cards, detail,
       search results and exports all carry the same verbatim label.
       transliteration_scheme + structured edition fields are filled
       from the bundle where present and stated as not recorded where
       absent — never invented. */
    var HONESTY_STATES = {
      1: "Full edition \u00b7 Open licence",
      2: "Partial / fragmentary \u00b7 Unknown surviving",
      3: "External NC source \u00b7 View source \u2192 (no full text bundled)",
      4: "Metadata only \u00b7 Edition not yet prepared",
      5: "Undeciphered \u00b7 No translation exists (locked)",
      6: "Partly deciphered \u00b7 Disputed readings shown",
      7: "Lost original \u00b7 Known only via later copy / quotation",
      8: "Ancient text public domain \u00b7 Modern English translation in copyright (link only)",
      9: "No English edition yet \u00b7 Ancient text/metadata only",
      10: "Licence [Unknown] \u00b7 Withheld pending upstream licence capture"
    };
    function fcTranslitLines(it) {
      if (it.stub) return null;
      return it.lines.reduce(function (n, l) { return n + (l[1] ? 1 : 0); }, 0);
    }
    function fcMetadataDefaults(it) {
      /* Five layers as recorded: translator only from the translator
         field, scheme only from transliteration_scheme, edition only
         from the edition field — never from attribution, source,
         english_kind or language. Absent reads not-recorded. */
      if (!it.transliteration_scheme) it.transliteration_scheme = "not-recorded";
      if (it.translator == null) it.translator = "not-recorded";
      if (it.edition == null) it.edition = "not-recorded";
      if (it.edition_date == null) it.edition_date = "not-recorded";
      if (it.licence_code == null) it.licence_code = it.lic || "not-recorded";
      if (it.licence_url == null) it.licence_url = "";
      if (it.attribution == null) it.attribution = "";
      it.commercial_safe = (it.commercial_safe === 1 || it.commercial_safe === true ||
        it.commercial_safe === "1") ? 1 : 0;
    }
    function fcFiveLayerHtml(it) {
      fcMetadataDefaults(it);
      var rows = [
        ["Composition", it.composition || "not-recorded"],
        ["Witness (as recorded — layer not distinguished)", it.witness || "not-recorded"],
        ["Edition", it.edition || "not-recorded"],
        ["Transcription (scheme)", it.transliteration_scheme || "not-recorded"],
        ["Translation (translator)", it.translator || "not-recorded"]
      ];
      return '<div class="lab-fc-layers" data-five-layers>' + rows.map(function (r) {
        return '<p class="lab-fc-translator"><b>' + esc(r[0]) + ':</b> ' + esc(r[1]) + "</p>";
      }).join("") +
        '<p class="lab-fc-translator">Bracket legend: [ ] in the source edition marks restored or missing text. Leiden/EpiDoc encoding: not recorded for this item. Period/provenance as recorded: ' +
        esc(it.per || "not-recorded") + " · " + esc(it.prov || "not-recorded") + " (as recorded — layer not distinguished).</p></div>";
    }
    function honestyOf(it) {
      if (!it) return 4;
      fcMetadataDefaults(it);
      var tok = statusTokenOf(it);
      if (tok) {
        if (tok.indexOf("Full English") === 0) return 1;
        if (tok.indexOf("licence withheld") >= 0) return 10;
        if (tok.indexOf("Undeciphered") === 0) return 5;
        if (tok.indexOf("Catalogue entry") === 0) return 4;
        if (tok.indexOf("No English") === 0) return 9;
        return 2;
      }
      var lines = it.stub ? it.lc : (it.lines ? it.lines.length : 0);
      var eng = it.stub ? it.ec : fcEngLines(it);
      var st;
      if (it.coll === "epsd2") st = 10;
      else if (it.access_mode === "LINK_ONLY") st = 3;
      else if (it.english_kind === "catalogue" || !lines) st = 4;
      else if (!eng) st = 9;
      else if (eng < lines || it.auto ||
        /provisional|abridged|ai_gloss|cdli_automated/.test(it.english_kind || "")) st = 2;
      else st = 1;
      it.honesty_state = st;
      return st;
    }
    function honestyLabel(it) { return statusTokenOf(it) || HONESTY_STATES[honestyOf(it)]; }
    /* Round 49: ONE stored status token per text (reader-index field 13,
       main-shard status_token). Card and detail read the same token, so a
       badge can never flip on tap, repeat Full, or pair Partial with Full.
       The fallback below only fires for a stale cached index. */
    function statusTokenOf(it) {
      if (!it) return "";
      if (it.status_token) return it.status_token;
      var lines = it.stub ? it.lc : (it.lines ? it.lines.length : 0);
      var eng = it.stub ? it.ec : fcEngLines(it);
      var kl = String(it.kind_label || "").toLowerCase(), ek = it.english_kind || "";
      if (it.coll === "epsd2") return "Catalogue entry \u00b7 licence withheld";
      if (ek === "catalogue") return "Catalogue entry \u00b7 honest gap";
      if (it.auto || ek === "cdli_automated")
        return "Automated English \u00b7 computer translation, not a human translation";
      if (/provisional/.test(ek)) return "Provisional English \u00b7 AI-assisted, not a scholarly edition";
      if (ek === "ai_gloss") return "AI-assisted English \u00b7 not a scholarly translation";
      if (/retelling/.test(kl)) return "Retelling \u00b7 not a direct translation";
      if (!eng) return lines ? "No English yet \u00b7 source lines only"
        : "Catalogue entry \u00b7 no edition lines in the source";
      if (/partial|abridged/.test(kl) || eng < lines) return "Partial English \u00b7 gaps shown, never filled";
      if (it.coll === "royal") return "Edition English \u00b7 ORACC translation units";
      return "Full English here";
    }
    function bracketLegendHtml() {
      return '<p class="lab-small" data-bracket-legend>Reading the brackets: ' +
        "[ ] restored text \u00b7 &lt; &gt; omission supplied by the editor \u00b7 " +
        "{ } determinative / deleted sign \u00b7 x illegible sign \u00b7 ? uncertain reading \u00b7 " +
        "... break in the original. Gaps are shown as gaps, never invented.</p>";
    }


    /* Round 41 metadata: explicit civilisation / date-era / medium-script /
       genre for every text. Stored fields win; stubs derive from the same
       collection/shelf map used to backfill the data files; absent values
       say "not recorded", never invented. */
    var FC_SHELF_CIV = { "myth-greek": "Greek",
          "myth-roman": "Roman", "myth-norse": "Norse",
      "myth-egyptian": "Egyptian", "myth-mesopotamian": "Mesopotamian", "myth-hindu": "Hindu (South Asian)",
      "myth-celtic": "Celtic / Arthurian", "myth-chinese": "Chinese", "myth-japanese": "Japanese",
      "myth-aztec": "Aztec (Mexica)", "myth-maya": "Maya" };
    var FC_COLL_META = {
      kanesh: ["Old Assyrian (Kanesh, Anatolia)", "Clay tablet · cuneiform", "Old Assyrian tablet"],
      rimanum: ["Babylonian (Rimanum archive)", "Clay tablet · cuneiform", "Administrative archive tablet"],
      epsd2: ["Sumerian", "Clay tablet · cuneiform", "Administrative tablet"],
      royal: ["Assyrian / Babylonian / Achaemenid (royal corpus)", "Clay or stone · cuneiform", "Royal inscription"],
      famous: ["Mesopotamian / Levantine (per work)", "Clay tablet · cuneiform", "Sacred epic / literary text"],
      literary: ["Achaemenid Persian / Babylonian", "Baked-clay barrel · Babylonian cuneiform", "Royal foundation inscription"],
      bible: ["Ancient Israelite / Jewish and early Christian", "Scroll and codex · language per book (Hebrew, Aramaic or Greek)", "Scripture (Bible book)"],
      apocrypha: ["Second Temple Jewish / early Christian", "Scroll and codex · Hebrew, Aramaic, Greek and Ethiopic traditions", "Apocryphal / pseudepigraphal text"],
      dss: ["Second Temple Jewish (Qumran)", "Parchment and papyrus scrolls · Hebrew, Aramaic and Greek", "Sectarian / biblical scroll"],
      egyptian: ["Egyptian", "Papyrus · hieratic / hieroglyphic", "Funerary / wisdom text"],
      grecoroman: ["Greek / Roman", "Papyrus and parchment codex · Greek and Latin", "Classical literature"],
      asia: ["South and East Asian (per work)", "Manuscript traditions · language per work (Sanskrit or Classical Chinese)", "Sacred / classical text"],
      norseirish: ["Norse, Irish, Finnish & Old English", "Parchment codex · Old Norse, Irish and Old English", "Saga / epic / chronicle"],
      mythology: ["Per tradition shelf", "Manuscript and inscription traditions (per work)", "Mythology / sacred epic"] };
    function fcMeta(it) {
      var base = FC_COLL_META[it.coll] || ["not recorded", "not recorded", "not recorded"];
      var shelves = Array.isArray(it.shelves) ? it.shelves : String(it.shelves || "").split(/\s+/);
      var civ = it.civilisation || base[0];
      shelves.forEach(function (sh) { if (FC_SHELF_CIV[sh]) civ = FC_SHELF_CIV[sh]; });
      var genre = it.genre || base[2];
      if (/drama/i.test(it.per || "")) genre = "Greek drama (mythological tragedy/comedy)";
      var medium = it.medium_script || base[1];
      if (it.coll === "bible" && (!it.medium_script || /Hebrew, Aramaic and Greek/.test(it.medium_script))) {
        var bk = String(it.p || "").toUpperCase();
        if (/^(GEN|EXO|LEV|NUM|DEU|GENESIS|EXODUS|LEVITICUS|NUMBERS|DEUTERONOMY)$/.test(bk)) medium = "Scroll and codex · Hebrew (Pentateuch)";
        else if (/josephus/i.test(it.id || "")) { medium = "Scroll and codex · Greek (Josephus)"; genre = "Historical work (Josephus)"; }
        else if (/kjv-gap/.test(it.id || "")) { medium = "Catalogue entry · English version not bundled (UK Crown prerogative)"; genre = "Catalogue entry (link-only)"; }
        else if (it.per === "New Testament") medium = "Scroll and codex · Koine Greek (New Testament)";
        else if (it.per === "Deuterocanon / Apocrypha") medium = "Scroll and codex · Greek as transmitted (deuterocanonical book)";
        else if (/^(DAN|DANIEL|EZR|EZRA)$/.test(bk)) medium = "Scroll and codex · Hebrew and Aramaic";
        else if (it.per === "Old Testament" || it.per === "Bible book") medium = "Scroll and codex · Hebrew";
      }
      if (it.id === "asia-tao-te-ching") medium = "Manuscript traditions · Classical Chinese";
      else if (it.coll === "asia" && shelves.indexOf("myth-chinese") >= 0) medium = "Manuscript traditions · Classical Chinese";
      else if (it.coll === "asia" && shelves.indexOf("myth-hindu") >= 0) medium = "Manuscript traditions · Sanskrit";
      return { civilisation: civ, dateEra: it.date_era || it.per || "not recorded",
        mediumScript: medium, genre: genre };
    }
    function fcMetaLine(it) {
      var m = fcMeta(it);
      return m.civilisation + " · " + m.dateEra + " · " + m.mediumScript + " · " + m.genre;
    }
    /* 28 Dec 2026 blocker fix: licence status everywhere, text licence
       always separate from photograph licence, never a bare pill.
       Licences are shown as recorded beside the text; a licence that
       is not recorded says so plainly. No verification is claimed. */
    function licPretty(lic) { return String(lic || "")
        .replace(/CDLI-Terms-bespoke/g, "CDLI terms (bespoke terms)")
        .replace(/\bCC-([A-Z]{2}(?:-[A-Z]{2})*)-(\d\.\d)\b/g, "CC $1 $2")
        .replace(/\bCC-([A-Z]{2}(?:-[A-Z]{2})*)\b/g, "CC $1")
        .replace(/\bBY-(NC|SA|ND) (NC|SA|ND)\b/g, "BY-$1-$2"); }
    function textLicenceLabel(it) {
      var coll = (typeof fcCollOf === "function") ? fcCollOf(it) : {};
      var lic = String(it.licence_text || it.lic || coll.licence || "").trim();
      if (!lic || /^unknown$/i.test(lic)) return "Text licence: not recorded";
      return "Text licence: " + licPretty(lic) + " (as recorded)";
    }
    function textLicenceUrl(it) {
      var coll = (typeof fcCollOf === "function") ? fcCollOf(it) : {};
      var u = it.licence_url || coll.licence_url || "";
      if (/^https?:\/\//.test(u)) return u;
      if (/CDLI/i.test(textLicenceLabel(it))) return "https://cdli.earth/terms-of-use";
      return "";
    }
    /* Compact whole licence for the reader first screen: the short
       recorded licence code (it.lic), never the licence_text
       paragraph — the full licence text stays in About this edition.
       Text licence and photograph licence are separate pills. */
    function textLicenceShortLabel(it) {
      var lic = String(it.lic || it.licence_code || "").trim();
      if (!lic || /^unknown$/i.test(lic) || /^not-recorded$/i.test(lic))
        return textLicenceLabel(it);
      return "Text licence: " + licPretty(lic) + " (as recorded)";
    }
    function photoLicenceLabel(licence, hasPhoto) {
      if (!hasPhoto) return "Photograph: none bundled for this text \u2014 text only";
      var lic = String(licence || "").trim();
      if (!lic || /^not recorded$/i.test(lic))
        return "Photograph licence: not recorded";
      return "Photograph licence: " + licPretty(lic) +
        (/NC|NonCommercial/i.test(lic) && !/non-commercial/i.test(lic)
          ? " \u2014 Non-commercial (NC)" : "") + " (as recorded)";
    }
    function readerLicenceLineHtml(it, photoLicence, hasPhoto) {
      return '<p class="lab-reader-licences" data-reader-rights data-reader-licence-line>' +
        '<span class="lab-pill" data-text-licence>' +
        esc(textLicenceShortLabel(it)) + "</span>" +
        '<span class="lab-pill" data-photo-licence' +
        (hasPhoto && /NC|NonCommercial/i.test(photoLicence || "")
          ? ' data-nc-label="1"' : "") + ">" +
        esc(photoLicenceLabel(photoLicence, hasPhoto)) + "</span></p>";
    }
    function readerRightsHtml(it, hasPhoto) {
      var u = textLicenceUrl(it);
      return '<p class="lab-small" data-reader-rights><span class="lab-pill" data-text-licence>' +
        esc(textLicenceShortLabel(it)) + "</span> " +
        (u ? '<a class="lab-link" href="' + esc(u) + '" target="_blank" rel="noopener">Licence terms</a> ' : "") +
        '<span class="lab-pill" data-photo-licence>' +
        (hasPhoto ? "Photograph licence: separate from the text licence \u2014 see the photograph caption"
                  : "Photograph: none bundled for this text") + "</span></p>";
    }
    function fcMetaCoverageHtml() {
      var all = fcAllItems(), n = all.length, c = { civ: 0, dateLike: 0, notRec: 0, med: 0, genre: 0, royal: 0, kanesh: 0 };
      all.forEach(function (it) { var m = fcMeta(it);
        if (m.civilisation !== "not recorded") c.civ++;
        if (/not recorded/i.test(m.dateEra)) c.notRec++;
        else if (/(BCE|\bBC\b|\bCE\b|century|ca\.|c\.\s*\d|\d{3,4})/.test(m.dateEra)) c.dateLike++;
        if (m.mediumScript !== "not recorded") c.med++;
        if (m.genre !== "not recorded") c.genre++;
        if (it.coll === "royal") c.royal++;
        if (it.coll === "kanesh") c.kanesh++; });
      function pc(x) { return x.toLocaleString("en-GB") + " of " + n.toLocaleString("en-GB") +
        " (" + (Math.round(1000 * x / n) / 10) + "%)"; }
      return '<p class="lab-small" data-fc-meta-coverage><b>Metadata, counted honestly:</b> civilisation, medium/script and genre fields are present on ' +
        pc(c.civ) + " — but they are template-derived from collection and shelf for most texts, not per-text scholarly metadata, and are labelled as such. " +
        "Date/era is a period label on every text; only " + pc(c.dateLike) + " carry a date-like token, and " +
        c.notRec.toLocaleString("en-GB") + " state the per-text date is not recorded (including all " + c.royal.toLocaleString("en-GB") +
        " royal inscriptions); the " + c.kanesh.toLocaleString("en-GB") + " Kanesh tablets carry the corpus range ca. 1950–1850 BC, not a per-tablet date. " +
        "Wing counts (counted live from shelf/collection membership): 1 Mythology &amp; Sacred Epics " + fcWingCounts()[1].toLocaleString("en-GB") + " \u00b7 2 Biblical &amp; Religious Texts " + fcWingCounts()[2].toLocaleString("en-GB") + " \u00b7 3 Historical, Legal &amp; Archival Corpora " + fcWingCounts()[3].toLocaleString("en-GB") + " \u2014 every text in exactly one wing; Wing 1 tradition shelves sum to " + fcWingCounts()[1].toLocaleString("en-GB") + " (one shelf per text), while Wing 2 bible, canon and apocrypha shelves overlap and must not be summed. Wing 2 includes the Bible edition-books (overlapping translations of largely the same books), Apocrypha, Josephus, Dead Sea Scrolls texts, Apostolic Fathers, Qur\u2019an (Pickthall), Avesta and Nag Hammadi catalogue gaps \u2014 not distinct works; no unique-work count is claimed.</p>";
    }
    /* Dedupe identical adjacent title/caption strings at render. */
    function dedupeCaption(label, caption) {
      var cap = String(caption || "");
      [label + ": ", label + " — ", label + " - "].forEach(function (pre) {
        if (cap.indexOf(pre) === 0) cap = cap.slice(pre.length);
      });
      var parts = label.split(" — ");
      if (parts.length === 2 && parts[0] === parts[1]) label = parts[0];
      return { label: label, caption: cap };
    }
    /* Round 53: part suffix first, so parts 1/2/3 never truncate to
       the same card title (never dedupe multi-part works). */
    function fcPartBadge(it) {
      var m = String(it.des || "").match(/part (\d+) of (\d+)\s*$/i) ||
        String(it.id || "").match(/-part(\d+)$/);
      if (!m) return "";
      return '<span class="lab-part-badge">Part ' + m[1] + (m[2] ? " of " + m[2] : "") + "</span> ";
    }
    function fcUnit(it, n) {
      var u;
      if (it.coll === "bible") u = ["verse", "verses"];
      else if (it.coll === "royal") u = ["translation unit", "translation units"];
      else if (/^greek-drama-/.test(it.id || "") || /drama/i.test(it.per || "")) u = ["speech block", "speech blocks"];
      else if (/^roman-aeneid/.test(it.id || "")) u = ["verse line", "verse lines"];
      else if (["grecoroman","mythology","apocrypha","dss","asia","norseirish","egyptian"].indexOf(it.coll) >= 0) u = ["passage", "passages"];
      else u = ["line", "lines"];
      return n === 1 ? u[0] : u[1];
    }
    function translatorLineHtml(it) {
      fcMetadataDefaults(it);
      var t = String(it.translator || "");
      var dated = /\b(1[0-8]\d\d|19[0-4]\d)\b/.test(t + " " + (it.edition || "")) &&
        !/dated translation/i.test(t);
      return '<p class="lab-fc-translator" data-translator-line>Translator: ' + esc(t) +
        (dated ? " (dated translation \u2014 wording of its time)" : "") + "</p>";
    }
    function fcShortBadge(it) {
      var lines = it.stub ? it.lc : (it.lines ? it.lines.length : it.lc);
      var eng = it.stub ? it.ec : fcEngLines(it);
      var _n = function (x) { return Number(x).toLocaleString("en-GB"); };
      if (it.auto) return "Automated \u00b7 " + _n(eng) + "/" + _n(lines) + " " + fcUnit(it, lines);
      if (it.coll === "royal") return "Edition \u00b7 " + _n(eng) + "/" + _n(lines) + " " + fcUnit(it, lines);
      if (it.english_kind === "catalogue") return "Catalogue entry \u00b7 " + fcPlural(lines, "note", "notes");
      /* Round 55: the status class is visible on the row itself
         (Partial / Provisional / Retelling / Full \u2026), never
         hidden in a tooltip a phone cannot show. */
      var tok = statusTokenOf(it).split(" \u00b7 ")[0]
        .replace(/ English here$/, "").replace(/ English$/, "").replace(/^Full read-through$/, "Full");
      if (!eng) return tok + " \u00b7 " + _n(lines) + " " + fcUnit(it, lines);
      if (eng === lines && /Partial/.test(tok))
        return "Partial edition \u00b7 " + _n(lines) + " " + fcUnit(it, lines) + " loaded";
      return tok + " \u00b7 " + _n(eng) + "/" + _n(lines) + " " + fcUnit(it, lines);
    }
    function fcCompactMeta(it, firstEn) {
      if (it.coll === "kanesh") return (firstEn && firstEn[2]) ? String(firstEn[2]).slice(0, 90) : "";
      if (it.coll === "rimanum" || it.coll === "royal") return fcShortColl(it.coll) + (it.per ? " · " + it.per : "");
      var bits = [];
      /* Round 60: distinguishing period/genre first; shared provenance
         is stated once in the count line, not truncated on every row. */
      if (it.per) bits.push(it.per);
      if (it.prov && !state.fcSharedProv && it.prov !== it.per) bits.push(it.prov);
      if (firstEn && firstEn[2]) bits.push(String(firstEn[2]).slice(0, 90));
      return bits.join(" · ") || fcMetaLine(it);
    }
    function fcBadge(it, skipProv) {
      var tok = statusTokenOf(it);
      var lines = it.stub ? it.lc : (it.lines ? it.lines.length : it.lc);
      var eng = fcEngLines(it);
      var parts = [tok];
      if (eng > 0 && tok.indexOf("Catalogue entry") !== 0 && tok.indexOf("Undeciphered") !== 0)
        parts.push(/Partial/.test(tok) && eng === lines
          ? lines.toLocaleString("en-GB") + " " + fcUnit(it, lines) + " loaded (partial edition \u2014 not the whole work)"
          : "English " + eng.toLocaleString("en-GB") + " of " +
            lines.toLocaleString("en-GB") + " " + fcUnit(it, lines));
      else if (!eng && lines > 0 && tok.indexOf("No English") === 0)
        parts.push(fcPlural(lines, "source line", "source lines") + ", none translated");
      /* Round 57: never "complete" above a short count — name the gap. */
      if (eng > 0 && lines > eng)
        parts.push((lines - eng).toLocaleString("en-GB") + " " + fcUnit(it, lines - eng) + " without English");
      if (!skipProv && it.status_prov && !(tok.indexOf("English") >= 0 && /english/i.test(it.status_prov))) parts.push(String(it.status_prov).replace(/\(dated\)\s*$/, "(dated translation — wording of its time)"));
      return parts.join(" \u00b7 ");
    }
    function fcCollOf(it) {
      return (state.fcData.collections || []).filter(function (c) {
        return c.id === it.coll;
      })[0] || {};
    }
    function fcGroupOf(it) {
      var c = fcCollOf(it);
      return c.group || it.coll;
    }
    function fcGroups() {
      return (state.fcData.groups || []).slice().sort(function (a, b) {
        return (a.rank || 0) - (b.rank || 0);
      });
    }
    function fcGroupLabel(gid) {
      var g = fcGroups().filter(function (x) { return x.id === gid; })[0];
      return g ? g.label : gid;
    }
    function fcShortColl(coll) {
      var c = (state.fcData.collections || []).filter(function (x) {
        return x.id === coll;
      })[0];
      return c ? (c.short || c.label) : coll;
    }
    function fcHasEnglish(it) {
      if (it.english_kind === "catalogue") return false;
      if (it.stub) return it.ec > 0;
      return it.lines.some(function (l) { return !!l[2]; });
    }
    function fcEngLines(it) {
      if (it.english_kind === "catalogue") return 0;
      if (it.stub) return it.ec;
      return it.lines.reduce(function (n, l) { return n + (l[2] ? 1 : 0); }, 0);
    }
    function fcFold(x) { return String(x || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/['\u2019\u02bc`]/g, ""); }
    /* Search aliases: names readers actually type, incl. anthology
       constituent works, so every text is findable by name. */
    var FC_ALIASES = [
      [/qur|koran/, " quran koran qur'an al-quran "],
      [/king james|kjv|catalogue.*bible|bible.*catalogue/, " kjv king james authorised version authorized version "],
      [/apostolic fathers|lightfoot/, " clement ignatius polycarp didache hermas barnabas diognetus papias quadratus apostolic fathers "],
      [/nag hammadi|pistis/, " nag hammadi gospel of thomas gospel of philip gospel of truth secret book of james gospel of mary gospel of judas apocryphon of john "],
      [/dead sea|dss|qumran/, " dead sea scrolls dss qumran community rule damascus document war scroll temple scroll copper scroll thanksgiving hymns pesher "],
      [/lebor gab/, " lebor gabala book of invasions book of the taking of ireland "],
      [/tain|táin|cattle/, " tain bo cuailnge cattle raid of cooley "],
      [/bhagavata/, " bhagavata purana srimad bhagavatam books i ii "],
      [/ecclesiazusae/, " ecclesiazusae assemblywomen aristophanes "],
      [/popol/, " popol vuh maya council book "],
      [/florentine/, " florentine codex sahagun general history of the things of new spain "],
      [/pyramid texts/, " pyramid texts maspero unis teti pepi "],
      [/coffin texts/, " coffin texts lacau "],
      [/five suns|leyenda/, " five suns leyenda de los soles "],
      [/charles.*apocrypha|apocrypha.*charles/, " 1 enoch jubilees testament of the twelve patriarchs psalms of solomon ascension of isaiah "],
      [/james.*apocryphal|apocryphal new testament/, " protoevangelium gospel of peter acts of paul acts of thomas gospel of nicodemus "],
      [/rogers|cuneiform parallels/, " ur-nammu lipit-ishtar eshnunna hammurabi law code laws "],
      [/breasted|ancient records of egypt/, " palermo stone diary of merer hymn to the aten "],
      [/apollodorus|bibliotheca/, " deucalion pyrrha prometheus heracles theseus perseus library "],
      [/mahabharata/, " manu flood matsya bhagavad gita "],
      [/gilgamesh/, " gilgamesh utnapishtim flood enkidu "],
      [/baal cycle|aqhat|keret/, " baal aqhat keret ugaritic levantine "],
      [/kumarbi|ullikummi|hedammu|telepinu|illuyanka/, " kumarbi ullikummi hedamu telepinu illuyanka hittite hurrian "],
      [/kalevala/, " kalevala finnish karelian vainamoinen "],
      [/beowulf/, " beowulf old english anglo-saxon grendel "]
    ];
    function fcAliases(it) {
      var hay = fcFold((it.des || "") + " " + (it.coll || "") + " " + (it.shelves || ""));
      var out = "";
      FC_ALIASES.forEach(function (a) { if (a[0].test(hay)) out += a[1]; });
      return out;
    }
    function fcFiltered() {
      var key = [state.fcQuery, state.fcColl, state.fcEnglishOnly,
        state.fcSort, state.fcStubs.length,
        state.fcData ? state.fcData.items.length : 0,
        Object.keys(state.fcLazy || {}).length].join("|");
      if (state.fcFilterCache && state.fcFilterKey === key)
        return state.fcFilterCache;
      var q = fcFold(state.fcQuery.trim()).replace(/^(?:the )?book of ([a-z]+)$/,"$1");
      var list = fcAllItems().filter(function (it) {
        if (state.fcColl.indexOf("shelf:") === 0) {
          var shelf = state.fcColl.slice(6);
          var shelves = Array.isArray(it.shelves) ? it.shelves.join(" ") : (it.shelves || "");
          if ((" " + shelves + " ").indexOf(" " + shelf + " ") < 0) return false;
        } else if (state.fcColl !== "all" && fcGroupOf(it) !== state.fcColl) return false;
        if (state.fcEnglishOnly && !fcHasEnglish(it)) return false;
        if (!q) return true;
        var hay = (it.des + " " + (it.p || "") + " " + (it.per || "") + " " +
          (it.prov || "") + " " + (fcCollOf(it).label || "") + " " +
          (Array.isArray(it.shelves) ? it.shelves.join(" ") : (it.shelves || "")) + " " + (it.lic || "") + fcAliases(it) +
          (it.transliteration_access_mode === "LINK_ONLY"
            ? " transliteration link only external nc " + (it.url || "") : "")); hay = fcFold(hay);
        var title = fcFold(it.des || "");
        var wb = new RegExp("(^|[^a-z0-9])" + q.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "([^a-z0-9]|$)");
        if (wb.test(title) || wb.test(fcFold(it.p || ""))) { it._tier = 1; return true; }
        if (title.indexOf(q) >= 0) { it._tier = 2; return true; }
        if (hay.indexOf(q) >= 0) { it._tier = 3; return true; }
        if (it.stub) return false;
        var lineHit = it.lines.some(function (l) {
          return fcFold((l[1] || "") + " " + (l[2] || "") + " " + (l[3] || ""))
            .indexOf(q) >= 0;
        });
        if (lineHit) it._tier = 4;
        return lineHit;
      });
      var rank = {};
      (state.fcData.collections || []).forEach(function (c) {
        var g = fcGroups().filter(function (x) { return x.id === c.group; })[0];
        rank[c.id] = (g ? g.rank * 100 : 900) + (c.rank || 0);
      });
      var BOOK_ORDER = ["GEN","EXO","LEV","NUM","DEU","JOS","JDG","RUT","1SA","2SA","1KI","2KI","1CH","2CH","EZR","NEH","EST","JOB","PSA","PRO","ECC","SNG","ISA","JER","LAM","EZK","DAN","HOS","JOL","AMO","OBA","JON","MIC","NAM","HAB","ZEP","HAG","ZEC","MAL","TOB","JDT","ESG","WIS","SIR","BAR","LJE","S3Y","SUS","BEL","1MA","2MA","1ES","MAN","PS151","3MA","2ES","4MA","DAG","MAT","MRK","LUK","JHN","ACT","ROM","1CO","2CO","GAL","EPH","PHP","COL","1TH","2TH","1TI","2TI","TIT","PHM","HEB","JAS","1PE","2PE","1JN","2JN","3JN","JUD","REV"];
      var nat = function (a, b) { return a.des.localeCompare(b.des, "en-GB", { numeric: true }); };
      var bookRank = function (it) { var i = BOOK_ORDER.indexOf(it.p || ""); return i < 0 ? 999 : i; };
      var catLast = function (a, b) {
        return ((a.english_kind === "catalogue" ? 1 : 0) - (b.english_kind === "catalogue" ? 1 : 0));
      };
      list.sort(function (a, b) {
        if (q && (a._tier || 3) !== (b._tier || 3)) return (a._tier || 3) - (b._tier || 3);
        if (state.fcSort === "kanesh")
          return ((a.coll === "kanesh" ? 0 : 1) - (b.coll === "kanesh" ? 0 : 1)) ||
            (rank[a.coll] - rank[b.coll]) || catLast(a, b) || nat(a, b);
        if (state.fcSort === "az") return catLast(a, b) || nat(a, b);
        if (state.fcSort === "english")
          return catLast(a, b) || fcEngLines(b) - fcEngLines(a) ||
            statusTokenOf(a).localeCompare(statusTokenOf(b)) || nat(a, b);
        /* Bible shelves read in canonical book order, Genesis first;
           catalogue gaps always last, never mixed into a read-through. */
        if (state.fcColl.indexOf("shelf:bible-") === 0 || state.fcColl.indexOf("shelf:canon-") === 0)
          return catLast(a, b) || (bookRank(a) - bookRank(b)) || nat(a, b);
        /* start-here collections first (data-driven group/collection rank). */
        return (rank[a.coll] - rank[b.coll]) || catLast(a, b) ||
          ((fcHasEnglish(a) ? 0 : 1) - (fcHasEnglish(b) ? 0 : 1)) || nat(a, b);
      });
      state.fcFilterKey = key; state.fcFilterCache = list;
      return list;
    }
    function fcTitlesMatching() {
      var q = fcFold(state.fcQuery.trim());
      var t = state.fcData.titles || [];
      if (state.fcColl !== "all")
        t = t.filter(function (x) { return (x.group || "cuneiform") === state.fcColl; });
      if (!q) return t;
      return t.filter(function (x) {
        /* "link only" matches only true LINK_ONLY titles; IN_APP famous
           texts (even with NC transliteration) never match it. */
        var extra = isLinkOnlyRow(x) ? " link only external nc " + (x.url || "")
          : x.access_mode === "IN_APP" ? " read here in english in app" +
              (x.transliteration_access_mode === "LINK_ONLY" ? " transliteration link only external nc " + (x.url || "") : "")
            : " catalogue entry";
        return fcFold(x.title + " " + (x.state || "") + " " + (x.note || "") + extra)
          .indexOf(q) >= 0;
      });
    }
    function fcSoundOn() {
      return !state.plain;
    }
    function fcFontHtml() {
      var i = FC_FONTS.indexOf(state.fcFont);
      return '<span class="lab-fc-font" role="group" aria-label="Text size">' +
        '<button type="button" class="lab-chip" data-act="fc-font-down" aria-label="Smaller text"' +
        (i <= 0 ? " disabled" : "") + '>A−</button>' +
        '<button type="button" class="lab-chip" data-act="fc-font-up" aria-label="Larger text"' +
        (i >= FC_FONTS.length - 1 ? " disabled" : "") + '>A+</button></span>';
    }
    function fcLegendHtml() {
      return '<p class="lab-fc-legend" data-fc-legend>Plain text = English. ' +
        "Every text states its source, licence and completeness on its card " +
        "and in About: public-domain dated translations, CC BY provisional " +
        "Dead Sea Scrolls working translations (AI-assisted, never a scholarly " +
        "edition), automated Kanesh English (labelled), AI-assisted archive " +
        "English (labelled), and catalogue entries where no lawful English " +
        "can be bundled. " +
        '<span class="lab-fc-tag">word meanings</span> + side bar = word-by-word ' +
        "gloss, not a translation. Gaps are shown as gaps, never invented.</p>";
    }
    /* Sealed licence register: every number computed from the loaded
       shard + search index, never a stored claim. NC/SA material is
       NC transliteration stripped 26 December 2026, LINK_ONLY external, zero NC bytes bundled; no NC edition English is copied. */
    /* Round 47: NC counts computed from shipped TABLET_PHOTOS at render;
       byte sizes are the shipped files' sizes, keyed by file so a swapped
       photograph changes the total only when this table is recounted. */
    var NC_PHOTO_BYTES = {"assets/rm-0b6e8af5cc5c.webp":52960,"assets/rm-b4a37ce8438a.webp":67752,"assets/rm-c97663cb67f8.webp":94878,"assets/rm-f514fdf52fa9.webp":75740,"assets/rm-62f118d07c3b.webp":67848,"assets/rm-a398d99fa0ba.webp":46358,"assets/rm-96b5e27bd306.webp":88392,"assets/rm-d1d0cb6d21e2.webp":99500,"assets/rm-8a03a20d56c8.webp":76474,"assets/rm-0b478c887476.webp":52978,"assets/rm-96f361e2ebe9.webp":68752,"assets/rm-115986617866.webp":65262,"assets/rm-986b15e330c5.webp":80368,"assets/rm-99e8d1e7ac4f.webp":37966,"assets/rm-3c9982a7542f.webp":53688,"assets/rm-eba4fe0a9d6c.webp":36898,"assets/rm-e4dcfd063316.webp":36634,"assets/rm-aac25a274490.webp":50640,"assets/rm-785f6eca37e1.webp":40722,"assets/rm-c3120e57d35f.webp":43120};
    function ncMediaCountText() {
      var _seenNc = {};
      var photos = (typeof TABLET_PHOTOS !== "undefined" ? TABLET_PHOTOS : []).filter(function (x) {
        if (!x.photo || !x.photo.image_url || _seenNc[x.photo.image_url]) return false;
        _seenNc[x.photo.image_url] = 1; return true;
      });
      var nc = photos.filter(function (x) { return /NC|NonCommercial/i.test(x.photo.licence || ""); });
      var bytes = nc.reduce(function (n, x) { return n + (NC_PHOTO_BYTES[x.photo.image_url] || 0); }, 0);
      return nc.length + " of the " + photos.length + " bundled famous-tablet photographs are CC BY-NC-SA 4.0 (" +
        bytes.toLocaleString("en-GB") + " bundled bytes), each labelled NC wherever it is shown as a cover, card or reader head, with attribution and licence link in the tablet gallery.";
    }
    function ncCoverLabel(photo, noLink) {
      if (!photo || !/NC|NonCommercial/i.test(photo.licence || "")) return "";
      return '<span class="lab-pill lab-tp-nc" data-nc-label="1">Photograph licence: Non-commercial (NC) \u2014 ' + esc(photo.licence) + " (as recorded)</span>" +
        (photo.attribution ? '<span class="lab-tp-attr">' + esc(photo.attribution) + "</span>" : "") +
        (!noLink && photo.licence_url ? '<a class="lab-link" href="' + esc(photo.licence_url) + '" target="_blank" rel="noopener">Licence</a>' : "");
    }
    function fcRegisterHtml() {
      var items = state.fcData.items || [], titles = state.fcData.titles || [];
      var all = fcAllItems();
      var inApp = titles.filter(function (x) { return x.access_mode === "IN_APP"; });
      var total = fcGrandCounts();
      function licClass(it) {
        var lic = String(it.lic || "");
        if (/CC BY-NC|BY-NC-SA/.test(lic)) return "Non-commercial (NC)";
        if (/CC BY-SA/.test(lic)) return "CC BY-SA";
        if (/CC BY/.test(lic)) return "CC BY";
        if (/CC0/.test(lic)) return "CC0";
        if (/Public Domain/i.test(lic)) return "Public domain";
        if (/CDLI/.test(lic) || it.coll === "kanesh") return "CDLI Terms";
        if (it.coll === "royal") return "CC BY-SA";
        if (/Catalogue/.test(lic)) return "Catalogue / link-only";
        return "Other / per-text";
      }
      var licCounts = {};
      all.forEach(function (it) {
        var k = licClass(it);
        licCounts[k] = licCounts[k] || { items: 0, eng: 0 };
        licCounts[k].items++; licCounts[k].eng += fcEngLines(it);
      });
      var licRows = Object.keys(licCounts).sort().map(function (k) {
        return '<div class="lab-kv"><b>' + esc(k) + ":</b> " +
          fcPlural(licCounts[k].items, "text", "texts") + " · " +
          licCounts[k].eng.toLocaleString("en-GB") + " English lines.</div>";
      }).join("");
      var rows = fcGroups().map(function (g) {
        var mine = all.filter(function (it) { return fcGroupOf(it) === g.id; });
        var cc = fcCounts(mine);
        var colls = (state.fcData.collections || []).filter(function (c) {
          return c.group === g.id;
        });
        return '<div class="lab-kv" data-fc-register-group="' + esc(g.id) + '"><b>' +
          esc(g.label) + ":</b> " + fcPlural(cc.items, "text", "texts") +
          " · " + fcPlural(cc.lines, "line", "lines") + " · " +
          cc.eng.toLocaleString("en-GB") + " with English. " +
          colls.map(function (c) {
            return esc(c.source) + " — " + esc(c.licence) +
              (c.attribution ? " Attribution: " + esc(c.attribution) : "") +
              (c.licence_url ? ' <a class="lab-link" href="' + esc(c.licence_url) +
                '" target="_blank" rel="noopener">Licence</a>' : "");
          }).join(" ") + "</div>";
      }).join("");
      var famousRows = items.filter(function (it) { return it.coll === "famous"; })
        .map(function (it) {
          var cc = fcCounts([it]);
          return '<div class="lab-kv"><b>' + esc(it.des) + ":</b> " +
            cc.eng.toLocaleString("en-GB") + " of " +
            fcPlural(cc.lines, "line", "lines") + " in English. " +
            esc(it.attribution || "") + " — " + esc(it.licence_text || "") + "</div>";
        }).join("");
      return '<div class="lab-layer" data-fc-register><h3>Licence register — sealed</h3>' +
        '<p class="lab-small">What is bundled in this Texts library, worked out ' +
        "from the texts themselves. Lazy collections load only when a text is " +
        "opened. " + fcPlural(inApp.length, "start-here text is", "start-here texts are") + " readable here; " +
        "catalogue entries state honest gaps and link-only material plainly. " +
        "The King James Version is not bundled in the United Kingdom (Crown " +
        "prerogative); the World English Bible British Edition with " +
        "Deuterocanon is bundled in full instead, public domain. Dead Sea " +
        "Scrolls CC BY texts are provisional AI-assisted working translations " +
        "by Learn of Christ, attributed on each text, never a scholarly " +
        "edition; non-commercial-licensed scroll transcriptions are linked, " +
        "not bundled.</p>" + rows +
        "<h3>Licences in this library, counted from the texts</h3>" + licRows +
        '<div class="lab-kv" data-fc-auto-seal><b>Automated English, labelled:</b> ' +
        total.autoEng.toLocaleString("en-GB") + " of the " +
        total.eng.toLocaleString("en-GB") + " English lines are CDLI automated " +
        "(machine) translation on Kanesh tablets, labelled automated on every " +
        "card and tablet.</div>" +
        "<h3>Cuneiform famous texts — source, licence, attribution per work</h3>" +
        famousRows +
        '<h3>Licence captures, verbatim (27 December 2026)</h3>' +
        '<div class="lab-kv" data-licence-capture="cdli"><b>CDLI Terms (text; the &ldquo;CDLI-Terms-bespoke&rdquo; label on Cyrus Cylinder BM 090920 / P386349 and Kanesh tablets):</b> ' +
        '&ldquo;Text in the pages of CDLI may be freely copied, aggregated and re-used according to common and fair academic practice; we request, in the case of re-use of considerable textual data, ' +
        'that mention be made of the source of such material, with reference to CDLI and its source: CDLI (cdli.earth).&rdquo; ' +
        'CDLI images are separate: &ldquo;Images presented online by the research project Cuneiform Digital Library Initiative (Oxford/Berlin/Los Angeles) are for the non-commercial use of students, scholars, and the public&rdquo; and ' +
        '&ldquo;Commercial use or publication of these images is prohibited without prior written permission&rdquo; — so no CDLI photograph is bundled under the text terms. ' +
        'The Cyrus Cylinder photograph here is Mike Peel via Wikimedia Commons, CC BY-SA 4.0. Source: <a class="lab-link" href="https://cdli.earth/terms-of-use" target="_blank" rel="noopener">cdli.earth/terms-of-use</a></div>' +
        '<div class="lab-kv" data-licence-capture="perseus"><b>Perseus (Greek drama, e.g. Aeschylus — Eumenides, Smyth translation):</b> TEI header, verbatim: ' +
        '&ldquo;Available under a Creative Commons Attribution-ShareAlike (CC BY-SA) license.&rdquo; The TEI header states no version number, so no CC BY-SA version is pinned here: the version is not stated in the source capture and must not be quoted as 4.0 on this evidence. Credit Perseus Digital Library and the translator; derivatives share-alike.</div>' +
        '<div class="lab-kv" data-licence-capture="webbe"><b>World English Bible British Edition (WEBBE) dedication:</b> ' +
        '&ldquo;The World English Bible British Edition is not copyrighted. It is in the Public Domain. However &lsquo;World English Bible&rsquo; is a Trademark.&rdquo; ' +
        '&ldquo;You may copy, publish, proclaim, distribute, redistribute, sell, give away, quote, memorize, read publicly, broadcast, transmit, share, back up, post on the Internet, print, reproduce, preach, teach from, and use the World English Bible as much as you want&rdquo; — ' +
        'changed text must not be called the World English Bible. Source: <a class="lab-link" href="https://ebible.org/eng-webbe/copyright.htm" target="_blank" rel="noopener">ebible.org/eng-webbe/copyright.htm</a></div>' +
        '<div class="lab-kv" data-licence-capture="bsb"><b>Berean Standard Bible (66 edition-books):</b> publisher terms, verbatim: &ldquo;The Berean Bible and Majority Bible texts are officially dedicated to the public domain as of April 30, 2023. All uses are freely permitted.&rdquo; and &ldquo;For derivative works that vary from the official text, we respectfully request that the Berean name is not used&rdquo; (a request, not a condition; the verse words here are unchanged). eBible copyright page: &ldquo;Berean Standard Bible / Public Domain&rdquo;. No CC0 instrument is stated in either capture, so none is claimed. Sources: <a class="lab-link" href="https://ebible.org/engbsb/copyright.htm" target="_blank" rel="noopener">ebible.org/engbsb/copyright.htm</a> · <a class="lab-link" href="https://berean.bible/terms.htm" target="_blank" rel="noopener">berean.bible/terms.htm</a> (captured 27 December 2026)</div>' +
        '<div class="lab-kv" data-licence-capture="asv"><b>American Standard Version 1901 (66 edition-books):</b> CCEL work page, verbatim: &ldquo;The American Standard Version of the Holy Bible (1901)&rdquo; — &ldquo;Rights: Public Domain&rdquo;. First published 1901 (Thomas Nelson &amp; Sons); copyright long expired. Source: <a class="lab-link" href="https://www.ccel.org/ccel/b/bible/asv/cache/asv.txt" target="_blank" rel="noopener">ccel.org ASV text</a> (checked 27 December 2026)</div>' +
        '<div class="lab-kv" data-licence-capture="ylt"><b>Young\u2019s Literal Translation (66 edition-books, 1898 edition file):</b> eBible copyright page, verbatim: &ldquo;Young\u2019s Literal Translation of the Holy Bible / Public Domain / Translation by: Robert Young / This public domain Bible translation is brought to you courtesy of eBible.org.&rdquo; Robert Young died in 1888, so UK copyright expired at the end of 1958. The eBible file is the 1898 edition (module engylt1898eb), labelled as such here. Source: <a class="lab-link" href="https://ebible.org/engylt/copyright.htm" target="_blank" rel="noopener">ebible.org/engylt/copyright.htm</a> (captured 27 December 2026)</div>' +
        '<div class="lab-kv" data-licence-capture="darby"><b>Darby Translation (66 edition-books, eBible file dated 1871/1884):</b> eBible copyright register, verbatim row: &ldquo;Darby Translation | 1871, 1884 | Public Domain | J. N. Darby | engDBY&rdquo;. J. N. Darby died in 1882, so UK copyright expired at the end of 1952. The digital file does not itself claim to be the 1890 complete-Bible printing, and is not labelled as that printing here. Source: <a class="lab-link" href="https://ebible.org/Scriptures/copyright.php" target="_blank" rel="noopener">ebible.org/Scriptures/copyright.php</a> (captured 27 December 2026)</div>' +
        '<div class="lab-kv" data-licence-capture="erv"><b>English Revised Version with Apocrypha (80 edition-books; New Testament 1881, Old Testament 1885, Apocrypha 1895):</b> eBible copyright page, verbatim: &ldquo;The Revised Version of the Holy Bible (1895) with Apocrypha / Public Domain / This work is in the Public Domain. You may copy and use it freely.&rdquo; and &ldquo;The Revised Version of the Holy Bible is in the Public Domain. Copy freely.&rdquo; Source: <a class="lab-link" href="https://ebible.org/eng-rv/copyright.htm" target="_blank" rel="noopener">ebible.org/eng-rv/copyright.htm</a> (captured 27 December 2026)</div>' +
        '<div class="lab-kv" data-licence-capture="thompson"><b>Gilgamesh, Thompson 1928:</b> public domain by expiry, not by dedication \u2014 no CC0 instrument applies and none is linked. R. Campbell Thompson (21 August 1876 \u2013 23 May 1941; CDLI Wiki dates &ldquo;21 August 1876 - 23 May 1941&rdquo;), so UK copyright in the 1928 translation expired at the end of 2011. Attribution here is good practice, not a licence condition. The modern George translation remains in copyright and is linked, not copied. Source for dates: <a class="lab-link" href="https://www.cdli.ox.ac.uk/wiki/doku.php?id=campbell_thompson_reginald" target="_blank" rel="noopener">CDLI Wiki — Campbell Thompson, Reginald</a> (checked 27 December 2026)</div>' +
        '<div class="lab-kv" data-licence-capture="bm90920"><b>Cyrus Cylinder, British Museum 90920:</b> text terms are the CDLI terms captured above; the photograph bundled here is Mike Peel via Wikimedia Commons, CC BY-SA 4.0, accession 90920 stated on the file page itself. No British Museum NC photograph is bundled for this object.</div>' +
        '<div class="lab-kv" data-licence-register-per-version><b>Bible versions, per version (616 edition-books):</b> WEB + Deuterocanon 81, ASV 1901 66, Douay-Rheims Challoner 73, Young\u2019s Literal (1898 file) 66, Darby (1871/1884 file) 66, Geneva 1599 66, Berean Standard 66, Revised Version + Apocrypha 80, Brenton Septuagint 52. Each book carries its own version\u2019s licence text and link in About; there is no single Bible-collection licence.</div>' +
        '<div class="lab-kv" data-nc-media-index><b>Non-commercial (NC) media, counted:</b> ' + ncMediaCountText() + ' ' +
        'Record media carry no CC BY-NC licence in the shipped record files. NC edition text/transliteration bundled bytes remain zero (LINK_ONLY).</div>' +
        '<div class="lab-kv" data-fc-register-append><b>Front-matter scrub (24 December 2026):</b> ' +
        "Project Gutenberg header and publisher boilerplate are removed before " +
        "bundling; transcriber credit is kept with no publisher boilerplate.</div>" +
        '<div class="lab-kv" data-fc-register-nc-scope><b>Licence scope (26 December 2026):</b> ' +
        "5 LINK_ONLY eBL fragment pointers bundle zero text or photography; " +
        "no NC edition English is copied. NC-licensed transliteration for 13 " +
        "famous texts (180,289 bytes) was stripped 26 December 2026: zero NC " +
        "transliteration bytes are bundled; that transliteration is LINK_ONLY " +
        "external at each text's exact source URL (Ugaritic: corpus dataset DOI " +
        "with KTU range labelled), badged \u201c" + NC_BADGE + "\u201d, while the " +
        "original provisional English stays readable here. Gilgamesh and Enuma " +
        "Elish English is public-domain; the modern NC editions are linked, " +
        "not copied.</div>" +"</div>";
    }
    function fcTitlesHtml() {
      var t = state.fcData.titles || [];
      return '<details class="lab-details" data-details="fc-titles"><summary>' +
        "Start-here texts — what is readable here and what is honestly missing (" +
        t.length + ')</summary><div class="lab-layer">' +
        '<p class="lab-small">Readable texts open here in full English. ' +
        "Provisional, abridged, partial, retelling and catalogue texts say so " +
        "plainly on the card and the text. Gaps and lost endings are stated, " +
        "never filled in.</p>" +
        fcGroups().map(function (g) {
          var mine = t.filter(function (x) { return (x.group || "cuneiform") === g.id; });
          if (!mine.length) return "";
          return "<h3>" + esc(g.label) + "</h3>" + mine.map(function (x) {
            var inApp = x.access_mode === "IN_APP";
            var linkOnly = isLinkOnlyRow(x), perTextUrl = safeHttps(x.url);
            return '<div class="lab-kv"' +
              (inApp ? ' data-access-mode="IN_APP" data-commercial-safe="' +
                (x.commercial_safe ? "1" : "0") + '"'
                : linkOnly ? ' data-access-mode="LINK_ONLY"' : "") +
              "><b>" + esc(x.title) + "</b> — " +
              esc(x.state) + ". " + esc(x.note) +
              (inApp ? ' <span class="lab-pill">Read here in English</span>' +
                  translitLinkOnlyBadgeHtml(x)
                : linkOnly ? linkOnlyBadgeHtml()
                : ' <span class="lab-pill">Catalogue entry — not readable here</span>') +
              (perTextUrl ? ' <a class="lab-link" style="min-height:44px" href="' + esc(perTextUrl) +
                '" target="_blank" rel="noopener"' +
                (linkOnly ? ' data-link-only-url="1"' : "") + ">" +
                (linkOnly ? "Open this exact text at the source" : "Source / modern edition") +
                " (Text licence: " + esc(x.licence || "not recorded") + " (as recorded))</a>"
                : linkOnly ? ' <span class="lab-small">No per-text source URL is recorded for this row, so no generic catalogue link is substituted.</span>' : "") + "</div>";
          }).join("");
        }).join("") + "</div></details>";
    }


    /* ===== Tablet photos top-50 (sealed patch 27 Dec 2026) =====
       photo_fields.json applied verbatim: items grouped by reader_id in
       file order, labelled work + tablet. Licence-checked exact photograph or
       honest no-photo plate — never a generic/wrong tablet. Counts are
       computed from this array, never stored. NC = visible
       non-commercial label. Image URLs were fetch-checked at build;
       any failure was demoted to no-photo before shipping. */
    var TABLET_PHOTOS = [{"reader_id":"enuma_elish_complete","work":"Enuma Elish","tablet":"I","photo":{"image_url":"assets/rm-0b6e8af5cc5c.webp","source_page_url":"https://theosislibrary.com/sources/","accession":"BM 45528 + 46614","museum":"British Museum","licence":"CC BY-NC-SA 4.0","licence_url":"https://creativecommons.org/licenses/by-nc-sa/4.0/","attribution":"© The Trustees of the British Museum. Shared under a Creative Commons Attribution-NonCommercial-ShareAlike 4.0 International (CC BY-NC-SA 4.0) licence.","caption":"Enuma Elish — I: BM 45528 + 46614, British Museum. Exact tablet photographed; fragment/join limits in notes.","commercial_safe":0,"notes":"No single complete Tablet I survives. BM 45528 + 46614 is Talon manuscript b, one-column, lines 1-48 and 130-161 with catchline/colophon. Image shows BM.45528 component only, not the whole join or a complete Tablet I. Theosis sources page opened 2026-12-27 lists BM.45528 among eBL tablets used, photographs of the British Museum via eBL fragment photo API, (c) Trustees of the British Museum CC BY-NC-SA 4.0 (non-commercial, share-alike). K.5419.c is a genuine small Tablet I fragment (14+8 lines) and was not used as principal."},"photo_status":"verified_exact_lawful","no_photo_reason":null,"accession_lead":"BM 45528 + 46614","museum_lead":"British Museum"},{"reader_id":"enuma_elish_complete","work":"Enuma Elish","tablet":"II","photo":{"image_url":"assets/rm-b4a37ce8438a.webp","source_page_url":"https://www.ebl.lmu.de/library/BM.40559","accession":"BM 40559","museum":"British Museum","licence":"CC BY-NC-SA 4.0","licence_url":"https://creativecommons.org/licenses/by-nc-sa/4.0/","attribution":"© The Trustees of the British Museum. Shared under a Creative Commons Attribution-NonCommercial-ShareAlike 4.0 International (CC BY-NC-SA 4.0) licence.","caption":"Enuma Elish — II: BM 40559, British Museum. Exact tablet photographed; fragment/join limits in notes.","commercial_safe":0,"notes":"Talon manuscript a: one-column tablet, lines 1-40 and 133-162; exact accession/work confirmed from Talon edition. Photo via eBL fragment photo API under eBL's stated British Museum photograph terms CC BY-NC-SA 4.0 (non-commercial, share-alike), checked on opened Theosis sources page and sibling BM fragments (legs B/C). Caveat, same basis as leg C Etana III K.19530: eBL library page fetched 200 on 2026-12-27 but JS-only/no extractable text, and no direct tablets-used listing was found; do not claim direct eBL listing confirmation."},"photo_status":"verified_exact_lawful","no_photo_reason":null,"accession_lead":"BM 40559","museum_lead":"British Museum"},{"reader_id":"enuma_elish_complete","work":"Enuma Elish","tablet":"III","photo":{"image_url":"assets/rm-e27ffaa38480.webp","source_page_url":"https://commons.wikimedia.org/wiki/File:Enuma_Elish_K.3473.jpg","accession":"K.3473 + 79-7-8,296 + Rm.615","museum":"British Museum","licence":"CC BY-SA 4.0","licence_url":"https://creativecommons.org/licenses/by-sa/4.0/","attribution":"Zunkir, via Wikimedia Commons","caption":"Enuma Elish — III: K.3473 + 79-7-8,296 + Rm.615, British Museum. Exact tablet photographed; fragment/join limits in notes.","commercial_safe":1,"notes":"Principal joined Nineveh witness (Talon manuscript a, lines 1-138, catchline preserved; CDLI P365283). Commons file page opened 2026-12-27 identifies the photograph as Enuma Elish fragment K.3473, Library of Ashurbanipal, Nineveh, 7th century BC, author Zunkir, own work, 9 March 2020. Commons text fetch stripped the licence template wording, but multiple exact-file credits identify this file as CC BY-SA 4.0; licence must be retained with attribution/share-alike."},"photo_status":"verified_exact_lawful","no_photo_reason":null,"accession_lead":"K.3473 + 79-7-8,296 + Rm.615","museum_lead":"British Museum"},{"reader_id":"enuma_elish_complete","work":"Enuma Elish","tablet":"IV","photo":null,"photo_status":"no_lawful_exact_image_found","no_photo_reason":"Fetch-checked at build on 27 December 2026: the image with recorded licence URL did not return an image, so this tablet is shown with an honest no-photo plate rather than substituting another tablet. Lead retained: BM 93016. Talon manuscript a: one-column, lines 1-44 and 116-146, catchline/colophon; complementary K.3437 + Rm.641 preserves 36-119, neither complete alone. eBL fragment page opened 2026-12-27 confirms BM.93016, British Museum accession no. 1882,0918.3737, genre Enuma elish, CT 13 pl.14-15, CDLI P365288. Photo via eBL API, CC BY-NC-SA 4.0 non-commercial/share-alike.","accession_lead":"BM 93016","museum_lead":"British Museum"},{"reader_id":"enuma_elish_complete","work":"Enuma Elish","tablet":"V","photo":{"image_url":"assets/rm-c97663cb67f8.webp","source_page_url":"https://www.ebl.lmu.de/library/K.3567","accession":"K.3567 + K.8588","museum":"British Museum","licence":"CC BY-NC-SA 4.0","licence_url":"https://creativecommons.org/licenses/by-nc-sa/4.0/","attribution":"© The Trustees of the British Museum. Shared under a Creative Commons Attribution-NonCommercial-ShareAlike 4.0 International (CC BY-NC-SA 4.0) licence.","caption":"Enuma Elish — V: K.3567 + K.8588, British Museum. Exact tablet photographed; fragment/join limits in notes.","commercial_safe":0,"notes":"Major Nineveh one-column Tablet V witness, Talon b K 3567+8588. eBL page opened 2026-12-27 confirms K.3567, British Museum Kuyunjik Collection, joins K.3567 + K.8588, Nineveh, Neo-Assyrian, CT 13 pl.22, CDLI P365292, with Photo marker. Image shows K.3567 component only. K.8526 smaller duplicate not substituted. Photo via eBL API, CC BY-NC-SA 4.0 non-commercial/share-alike."},"photo_status":"verified_exact_lawful","no_photo_reason":null,"accession_lead":"K.3567 + K.8588","museum_lead":"British Museum"},{"reader_id":"enuma_elish_complete","work":"Enuma Elish","tablet":"VI","photo":{"image_url":"assets/rm-2d806c1fa8aa.webp","source_page_url":"https://commons.wikimedia.org/wiki/File:Enuma_elish_AN1926.373.jpg","accession":"AN 1926.373 (+ AN 1926.374 + AN 1924.1828)","museum":"Ashmolean Museum, Oxford","licence":"CC BY-SA 4.0","licence_url":"https://creativecommons.org/licenses/by-sa/4.0/","attribution":"Zunkir, via Wikimedia Commons","caption":"Enuma Elish — VI: AN 1926.373 (+ AN 1926.374 + AN 1924.1828), Ashmolean Museum, Oxford. Exact tablet photographed; fragment/join limits in notes.","commercial_safe":1,"notes":"Kish joined manuscript (Talon manuscript A; CDLI P368432), substantial Tablet VI witness. Commons file page opened 2026-12-27: 'Enuma Elish, fragment AN 1926.373, Ashmolean Museum', author Zunkir, own work, 23 August 2022. Exact-file credits identify CC BY-SA 4.0 (Commons text fetch stripped licence template). Photograph shows AN 1926.373 piece on display mount, not the whole joined manuscript. VAT 9676 (Assur) is more continuous (lines 1-166) but no lawful exact image/licence was checked for it; BM 92629 is a smaller creation-of-man fragment and was not substituted."},"photo_status":"verified_exact_lawful","no_photo_reason":null,"accession_lead":"AN 1926.373 (+ AN 1926.374 + AN 1924.1828)","museum_lead":"Ashmolean Museum, Oxford"},{"reader_id":"enuma_elish_complete","work":"Enuma Elish","tablet":"VII","photo":{"image_url":"assets/rm-f514fdf52fa9.webp","source_page_url":"https://www.ebl.lmu.de/library/K.8522","accession":"K.8522","museum":"British Museum","licence":"CC BY-NC-SA 4.0","licence_url":"https://creativecommons.org/licenses/by-nc-sa/4.0/","attribution":"© The Trustees of the British Museum. Shared under a Creative Commons Attribution-NonCommercial-ShareAlike 4.0 International (CC BY-NC-SA 4.0) licence.","caption":"Enuma Elish — VII: K.8522, British Museum. Exact tablet photographed; fragment/join limits in notes.","commercial_safe":0,"notes":"Substantial Nineveh witness, Talon d K 8522, CT 13 26-27, lines 15-45 and 123-157; alternative BM 91139 + 93073 lines 3-40 and 126-161, no single complete principal. Exact accession/work confirmed from Talon and ORACC (W_K-8522, CDLI P365296, Enuma Elish, Neo-Assyrian). Photo via eBL API under eBL BM photograph terms CC BY-NC-SA 4.0 (non-commercial, share-alike). Caveat, same basis as leg C Etana III: eBL library page fetched 200 on 2026-12-27 but JS-only/no extractable text; no direct tablets-used listing found."},"photo_status":"verified_exact_lawful","no_photo_reason":null,"accession_lead":"K.8522","museum_lead":"British Museum"},{"reader_id":"gilgamesh_thompson","work":"Gilgamesh","tablet":"I","photo":{"image_url":"assets/rm-62f118d07c3b.webp","source_page_url":"https://theosislibrary.com/sources/","accession":"Rm.956 + Rm.785 + Rm.1017 + BM 34248 + BM 34357","museum":"British Museum","licence":"CC BY-NC-SA 4.0","licence_url":"https://creativecommons.org/licenses/by-nc-sa/4.0/","attribution":"© The Trustees of the British Museum. Shared under a Creative Commons Attribution-NonCommercial-ShareAlike 4.0 International (CC BY-NC-SA 4.0) licence.","caption":"Gilgamesh — I: Rm.956 + Rm.785 + Rm.1017 + BM 34248 + BM 34357, British Museum. Exact tablet photographed; fragment/join limits in notes.","commercial_safe":0,"notes":"Standard Babylonian Tablet I survives only in fragments; George Babylon manuscript d1 Rm 785+956+1017+BM 34248+34357 preserves i 1-17, ii 56-73 and unplaced reverse traces, Rm.956 part of lines 1-8. Image shows Rm.785 component only, not Rm.956 alone or a complete Tablet I. Theosis sources page opened 2026-12-27 lists Rm.785 among eBL Gilgamesh tablets used, BM photographs via eBL API, CC BY-NC-SA 4.0 non-commercial/share-alike. Do not use Flood Tablet K.3375/Tablet XI."},"photo_status":"verified_exact_lawful","no_photo_reason":null,"accession_lead":"Rm.956 + Rm.785 + Rm.1017 + BM 34248 + BM 34357","museum_lead":"British Museum"},{"reader_id":"gilgamesh_thompson","work":"Gilgamesh","tablet":"II","photo":{"image_url":"assets/rm-ac358a1faa66.webp","source_page_url":"https://commons.wikimedia.org/wiki/File:Tablet_of_the_Gilgamish_Epic_(Obverse).jpg","accession":"CBS 7771","museum":"Penn Museum, Philadelphia","licence":"Public domain (United States; Stephen Langdon publication, 1917, via Project Gutenberg)","licence_url":"https://www.gutenberg.org/files/18897/18897-h/18897-h.htm","attribution":"Stephen Langdon, The Epic of Gilgamish (1917), via Project Gutenberg / Wikimedia Commons; tablet CBS 7771, Penn Museum","caption":"Gilgamesh — II: CBS 7771, Penn Museum, Philadelphia. Exact tablet photographed; fragment/join limits in notes.","commercial_safe":1,"notes":"Pennsylvania Tablet: Old Babylonian Gilgamesh Tablet II, large six-column nearly complete tablet, originally 240 lines, colophon identifies second tablet; CDLI P262784 (CBS 07771). Commons file page opened 2026-12-27 states uploaded work by Stephen Langdon from Project Gutenberg ebook 18897; Langdon's volume describes museum number 7771 as that second-book tablet. Caveats: Commons text fetch did not expose description/licence template, so public-domain status rests on 1917 publication/Project Gutenberg source, not a modern Penn Museum photograph (CDLI photo is © Penn Museum, licence not checked). Old Babylonian Tablet II does not map one-to-one onto Standard Babylonian Tablet II."},"photo_status":"verified_exact_lawful","no_photo_reason":null,"accession_lead":"CBS 7771","museum_lead":"Penn Museum, Philadelphia"},{"reader_id":"gilgamesh_thompson","work":"Gilgamesh","tablet":"III","photo":{"image_url":"assets/tablet-gilgamesh-iii-ybc2178.webp","source_page_url":"https://cdli.earth/artifacts/273176","accession":"YBC 2178 (YPM BC 016806)","museum":"Yale Babylonian Collection, Yale Peabody Museum","licence":"CC0 1.0","licence_url":"https://creativecommons.org/publicdomain/zero/1.0/","attribution":"Yale Babylonian Collection at the Yale Peabody Museum, via CDLI; CC0 1.0","caption":"Gilgamesh — III: YBC 2178 (YPM BC 016806), Yale Babylonian Collection, Yale Peabody Museum. Exact tablet photographed; fragment/join limits in notes.","commercial_safe":1,"notes":"Old Babylonian Yale Tablet, Tablet III of that edition, six columns, Cedar Forest preparations; does not map one-to-one onto Standard Babylonian Tablet III. CDLI artifact page opened 2026-12-27 confirms P273176, museum number YBC 02178, Yale Babylonian Collection, external Yale identifier BC-016806. Image is a detail of YBC 02178 (label detail, not whole tablet); Atlas of Myths page opened 2026-12-27 captions it 'Detail of Old Babylonian tablet YBC 02178... Yale Babylonian Collection at the Yale Peabody Museum, via CDLI - CC0 - Original record' linking CDLI P273176. Exact Yale record page fetched 200 but no extractable text, so no Yale IIIF UUID is claimed/guessed."},"photo_status":"verified_exact_lawful","no_photo_reason":null,"accession_lead":"YBC 2178 (YPM BC 016806)","museum_lead":"Yale Babylonian Collection, Yale Peabody Museum"},{"reader_id":"gilgamesh_thompson","work":"Epic of Gilgamesh","tablet":"Tablet IV","photo":{"image_url":"assets/rm-a398d99fa0ba.webp","source_page_url":"https://www.ebl.lmu.de/library/K.8586","accession":"K.8586","museum":"British Museum","licence":"CC BY-NC-SA 4.0","licence_url":"https://creativecommons.org/licenses/by-nc-sa/4.0/","attribution":"© The Trustees of the British Museum. Shared under a Creative Commons Attribution-NonCommercial-ShareAlike 4.0 International (CC BY-NC-SA 4.0) licence.","caption":"Epic of Gilgamesh — Tablet IV: K.8586, British Museum. Exact tablet photographed; fragment/join limits in notes.","commercial_safe":0,"notes":"Principal Nineveh witness component Y1 K 8586 (George score, Tablet IV i 22-43); Tablet IV survives only in fragments, no complete tablet. Photo via eBL fragment photo API (British Museum photograph, CC BY-NC-SA 4.0 as stated by eBL for British Museum photographs; non-commercial, share-alike — label as such in Atlas). Hattusa VAT 12890 Commons image rejected: not the Standard Babylonian principal witness. K 8591 rejected for IV: now assigned to Tablet V."},"photo_status":"verified_exact_lawful","no_photo_reason":null,"accession_lead":"K.8586","museum_lead":"British Museum"},{"reader_id":"gilgamesh_thompson","work":"Epic of Gilgamesh","tablet":"Tablet V","photo":{"image_url":"assets/rm-96b5e27bd306.webp","source_page_url":"https://www.ebl.lmu.de/library/K.3252","accession":"K.3252 + K.8561","museum":"British Museum","licence":"CC BY-NC-SA 4.0","licence_url":"https://creativecommons.org/licenses/by-nc-sa/4.0/","attribution":"© The Trustees of the British Museum. Shared under a Creative Commons Attribution-NonCommercial-ShareAlike 4.0 International (CC BY-NC-SA 4.0) licence.","caption":"Epic of Gilgamesh — Tablet V: K.3252 + K.8561, British Museum. Exact tablet photographed; fragment/join limits in notes.","commercial_safe":0,"notes":"Principal Nineveh manuscript MS H1 = K 3252 + K 8561 (Al-Rawi & George: Tablet V securely represented by Nineveh MS H and Uruk MS dd, plus Sulaymaniyah tablet); image is the K.3252 component of the join. Photo via eBL fragment photo API (British Museum photograph, CC BY-NC-SA 4.0 as stated by eBL; non-commercial, share-alike — label as such). Sulaymaniyah Tablet V Commons photographs (CC BY-SA 4.0) not used: exact museum accession not checked on an opened Commons page."},"photo_status":"verified_exact_lawful","no_photo_reason":null,"accession_lead":"K.3252 + K.8561","museum_lead":"British Museum"},{"reader_id":"gilgamesh_thompson","work":"Epic of Gilgamesh","tablet":"Tablet VI","photo":{"image_url":"assets/rm-d1d0cb6d21e2.webp","source_page_url":"https://www.ebl.lmu.de/library/K.231","accession":"K.231","museum":"British Museum","licence":"CC BY-NC-SA 4.0","licence_url":"https://creativecommons.org/licenses/by-nc-sa/4.0/","attribution":"© The Trustees of the British Museum. Shared under a Creative Commons Attribution-NonCommercial-ShareAlike 4.0 International (CC BY-NC-SA 4.0) licence.","caption":"Epic of Gilgamesh — Tablet VI: K.231, British Museum. Exact tablet photographed; fragment/join limits in notes.","commercial_safe":0,"notes":"Principal surviving Tablet VI tablet: British Museum object page W_K-231 confirms museum number K.231, Neo-Assyrian, Kouyunjik/Nineveh, three columns from tablet 6 of the Epic of Gilgamesh (Tablet VI ll. 1-84, 92-103, 132-137, 150-end). Photo via eBL fragment photo API (British Museum photograph, CC BY-NC-SA 4.0 as stated by eBL; non-commercial, share-alike — label as such). BM object page fetch returned footer only, so direct BM asset number not extracted; eBL exact-accession photo route used instead."},"photo_status":"verified_exact_lawful","no_photo_reason":null,"accession_lead":"K.231","museum_lead":"British Museum"},{"reader_id":"gilgamesh_thompson","work":"Epic of Gilgamesh","tablet":"Tablet VII","photo":{"image_url":"assets/rm-8a03a20d56c8.webp","source_page_url":"https://www.ebl.lmu.de/library/K.3389","accession":"K.3389","museum":"British Museum","licence":"CC BY-NC-SA 4.0","licence_url":"https://creativecommons.org/licenses/by-nc-sa/4.0/","attribution":"© The Trustees of the British Museum. Shared under a Creative Commons Attribution-NonCommercial-ShareAlike 4.0 International (CC BY-NC-SA 4.0) licence.","caption":"Epic of Gilgamesh — Tablet VII: K.3389, British Museum. Exact tablet photographed; fragment/join limits in notes.","commercial_safe":0,"notes":"Component L1 of principal Nineveh manuscript MS L (George score: L1 K 3389, L2 K 3588, L3 79-7-8, 320, L4 79-7-8, 335); K.3389 preserves iii 129-150 and iv 152-176. British Museum object page W_K-3389 confirms museum number K.3389, fragment 20+23 lines, Neo-Assyrian, Epic of Gilgamesh tablet 7, Kouyunjik. Image shows this component only, not a complete Tablet VII. Photo via eBL fragment photo API (British Museum photograph, CC BY-NC-SA 4.0 as stated by eBL; non-commercial, share-alike — label as such)."},"photo_status":"verified_exact_lawful","no_photo_reason":null,"accession_lead":"K.3389","museum_lead":"British Museum"},{"reader_id":"gilgamesh_thompson","work":"Epic of Gilgamesh","tablet":"Tablet VIII","photo":{"image_url":"assets/rm-0b478c887476.webp","source_page_url":"https://www.ebl.lmu.de/library/K.6899","accession":"K.6899 + K.8564 + K.9716 + Rm II 262","museum":"British Museum","licence":"CC BY-NC-SA 4.0","licence_url":"https://creativecommons.org/licenses/by-nc-sa/4.0/","attribution":"© The Trustees of the British Museum. Shared under a Creative Commons Attribution-NonCommercial-ShareAlike 4.0 International (CC BY-NC-SA 4.0) licence.","caption":"Epic of Gilgamesh — Tablet VIII: K.6899 + K.8564 + K.9716 + Rm II 262, British Museum. Exact tablet photographed; fragment/join limits in notes.","commercial_safe":0,"notes":"Principal Nineveh manuscript MS R = K 6899+8564+9716+Rm II 262 (George score; preserves i 2-6, ii 43-67, iii 85-97, iv 170-177, v 207-219, vi colophon); image is the K.6899 component. Photo via eBL fragment photo API (British Museum photograph, CC BY-NC-SA 4.0 as stated by eBL; non-commercial, share-alike — label as such). Late Babylonian BM 37189 (1880,0617.942) not used as principal: only a minor component witness."},"photo_status":"verified_exact_lawful","no_photo_reason":null,"accession_lead":"K.6899 + K.8564 + K.9716 + Rm II 262","museum_lead":"British Museum"},{"reader_id":"gilgamesh_thompson","work":"Epic of Gilgamesh","tablet":"Tablet IX","photo":{"image_url":"assets/rm-96f361e2ebe9.webp","source_page_url":"https://theosislibrary.com/library/verified-gilgamesh-tablet-ix","accession":"K.2360 + K.3060","museum":"British Museum","licence":"CC BY-NC-SA 4.0","licence_url":"https://creativecommons.org/licenses/by-nc-sa/4.0/","attribution":"© The Trustees of the British Museum. Shared under a Creative Commons Attribution-NonCommercial-ShareAlike 4.0 International (CC BY-NC-SA 4.0) licence.","caption":"Epic of Gilgamesh — Tablet IX: K.2360 + K.3060, British Museum. Exact tablet photographed; fragment/join limits in notes.","commercial_safe":0,"notes":"Principal Nineveh manuscript MS D = K 2360+3060 (George score; i 1-29, ii 37-59, iii 74-93, iv 125-142, v 148-176, vi 184-196 and colophon). Opened source page confirms British Museum K.2360, Epic of Gilgamesh tablet 9, photograph checked as the join K.2360 + K.3060 with both ink numbers on the edge, images via eBL fragment photo API, (c) The Trustees of the British Museum, CC BY-NC-SA 4.0 (non-commercial, share-alike — label as such). eBL library page: https://www.ebl.lmu.de/library/K.2360"},"photo_status":"verified_exact_lawful","no_photo_reason":null,"accession_lead":"K.2360 + K.3060","museum_lead":"British Museum"},{"reader_id":"gilgamesh_thompson","work":"Epic of Gilgamesh","tablet":"Tablet X","photo":{"image_url":"assets/rm-115986617866.webp","source_page_url":"https://www.ebl.lmu.de/library/BM.34160","accession":"BM 34160 + BM 34193 + BM 35174 + BM 35348 + BM 35413 + BM 35628","museum":"British Museum","licence":"CC BY-NC-SA 4.0","licence_url":"https://creativecommons.org/licenses/by-nc-sa/4.0/","attribution":"© The Trustees of the British Museum. Shared under a Creative Commons Attribution-NonCommercial-ShareAlike 4.0 International (CC BY-NC-SA 4.0) licence.","caption":"Epic of Gilgamesh — Tablet X: BM 34160 + BM 34193 + BM 35174 + BM 35348 + BM 35413 + BM 35628, British Museum. Exact tablet photographed; fragment/join limits in notes.","commercial_safe":0,"notes":"Principal Standard Babylonian Tablet X witness chosen as George Babylon manuscript b, the fullest single joined SB witness: BM 34160+34193+35174+35348+35413+35628, preserving i 19-46, ii 65-109, v 260-294, vi 311-322 and colophon (George 2003 Tablet X manuscript table, opened 2026-12-27; CT 46 no.30). Image shows BM.34160 component only. Nineveh K.8589+Sm.1681 carries the opening but is a smaller piece; BM 96974 is Old Babylonian and must not be labelled SB principal. Photo via eBL API under eBL BM photograph terms CC BY-NC-SA 4.0 (non-commercial, share-alike). Caveat, same basis as leg C Etana III: eBL library page for BM.34160 fetched but no extractable text on 2026-12-27; accession/join/coverage from George/CT 46."},"photo_status":"verified_exact_lawful","no_photo_reason":null,"accession_lead":"BM 34160 + BM 34193 + BM 35174 + BM 35348 + BM 35413 + BM 35628","museum_lead":"British Museum"},{"reader_id":"gilgamesh_thompson","work":"Epic of Gilgamesh","tablet":"Tablet XI","photo":{"image_url":"assets/rm-a61a3662f724.webp","source_page_url":"https://commons.wikimedia.org/wiki/File:British_Museum_Flood_Tablet.jpg","accession":"K.3375","museum":"British Museum","licence":"CC0 1.0 Universal Public Domain Dedication","licence_url":"https://creativecommons.org/publicdomain/zero/1.0/","attribution":"BabelStone, via Wikimedia Commons, CC0 1.0; British Museum K.3375","caption":"Epic of Gilgamesh — Tablet XI: K.3375, British Museum. Exact tablet photographed; fragment/join limits in notes.","commercial_safe":1,"notes":"Opened Commons file page confirms: Neo-Assyrian clay tablet, Epic of Gilgamesh Tablet 11 (Flood Tablet), Library of Ashurbanipal, British Museum reference K.3375, photographer BabelStone (own work, 24 June 2010), CC0 1.0 Universal Public Domain Dedication. Preferred licence; no non-commercial restriction."},"photo_status":"verified_exact_lawful","no_photo_reason":null,"accession_lead":"K.3375","museum_lead":"British Museum"},{"reader_id":"gilgamesh_thompson","work":"Epic of Gilgamesh","tablet":"Tablet XII","photo":{"image_url":"assets/rm-986b15e330c5.webp","source_page_url":"https://www.ebl.lmu.de/library/K.2774","accession":"K.2774","museum":"British Museum","licence":"CC BY-NC-SA 4.0","licence_url":"https://creativecommons.org/licenses/by-nc-sa/4.0/","attribution":"© The Trustees of the British Museum. Shared under a Creative Commons Attribution-NonCommercial-ShareAlike 4.0 International (CC BY-NC-SA 4.0) licence.","caption":"Epic of Gilgamesh — Tablet XII: K.2774, British Museum. Exact tablet photographed; fragment/join limits in notes.","commercial_safe":0,"notes":"Component G1 of principal Nineveh manuscript MS G (George score: G1 K 2774, G2 K 8225; K 2774 preserves i 9-29, ii 44-58, iii 76-89, iv 90-103, v 118-19 and 129-37, vi 147-153 and colophon). Image shows this component only, not a complete Tablet XII. Photo via eBL fragment photo API (British Museum photograph, CC BY-NC-SA 4.0 as stated by eBL; non-commercial, share-alike — label as such)."},"photo_status":"verified_exact_lawful","no_photo_reason":null,"accession_lead":"K.2774","museum_lead":"British Museum"},{"reader_id":"atrahasis","work":"Atrahasis","tablet":"Old Babylonian Tablet I","photo":{"image_url":"assets/rm-74783df947d0.webp","source_page_url":"https://commons.wikimedia.org/wiki/File:Bm-epic-g.jpg","accession":"BM 78941 + BM 78943","museum":"British Museum","licence":"Public domain","licence_url":"https://creativecommons.org/publicdomain/mark/1.0/","attribution":"Jack1956, via Wikimedia Commons, public domain; British Museum ME 78941","caption":"Atrahasis — Old Babylonian Tablet I: BM 78941 + BM 78943, British Museum. Exact tablet photographed; fragment/join limits in notes.","commercial_safe":1,"notes":"Principal Old Babylonian Sippar copy held under two numbers, BM 78941 (1889,0426.234, bottom half) + BM 78943 (1889,0426.236, top half), CDLI P285809. Opened Commons file page confirms cuneiform tablet with the Atra-Hasis Epic, British Museum ME 78941, Babylonian about 17th century BC, from Sippar, photograph by Jack1956 released into the public domain worldwide. Image is identified with BM 78941, one portion of the two-number tablet. licence_url is null because the Commons page states public-domain release by the author rather than a CC licence deed. Met 86.11.378a rejected: later fragment, not OB Tablet I principal. eBL has no photograph of BM.78941, so eBL route not used here."},"photo_status":"verified_exact_lawful","no_photo_reason":null,"accession_lead":"BM 78941 + BM 78943","museum_lead":"British Museum"},{"reader_id":"atrahasis","work":"Atrahasis","tablet":"SB I","photo":{"image_url":"assets/rm-99e8d1e7ac4f.webp","source_page_url":"https://www.ebl.lmu.de/library/K.6235","accession":"K.6235","museum":"British Museum","licence":"CC BY-NC-SA 4.0","licence_url":"https://creativecommons.org/licenses/by-nc-sa/4.0/","attribution":"© The Trustees of the British Museum. Shared under a Creative Commons Attribution-NonCommercial-ShareAlike 4.0 International (CC BY-NC-SA 4.0) licence.","caption":"Atrahasis — SB I: K.6235, British Museum. Exact tablet photographed; this one tablet also carries SB II, and the same photograph is cross-referenced on the SB II card.","commercial_safe":0,"notes":"Principal photographed SB witness: manuscript K.6235 + K.7109 carries SB I 59-74; image shows the K.6235 piece only, not the whole join. BM object page https://www.britishmuseum.org/collection/object/W_K-6235 confirms museum number K.6235, fragment 7+7 lines, Neo-Assyrian, Kouyunjik. Photo via eBL fragment photo API (British Museum photograph, CC BY-NC-SA 4.0 as stated by eBL). Same physical manuscript spans SB I/II, so same accession/image as SB II entry. K.6235 carries both SB I and SB II; from v307 the same photograph is cross-referenced on the SB II card with an honest caption, counted once as one distinct photograph.","shared_witness_exemption":"K.6235 single tablet carries Atrahasis SB I and SB II; one photograph, labelled on both cards."},"photo_status":"verified_exact_lawful","no_photo_reason":null,"accession_lead":"K.6235","museum_lead":"British Museum"},{"reader_id":"atrahasis","work":"Atrahasis","tablet":"SB II","photo":{"image_url":"assets/rm-99e8d1e7ac4f.webp","source_page_url":"https://www.ebl.lmu.de/library/K.6235","accession":"K.6235","museum":"British Museum","licence":"CC BY-NC-SA 4.0","licence_url":"https://creativecommons.org/licenses/by-nc-sa/4.0/","attribution":"© The Trustees of the British Museum. Shared under a Creative Commons Attribution-NonCommercial-ShareAlike 4.0 International (CC BY-NC-SA 4.0) licence.","caption":"Atrahasis — SB II: K.6235, British Museum. Cross-reference: the same tablet carries SB I and SB II, so this is the SB I photograph of that one tablet shown again here — not a second photograph, and not a different tablet.","commercial_safe":0,"notes":"SB II is carried on the same physical tablet as SB I — K.6235 (+ K.7109 join; image shows the K.6235 piece only). No separate SB II photograph exists to add: this card cross-references the exact K.6235 photograph already held under SB I, under the same CC BY-NC-SA 4.0 licence (non-commercial). Counted once in the tablet-gallery total of 36 distinct photographs.","cross_reference":1,"shared_witness_exemption":"K.6235 single tablet carries Atrahasis SB I and SB II; one photograph, cross-referenced and labelled on both cards."},"photo_status":"verified_exact_lawful_cross_reference","no_photo_reason":null,"accession_lead":"K.6235 (shared with SB I)","museum_lead":"British Museum"},{"reader_id":"atrahasis","work":"Atrahasis","tablet":"SB III","photo":{"image_url":"assets/rm-3c9982a7542f.webp","source_page_url":"https://www.ebl.lmu.de/library/K.4539","accession":"K.4539","museum":"British Museum","licence":"CC BY-NC-SA 4.0","licence_url":"https://creativecommons.org/licenses/by-nc-sa/4.0/","attribution":"© The Trustees of the British Museum. Shared under a Creative Commons Attribution-NonCommercial-ShareAlike 4.0 International (CC BY-NC-SA 4.0) licence.","caption":"Atrahasis — SB III: K.4539, British Museum. Exact tablet photographed; fragment/join limits in notes.","commercial_safe":0,"notes":"Principal SB III manuscript is the join K.4539 + K.5902 + K.7816 + K.17752; image shows the K.4539 piece only (fragment, 9 lines, Neo-Assyrian, Atrahasis), not the whole joined manuscript. Photo via eBL fragment photo API, CC BY-NC-SA 4.0 as stated by eBL for BM photographs."},"photo_status":"verified_exact_lawful","no_photo_reason":null,"accession_lead":"K.4539","museum_lead":"British Museum"},{"reader_id":"adapa","work":"Adapa","tablet":"MB","photo":{"image_url":"assets/adapa-ea356-vat348-obverse.webp","source_page_url":"https://doi.org/10.1017/S0959774325000101","accession":"EA 356 = VAT 348","museum":"Vorderasiatisches Museum, Berlin","licence":"CC BY-SA 4.0","licence_url":"https://creativecommons.org/licenses/by-sa/4.0/","attribution":"Olaf M. Teßmer, Staatliche Museen zu Berlin – Vorderasiatisches Museum, CC BY-SA 4.0","caption":"Adapa — Middle Babylonian: EA 356 = VAT 348, obverse (fig. 3a) and reverse (fig. 3b), Vorderasiatisches Museum, Berlin. Photographs Olaf M. Teßmer, in Mynářová, Cambridge Archaeological Journal 34 (2025) 347–363, fig. 3a+b. Shipped as WebP conversions of the published JPEGs (derivative stated; share-alike applies).","commercial_safe":1,"share_alike_required":1,"exactness":"exact","depicts":"EA 356 = VAT 348 obverse and reverse","photographer":"Olaf M. Teßmer","rights_holder":"Olaf M. Teßmer / Staatliche Museen zu Berlin – Vorderasiatisches Museum","licence_checked_at":"2026-12-29","notes":"Principal Middle Babylonian witness EA 356 = VAT 348 (Amarna), CDLI P270855. Earlier rejection history kept: CDLI image credit '(c) [see publications]' = unknown licence, rejected; MLC 1296 is the separate SB witness and was never substituted. Lawful exact photographs found in Mynářová 2025 fig. 3a+b, caption verbatim: 'Figure 3. a+b. EA 356, The myth of Adapa and the South Wind (VAT 348, obverse, reverse). Staatliche Museen zu Berlin – Vorderasiatisches Museum. (Photographs: Olaf M. Teßmer (CC-BY-SA 4.0 licence).)' Photographs CC BY-SA 4.0 (stricter than article CC BY 4.0); share-alike on, NC off."},"photos":[{"image_url":"assets/adapa-ea356-vat348-obverse.webp","source_page_url":"https://doi.org/10.1017/S0959774325000101","accession":"EA 356 = VAT 348","museum":"Vorderasiatisches Museum, Berlin","licence":"CC BY-SA 4.0","licence_url":"https://creativecommons.org/licenses/by-sa/4.0/","attribution":"Olaf M. Teßmer, Staatliche Museen zu Berlin – Vorderasiatisches Museum, CC BY-SA 4.0","caption":"Adapa — Middle Babylonian: EA 356 = VAT 348, obverse (fig. 3a) and reverse (fig. 3b), Vorderasiatisches Museum, Berlin. Photographs Olaf M. Teßmer, in Mynářová, Cambridge Archaeological Journal 34 (2025) 347–363, fig. 3a+b. Shipped as WebP conversions of the published JPEGs (derivative stated; share-alike applies).","commercial_safe":1,"share_alike_required":1,"exactness":"exact","depicts":"EA 356 = VAT 348 obverse and reverse","photographer":"Olaf M. Teßmer","rights_holder":"Olaf M. Teßmer / Staatliche Museen zu Berlin – Vorderasiatisches Museum","licence_checked_at":"2026-12-29","notes":"Principal Middle Babylonian witness EA 356 = VAT 348 (Amarna), CDLI P270855. Earlier rejection history kept: CDLI image credit '(c) [see publications]' = unknown licence, rejected; MLC 1296 is the separate SB witness and was never substituted. Lawful exact photographs found in Mynářová 2025 fig. 3a+b, caption verbatim: 'Figure 3. a+b. EA 356, The myth of Adapa and the South Wind (VAT 348, obverse, reverse). Staatliche Museen zu Berlin – Vorderasiatisches Museum. (Photographs: Olaf M. Teßmer (CC-BY-SA 4.0 licence).)' Photographs CC BY-SA 4.0 (stricter than article CC BY 4.0); share-alike on, NC off."},{"image_url":"assets/adapa-ea356-vat348-reverse.webp","source_page_url":"https://doi.org/10.1017/S0959774325000101","accession":"EA 356 = VAT 348","museum":"Vorderasiatisches Museum, Berlin","licence":"CC BY-SA 4.0","licence_url":"https://creativecommons.org/licenses/by-sa/4.0/","attribution":"Olaf M. Teßmer, Staatliche Museen zu Berlin – Vorderasiatisches Museum, CC BY-SA 4.0","caption":"Adapa — Middle Babylonian: EA 356 = VAT 348, reverse (fig. 3b). Olaf M. Teßmer, CC BY-SA 4.0.","commercial_safe":1,"share_alike_required":1,"exactness":"exact","depicts":"EA 356 = VAT 348 obverse and reverse","photographer":"Olaf M. Teßmer","rights_holder":"Olaf M. Teßmer / Staatliche Museen zu Berlin – Vorderasiatisches Museum","licence_checked_at":"2026-12-29","notes":"Principal Middle Babylonian witness EA 356 = VAT 348 (Amarna), CDLI P270855. Earlier rejection history kept: CDLI image credit '(c) [see publications]' = unknown licence, rejected; MLC 1296 is the separate SB witness and was never substituted. Lawful exact photographs found in Mynářová 2025 fig. 3a+b, caption verbatim: 'Figure 3. a+b. EA 356, The myth of Adapa and the South Wind (VAT 348, obverse, reverse). Staatliche Museen zu Berlin – Vorderasiatisches Museum. (Photographs: Olaf M. Teßmer (CC-BY-SA 4.0 licence).)' Photographs CC BY-SA 4.0 (stricter than article CC BY 4.0); share-alike on, NC off."}],"photo_status":"verified_exact_lawful","no_photo_reason":null,"accession_lead":"VAT 348 (EA 356)","museum_lead":"Vorderasiatisches Museum, Berlin"},{"reader_id":"adapa","work":"Adapa","tablet":"SB","photo":{"image_url":"assets/rm-1b5ed2a3d6d3.webp","source_page_url":"https://commons.wikimedia.org/wiki/File:Fragment_of_the_Epic_of_Adapa,_Akkadian,_Mesopotamia,_Neo-Assyrian_period,_c._7th_century_BC,_clay_-_Morgan_Library_%26_Museum_-_New_York_City_-_DSC06601.jpg","accession":"MLC 1296","museum":"Morgan Library & Museum, New York","licence":"CC0 1.0","licence_url":"https://creativecommons.org/publicdomain/zero/1.0/","attribution":"Daderot, via Wikimedia Commons, CC0 1.0","caption":"Adapa — SB: MLC 1296, Morgan Library & Museum, New York. Exact tablet photographed; fragment/join limits in notes.","commercial_safe":1,"notes":"Fragment A (MLC 1296) of the Myth of Adapa, Library of Ashurbanipal, 7th c. BCE Neo-Assyrian, Morgan Library & Museum; preserves the SB opening. Commons file page opened 2026-12-27 confirms MLC 1296 identity, author Daderot, 4 Feb 2020, CC0 1.0 dedication. Not the Amarna EA 356 tablet."},"photo_status":"verified_exact_lawful","no_photo_reason":null,"accession_lead":"MLC 1296","museum_lead":"Morgan Library & Museum, New York"},{"reader_id":"etana","work":"Etana","tablet":"I","photo":{"image_url":"assets/rm-eba4fe0a9d6c.webp","source_page_url":"https://www.ebl.lmu.de/library/K.2606","accession":"K.2606","museum":"British Museum","licence":"CC BY-NC-SA 4.0","licence_url":"https://creativecommons.org/licenses/by-nc-sa/4.0/","attribution":"© The Trustees of the British Museum. Shared under a Creative Commons Attribution-NonCommercial-ShareAlike 4.0 International (CC BY-NC-SA 4.0) licence.","caption":"Etana — I: K.2606, British Museum. Exact tablet photographed; fragment/join limits in notes.","commercial_safe":0,"notes":"Novotny SB Etana exemplar A = K.2606, double-column tablet, Tablet I col. i lines 1-30; principal SB Etana I witness. BM description: left-hand corner of Neo-Assyrian clay tablet containing Legend of Etana. Photo via eBL fragment photo API, CC BY-NC-SA 4.0 as stated by eBL for BM photographs."},"photo_status":"verified_exact_lawful","no_photo_reason":null,"accession_lead":"K.2606","museum_lead":"British Museum"},{"reader_id":"etana","work":"Etana","tablet":"II","photo":{"image_url":"assets/rm-e4dcfd063316.webp","source_page_url":"https://www.ebl.lmu.de/library/K.2527","accession":"K.2527","museum":"British Museum","licence":"CC BY-NC-SA 4.0","licence_url":"https://creativecommons.org/licenses/by-nc-sa/4.0/","attribution":"© The Trustees of the British Museum. Shared under a Creative Commons Attribution-NonCommercial-ShareAlike 4.0 International (CC BY-NC-SA 4.0) licence.","caption":"Etana — II: K.2527, British Museum. Exact tablet photographed; fragment/join limits in notes.","commercial_safe":0,"notes":"Principal photographed SB II witness K.2527 + K.5299 (obv c.36 lines, rev c.40 lines, SB II 44-81 in examined sections); image shows K.2527 piece only. BM description: left-hand corner of clay tablet, mythological legend of Zu, snake, eagle and sun-god, Neo-Assyrian. K.8572 avoided: its photograph reportedly does not show its attributed lines."},"photo_status":"verified_exact_lawful","no_photo_reason":null,"accession_lead":"K.2527","museum_lead":"British Museum"},{"reader_id":"etana","work":"Etana","tablet":"III","photo":{"image_url":"assets/rm-aac25a274490.webp","source_page_url":"https://www.ebl.lmu.de/library/K.19530","accession":"K.19530","museum":"British Museum","licence":"CC BY-NC-SA 4.0","licence_url":"https://creativecommons.org/licenses/by-nc-sa/4.0/","attribution":"© The Trustees of the British Museum. Shared under a Creative Commons Attribution-NonCommercial-ShareAlike 4.0 International (CC BY-NC-SA 4.0) licence.","caption":"Etana — III: K.19530, British Museum. Exact tablet photographed; fragment/join limits in notes.","commercial_safe":0,"notes":"Novotny exemplar M = K.19530 + Rm 2,454 + 1879-07-08,180, single-column Ashurbanipal-edition tablet 8.9 x 7.2 cm, largest coherent SB III coverage (side A III 31-56, side B III 106-144); image shows K.19530 piece only, not whole join. Photo via eBL fragment photo API under eBL's stated BM-photograph terms CC BY-NC-SA 4.0. Caveat: eBL library page is JS-only and returned no extractable text on open 2026-12-27; accession/coverage from Novotny edition research, licence from eBL BM terms checked on sibling fragments."},"photo_status":"verified_exact_lawful","no_photo_reason":null,"accession_lead":"K.19530","museum_lead":"British Museum"},{"reader_id":"anzu","work":"Anzu","tablet":"I","photo":{"image_url":"assets/tablet-anzu-i-ypm.webp","source_page_url":"https://collections.peabody.yale.edu/search/Record/YPM-BC-023841","accession":"YPM BC 023841 (formerly YBC 9842)","museum":"Yale Peabody Museum (Yale Babylonian Collection)","licence":"CC0 1.0","licence_url":"https://creativecommons.org/publicdomain/zero/1.0/","attribution":"Yale Peabody Museum, Yale Babylonian Collection; photo by Yale Babylonian Collection staff, 2011; CC0 1.0","caption":"Anzu — I: YPM BC 023841 (formerly YBC 9842), Yale Peabody Museum (Yale Babylonian Collection). Exact tablet photographed; fragment/join limits in notes.","commercial_safe":1,"notes":"Principal Late Babylonian Anzu I tablet from Nippur, three fragments A/B/C under one accession YPM BC 023841 (YBC 9842), carrying SB Anzu I from line 12 onward. IIIF manifest https://manifests.collections.yale.edu/ypm/nat/1840405 opened 2026-12-27: catalog number YPM BC 023841, label 'Tablet fragments. Myth of Anzu, Tablet 1. Late Babylonian. Clay.', rights https://creativecommons.org/publicdomain/zero/1.0/, Open Access. image_url is first canvas of manifest; further canvases in manifest show other fragments/faces."},"photo_status":"verified_exact_lawful","no_photo_reason":null,"accession_lead":"YPM BC 023841 (formerly YBC 9842)","museum_lead":"Yale Peabody Museum (Yale Babylonian Collection)"},{"reader_id":"anzu","work":"Anzu","tablet":"II","photo":{"image_url":"assets/rm-785f6eca37e1.webp","source_page_url":"https://www.ebl.lmu.de/library/K.3008","accession":"K.3008","museum":"British Museum","licence":"CC BY-NC-SA 4.0","licence_url":"https://creativecommons.org/licenses/by-nc-sa/4.0/","attribution":"© The Trustees of the British Museum. Shared under a Creative Commons Attribution-NonCommercial-ShareAlike 4.0 International (CC BY-NC-SA 4.0) licence.","caption":"Anzu — II: K.3008, British Museum. Exact tablet photographed; fragment/join limits in notes.","commercial_safe":0,"notes":"Principal photographed SB II piece: BM K.3008, Zu/Anzu myth fragment 12+17 lines, Late Babylonian, carrying SB II 27-43 in examined section; indirect join group (+) K.18740, K.19368, K.21072 not shown in this image. Photo via eBL fragment photo API, CC BY-NC-SA 4.0 as stated by eBL for BM photographs."},"photo_status":"verified_exact_lawful","no_photo_reason":null,"accession_lead":"K.3008","museum_lead":"British Museum"},{"reader_id":"anzu","work":"Epic of Anzu, Standard Babylonian Tablet III","tablet":"Standard Babylonian Tablet III (composite; K.7923 witness)","photo":{"image_url":"assets/rm-c3120e57d35f.webp","source_page_url":"https://theosislibrary.com/library/verified-anzu-sb-tablet-iii","accession":"K.7923+K.11565+K.14211+Sm.454","museum":"British Museum","licence":"CC BY-NC-SA 4.0","licence_url":"https://creativecommons.org/licenses/by-nc-sa/4.0/","attribution":"© The Trustees of the British Museum. Shared under a Creative Commons Attribution-NonCommercial-ShareAlike 4.0 International (CC BY-NC-SA 4.0) licence.","caption":"Epic of Anzu, Standard Babylonian Tablet III — Standard Babylonian Tablet III (composite; K.7923 witness): K.7923+K.11565+K.14211+Sm.454, British Museum. Exact tablet photographed; fragment/join limits in notes.","commercial_safe":0,"notes":"SB Anzu III is composite/fragmentary (also BM.38886, BM.36072, Hatay Ant.11000); K.7923 joined group K.7923+K.11565+K.14211+Sm.454 carries SB III lines 6-21 (col. i 1'-16'). Theosis Anzu III page opened 2026-12-27 lists K.7923 (British Museum, Nineveh, Neo-Assyrian) served through eBL fragment photo API and distinguishes British Museum photographs '(c) The Trustees of the British Museum, CC BY-NC-SA 4.0 (terms as stated by eBL for British Museum photographs)' from the Hatay Ant.11000 explicit-consent photograph; leg D consent caveat attaches to Hatay, not K.7923. Licence non-commercial/share-alike. Image shows K.7923 component."},"photo_status":"verified_exact_lawful","no_photo_reason":null,"accession_lead":"K.7923+K.11565+K.14211+Sm.454","museum_lead":"British Museum"},{"reader_id":"nergal_ereshkigal","work":"Nergal and Ereshkigal, Middle Babylonian (Amarna)","tablet":"EA 357","photo":null,"photo_status":"no_lawful_exact_image_found","no_photo_reason":"Exact witness EA 357 is split across British Museum and Berlin fragments; no exact lawful photograph with a non-commercial bundling licence was found and opened. Queen of the Night/Burney Relief and Nergal vessel fragments rejected as generic/related, not this tablet. 30 December 2026 re-check: Opened SEAL page gives split siglum E29865 / VAT 1611+1613+1614+2710, collections London and Berlin. British Museum object page for 1888,1013.69 was opened but extracted text stated no image licence, so CC BY-NC-SA is not claimed under the museum-states-it rule. No Wikimedia exact photo found. Traps: Nergal temple vessel, cylinder seals and K.162 Ishtar Descent images are different objects.","accession_lead":"BM E29865 (1888,1013.69) + VAT 1611+1613+1614+2710 (CDLI P270856)","museum_lead":"British Museum, London + Vorderasiatisches Museum, Berlin (split fragments)","source_page_url":"https://seal.huji.ac.il/node/1582?tid=70"},{"reader_id":"nergal_ereshkigal","work":"Nergal and Ereshkigal, Standard Babylonian","tablet":"STT 28 (Sultantepe)","photo":null,"photo_status":"no_lawful_exact_image_found","no_photo_reason":"STT 28 is the principal/longer Standard Babylonian (Neo-Assyrian, Sultantepe/Huzirina) witness, supplemented by Uruk material. Second-pass searches 2026-12-27 found no exact Ankara museum accession number, excavation number tied specifically to STT 28, or exact lawful photograph/licence; other Sultantepe CDLI records (AMM -, SU numbers) must not be transferred to STT 28. Not a British Museum/eBL tablet. No generic substitute used; remains unchecked. 30 December 2026 re-check: Sultantepe tablets were taken to Ankara museum; CDLI Sultantepe records show that collection with museum number blank. No exact photograph with lawful reuse licence found in searches; published edition is copy/transliteration, not an openly licensed photo. Traps: Uruk/Babylon later fragments (e.g. BM 39743) and EA 357 are different witnesses; generic Sultantepe tablet photos must not be substituted.","accession_lead":"STT 1, 28; excavation fragments incl. 51/134 + 161A cited in edition; museum number not verified (CDLI Sultantepe pattern AMM —)","museum_lead":"Anadolu Medeniyetleri Müzesi, Ankara","source_page_url":"https://www.cambridge.org/core/journals/anatolian-studies/article/abs/sultantepe-tablets-continued-vii-the-myth-of-nergal-and-ereshkigal/84F26239ADFFBDF3FD1D42D65A91F557"},{"reader_id":"eridu_genesis","work":"Eridu Genesis (Sumerian Flood Story)","tablet":"Principal manuscript, CBS 10673 joined to CBS 10867 (CDLI P265876)","photo":{"image_url":"assets/rm-a19ea1907dac.webp","source_page_url":"https://commons.wikimedia.org/wiki/File:CBS10673_Sumerian_Flood_Story_Penn_Museum.jpg","accession":"CBS 10673 + CBS 10867","museum":"Penn Museum, Philadelphia","licence":"CC BY-SA 4.0","licence_url":"https://creativecommons.org/licenses/by-sa/4.0/","attribution":"Onceinawhile, via Wikimedia Commons, CC BY-SA 4.0; Penn Museum CBS 10673","caption":"Eridu Genesis (Sumerian Flood Story) — Principal manuscript, CBS 10673 joined to CBS 10867 (CDLI P265876): CBS 10673 + CBS 10867, Penn Museum, Philadelphia. Exact tablet photographed; fragment/join limits in notes.","commercial_safe":1,"notes":"Verified by search and opening Commons file page and supporting IL Archive page identifying CBS 10673/CBS 10867, photographer Onceinawhile, CC BY-SA 4.0. Photo filename/title identifies CBS 10673; accession field gives full join."},"photo_status":"verified_exact_lawful","no_photo_reason":null,"accession_lead":"CBS 10673 + CBS 10867","museum_lead":"Penn Museum, Philadelphia"},{"reader_id":"descent_inanna","work":"Descent of Inanna (Inanna's Descent to the Netherworld, ETCSL 1.4.1)","tablet":"No single principal; opening-lines witness CBS 12638 + CBS 12684 + CBS 12702 + CBS 12752 (+) CBS 12685 (+) CBS 12686 (CDLI P267276)","photo":null,"photo_status":"no_lawful_exact_image_found","no_photo_reason":"Composite transmission from many Old Babylonian witnesses; no single principal established. Exact CDLI photo page opened shows only '© Penn Museum'. Penn terms allow downloadable collection images for non-profit/educational/home-study use with credit/link and no commercial/high-res use, but no exact Penn downloadable image file for this join was found/opened, so bundling licence for a specific file is unchecked. 30 December 2026 re-check: Exact CDLI archival photograph exists via OMNIKA (source record P267276, creator CDLI) but page gives copyright Penn Museum / CDLI with no CC licence, so not lawful under brief. Chiera 1934 plate 50 is line art, not a photograph. Trap: OMNIKA title says 12572 while CDLI join has 12752; CBS 13932, CBS 9800 and YBC 4621 photos are other witnesses.","accession_lead":"CBS 12638 + CBS 12684 + CBS 12702 + CBS 12752 (+) CBS 12685 (+) CBS 12686","museum_lead":"Penn Museum, Philadelphia","source_page_url":"https://omnika.org/artifacts/cbs-12638-12684-12702-12572-clay-tablets"},{"reader_id":"sumerian_king_list","work":"Sumerian King List","tablet":"Weld-Blundell Prism (principal/fullest copy)","photo":{"image_url":"assets/rm-e4d997e18f66.webp","source_page_url":"https://commons.wikimedia.org/wiki/File:Sumerian_King_List,_1800_BC,_Larsa,_Iraq.jpg","accession":"AN1923.444","museum":"Ashmolean Museum, Oxford","licence":"CC BY-SA 4.0","licence_url":"https://creativecommons.org/licenses/by-sa/4.0/","attribution":"Gts-tg, via Wikimedia Commons, CC BY-SA 4.0; Ashmolean Museum AN1923.444","caption":"Sumerian King List — Weld-Blundell Prism (principal/fullest copy): AN1923.444, Ashmolean Museum, Oxford. Exact tablet photographed; fragment/join limits in notes.","commercial_safe":1,"notes":"Weld-Blundell confirmed as principal/fullest copy: AN1923.444, presented by Herbert Weld-Blundell 1923, probably Larsa c.1800 BC. Commons page opened confirmed object/accession/author Gts-tg; CC BY-SA 4.0 supported by search results. Do NOT use Ashmolean/CDLI museum image (home-study/non-profit only, exclusive Ashmolean property, publication/commercial prohibited without permission); lawful route is photographer's Commons licence."},"photo_status":"verified_exact_lawful","no_photo_reason":null,"accession_lead":"AN1923.444","museum_lead":"Ashmolean Museum, Oxford"},{"reader_id":"instructions_shuruppak","work":"Instructions of Shuruppak","tablet":"No single principal across recensions; Old Babylonian witness UET 6 169 (CDLI P346254) considered","photo":null,"photo_status":"no_lawful_exact_image_found","no_photo_reason":"Oldest witnesses are ED IIIa Abu Salabikh/Adab (c.2600-2500 BCE, largely Iraq Museum/lost); OB opening witness MS 2788 is Schøyen Collection with no bundling licence found. CDLI photo of UET 6 169 exists (P346254) and other BM CDLI photos are marked CC-BY-NC-SA-4.0, but the exact P346254 photo/licence page was not found and opened, and UET 6 169 is not clearly 'principal'. Not marked lawful. 30 December 2026 re-check: Exact CDLI photograph P346254.jpg exists and is listed on opened sources page, but CDLI terms quoted there limit images to non-commercial use with copyright in owning institution; that is not CC0/PD/CC BY/CC BY-SA, nor museum-stated CC BY-NC-SA, so rejected. CDLI policy page opened confirms images strictly non-commercial. Trap: Chicago Oriental Institute Adab fragments (c.2400 BC) and MS 2788 are different witnesses.","accession_lead":"UET 6, 169; BM museum/accession number not verified","museum_lead":"British Museum, London (inferred from CDLI UET 6 collection pattern; not verified for this tablet)"},{"reader_id":"baal_cycle","work":"Baal Cycle KTU 1.1","tablet":"KTU 1.1 = RS 3.361","photo":null,"photo_status":"no_lawful_exact_image_found","no_photo_reason":"Exact accession AO 16643 checked by search (found 1931, Room 7, Maison du Grand Prêtre, Ras Shamra; Late Bronze II c.1400-1200 BC). No Wikimedia Commons lawful photo found; Louvre own image bundling licence not checked (Louvre ARK page fetch failed and was not retried). AO 16640 (KTU 1.2), AO 16641/16642 (KTU 1.5) and Baal stele AO 15775 rejected as wrong objects. 30 December 2026 re-check: No exact lawfully reusable photograph found. Searches for AO 16643 / RS 3.361 found no Wikimedia Commons file; Louvre Collections fetch was blocked and its own photographs are not offered under CC0/PD/CC BY/CC BY-SA. Rejected traps: AO 16640 (KTU 1.2), AO 16641+16642 (KTU 1.5, Commons file opened and accession verified), AO 16636 (KTU 1.6). Honest gap: do not substitute another Baal tablet.","accession_lead":"AO 16643","museum_lead":"Musée du Louvre, Paris","source_page_url":"https://collections.louvre.fr/en/ark:/53355/cl010141446"},{"reader_id":"baal_cycle","work":"Baal Cycle KTU 1.2","tablet":"KTU 1.2, larger fragment RS 3.367","photo":{"image_url":"assets/rm-1d995946ac18.webp","source_page_url":"https://commons.wikimedia.org/wiki/File:Tablette_-_Mus%C3%A9e_du_Louvre_Antiquit%C3%A9s_orientales_AO_16640.jpg","accession":"AO 16640 (RS 3.367)","museum":"Musée du Louvre, Department of Near Eastern Antiquities","licence":"CC0 1.0 Universal Public Domain Dedication","licence_url":"https://creativecommons.org/publicdomain/zero/1.0/","attribution":"Shonagon, via Wikimedia Commons, CC0 1.0; Musée du Louvre AO 16640","caption":"Baal Cycle KTU 1.2 — KTU 1.2, larger fragment RS 3.367: AO 16640 (RS 3.367), Musée du Louvre, Department of Near Eastern Antiquities. Exact tablet photographed; fragment/join limits in notes.","commercial_safe":1,"notes":"Verified by search and opening Commons page (CC0 explicitly) and IL Archive page identifying AO 16640 as KTU 1.2. Smaller associated fragment AO 16640 BIS (RS 3.346) has separate entry; Louvre describes physical join as probably erroneous — photo is AO 16640 only."},"photo_status":"verified_exact_lawful","no_photo_reason":null,"accession_lead":"AO 16640 (RS 3.367)","museum_lead":"Musée du Louvre, Department of Near Eastern Antiquities"},{"reader_id":"baal_cycle","work":"Baal Cycle KTU 1.3","tablet":"KTU 1.3 = RS 2.[014] + RS 3.363 + RS 3.364","photo":null,"photo_status":"no_lawful_exact_image_found","no_photo_reason":"Exact RS numbers checked by search; Louvre AO accession not established (AO 16637/16638/16639 guesses searched, not checked, not used). AO 16641+AO 16642 is KTU 1.5 and AO 16636 is KTU 1.6 — both rejected. No exact lawful image/licence found and opened. 30 December 2026 re-check: No exact lawfully reusable photograph found, and no exact museum/file page for this tablet was located. Aleppo holding confirmed in holdings lists; per-tablet accession mapping among M 3352/M 8217/M 8221 not verified, so none asserted. Rejected traps: all Louvre Baal tablets (KTU 1.1, 1.2, 1.5, 1.6) and KTU 1.4 material. Honest gap.","accession_lead":"M 3352 / M 8217 / M 8221 (collective Aleppo numbers for KTU 1.3+1.4; per-tablet mapping unverified)","museum_lead":"National Museum of Aleppo"},{"reader_id":"baal_cycle","work":"Baal Cycle","tablet":"KTU 1.4","photo":null,"photo_status":"no_lawful_exact_image_found","no_photo_reason":"NO lawful exact image found. Syrian Virtual Museum page 'The Cycle of Ba'al - Tablet 4 | National Museum of Aleppo' (https://virtual-museum-syria.org/aleppo/the-cycle-of-baal-tablet-4/) opened 27 Dec 2026: confirms Tablet 4/palace-building content but exposes no accession, photographer or licence; site-wide licence/CC search returned nothing. DO NOT BUNDLE that image. No Commons file for this tablet found. Generic Baal stele AO 15775 / other Baal tablets rejected. 30 December 2026 re-check: Exact-tablet page opened: Syrian Virtual Museum, National Museum of Aleppo, Tablet 4, describing palace building and citing CTA 4. Opened page text gave no image URL, licence, or attribution, and no reuse licence was stated, so no image taken. No CC0/PD/CC BY/CC BY-SA (or holder-stated CC BY-NC-SA) exact photograph found elsewhere. Rejected traps: Louvre AO 16640/AO 16641+16642/AO 16636. Honest gap pending a licensed Aleppo photograph or permission.","accession_lead":"M 3352 / M 8217 / M 8221 (collective Aleppo numbers for KTU 1.3+1.4; per-tablet mapping unverified); Alp 0187 also cited for an Aleppo Cycle tablet, mapping to KTU 1.4 unverified","museum_lead":"National Museum of Aleppo (not Louvre)","source_page_url":"https://virtual-museum-syria.org/aleppo/the-cycle-of-baal-tablet-4/"},{"reader_id":"baal_cycle","work":"Baal Cycle","tablet":"KTU 1.5","photo":{"image_url":"assets/rm-b200b0bea331.webp","source_page_url":"https://commons.wikimedia.org/wiki/File:P1180250_Louvre_Langue_ougaritique_Tablette_poeme_mythologique_AO16641_et_16642_rwk.jpg","accession":"AO 16641 and AO 16642 (RS 2.[022] + 3.[565])","museum":"Musée du Louvre, Paris","licence":"CC BY-SA 3.0 Unported","licence_url":"https://creativecommons.org/licenses/by-sa/3.0/","attribution":"Mbzt, via Wikimedia Commons, CC BY-SA 3.0","caption":"Baal Cycle — KTU 1.5: AO 16641 and AO 16642 (RS 2.[022] + 3.[565]), Musée du Louvre, Paris. Exact tablet photographed; fragment/join limits in notes.","commercial_safe":1,"notes":"Commons page opened 27 Dec 2026: accession 'AO16641 et 16642', Louvre, 'cycle de Ba'al et Ba'al et la Mort', photographer Mbzt 2013, CC BY-SA 3.0 offered (also CeCILL/GFDL; use CC BY-SA 3.0). Commons page does not itself print KTU 1.5/RS numbers; KTU 1.5 = RS 2.[022]+3.[565] = AO 16641/16642 cross-checked against concordance/secondary sources in search."},"photo_status":"verified_exact_lawful","no_photo_reason":null,"accession_lead":"AO 16641 and AO 16642 (RS 2.[022] + 3.[565])","museum_lead":"Musée du Louvre, Paris"},{"reader_id":"baal_cycle","work":"Baal Cycle","tablet":"KTU 1.6","photo":{"image_url":"assets/rm-74651dbc9f6d.webp","source_page_url":"https://commons.wikimedia.org/wiki/File:Tablette_avec_po%C3%A8me_mythologique_du_cycle_de_Ba%27al_-_Mus%C3%A9e_du_Louvre_Antiquit%C3%A9s_orientales_AO_16636.jpg","accession":"AO 16636 (RS 2.[009] and RS 5.155)","museum":"Musée du Louvre, Paris (Department of Near Eastern Antiquities, Room 301)","licence":"CC0 1.0 Universal Public Domain Dedication","licence_url":"https://creativecommons.org/publicdomain/zero/1.0/","attribution":"Shonagon, via Wikimedia Commons, CC0 1.0 (attribution not legally required; recorded for provenance)","caption":"Baal Cycle — KTU 1.6: AO 16636 (RS 2.[009] and RS 5.155), Musée du Louvre, Paris (Department of Near Eastern Antiquities, Room 301). Exact tablet photographed; fragment/join limits in notes.","commercial_safe":1,"notes":"Commons page opened 27 Dec 2026: title 'Baal epic AO16636', accession 'AO 16636, RS 2.[009] and RS 5.155' on page (= KTU 1.6), Louvre ARK 010141546, photographer Shonagon, CC0 1.0. Strongest exactness proof of the set: RS numbers on the file page itself."},"photo_status":"verified_exact_lawful","no_photo_reason":null,"accession_lead":"AO 16636 (RS 2.[009] and RS 5.155)","museum_lead":"Musée du Louvre, Paris (Department of Near Eastern Antiquities, Room 301)"},{"reader_id":"aqhat","work":"Tale of Aqhat","tablet":"KTU 1.17","photo":null,"photo_status":"no_lawful_exact_image_found","no_photo_reason":"NO lawful exact image found. Mapping KTU 1.17 = RS 2.[004] = Louvre AO 17324 confirmed in search (fired clay, Ras Shamra 1930). No Commons file for AO 17324 found despite accession/French-title searches. Louvre Collections imagery carries no checked CC/reuse licence for bundling. DO NOT substitute AO 17323 (that is KTU 1.19) or Ras Shamra site photos. 30 December 2026 re-check: Holder verified: Louvre AO 17324 = KTU 1.17 via RS 2.004 (opened IL Archive page). No exact photograph with CC0/PD/CC BY/CC BY-SA licence found on opened file/museum pages. TRAP: the widely reused Rama/Wikimedia Commons Aqhat photo (File:Danel epic AO17323 mp3h8906.jpg, CC BY-SA 2.0 France, opened) is AO 17323 = KTU 1.19, the THIRD tablet, not 1.17; must not be used for 1.17. Louvre official imagery carries no open licence verified here.","accession_lead":"AO 17324 (RS 2.[004])","museum_lead":"Musée du Louvre, Paris"},{"reader_id":"aqhat","work":"Tale of Aqhat","tablet":"KTU 1.18","photo":null,"photo_status":"no_lawful_exact_image_found","no_photo_reason":"NO lawful exact image found. Secondary sources: KTU 1.18 (RS 3.340), Louvre AO 17.325 'currently in the British Museum, inv. no. BM L84'; another source confirms KTU 1.18 is at the British Museum. site:britishmuseum.org search for Ras Shamra/Aqhat/Ugarit returned no object page, so no BM image/licence (BM images often CC BY-NC-SA, but NOT assumed without the actual page). No Commons file found. Needs primary BM/Louvre record check before any use. 30 December 2026 re-check: Holder corrected vs brief: not Aleppo. Opened page states KTU 1.18 'is at the British Museum'; a Wyatt-derived concordance snippet gives Louvre inv. AO 17.325, currently British Museum inv. BM L84, RS 3.340. No British Museum or Louvre collection page for AO 17325/BM L84 and no exact CC0/PD/CC BY/CC BY-SA photograph was found/opened. TRAP: AO 17323 Rama photo is KTU 1.19, not 1.18. Do not reuse it.","accession_lead":"AO 17325 (RS 3.340); reported BM L84","museum_lead":"Musée du Louvre inventory, currently at the British Museum (reported)"},{"reader_id":"aqhat","work":"Tale of Aqhat","tablet":"KTU 1.19","photo":{"image_url":"assets/rm-4edcdedab9c8.webp","source_page_url":"https://commons.wikimedia.org/wiki/File:Danel_epic_AO17323_mp3h8906.jpg","accession":"AO 17323 (RS 3.322 + 3.349 + 3.366)","museum":"Musée du Louvre, Paris","licence":"CC BY-SA 2.0 France","licence_url":"https://creativecommons.org/licenses/by-sa/2.0/fr/","attribution":"Rama, via Wikimedia Commons, CC BY-SA 2.0 FR","caption":"Tale of Aqhat — KTU 1.19: AO 17323 (RS 3.322 + 3.349 + 3.366), Musée du Louvre, Paris. Exact tablet photographed; fragment/join limits in notes.","commercial_safe":1,"notes":"Commons page opened 27 Dec 2026: 'Tablet: epic of Danel and his son Aqhat', accession AO 17323, Louvre, photographer Rama, CC BY-SA 2.0 France offered (also CeCILL; use CC BY-SA 2.0 FR). KTU 1.19 = RS 3.322+3.349+3.366 = AO 17323 cross-checked in search; Louvre record bibliography gives KTU 1.19."},"photo_status":"verified_exact_lawful","no_photo_reason":null,"accession_lead":"AO 17323 (RS 3.322 + 3.349 + 3.366)","museum_lead":"Musée du Louvre, Paris"},{"reader_id":"keret","work":"Legend of Keret (Kirta)","tablet":"KTU 1.14","photo":null,"photo_status":"no_lawful_exact_image_found","no_photo_reason":"NO lawful exact image found. All three Keret tablets held at Aleppo (KTU concordance via search). No Commons exact image, no Syrian Virtual Museum Keret page (site search: no results), no checked Aleppo accession number. CDLI/InscriptiFact images not accepted: no explicit bundling licence checked (CDLI non-commercial/fair-use note is not a CC grant). Ras Shamra ruins photos rejected as generic. 30 December 2026 re-check: Holder verified Aleppo (opened Keret pages; KTU 1.14-1.16 all Musée National d'Alep, citing KTU 2nd ed. pp.36-46). No exact photograph with lawful open licence found. An InscriptiFact/USC record for the first Keret tablet exists (DOI 10.25549/inscriptifact-ouc15304005, cited on opened page) but the record page returned no readable text, so no licence/attribution could be verified verbatim; USC InscriptiFact images must not be assumed CC. Generic Ugarit ruins / Aqhat AO 17323 photos are wrong-object traps.","accession_lead":"RS 2.003 + 3.324 + 3.344 + 3.414 (Aleppo inventory number not found)","museum_lead":"Musée National d'Alep (National Museum of Aleppo), Syria"},{"reader_id":"keret","work":"Legend of Keret (Kirta)","tablet":"KTU 1.15","photo":null,"photo_status":"no_lawful_exact_image_found","no_photo_reason":"NO lawful exact image found. Same position as KTU 1.14: Aleppo-held, no Commons/Virtual Museum exact image with a reuse licence, no checked Aleppo accession number. Generic Ugaritic tablet/site images rejected. 30 December 2026 re-check: Holder verified Aleppo (opened page: 'The Keret tablets are held at the Musée National d'Alep, Syria'). Tablet II is badly damaged/partly missing. No exact photograph with CC0/PD/CC BY/CC BY-SA (or holder-stated CC BY-NC-SA) licence found on any opened file/museum page; no Wikimedia Commons file for KTU 1.15 identified. Do not substitute KTU 1.14/1.16, Aqhat, Baal Cycle or generic Ugaritic tablet images.","accession_lead":"RS 3.343 + 3.345 (Aleppo inventory number not found)","museum_lead":"Musée National d'Alep (National Museum of Aleppo), Syria"},{"reader_id":"keret","work":"Legend of Keret (Kirta)","tablet":"KTU 1.16","photo":null,"photo_status":"no_lawful_exact_image_found","no_photo_reason":"NO lawful exact image found. Same position as KTU 1.14/1.15: Aleppo-held, no Commons/Virtual Museum exact image with a reuse licence, no checked Aleppo accession number. Generic Ugaritic tablet/site images rejected. 30 December 2026 re-check: Holder verified Aleppo (opened Keret pages). No exact photograph with lawful open licence found. An InscriptiFact/USC record for KTU 1.16 exists (DOI 10.25549/inscriptifact-ouc111150328, cited on opened page) but the record page returned no readable text, so licence/attribution unverified; must not be assumed CC or commercial-safe. Ilimilku colophon is on this tablet's edge; no open-licensed colophon photo verified.","accession_lead":"RS 3.325 + 3.342 + 3.408 (Aleppo inventory number not found)","museum_lead":"Musée National d'Alep (National Museum of Aleppo), Syria"},{"reader_id":"cyrus_cylinder","work":"Cyrus Cylinder","tablet":"Cyrus Cylinder","photo":{"image_url":"assets/rm-dc3ab8c0104d.webp","source_page_url":"https://commons.wikimedia.org/wiki/File:Cyrus_Cylinder.jpg","accession":"BM 090920 (registration 1880,0617.1941)","museum":"British Museum, London (Room 52)","licence":"CC BY-SA 4.0","licence_url":"https://creativecommons.org/licenses/by-sa/4.0/","attribution":"Photograph by Mike Peel (www.mikepeel.net), modifications by مانفی, via Wikimedia Commons, CC BY-SA 4.0","caption":"Cyrus Cylinder: BM 090920 (registration 1880,0617.1941), British Museum, London (Room 52). Exact photograph of the object; fragment/join limits in notes.","commercial_safe":1,"notes":"Commons page opened 27 Dec 2026: structured object data gives Collection British Museum, Accession number 90920 on the file page itself; photographer Mike Peel, permission 'CC-BY-SA-4.0. Please attribute as per the author line above.' Chosen over a CC0 Daderot alternative (File:Cyrus Cylinder, Babylon, Iraq, mid 500s BC... DSC01316.jpg) because that page does not itself state 90920; exact-accession proof preferred over licence preference. Both permit non-commercial bundling."},"photo_status":"verified_exact_lawful","no_photo_reason":null,"accession_lead":"BM 090920 (registration 1880,0617.1941)","museum_lead":"British Museum, London (Room 52)"}];
    /* Round 50+51: the unverifiable-CC0 Shuruppak gallery extra was removed; only the 50-row indexed tablet photographs are shown. */
    /* v311: 160 exact lawful Texts photographs wired from lane01-20 manifests, packed WebP slices (11 packs, range-fetched, lazy). No generic/AI/wrong images; captions/credits/licences as recorded. */
    var TEXT_PHOTOS=[[1,0,94332,"Greek mythology (shelf hero)","François Vase, c.570-565 BCE, drawing c.1895-1920","François Vase, c.570-565 BCE, drawing c.1895-1920. Unknown author Unknown author. Licence: Public domain. Source: Wikimedia Commons https://commons.wikimedia.org/wiki/File:Ca._1895-1920_drawing_of_the_Fran%C3%A7ois_Vase_ca_575_BCE.jpg","Public domain","https://commons.wikimedia.org/wiki/File:Ca._1895-1920_drawing_of_the_Fran%C3%A7ois_Vase_ca_575_BCE.jpg",[],"myth-greek"],[1,94332,254102,"Homer — Iliad","Venetus A manuscript, fol. 4r","Venetus A manuscript, fol. 4r. Unknown author Unknown author. Licence: CC0. Source: Wikimedia Commons https://commons.wikimedia.org/wiki/File:Manuscript_BNM_Mss.Gr.Z.454_Iliad.jpg","CC0","https://commons.wikimedia.org/wiki/File:Manuscript_BNM_Mss.Gr.Z.454_Iliad.jpg",["greek-iliad-part2"],"myth-greek"],[1,348434,90624,"Homer — Odyssey","John William Waterhouse, Ulysses and the Sirens, 1891","John William Waterhouse, Ulysses and the Sirens, 1891. John William Waterhouse. Licence: Public domain. Source: Wikimedia Commons https://commons.wikimedia.org/wiki/File:WATERHOUSE_-_Ulises_y_las_Sirenas_(National_Gallery_of_Victoria,_Melbourne,_1891._%C3%93leo_sobre_lienzo,_100.6_x_202_cm).jpg","Public domain","https://commons.wikimedia.org/wiki/File:WATERHOUSE_-_Ulises_y_las_Sirenas_(National_Gallery_of_Victoria,_Melbourne,_1891._%C3%93leo_sobre_lienzo,_100.6_x_202_cm).jpg",["greek-odyssey-part2"],"myth-greek"],[1,439058,95668,"Hesiod — Theogony","Theogony manuscript, Venice Gr. 464 fol. 158v, 1319","Theogony manuscript, Venice Gr. 464 fol. 158v, 1319. Hesiod. Licence: Public domain. Source: Wikimedia Commons https://commons.wikimedia.org/wiki/File:Hesiod,_Theogony,_Venice,_Gr._464.jpg","Public domain","https://commons.wikimedia.org/wiki/File:Hesiod,_Theogony,_Venice,_Gr._464.jpg",["greek-hesiod-part2"],"myth-greek"],[1,534726,97934,"Hesiod (author shelf)","Gustave Moreau, Hesiod and the Muse, 1891","Gustave Moreau, Hesiod and the Muse, 1891. Gustave Moreau. Licence: Public domain. Source: Wikimedia Commons https://commons.wikimedia.org/wiki/File:Hesiod_and_the_Muse.jpg","Public domain","https://commons.wikimedia.org/wiki/File:Hesiod_and_the_Muse.jpg",[],"myth-greek"],[1,632660,63352,"Homeric Hymns — Hymn to Demeter","Frederic Leighton, The Return of Persephone, 1891 (finished painting)","Frederic Leighton, The Return of Persephone, 1891 (finished painting). Frederic Leighton. Licence: Public domain. Source: Wikimedia Commons https://commons.wikimedia.org/wiki/File:Frederic_Leighton_-_The_Return_of_Persephone_(1891).jpg","Public domain","https://commons.wikimedia.org/wiki/File:Frederic_Leighton_-_The_Return_of_Persephone_(1891).jpg",["greek-hesiod-part2"],"myth-greek"],[1,696012,75846,"Aeschylus — Oresteia (Eumenides)","William-Adolphe Bouguereau, Orestes Pursued by the Furies, 1862","William-Adolphe Bouguereau, Orestes Pursued by the Furies, 1862. William-Adolphe Bouguereau. Licence: Public domain. Source: Wikimedia Commons https://commons.wikimedia.org/wiki/File:Orestes_Pursued_by_the_Furies_by_William-Adolphe_Bouguereau_(1862)_-_Google_Art_Project.jpg","Public domain","https://commons.wikimedia.org/wiki/File:Orestes_Pursued_by_the_Furies_by_William-Adolphe_Bouguereau_(1862)_-_Google_Art_Project.jpg",["greek-drama-tlg0085-tlg007"],"myth-greek"],[1,771858,80368,"Aeschylus (attrib.) — Prometheus Bound","Gustave Moreau, Prometheus, 1868","Gustave Moreau, Prometheus, 1868. Gustave Moreau. Licence: Public domain. Source: Wikimedia Commons https://commons.wikimedia.org/wiki/File:Prometheus_by_Gustave_Moreau.jpg","Public domain","https://commons.wikimedia.org/wiki/File:Prometheus_by_Gustave_Moreau.jpg",["greek-drama-tlg0085-tlg003"],"myth-greek"],[1,852226,81018,"Sophocles — Oedipus Rex","Jean-Auguste-Dominique Ingres, Oedipus and the Sphinx, 1864 (Walters)","Jean-Auguste-Dominique Ingres, Oedipus and the Sphinx, 1864 (Walters). Jean-Auguste-Dominique Ingres. Licence: Public domain. Source: Wikimedia Commons https://commons.wikimedia.org/wiki/File:Jean-Auguste-Dominique_Ingres_-_Oedipus_and_the_Sphinx_-_Walters_379FXD.jpg","Public domain","https://commons.wikimedia.org/wiki/File:Jean-Auguste-Dominique_Ingres_-_Oedipus_and_the_Sphinx_-_Walters_379FXD.jpg",["greek-drama-tlg0011-tlg007"],"myth-greek"],[1,933244,115576,"Sophocles — Antigone","Jules-Eugène Lenepveu, Antigone Gives Token Burial to Polynices (MET)","Jules-Eugène Lenepveu, Antigone Gives Token Burial to Polynices (MET). Eugène Lenepveu. Licence: CC0. Source: Wikimedia Commons https://commons.wikimedia.org/wiki/File:Antigone_Gives_Token_Burial_to_the_Body_of_Her_Brother_Polynices_MET_DP807380.jpg","CC0","https://commons.wikimedia.org/wiki/File:Antigone_Gives_Token_Burial_to_the_Body_of_Her_Brother_Polynices_MET_DP807380.jpg",["greek-drama-tlg0011-tlg002"],"myth-greek"],[1,1048820,124802,"Euripides — Medea","Frederick Sandys, Medea, 1866-1868","Frederick Sandys, Medea, 1866-1868. Frederick Sandys. Licence: Public domain. Source: Wikimedia Commons https://commons.wikimedia.org/wiki/File:Medea_-_Frederick_Sandys_-_Google_Cultural_Institute.jpg","Public domain","https://commons.wikimedia.org/wiki/File:Medea_-_Frederick_Sandys_-_Google_Cultural_Institute.jpg",["greek-drama-tlg0006-tlg003"],"myth-greek"],[1,1173622,73044,"Aristophanes — Clouds","Socrates in a basket (scene from Clouds)","Socrates in a basket (scene from Clouds). . Licence: Public domain. Source: Wikimedia Commons https://commons.wikimedia.org/wiki/File:Socrates_in_a_basket.jpg","Public domain","https://commons.wikimedia.org/wiki/File:Socrates_in_a_basket.jpg",["greek-drama-tlg0019-tlg003"],"myth-greek"],[1,1246666,83292,"Apollonius of Rhodes — Argonautica","Gustave Moreau, Jason and Medea","Gustave Moreau, Jason and Medea. Gustave Moreau. Licence: Public domain. Source: Wikimedia Commons https://commons.wikimedia.org/wiki/File:Moreau_-_Jason_et_M%C3%A9d%C3%A9e.jpg","Public domain","https://commons.wikimedia.org/wiki/File:Moreau_-_Jason_et_M%C3%A9d%C3%A9e.jpg",["myth-greek-argonautica-part4"],"myth-greek"],[1,1329958,43094,"Pindar — Odes (Epinikia)","Bust of Pindar, Musei Capitolini MC 586","Bust of Pindar, Musei Capitolini MC 586. Unknown artist Unknown artist. Licence: Public domain. Source: Wikimedia Commons https://commons.wikimedia.org/wiki/File:Pindar_Musei_Capitolini_MC586.jpg","Public domain","https://commons.wikimedia.org/wiki/File:Pindar_Musei_Capitolini_MC586.jpg",[],"myth-greek"],[1,1373052,74662,"Sappho — Fragments","Lawrence Alma-Tadema, Sappho and Alcaeus, 1881","Lawrence Alma-Tadema, Sappho and Alcaeus, 1881. Lawrence Alma-Tadema. Licence: Public domain. Source: Wikimedia Commons https://commons.wikimedia.org/wiki/File:Lawrence_Alma-Tadema_-_Sappho_and_Alcaeus.jpg","Public domain","https://commons.wikimedia.org/wiki/File:Lawrence_Alma-Tadema_-_Sappho_and_Alcaeus.jpg",[],"myth-greek"],[1,1447714,39428,"Apollodorus (pseudo-) — Bibliotheca","Bibliothèque d'Apollodore, Clavier ed. tome 1, Paris 1805, title page (scan p.4)","Bibliothèque d'Apollodore, Clavier ed. tome 1, Paris 1805, title page (scan p.4). Apollodorus of Athens. Licence: Public domain. Source: Wikimedia Commons https://commons.wikimedia.org/wiki/File:Apollodore_-_Biblioth%C3%A8que_(%C3%A9d._Clavier),_vol._1.djvu","Public domain","https://commons.wikimedia.org/wiki/File:Apollodore_-_Biblioth%C3%A8que_(%C3%A9d._Clavier),_vol._1.djvu",[],"myth-greek"],[1,1487142,36372,"Aeneid — Virgil","Vergilius Vaticanus (Vat. lat. 3225), fol. 73v, Trojan council; c.400 CE illustrated Aeneid.","Public domain, via Wikimedia Commons (Unknown)","Public domain","https://commons.wikimedia.org/wiki/File%3AVaticanVergilFol073vTrojanCouncil.jpg",["roman-aeneid-part2"],"myth-roman"],[1,1523514,131628,"Aeneid — Virgil","Vergilius Romanus (Vat. lat. 3867), fol. 14r, author portrait; 5th c. CE.","Public domain, via Wikimedia Commons (Unknown authorUnknown author)","Public domain","https://commons.wikimedia.org/wiki/File%3ARomanVirgilFolio014rVergilPortrait.jpg",["roman-aeneid-part2"],"myth-roman"],[2,0,156010,"Metamorphoses — Ovid","Venice 1497 printed Metamorphoses (Italian), carta a1r.","Public domain, via Wikimedia Commons (Ovidius Naso, Publius)","Public domain","https://commons.wikimedia.org/wiki/File%3AOvidius%20Naso%20-%20Metamorphoses%2C%20del%20MCCCCLXXXXVII%20Adi%20X%20del%20mese%20di%20aprile%20-%201583162%20Carta%20a1r.jpeg",["roman-ovid-metamorphoses-8-15-part2"],"myth-roman"],[2,156010,158062,"Ab Urbe Condita — Livy","End of Book 38 / start of Book 39; Vaticanus latinus 3331, fol. 156v, written by Poggio Bracciolini.","Public domain, via Wikimedia Commons (Titus Livius)","Public domain","https://commons.wikimedia.org/wiki/File%3ALivy%2C%20Vaticanus%20latinus%203331.jpg",[],"myth-roman"],[2,314072,114090,"De rerum natura — Lucretius","1483 manuscript copied by Girolamo di Matteo de Tauris for Sixtus IV.","Public domain, via Wikimedia Commons (In Latin, Copied by Girolamo di Matteo de Tauris for Sixtus IV, Italy, 1483)","Public domain","https://commons.wikimedia.org/wiki/File%3ALucretius%2C%20De%20rerum%20natura.jpg",[],"myth-roman"],[2,428162,168552,"Metamorphoses (The Golden Ass) — Apuleius","Oldest surviving manuscript: Florence, Biblioteca Medicea Laurenziana, Plut. 68.2, fol. 129v.","Public domain, via Wikimedia Commons (Apuleius)","Public domain","https://commons.wikimedia.org/wiki/File%3AApuleius%2C%20Florence%2C%20BML%2C%20Plut.%2068.2.jpg",[],"myth-roman"],[2,596714,157276,"Res Gestae Divi Augusti","Monumentum Ancyranum: Res Gestae inscribed on cella walls, Temple of Augustus and Rome, Ankara.","Carole Raddato from Frankfurt, Germany, via Wikimedia Commons, CC BY-SA 2.0","CC BY-SA 2.0","https://commons.wikimedia.org/wiki/File%3AThe%20Temple%20of%20Augustus%20and%20Rome%20with%20the%20Res%20Gestae%20Divi%20Augusti%20%28%22Deeds%20of%20the%20Divine%20Augustus%22%29%20inscribed%20on%20the%20walls%20of%20the%20cella%2C%20Ancyra%2C%20Ankara%20%28Turkey%29%20%2826028202241%29.jpg",[],"myth-roman"],[2,753990,94778,"Tabulae Iguvinae","Umbrian bronze ritual tablets, 3rd–1st c. BCE.","Sailko, via Wikimedia Commons, CC BY 3.0","CC BY 3.0","https://commons.wikimedia.org/wiki/File%3ATavole%20iguvine%2C%20in%20lingua%20umbra%20III-I%20secolo%20ac.%20ca.%2C%2000.JPG",["tabulae-iguvinae-umbrian-bronze-tablets"],"myth-roman"],[2,848768,160860,"Pyrgi Tablets","Gold dedication leaves from Pyrgi/Caere, Villa Giulia, Rome.","Sailko, via Wikimedia Commons, CC BY-SA 4.0","CC BY-SA 4.0","https://commons.wikimedia.org/wiki/File%3ALamine%20d%27oro%20in%20lingua%20etrusca%20e%20fenicia%20con%20dedica%20di%20un%20luogo%20sacro%20a%20pyrgi.jpg",["pyrgi-gold-tablets"],"myth-roman"],[2,1009628,106122,"Poetic Edda","Codex Regius (GKS 2365 4to), principal Poetic Edda manuscript, c.1270.","Public domain, via Wikimedia Commons (Unknown authorUnknown author)","Public domain","https://commons.wikimedia.org/wiki/File%3ACodex%20Regius%20of%20Eddaic%20Poems.jpg",["norse-poetic-edda-part3"],"myth-norse"],[2,1115750,211388,"Prose Edda — Snorri Sturluson","Prose Edda manuscript title page showing Odin, Heimdallr, Sleipnir.","Public domain, via Wikimedia Commons (Unknown authorUnknown author)","Public domain","https://commons.wikimedia.org/wiki/File%3AEdda.jpg",["norse-prose-edda-anderson"],"myth-norse"],[2,1327138,147784,"Gylfaginning (Prose Edda)","Manuscript page of Gylfaginning.","Public domain, via Wikimedia Commons (Unknown)","Public domain","https://commons.wikimedia.org/wiki/File%3AManuscript%20Gylfi.jpg",["norse-prose-edda-anderson"],"myth-norse"],[2,1474922,223736,"Heimskringla — Snorri Sturluson","Kringlublaðið (Kringla leaf), c.1260, sole survivor of the Kringla manuscript.","Public domain, via Wikimedia Commons (National and University Library of Iceland)","Public domain","https://commons.wikimedia.org/wiki/File%3ALbs%20fragm%2082%2C%200001r%20-%200.jpg",[],"myth-norse"],[3,0,150032,"Völuspá (Poetic Edda)","Lorenz Frølich illustration: Odin and the völva in Völuspá. Label as illustration in app.","Public domain, via Wikimedia Commons (Lorenz Frølich)","Public domain","https://commons.wikimedia.org/wiki/File%3AOdin%20og%20V%C3%B6lven%20by%20Fr%C3%B8lich.jpg",["norse-poetic-edda-part3"],"myth-norse"],[3,150032,154102,"Hávamál (Poetic Edda)","W. G. Collingwood, 'The Stranger at the Door', illustration to Hávamál. Label as illustration in app.","Public domain, via Wikimedia Commons (W.G. Collingwood (1854 - 1932))","Public domain","https://commons.wikimedia.org/wiki/File%3AThe%20Stranger%20at%20the%20Door.jpg",["norse-poetic-edda-part3"],"myth-norse"],[3,304134,88218,"Rök runestone inscription","Rök stone (Ög 136), longest runic inscription, c.800 CE.","Arkland, via Wikimedia Commons, CC BY-SA 4.0","CC BY-SA 4.0","https://commons.wikimedia.org/wiki/File%3AR%C3%B6kstenen%20%C3%96g%202020%204.jpg",[],"myth-norse"],[3,392352,123112,"Jelling stones inscriptions","Jelling runestones under protective glass housings.","Alicudi, via Wikimedia Commons, CC BY-SA 3.0","CC BY-SA 3.0","https://commons.wikimedia.org/wiki/File%3ARunesten%20i%20Jelling.jpg",[],"myth-norse"],[3,515464,250094,"Ramsund carving (Sigurd legend)","Ramsund carving (Sö 101): Sigurd legend scenes with runic inscription, c.1030.","Pbuergler, via Wikimedia Commons, CC BY-SA 4.0","CC BY-SA 4.0","https://commons.wikimedia.org/wiki/File%3ARamsundritzung.jpg",[],"myth-norse"],[3,765558,63016,"Pyramid Texts — Pyramid of Unas","Hieroglyphic Pyramid Texts carved inside the Pyramid of Unas at Saqqara.","Pyramid Texts — Pyramid of Unas. Aidan McRae Thomson — CC BY-SA 2.0 — via Wikimedia Commons: https://commons.wikimedia.org/wiki/File:Pyramid_Texts_in_Unas%E2%80%99_Pyramid_2017.jpg","CC BY-SA 2.0","https://commons.wikimedia.org/wiki/File:Pyramid_Texts_in_Unas%E2%80%99_Pyramid_2017.jpg",["egyptian-pyramid-texts-gap"],"myth-egyptian"],[3,828574,202032,"Book of the Amduat (Turin papyrus C 1776)","Page of the Amduat papyrus, Museo Egizio, Turin, C 1776.","Book of the Amduat (Turin papyrus C 1776). Unknown artist — CC0 — via Wikimedia Commons: https://commons.wikimedia.org/wiki/File:Book_of_the_Amduat,_papyrus_-_Museo_Egizio_Turin_C_1776_p02.jpg","CC0","https://commons.wikimedia.org/wiki/File:Book_of_the_Amduat,_papyrus_-_Museo_Egizio_Turin_C_1776_p02.jpg",[],"myth-egyptian"],[3,1030606,33792,"Book of Gates — Tomb of Seti I (facsimile)","Fourth division / fifth hour of the Book of Gates in the Tomb of Seti I; modern rendering based on Ernst Weidenbach's illustration for Lepsius, Denkmäler aus Ägypten und Äthiopien.","Book of Gates — Tomb of Seti I (facsimile). Central16 — CC BY 4.0 — via Wikimedia Commons: https://commons.wikimedia.org/wiki/File:Book_of_Gates,_4th_Division,_5th_Hour,_Tomb_of_Seti_I.png","CC BY 4.0","https://commons.wikimedia.org/wiki/File:Book_of_Gates,_4th_Division,_5th_Hour,_Tomb_of_Seti_I.png",[],"myth-egyptian"],[3,1064398,109824,"Litany of Ra — KV34 (Thutmose III)","Litany of Ra decoration, pillar 2B, KV34, tomb of Thutmose III (1932 record).","Litany of Ra — KV34 (Thutmose III). Unknown artist — Public domain — via Wikimedia Commons: https://commons.wikimedia.org/wiki/File:KV34_decoration_1932_Litany_of_Ra_Pillar_2B.jpg","Public domain","https://commons.wikimedia.org/wiki/File:KV34_decoration_1932_Litany_of_Ra_Pillar_2B.jpg",[],"myth-egyptian"],[3,1174222,82578,"Book of Caverns","Extracts from the Book of Caverns, the netherworld composition.","Book of Caverns. Tim Sneddon from Perth, AUSTRALIA — CC BY-SA 2.0 — via Wikimedia Commons: https://commons.wikimedia.org/wiki/File:Extracts_from_the_Book_of_Caverns_(9174910524).jpg","CC BY-SA 2.0","https://commons.wikimedia.org/wiki/File:Extracts_from_the_Book_of_Caverns_(9174910524).jpg",[],"myth-egyptian"],[3,1256800,206192,"Book of the Dead of Ani — Weighing of the Heart","Ani and Tutu before the gods; Anubis weighs Ani's heart against the feather of Maat.","Book of the Dead of Ani — Weighing of the Heart. Photographed by the British Museum; original artist unknown — Public domain — via Wikimedia Commons: https://commons.wikimedia.org/wiki/File:BD_Weighing_of_the_Heart.jpg","Public domain","https://commons.wikimedia.org/wiki/File:BD_Weighing_of_the_Heart.jpg",["egyptian-papyrus-of-ani-budge"],"myth-egyptian"],[3,1462992,92900,"Book of the Dead of Hunefer — sheet 2","Sheet 2 of the Book of the Dead of Hunefer.","Book of the Dead of Hunefer — sheet 2. Hunefer — Public domain — via Wikimedia Commons: https://commons.wikimedia.org/wiki/File:Book_of_the_Dead_of_Hunefer_sheet_2.jpg","Public domain","https://commons.wikimedia.org/wiki/File:Book_of_the_Dead_of_Hunefer_sheet_2.jpg",[],"myth-egyptian"],[3,1555892,226852,"Great Hymn to the Aten — Tomb of Ay (EA25)","Great Hymn to the Aten inscribed at the doorway of Ay's South Tomb EA25 at Amarna.","Great Hymn to the Aten — Tomb of Ay (EA25). Tobeytravels — CC BY-SA 2.0 — via Wikimedia Commons: https://commons.wikimedia.org/wiki/File:Great_Hymn_to_the_Aten_from_Ay%E2%80%99s_EA25_tomb.jpg","CC BY-SA 2.0","https://commons.wikimedia.org/wiki/File:Great_Hymn_to_the_Aten_from_Ay%E2%80%99s_EA25_tomb.jpg",[],"myth-egyptian"],[4,0,49196,"Shabaka Stone","The Shabaka Stone (Memphite Theology, British Museum EA 498); the central hole and radiating grooves are damage from its later reuse as a millstone.","Shabaka Stone. Unknown artist — CC BY 3.0 — via Wikimedia Commons: https://commons.wikimedia.org/wiki/File:The_Shabaka_Stone.JPG","CC BY 3.0","https://commons.wikimedia.org/wiki/File:The_Shabaka_Stone.JPG",[],"myth-egyptian"],[4,49196,100182,"Palermo Stone","The Palermo Stone, fragment of the Royal Annals.","Palermo Stone. CvZ — CC BY-SA 4.0 — via Wikimedia Commons: https://commons.wikimedia.org/wiki/File:240911_CvZ-Palermo-stone.jpg","CC BY-SA 4.0","https://commons.wikimedia.org/wiki/File:240911_CvZ-Palermo-stone.jpg",["palermo-stone-breasted1906"],"myth-egyptian"],[4,149378,171528,"Westcar Papyrus (Papyrus Berlin 3033)","Westcar Papyrus, Altes Museum, Berlin.","Westcar Papyrus (Papyrus Berlin 3033). PapyrusWestcar_photomerge-AltesMuseum-Berlin.png : Keith Schengili-Roberts derivative work: JMCC1 ( talk ) — CC BY-SA 3.0 — via Wikimedia Commons: https://commons.wikimedia.org/wiki/File:PapyrusWestcar_photomerge-AltesMuseum-Berlin-1A.jpg","CC BY-SA 3.0","https://commons.wikimedia.org/wiki/File:PapyrusWestcar_photomerge-AltesMuseum-Berlin-1A.jpg",["egyptian-papyrus-of-ani-budge"],"myth-egyptian"],[4,320906,185892,"Story of Sinuhe — Papyrus Berlin 3022","Papyrus Berlin 3022, principal witness to the Story of Sinuhe.","Story of Sinuhe — Papyrus Berlin 3022. Lisa Baylis (Scan) — CC BY-SA 4.0 — via Wikimedia Commons: https://commons.wikimedia.org/wiki/File:Papyrus_Berlin_3022_(A-I).jpg","CC BY-SA 4.0","https://commons.wikimedia.org/wiki/File:Papyrus_Berlin_3022_(A-I).jpg",[],"myth-egyptian"],[4,506798,54992,"Ipuwer Papyrus","The Ipuwer Papyrus (Admonitions of Ipuwer).","Ipuwer Papyrus. Yuropoulos — CC BY-SA 4.0 — via Wikimedia Commons: https://commons.wikimedia.org/wiki/File:Ipuwer_Papyrus.jpg","CC BY-SA 4.0","https://commons.wikimedia.org/wiki/File:Ipuwer_Papyrus.jpg",[],"myth-egyptian"],[4,561790,107390,"Tale of Two Brothers — Papyrus d'Orbiney","Sheet from the Tale of Two Brothers, Papyrus d'Orbiney, end of the 19th Dynasty. Low-resolution source (600 px wide).","Tale of Two Brothers — Papyrus d'Orbiney. ancient Egyptian — Public domain — via Wikimedia Commons: https://commons.wikimedia.org/wiki/File:Tale_of_two_brothers.jpg","Public domain","https://commons.wikimedia.org/wiki/File:Tale_of_two_brothers.jpg",[],"myth-egyptian"],[4,669180,226804,"Edwin Smith Papyrus","Edwin Smith surgical papyrus, hieratic, c. 1600 BC.","Edwin Smith Papyrus. Jeff Dahl — Public domain — via Wikimedia Commons: https://commons.wikimedia.org/wiki/File:Edwin_Smith_Papyrus_v2.jpg","Public domain","https://commons.wikimedia.org/wiki/File:Edwin_Smith_Papyrus_v2.jpg",["edwin-smith-breasted1930"],"myth-egyptian"],[4,895984,32568,"Ebers Papyrus","Ebers Papyrus medical prescription. Low-resolution source (600 px wide).","Ebers Papyrus. Unknown artist — Public domain — via Wikimedia Commons: https://commons.wikimedia.org/wiki/File:Papyrus_Ebers_2.png","Public domain","https://commons.wikimedia.org/wiki/File:Papyrus_Ebers_2.png",["ebers-bryan1930-selections"],"myth-egyptian"],[4,928552,176406,"Rosetta Stone","The Rosetta Stone (Decree of Memphis, 196 BC) in the British Museum.","Rosetta Stone. Hans Hillewaert — CC BY-SA 4.0 — via Wikimedia Commons: https://commons.wikimedia.org/wiki/File:Rosetta_Stone.JPG","CC BY-SA 4.0","https://commons.wikimedia.org/wiki/File:Rosetta_Stone.JPG",["rosetta-decree-budge1904"],"myth-egyptian"],[4,1104958,65076,"Decree of Canopus","Decree of Canopus on display at the Egyptian Museum, Cairo.","Decree of Canopus. DiverDave — CC BY-SA 4.0 — via Wikimedia Commons: https://commons.wikimedia.org/wiki/File:Decree_of_Canopus.jpg","CC BY-SA 4.0","https://commons.wikimedia.org/wiki/File:Decree_of_Canopus.jpg",[],"myth-egyptian"],[4,1170034,220062,"Dendera Zodiac","Dendera zodiac ceiling relief, Louvre E 13482.","Dendera Zodiac. Shonagon — CC0 — via Wikimedia Commons: https://commons.wikimedia.org/wiki/File:Zodiaque_de_Dend%C3%A9ra_-_Mus%C3%A9e_du_Louvre_Antiquit%C3%A9s_Egyptiennes_D_38_;_E_13482.jpg","CC0","https://commons.wikimedia.org/wiki/File:Zodiaque_de_Dend%C3%A9ra_-_Mus%C3%A9e_du_Louvre_Antiquit%C3%A9s_Egyptiennes_D_38_;_E_13482.jpg",[],"myth-egyptian"],[4,1390096,23496,"Isis nursing Horus (Isis lactans)","Bronze Isis lactans nursing Horus, Late Period.","Isis nursing Horus (Isis lactans). Yair-haklai — CC BY-SA 4.0 — via Wikimedia Commons: https://commons.wikimedia.org/wiki/File:Isis_nursing_Horus.jpg","CC BY-SA 4.0","https://commons.wikimedia.org/wiki/File:Isis_nursing_Horus.jpg",[],"myth-egyptian"],[4,1413592,35118,"Statue of Anubis (Vatican, Inv. 22840)","Statue of Anubis, Gregorian Egyptian Museum, Vatican Museums, Inv. 22840.","Statue of Anubis (Vatican, Inv. 22840). Wilfredo Rodríguez (Wilfredor) — CC0 — via Wikimedia Commons: https://commons.wikimedia.org/wiki/File:Statue_of_Anubis,_Inv._22840_(Gregorian_Egyptian_Museum).jpg","CC0","https://commons.wikimedia.org/wiki/File:Statue_of_Anubis,_Inv._22840_(Gregorian_Egyptian_Museum).jpg",[],"myth-egyptian"],[4,1448710,24624,"Thoth as a baboon (Met)","Thoth in baboon form, Metropolitan Museum of Art.","Thoth as a baboon (Met). Unknown artist — CC0 — via Wikimedia Commons: https://commons.wikimedia.org/wiki/File:Thoth_as_baboon_MET_LC-10_130_1940_EGDP023516.jpg","CC0","https://commons.wikimedia.org/wiki/File:Thoth_as_baboon_MET_LC-10_130_1940_EGDP023516.jpg",[],"myth-egyptian"],[4,1473334,41356,"Enuma Elish fragment, Ashmolean AN1926.373","Fragment of Enuma Elish from Kish, Neo-Assyrian, c. 700 BCE. Ashmolean Museum AN1926.373. Photo: Zunkir, CC BY-SA 4.0, via Wikimedia Commons.","Zunkir — CC BY-SA 4.0 via Wikimedia Commons","CC BY-SA 4.0","https://commons.wikimedia.org/wiki/File:Enuma_elish_AN1926.373.jpg",["enuma_elish_complete"],"myth-mesopotamian"],[4,1514690,41790,"Atra-hasis later copy, Met 86.11.378a","Cuneiform tablet of Atra-hasis, Neo-Babylonian or Achaemenid, c. 7th-6th century BCE. Metropolitan Museum of Art 86.11.378a, CC0. A later copy, not the Old Babylonian original.","This file was donated to Wikimedia Commons as part of a project by the Metropolitan Museum of Art . See the Image and Data Resources Open Access Policy — CC0 via Wikimedia Commons","CC0","https://commons.wikimedia.org/wiki/File:Cuneiform_tablet-_Atra-hasis,_Babylonian_flood_myth_MET_266810.jpg",[],"myth-mesopotamian"],[5,0,255956,"Rigveda","Rigveda palm-leaf manuscript fragment, Sanskrit in Sharada script, Kashmir; preserved at the Bhandarkar Oriental Research Institute, Pune.","Rigveda manuscript fragment (Sharada script) — Ms Sarah Welch, CC0 via Wikimedia Commons","CC0","https://commons.wikimedia.org/wiki/File:Rigveda_palm_leaf,_Sanskrit_language,_Sharada_script,_Kashmir.jpg",["asia-rigveda-griffith-part1","asia-rigveda-griffith-part10","asia-rigveda-griffith-part11","asia-rigveda-griffith-part2","asia-rigveda-griffith-part3","asia-rigveda-griffith-part4","asia-rigveda-griffith-part5","asia-rigveda-griffith-part6","asia-rigveda-griffith-part7","asia-rigveda-griffith-part8","asia-rigveda-griffith-part9"],"myth-hindu"],[5,255956,125724,"Bhagavad Gita","Illustrated Bhagavad Gita folio, 1824, showing part of chapter 1 verse 20 and the start of verse 21 (Arjuna's distress), British Library Or 13758 f.12r.","Bhagavad Gita folio, ch. 1 vv. 20–21 (1824) — public domain via Wikimedia Commons / British Library","Public domain","https://commons.wikimedia.org/wiki/File:BhagavadGita-19th-century-Illustrated-Sanskrit-Chapter_1.20.21.jpg",["asia-bhagavad-gita"],"myth-hindu"],[5,381680,118988,"Mahabharata","Krishna mediating between the Pandavas and Kauravas, folio from an illustrated Razmnama (Persian Mahabharata) manuscript, c. 1600, Museum of Fine Arts Boston 148638.","Krishna mediating between Pandavas and Kauravas, Razmnama folio c. 1600 — public domain via Wikimedia Commons / MFA Boston","Public domain","https://commons.wikimedia.org/wiki/File:Krishna_Mediating_between_the_Pandavas_and_Kauravas,_from_an_illustrated_manuscript_of_the_Razmnama_(Mahabharata).jpg",["asia-mahabharata-vol1-part1","asia-mahabharata-vol1-part2","asia-mahabharata-vol1-part3","asia-mahabharata-vol1-part4","asia-mahabharata-vol1-part5","asia-mahabharata-vol1-part6","asia-mahabharata-vol1-part7","asia-mahabharata-vol1-part8","asia-mahabharata-vol1-part9","asia-mahabharata-vol2-part1","asia-mahabharata-vol2-part10","asia-mahabharata-vol2-part2","asia-mahabharata-vol2-part3","asia-mahabharata-vol2-part4","asia-mahabharata-vol2-part5","asia-mahabharata-vol2-part6","asia-mahabharata-vol2-part7","asia-mahabharata-vol2-part8","asia-mahabharata-vol2-part9","asia-mahabharata-vol3-part1","asia-mahabharata-vol3-part10","asia-mahabharata-vol3-part11","asia-mahabharata-vol3-part12","asia-mahabharata-vol3-part2","asia-mahabharata-vol3-part3","asia-mahabharata-vol3-part4","asia-mahabharata-vol3-part5","asia-mahabharata-vol3-part6","asia-mahabharata-vol3-part7","asia-mahabharata-vol3-part8","asia-mahabharata-vol3-part9","asia-mahabharata-vol4-part1","asia-mahabharata-vol4-part2","asia-mahabharata-vol4-part3","asia-mahabharata-vol4-part4","asia-mahabharata-vol4-part5","asia-mahabharata-vol4-part6","asia-mahabharata-vol4-part7"],"myth-hindu"],[5,500668,127366,"Ramayana","The Court of Ravana, folio from an illustrated Ramayana manuscript, c. 1605, Metropolitan Museum of Art DP103081.","The Court of Ravana, Ramayana folio c. 1605 — Metropolitan Museum of Art, CC0 Open Access via Wikimedia Commons","CC0","https://commons.wikimedia.org/wiki/File:%22The_Court_of_Ravana%22,_Folio_from_a_Ramayana_MET_DP103081.jpg",["asia-ramayana-book7-dutt-part1","asia-ramayana-book7-dutt-part2","asia-ramayana-part1","asia-ramayana-part2","asia-ramayana-part3","asia-ramayana-part4","asia-ramayana-part5","asia-ramayana-part6"],"myth-hindu"],[5,628034,139696,"The Upanishads (Isha Upanishad folio)","Isha Upanishad, folio 1r of Wellcome MS Indic 37. The Isha is one of the 12 principal Upanishads in the Muller SBE translation held in Atlas.","Isha Upanishad folio 1r, Wellcome MS Indic 37 — Wellcome Collection, CC BY 4.0 via Wikimedia Commons","CC BY 4.0","https://commons.wikimedia.org/wiki/File:MS_Indic_37,_Isa_upanisad._Wellcome_L0027330.jpg",["asia-upanishads-muller-part1","asia-upanishads-muller-part2","asia-upanishads-muller-part3","asia-upanishads-muller-part4","asia-upanishads-muller-part5","asia-upanishads-muller-part6"],"myth-hindu"],[5,767730,78244,"Bhagavata Purana","Krishna steals the clothing of the gopis, folio from a Bhagavata Purana manuscript attributed to the Early Master at the Court of Mandi, c. 1640, Metropolitan Museum of Art DP334029.","Krishna and the gopis, Bhagavata Purana folio c. 1640 — Metropolitan Museum of Art, CC0 Open Access via Wikimedia Commons","CC0","https://commons.wikimedia.org/wiki/File:%22Krishna_Steals_the_Clothing_of_the_Gopis_(Female_Cowherds)%22,_Folio_from_the_Devotional_Text_of_the_Bhagavata_Purana_MET_DP334029.jpg",["myth-hindu-bhagavata-dutt-part1","myth-hindu-bhagavata-dutt-part2","scout-bhagavata-dutt-bookiii-part1","scout-bhagavata-dutt-bookiii-part2","scout-bhagavata-dutt-bookiv","scout-bhagavata-dutt-bookv","scout-bhagavata-dutt-bookvi","scout-bhagavata-dutt-bookvii"],"myth-hindu"],[5,845974,34810,"Vishnu Purana","Vishnu Purana (Visnupurana) manuscript, fol. 1r, Sanskrit, 18th–19th century, University of Pennsylvania Ms. Coll. 390 Item 2237; title from colophon fol. 3v (Book 1, chapter 9).","Vishnu Purana manuscript fol. 1r, UPenn Ms. Coll. 390 Item 2237 — public domain via OPenn","Public domain (free of known copyright restrictions; Creative Commons Public Domain Mark 1.0)","https://openn.library.upenn.edu/Data/0002/html/mscoll390_item2237.html",["myth-hindu-vishnu-purana-part1","myth-hindu-vishnu-purana-part2"],"myth-hindu"],[5,880784,124320,"Táin Bó Cúailnge — Dunn translation (Book of Leinster)","Book of Leinster, p.55 facsimile (12th-c. manuscript, TCD MS 1339). Public domain via Wikimedia Commons.","Unknown author Unknown author — http://www.gutenberg.org/files/16464/16464-h/16464-h.htm","Public domain","https://commons.wikimedia.org/wiki/File:Book_of_Leinster_Facsimilepage55.jpg",["irish-tain-dunn-part1","irish-tain-dunn-part2"],"Celtic texts"],[5,1005104,122180,"Mabinogion — Guest translation","Red Book of Hergest, Jesus College MS 111, f.17v. Jesus College, Oxford, CC BY 4.0 via Digital Bodleian/Wikimedia Commons.","Hywel Fychan ap Hywel Goch and others — https://digital.bodleian.ox.ac.uk/objects/9bf187bf-f862-4453-bc4f-851f6d3948af/","CC BY 4.0","https://commons.wikimedia.org/wiki/File:Jesus-College-MS-111_00034_17v.jpg",["welsh-mabinogion-part1","welsh-mabinogion-part2"],"Celtic texts"],[5,1127284,123542,"Le Morte Darthur — Malory","Winchester Manuscript, BL Add MS 59678, f.12v. Public domain via Wikimedia Commons; credit British Library.","Sir Thomas Malory — https://www.bl.uk/collection-items/thomas-malorys-le-morte-darthur","Public domain","https://commons.wikimedia.org/wiki/File:Morte-Darthur-add_ms_59678_f012v.jpg",["myth-celtic-malory-part4"],"Celtic texts"],[5,1250826,148850,"Book of Durrow (IE TCD MS 57)","Book of Durrow, TCD MS 57, f.86r. The Board of Trinity College Dublin, CC BY 4.0.","Trinity College Dublin Library, Digital Collections Department — https://doi.org/10.48495/wm117t53k","CC BY 4.0","https://commons.wikimedia.org/wiki/File:IE_TCD_MS_57_f.86r.jpg",[],"Celtic texts"],[5,1399676,133224,"Book of Durrow (IE TCD MS 57)","Book of Durrow, TCD MS 57, fol.1v carpet page. The Board of Trinity College Dublin, CC BY 4.0.","Trinity College Dublin Library, Digital Collections Department — https://doi.org/10.48495/wm117t53k","CC BY 4.0","https://commons.wikimedia.org/wiki/File:IE_TCD_MS_57_fol.1v.jpg",[],"Celtic texts"],[5,1532900,85490,"Celtiberian Script / Botorrita plaques","Botorrita I bronze plaque, Museo de Zaragoza. Photo ecelan, CC BY 2.5 via Wikimedia Commons.","ecelan — Self-published work by ecelan","CC BY 2.5","https://commons.wikimedia.org/wiki/File:Bronce_de_Botorrita_I.jpg",["celtiberian-script","botorrita-celtiberian-bronze-plaques"],"Celtic texts"],[5,1618390,94698,"Tacitus — Annales","Part of a page of the Codex Laurentianus Mediceus 68.2 (f. 38 r ), containing Tacitus , Annales , xv 44.3–8, with the reference to Christians","Tacitus (text copied by a monk in the 11th century). Photographic facsimile by Henricus Rostagno, 1902. — Harald Fuchs, Tacitus über die Christen, Vigiliae Christianae, 1950, p. 65. A reprint from a photographic facsimile: Tacitus. Codex Laurentianus Mediceus 68 I. (II.) [comprising Bks. 1-5, and 11-16 of the Annals; and Bks. 1-5 of the Histories]; phototypice editus. Praefatus est Henricus Rostagno (En","Public domain","https://commons.wikimedia.org/wiki/File:MII.png",[],"Roman historians"],[6,0,127012,"Livy — Ab urbe condita","Livy, Ab urbe condita , end of Book 38 und beginning of Book 39 in a manuscript written by Poggio Bracciolini . Biblioteca Apostolica Vaticana, Vaticanus latinus 3331, fol. 156v.","Titus Livius — 2d copy","Public domain","https://commons.wikimedia.org/wiki/File:Livy,_Vaticanus_latinus_3331.jpg",[],"Roman historians"],[6,127012,195858,"Sallust — Bellum Iugurthinum","The beginning of Sallust’s Bellum Iugurthinum with glosses , in ms. Biblioteca Apostolica Vaticana, Vaticanus Palatinus lat. 883, fol. 21r.","Sallust — 2d copy","Public domain","https://commons.wikimedia.org/wiki/File:Sallust,_Bellum_Iugurthinum,_Vaticanus_Palatinus_lat._883.jpg",[],"Roman historians"],[6,322870,75014,"Sallust — Historiae (papyrus fragment)","Sallust, Historiae. Fragment of an ancient papyrus. Manchester, John Rylands Library, Pap. 473.","Sallust — 2d copy","Public domain","https://commons.wikimedia.org/wiki/File:Sallust,_Historiae,_Manchester_Pap._473.jpg",[],"Roman historians"],[6,397884,84564,"Suetonius — De vita XII Caesarum (1472 printed edition)","incunabulum of De Vita XII Caesarum (Suetonius) printed in Rome 1472 by German printer-typographers Conrad Sweynheym and Arnold Pannartz","Luistxo — Own work","CC BY-SA 4.0","https://commons.wikimedia.org/wiki/File:Tesori_BNCR_Roma_Suetonius_455.jpg",[],"Roman historians"],[6,482448,109530,"Josephus — Antiquitates judaicae / Bellum judaicum","Numérisation effectuée à partir d'un document de substitution : R 70949. F. 1-251v. FLAVIUS JOSEPHUS, Antiquitates judaicae; Bellum judaicum (éd. Flavii Josephi... opera quaedam, Bâle, Johann Froben, 1524 (= éd. Froben); éd. critique partielle par F. Blatt, The Latin Josephus. I. Introduction and text. The Antiquities. Books I-V, Copenhague, 1958, Acta Jutlandica XXX/1, 17-24). Ms. Prs de Blatt, éd. cit., 62, n° 99, complété d'après Blatt à l'aide d'un exemplaire italien. Dans un premier temps, le ms. avait été conçu suivant le plan: Antiquitates judaicae I-XII, Bellum judaicum I-VII, Antiquit","Flavius Josèphe (0038?-0100?). Auteur du texte — Bibliothèque nationale de France","Public domain","https://commons.wikimedia.org/wiki/File:Flavius_Josephus,_Antiquitates_judaicae._%E2%80%94_Id.,_Bellum_judaicum._-_btv1b10866638w_(169_of_508).jpg",[],"Roman historians"],[6,591978,133222,"Cassius Dio — Roman History","Excerpt (78.8.6-78.11.1) of Cassius Dio's Roman History from a 5th-century manuscript. This section talks about the Constitutio Antoniniana.","Unknown author Unknown author — https://digi.vatlib.it/view/MSS_Vat.gr.1288","Public domain","https://commons.wikimedia.org/wiki/File:Vatican,_Apostolic_Library_MS_Vatican_Greek_1288_fol_2v_Cassius_Dio_Roman_History_78.8.6-78.11.1.jpg",[],"Roman historians"],[6,725200,129234,"Historia Augusta","A page of the earliest manuscript of the Historia Augusta (end of the Life of Antoninus Pius und beginning of the Life of Marcus Aurelius . Above a marginal note of Petrarch who discovered the manuscript. Biblioteca Apostolica Vaticana, Vaticanus Palatinus lat. 899, fol. 19r.","Unknown author Unknown author — 2d copy","Public domain","https://commons.wikimedia.org/wiki/File:Historia_Augusta,_Vaticanus_Palatinus_lat._899.jpg",[],"Roman historians"],[6,854434,87436,"Procopius — De bellis (Wars)","Procopius, De bellis, in ms. Venice, Biblioteca Marciana, Gr. 398, fol. 98r.","Procopius — 2d copy","Public domain","https://commons.wikimedia.org/wiki/File:Procopius,_De_bellis,_Venice,_Gr._398.jpg",[],"Roman historians"],[6,941870,49136,"Orosius — Historiae adversus paganos (Bobbio MS)","Folio 2r of the Bobbio Orosius (Milan, Biblioteca Ambrosiana MS D. 23. Sup.) a 7th Century manuscript of the Chronicon of Orosius.","foundationsirishculture.ie — https://commons.m.wikimedia.org/wiki/File:Bobbio_Orosius_-_folio_2.jpg#mw-jump-to-license","CC0","https://commons.wikimedia.org/wiki/File:Bobbio_Orosius_D23sup._c2r.jpg",[],"Roman historians"],[6,991006,178640,"Cornelius Nepos — De excellentibus ducibus exterarum gentium","The beginning of Cornelius Nepos’ „De excellentibus ducibus exterarum gentium“ in the manuscript Modena, Biblioteca Estense Universitaria, Q.4.15 (= Cod. Lat. 437), fol. 1r.","Cornelius Nepos — 2d copy","Public domain","https://commons.wikimedia.org/wiki/File:Cornelius_Nepos,_Modena.jpg",[],"Roman historians"],[6,1169646,109498,"Res Gestae Divi Augusti — Monumentum Ancyranum","Illustration of the first part of the Res Gestae Divi Augusti in the Monumentum Ancyranum on the north wall of the Augusteum.","Perrot, Georges; Guillaume, Edmond; Delbet, Jules — https://doi.org/10.11588/diglit.4622#0030","CC0","https://commons.wikimedia.org/wiki/File:Monumentum_Ancyranum_Res_Gestae_Divi_Augusti_Part_1.jpg",[],"Roman law"],[6,1279144,143888,"Gaius — Institutiones (Verona palimpsest)","Leaves of the Verona palimpsest of the Institutes of Gaius on display in the Biblioteca Capitolare in Verona (Veneto, Italy). The erased text of Gaius lies under later letters of Jerome; the manuscript was discovered in this library by Barthold Georg Niebuhr in 1816.","Punteador — Own work","CC BY-SA 4.0","https://commons.wikimedia.org/wiki/File:Biblioteca_Capitolare_(Verona)_%E2%80%93_Gaius_palimpsest,_opened_leaves.jpg",[],"Roman law"],[6,1423032,25326,"Cicero — De legibus","Numérisation effectuée à partir d'un document original. Langue : latin","Cicéron (0106-0043 av. J.-C.). Auteur du texte — Bibliothèque nationale de France","Public domain","https://commons.wikimedia.org/wiki/File:M._T._Cicero,_De_legibus_libri_tres_;_%E2%80%94_Academicarum_quaestionum_liber_Lucullus_;_%E2%80%94_Timaeus,_sive_fragmentum_de_universitate._-_btv1b52509109v_(002_of_234).jpg",[],"Roman law"],[6,1448358,129686,"Codex Theodosianus (excerpt)","Excerpt (7.10-7.11) from a 6th-century manuscript of books 6-8 of the Codex Theodosianus.","Unknown author Unknown author — https://gallica.bnf.fr/ark:/12148/btv1b10303686s/f136.item.zoom","Public domain","https://commons.wikimedia.org/wiki/File:Paris,_BnF_Ms_Latin_9643_fol_62v-63r_Excerpt_(7.10-7.11)_from_the_Codex_Theodosianus.jpg",[],"Roman law"],[6,1578044,108662,"Justinian — Digesta (Littera Florentina / Codex Florentinus)","Digest excerpt (1.6.1) quoting Gaius Institutes liber I on free men and slaves from the 6th-century Littera Florentina manuscript.","Unknown author Unknown author — https://tecabml.contentdm.oclc.org/digital/collection/pandette/id/56/rec/1","Public domain","https://commons.wikimedia.org/wiki/File:Florence,_Biblioteca_Medicea_Laurenziana_Ms_Littera_Florentina_(Codex_Florentinus)_fol._27r_Digest_quoting_Gaius_institutes_liber_I_on_free_men_and_slaves.jpg",[],"Roman law"],[7,0,250514,"Justinian — Codex (13th-c. glossed excerpt)","13th-century Excerpt from the Code of Justinian with Accursius' compilation of glosses (medieval legal commentaries) on the margins.","Unknown author Unknown author — https://lib.ugent.be/viewer/archive.ugent.be%3AB96419FA-8AA4-11E3-9E68-C04DD43445F2#?c=&m=&s=&cv=26&xywh=-1492%2C-650%2C9322%2C5663","Public domain","https://commons.wikimedia.org/wiki/File:Ghent,_Ghent_University_Library_MS_Bibliotheek_Letteren_en_Wijsbegeerte-Handschriften_0021_fol._24v-25r_Code_of_Justinian.jpg",[],"Roman law"],[7,250514,170928,"Lex de Imperio Vespasiani (bronze tablet)","Exhibit in the Musei Capitolini - Rome, Italy.","Daderot — Own work","Public domain","https://commons.wikimedia.org/wiki/File:Lex_de_Imperio_Vespasiani,_inscribed_with_law_whereby_the_Senate_and_People_of_Rome_instated_Emperor_Vespasian,_Roman,_69-70_AD,_bronze_-_Musei_Capitolini_-_Rome,_Italy_-_DSC06069.jpg",[],"Roman law"],[7,421442,123568,"Senatus consultum de Bacchanalibus (bronze tablet, c.186 BC)","Bronze tablet found 1640 in Tiriolo , Calabria. Now at the Kunsthistorisches Museum , Vienna . Text shows the Senatus consultum de bacchanalibus , ca. 186 BC.","Unknown author Unknown author — http://www.hs-augsburg.de/~harsch/Chronologia/Lsante02/Bacchanalia/bac_orig.html","Public domain","https://commons.wikimedia.org/wiki/File:Senatus_consultum_de_bacchanalibus.jpg",[],"Roman law"],[7,545010,114772,"Cuneiform tablet: caravan account","Cuneiform tablet: caravan account, Met 66.245.10 — provenance: probably from Kültepe (Karum Kanesh).","The Metropolitan Museum of Art, Gift of Mr. and Mrs. J. J. Klejman, 1966, Object 66.245.10","Public Domain / CC0 (Met Open Access)","https://www.metmuseum.org/art/collection/search/325851",[],"Cuneiform archive / Kanesh (Kültepe)"],[7,659782,67224,"Cuneiform tablet: record of a lawsuit","Cuneiform tablet: record of a lawsuit, Met 66.245.5a — provenance: probably from Kültepe (Karum Kanesh).","The Metropolitan Museum of Art, Gift of Mr. and Mrs. J. J. Klejman, 1966, Object 66.245.5a","Public Domain / CC0 (Met Open Access)","https://www.metmuseum.org/art/collection/search/325846",[],"Cuneiform archive / Kanesh (Kültepe)"],[7,727006,61526,"Cuneiform tablet case impressed with two cylinder seals, for 66.245.5a","Cuneiform tablet case impressed with two cylinder seals, for 66.245.5a, Met 66.245.5b — provenance: probably from Kültepe (Karum Kanesh).","The Metropolitan Museum of Art, Gift of Mr. and Mrs. J. J. Klejman, 1966, Object 66.245.5b","Public Domain / CC0 (Met Open Access)","https://www.metmuseum.org/art/collection/search/328905",[],"Cuneiform archive / Kanesh (Kültepe)"],[7,788532,70684,"Cuneiform tablet: loan of silver","Cuneiform tablet: loan of silver, Met 66.245.17a — provenance: probably from Kültepe (Karum Kanesh).","The Metropolitan Museum of Art, Gift of Mr. and Mrs. J. J. Klejman, 1966, Object 66.245.17a","Public Domain / CC0 (Met Open Access)","https://www.metmuseum.org/art/collection/search/325858",[],"Cuneiform archive / Kanesh (Kültepe)"],[7,859216,84400,"Cuneiform tablet: private letter","Cuneiform tablet: private letter, Met 66.245.8 — provenance: probably from Kültepe (Karum Kanesh).","The Metropolitan Museum of Art, Gift of Mr. and Mrs. J. J. Klejman, 1966, Object 66.245.8","Public Domain / CC0 (Met Open Access)","https://www.metmuseum.org/art/collection/search/325849",[],"Cuneiform archive / Kanesh (Kültepe)"],[7,943616,43222,"Cuneiform tablet: legal decision by appointed judges","Cuneiform tablet: legal decision by appointed judges, Met 66.245.19a — provenance: probably from Kültepe (Karum Kanesh).","The Metropolitan Museum of Art, Gift of Mr. and Mrs. J. J. Klejman, 1966, Object 66.245.19a","Public Domain / CC0 (Met Open Access)","https://www.metmuseum.org/art/collection/search/325860",[],"Cuneiform archive / Kanesh (Kültepe)"],[7,986838,69920,"Clay tablet and its envelope, loan contract","Clay tablet and its envelope, loan contract, British Museum ME 113583 — provenance: Excavated/findspot Kültepe (Kanesh) per BM record.","Zunkir, CC BY-SA 4.0, via Wikimedia Commons; British Museum ME 113583","CC BY-SA 4.0","https://commons.wikimedia.org/wiki/File:Tablet_and_its_envelope_Old_Assyrian_113583.jpg",[],"Cuneiform archive / Kanesh (Kültepe)"],[7,1056758,155572,"admonitions-of-ipuwer","The Ipuwer Papyrus (Leiden Papyrus I 344), the Admonitions of Ipuwer manuscript.","Unknown – Creator — tAFJ_SPMRYyDLQ at Google Cultural Institute maximum zoom level","Public domain","https://commons.wikimedia.org/wiki/File:Papyrus_van_Ipoewer_-_Google_Art_Project.jpg",[],"Egyptian papyri / inscriptions"],[7,1212330,146254,"great-harris-papyrus","Plate LXXVI of Samuel Birch's 1876 facsimile of Papyrus Harris I (Great Harris Papyrus), British Museum EA 9999 — a facsimile plate, not a modern photograph.","Anonymous Unknown author — Samuel Birch: Facsimile of an Egyptian Hieratic papyrus of the reign of Ramses III, now in the British Museum , London 1876","Public domain","https://commons.wikimedia.org/wiki/File:Papyrus_Harris_I_Pl._LXXVI.jpg",[],"Egyptian papyri / inscriptions"],[7,1358584,84460,"greek-magical-papyri","A Graeco-Egyptian magical papyrus in the Louvre (Demotic, Greek and Coptic recipes/formulae in red ink) — one handbook of the Greek Magical Papyri corpus, which is a modern scholarly corpus, not a single archive.","Aktiophis — Own work","CC BY-SA 4.0","https://commons.wikimedia.org/wiki/File:Graeco-Egyptian_Magical_Papyrus_II;_Louvre;_Roman_Epoch;_30-395_AD;Demotic,_Greek,Coptic;_Various_Recipes;_Magical_Formulars_are_written_Red.jpg",[],"Egyptian papyri / inscriptions"],[7,1443044,159870,"heqanakht-papyri","Heqanakht Letter I, Metropolitan Museum of Art 22.3.516 (Open Access).","— This file was donated to Wikimedia Commons as part of a project by the Metropolitan Museum of Art . See the Image and Data Resources Open Access Policy","CC0","https://commons.wikimedia.org/wiki/File:Heqanakht_Letter_I_MET_EG39_22.3.516.jpg",[],"Egyptian papyri / inscriptions"],[7,1602914,89016,"kahun-lahun-papyri","Papyrus Kahun LV.2, the Kahun veterinary papyrus (12th Dynasty), as reproduced in Griffith's Hieratic Papyri from Kahun and Gurob — a published plate of the exact sheet.","Francis Llewellyn Griffith (1862-1934) — http://www.etana.org/coretexts/15146.pdf","Public domain","https://commons.wikimedia.org/wiki/File:PKahun_LV2.jpg",[],"Egyptian papyri / inscriptions"],[7,1691930,21412,"moscow-mathematical-papyrus","Hieroglyphic transcription of Problem 14 of the Moscow Mathematical Papyrus (Struve & Turaev, 1930) — a transcription, not a photograph of the papyrus.","Hieroglyphic transcript is made by I. I. Perepelkin — Struve, Vasilij Vasil'evič, and Boris Turaev. 1930. Mathematischer Papyrus des Staatlichen Museums der Schönen Künste in Moskau. Quellen und Studien zur Geschichte der Mathematik; Abteilung A: Quellen 1. Berlin: J. Springer","Public domain","https://commons.wikimedia.org/wiki/File:Moskou-papyrus.jpg",[],"Egyptian papyri / inscriptions"],[8,0,132698,"papyrus-amherst-63","Papyrus Amherst 63, reverse, columns xviii-xx: Aramaic text in Demotic script (Morgan Library).","Unknown author Unknown author — https://www.themorgan.org/manuscript/352221","Public domain","https://commons.wikimedia.org/wiki/File:Papyrus_Amherst_63,_reverse,_columns_xviii-xx.jpg",[],"Egyptian papyri / inscriptions"],[8,132698,110594,"rhind-mathematical-papyrus","Detail of the recto of the Rhind Mathematical Papyrus, British Museum EA 10057.","unknown ( c. 2000 B.C ) — Ahmes (scribe) , http://www.archaeowiki.org/Image:Rhind_Mathematical_Papyrus.jpg ( https://www.britishmuseum.org/ , British Museum )","Public domain","https://commons.wikimedia.org/wiki/File:Rhind_Mathematical_Papyrus.jpg",[],"Egyptian papyri / inscriptions"],[8,243292,33926,"turin-king-list","Fragment of the Turin King List papyrus, Museo Egizio Turin C.1874 (CC0 release by the museum).","— Museo Egizio","CC0","https://commons.wikimedia.org/wiki/File:Turin_King_List,_papyrus_-_Museo_Egizio_Turin_C_1874_p06.jpg",["sumerian_king_list"],"Egyptian papyri / inscriptions"],[8,277218,59658,"rylands-library-papyrus-p52","Rylands Library Papyrus P52 (Greek P 457), recto, John 18:31-33.","Unknown author Unknown author — https://www.digitalcollections.manchester.ac.uk/view/MS-GREEK-P-00457/1","Public domain","https://commons.wikimedia.org/wiki/File:Manchester,_John_Rylands_Library_Ms_Greek_P_457_(Papyrus_52)_recto_John_18,_31-33.jpg",[],"Egyptian papyri / inscriptions"],[8,336876,131216,"papyrus-46","Papyrus 46, Chester Beatty BP II ff.15+90 bifolio (Romans / Philippians-Colossians), Egypt c.200 AD.","Unknown artist Unknown artist — https://viewer.cbl.ie/viewer/object/BP_II_ff_15_90/1/LOG_0000/","Public domain","https://commons.wikimedia.org/wiki/File:Dublin,_Chester_Beatty_Ms_BP_II_fol._15%2690_Bifolio_from_Paul%27s_Letter_to_the_Romans,_the_end_of_Paul%27s_Letter_to_the_Philippians_and_the_beginning_of_Paul%27s_Letter_to_the_Colossians.jpg",["egyptian-papyrus-of-ani-budge"],"Egyptian papyri / inscriptions"],[8,468092,87518,"papyrus-bodmer-ii","Papyrus Bodmer II (Papyrus 66), Gospel of John codex leaf. Higher-resolution Geneva Bodmer Lab folio images exist on Commons if parent prefers.","unknown writer in 3rd century — http://www.bible-researcher.com/papyrus66.html","Public domain","https://commons.wikimedia.org/wiki/File:Papyrus66.jpg",[],"Egyptian papyri / inscriptions"],[8,555610,71166,"egerton-gospel","Egerton Gospel, British Library Egerton Papyrus 2, fol. 1r.","Unknown author Unknown author — https://iiif.bl.uk/uv/#?manifest=https://bl.digirati.io/iiif/ark:/81055/vdc_100059362050.0x000001","Public domain","https://commons.wikimedia.org/wiki/File:London,_British_Library_Ms_Egerton_Papyrus_2_fol._1r.jpg",[],"Egyptian papyri / inscriptions"],[8,626776,117116,"egyptian-diagonal-star-tables","Coffin of Nacht (probably from Asyut, 11th/12th Dynasty) — Middle Kingdom coffin of the diagonal star table tradition; diagonal star-table grid with decan columns visible on the lower panel in this view (visually verified 31 Dec 2026).","Einsamer Schütze — Own work","CC BY-SA 3.0","https://commons.wikimedia.org/wiki/File:Sarg_des_Nacht_3.jpg",[],"Egyptian papyri / inscriptions"],[8,743892,118860,"euclid-s-elements-book-ii-proposition-5","P.Oxy. I 29, the Oxyrhynchus papyrus fragment of Euclid's Elements Book II, Proposition 5, with its diagram.","Euclid — https://openn.library.upenn.edu/Data/0016/html/e2748.html","Public domain","https://commons.wikimedia.org/wiki/File:P._Oxy._I_29.jpg",[],"Egyptian papyri / inscriptions"],[8,862752,33440,"Linear A tablets, Palace of Malia","Linear A tablets, Palace of Malia. Fragments of Minoan Linear A tablets, clay. Palace of Malia, quartier M, 1800-1700 BC. Archaeological Museum of Agios Nikolaos.","Zde — Own work","CC BY-SA 4.0","https://commons.wikimedia.org/wiki/File:Linear_A_tablets,_Palace_of_Malia,_1800-1700_BC,_AM_Ag._Nikolaos,_0501243.jpg",["linear-b-gap"],"Linear A"],[8,896192,1322,"Linear A tablet HT 86a, Hagia Triada (facsimile drawing)","Linear A tablet HT 86a, Hagia Triada (facsimile drawing). Linear A tablet from Hagia Triada (HT 86a)","SigLA Palæographical Database, Ester Salgarella (St John’s College, Cambridge) and Simon Castellan (Inria, Univ Rennes, CNRS, IRISA) — http://sigla.phis.me/document/HT%2086a/HT%2086a.png","CC BY-SA 4.0","https://commons.wikimedia.org/wiki/File:HT_86a.png",[],"Linear A"],[8,897514,140330,"Linear B clay tablet from Pylos","Linear B clay tablet from Pylos. PYLOS, 13TH CENTURY BC. CLAY TABLET. The text in Linear B script gives insight into the organisation of a fleet. The tablet is one of a group that lists the men serving in the ruler's army. The names of individual commanders have been listed. ATHENS, NATIONAL ARCHAEOLOGICAL MUSEUM; NAM P14181.","historia — Own work","CC BY-SA 4.0","https://commons.wikimedia.org/wiki/File:Linear_B_clay_tablet_from_Pylos.jpg",[],"Linear B"],[8,1037844,98640,"Clay tablet inscribed with Linear B script","Clay tablet inscribed with Linear B script. The clay tablet KN Fp 13, dated to 1450-1375 BC, is Minoan and was found at Knossos by Arthur Evans. It records, in Greek written in Linear B, quantities of oil apparently offered to various deities.","vintagedept — Flickr : Clay Tablet inscribed with Linear B script","CC BY 2.0","https://commons.wikimedia.org/wiki/File:Clay_Tablet_inscribed_with_Linear_B_script.jpg",[],"Linear B"],[8,1136484,119694,"Two seals from Mohenjo-daro bearing Indus signs","Two seals from Mohenjo-daro bearing Indus signs. Two seals from Mohenjo-daro.","Unknown author Unknown author — Mohenjo-daro","Public domain","https://commons.wikimedia.org/wiki/File:Mohenjo-Daro_Seals.png",[],"Indus signs"],[8,1256178,58454,"Mohenjo-daro three-faced seal with Indus signs","Mohenjo-daro three-faced seal with Indus signs. Mohenjo-daro three-faced seal","Ernest Mackay (Life time: 2 October 1943) — Further Excavations at Mohenjo-Daro, 1927-31, New Delhi (1937-38) Plate LXIII","Public domain","https://commons.wikimedia.org/wiki/File:Mohenjo-daro_three-faced_seal.jpg",["bible-rv-s3y"],"Indus signs"],[8,1314632,158508,"Rongorongo tablet C (Mamari), side a","Rongorongo tablet C (Mamari), side a. Side a of rongorongo tablet C , or Mamari. 30 centimeters long and 21 centimeters wide, with a total of 21 lines of signs. The photograph was taken in Papeete by Widow Hoare, while the tablet was in Jaussen’s possession.","unknown (for GFDL, cite source above as old copyright holder) — Chauvet, Stéphen-Charles ; translation by Ann M. Altman (2004) [1935] McLaughlin, Shawn, ed. L'île de Pâques et ses mystères (Easter Island and its Mysteries) , Paris : Éditions Tel OCLC : 182885760 .","CC BY-SA 3.0","https://commons.wikimedia.org/wiki/File:Rongorongo_C-a_Mamari.jpg",[],"Rongorongo"],[8,1473140,107942,"Rongorongo tablet B (Aruku-Kurenga), recto","Rongorongo tablet B (Aruku-Kurenga), recto. Recto of rongorongo Tablet B, or Aruku-Kurenga. 43 centimeters long and 16 centimeters wide, with ten lines on the front and twelve on the back, with a total of 1,135 signs. Original legend : A beautiful tablet from Easter Island, known as Aroukou-Kourenga or Arukukurega. It is commonly known as the","Photograph form the Trocadéro Museum (for GFDL, cite source above as old copyright holder) — Chauvet, Stéphen-Charles; on-line translation by Ann Altman (2004) [1935] L'île de Pâques et ses mystères (Easter Island and its Mysteries) , Paris : Éditions Tel","CC BY-SA 3.0","https://commons.wikimedia.org/wiki/File:Rongorongo_B-r_Aruku-Kurenga.jpg",[],"Rongorongo"],[8,1581082,101758,"C01 Oracle-bone inscriptions, Shang, c.1250-1046 BCE","Inscribed ox scapula, Heji 6057, c.1200 BCE, National Museum of China.","National Museum of China, CC0, via Wikimedia Commons (File:Shang Inscribed Ox Scapula (for divination).jpg)","CC0","https://commons.wikimedia.org/wiki/File:Shang_Inscribed_Ox_Scapula_(for_divination).jpg",[],"Chinese texts"],[9,0,166764,"C08 Lunyu / Analects","Dunhuang Tang manuscript of the Lunyu, BnF Pelliot chinois 2510, dated 890 CE.","Bibliothèque nationale de France, Pelliot chinois 2510, public domain, via Wikimedia Commons (File:Manuscript of Lunyu, text by Kong Anguo with commentary by Zheng Xuan.jpg)","Public domain","https://commons.wikimedia.org/wiki/File:Manuscript_of_Lunyu,_text_by_Kong_Anguo_with_commentary_by_Zheng_Xuan.jpg",[],"Chinese texts"],[9,166764,212132,"C23 Diamond Sutra (Kumārajīva Chinese version)","Printed Diamond Sutra scroll dated 11 May 868, Dunhuang Cave 17, British Library Or.8210/P.2.","British Library Or.8210/P.2, CC0, via Wikimedia Commons (File:Diamond Sutra of 868 AD - The Diamond Sutra (868), frontispiece and text - BL Or. 8210-P.2.jpg)","CC0","https://commons.wikimedia.org/wiki/File:Diamond_Sutra_of_868_AD_-_The_Diamond_Sutra_(868),_frontispiece_and_text_-_BL_Or._8210-P.2.jpg",["diamond-sutra-gemmell1912"],"Chinese texts"],[9,378896,25006,"J01 Kojiki, 712 CE, Ō no Yasumaro","Shinpukuji manuscript of the Kojiki, copied 1371-1372 by Ken'yū, oldest complete surviving copy; not the 712 original.","PD-Art, via Wikimedia Commons (File:Kojiki Shinpukuji.jpg)","PD-Art","https://commons.wikimedia.org/wiki/File:Kojiki_Shinpukuji.jpg",[],"Japanese texts"],[9,403902,112938,"J07 Genji Monogatari, Murasaki Shikibu, early 11th c., 54 chapters","Genji Monogatari Emaki, c.1130, Tokugawa Art Museum (Kashiwagi chapter shown); earliest extant Genji text/painting.","Tokugawa Art Museum, public domain, via Wikimedia Commons (File:Genji emaki Kashiwagi.JPG)","Public domain","https://commons.wikimedia.org/wiki/File:Genji_emaki_Kashiwagi.JPG",[],"Japanese texts"],[9,516840,79872,"1 Great Isaiah Scroll (1QIsa-a)","Great Isaiah Scroll (1QIsa-a), whole scroll panorama, Isaiah complete, 2nd century BC, Qumran Cave 1. Shrine of the Book, Israel Museum.","Photographs by Ardon Bar Hama, PD-Art, via Wikimedia Commons (File:Great Isaiah Scroll.jpg)","PD-Art","https://commons.wikimedia.org/wiki/File:Great_Isaiah_Scroll.jpg",["dss-1qisa-a"],"Hebrew Bible manuscripts"],[9,596712,262112,"2 Aleppo Codex","Aleppo Codex, a page of Deuteronomy, c.920, Tiberias; scribe Shlomo ben Buya'a, vocalised/edited by Aaron ben Asher. Yad Yitzhak Ben-Zvi, deposited/displayed Shrine of the Book.","Photograph by Ardon Bar Hama, public domain, via Wikimedia Commons (File:Aleppo Codex (Deut).jpg)","Public domain","https://commons.wikimedia.org/wiki/File:Aleppo_Codex_(Deut).jpg",[],"Hebrew Bible manuscripts"],[9,858824,173970,"3 Leningrad Codex","Leningrad Codex, folio 017a, dated 1008 (Samuel ben Jacob, Cairo); oldest complete Hebrew Bible. National Library of Russia.","PD-Art, via Wikimedia Commons (File:Leningrad Codex Folio 017a.jpg)","PD-Art","https://commons.wikimedia.org/wiki/File:Leningrad_Codex_Folio_017a.jpg",[],"Hebrew Bible manuscripts"],[9,1032794,12684,"4 Papyrus 52 (P52)","Papyrus 52 (P52), recto, John 18:31-33, 2nd century. John Rylands Library, Manchester.","PD-old / PD-Art; photo courtesy of JRUL, via Wikimedia Commons (File:P52 recto.jpg)","PD-old / PD-Art","https://commons.wikimedia.org/wiki/File:P52_recto.jpg",[],"Greek New Testament papyri & great codices"],[9,1045478,119558,"5 Papyrus 75 (P75, Bodmer XIV-XV / Hanna Papyrus 1)","Papyrus 75 (Bodmer XIV-XV / Hanna Papyrus 1), fol. 1B9r, Luke 14:3-14. Vatican Apostolic Library. Date contested; do not give a single firm year.","Public domain, via Wikimedia Commons / DigiVatLib (File:Vatican, Apostolic Library Ms Hanna Papyrus 1 - Papyrus Bodmer XIV-XV (Papyrus 75) fol 1B9r Luke 14, 3-14.jpg)","Public domain","https://commons.wikimedia.org/wiki/File:Vatican%2C_Apostolic_Library_Ms_Hanna_Papyrus_1_-_Papyrus_Bodmer_XIV%E2%80%93XV_(Papyrus_75)_fol_1B9r_Luke_14%2C_3-14.jpg",["egyptian-papyrus-of-ani-budge"],"Greek New Testament papyri & great codices"],[9,1165036,107348,"6 Codex Sinaiticus (01)","Codex Sinaiticus, Matthew 6:4-32 (incl. Lord's Prayer), 4th century. British Library Add MS 43725 (largest surviving portion; codex split across four institutions).","Public domain, via Wikimedia Commons (File:Codex Sinaiticus Matthew 6,4-32.JPG)","Public domain","https://commons.wikimedia.org/wiki/File:Codex_Sinaiticus_Matthew_6,4-32.JPG",["codex-sinaiticus-project-gap"],"Greek New Testament papyri & great codices"],[9,1272384,90000,"7 Codex Vaticanus (B / 03)","Codex Vaticanus, 2 Thessalonians 3:11-18 + Hebrews 1:1-2:2 on one page, 4th century (c.300-350). Vatican Library Vat. gr. 1209.","PD-old / PD-Art, via Wikimedia Commons (File:Codex Vaticanus B, 2Thess. 3,11-18, Hebr. 1,1-2,2.jpg)","PD-old / PD-Art","https://commons.wikimedia.org/wiki/File:Codex_Vaticanus_B,_2Thess._3,11-18,_Hebr._1,1-2,2.jpg",[],"Greek New Testament papyri & great codices"],[9,1362384,103668,"8 Codex Alexandrinus (A / 02)","Codex Alexandrinus, Luke 12:54-13:4, Royal MS 1 D viii f.32r, 5th century. British Library.","Provided by British Library from its digital collections; underlying manuscript PD, via Wikimedia Commons (File:Codex alexandrinus.jpg)","Public domain (underlying manuscript; verify licence tag)","https://commons.wikimedia.org/wiki/File:Codex_alexandrinus.jpg",[],"Greek New Testament papyri & great codices"],[9,1466052,83710,"9 Codex Bezae (D / 05)","Codex Bezae, Greek page, Luke 23:47-24:1, c.400, Cambridge University Library MS Nn.2.41 - shown as a 19th-century printed facsimile plate (Plate XXV), not a photograph of the manuscript.","Public domain, via Wikimedia Commons (File:Codex Bezae - Greek Luke 23-47 to 24-1 (The S.S. Teacher's Edition-The Holy Bible - Plate XXV).jpg)","Public domain","https://commons.wikimedia.org/wiki/File:Codex_Bezae_-_Greek_Luke_23-47_to_24-1_(The_S.S._Teacher%27s_Edition-The_Holy_Bible_-_Plate_XXV).jpg",[],"Greek New Testament papyri & great codices"],[9,1549762,123032,"10 Codex Amiatinus","Codex Amiatinus, fol. 5r, Ezra the scribe, c.700, Wearmouth-Jarrow; oldest complete Latin Vulgate Bible. Biblioteca Medicea Laurenziana, Florence, MS Amiatino 1.","PD-Art, via Wikimedia Commons (File:CodxAmiatinusFolio5rEzra.jpg)","PD-Art","https://commons.wikimedia.org/wiki/File:CodxAmiatinusFolio5rEzra.jpg",[],"Latin / Insular Gospel books"],[10,0,218730,"12 Book of Kells","Book of Kells, fol. 34r, Chi Rho monogram (Matthew 1:18), c.800, Columban (Iona/Kells). Trinity College Dublin MS 58.","PD-Art, via Wikimedia Commons (File:KellsFol034rChiRhoMonogram.jpg)","PD-Art","https://commons.wikimedia.org/wiki/File:KellsFol034rChiRhoMonogram.jpg",[],"Latin / Insular Gospel books"],[10,218730,220406,"13 Gutenberg Bible (42-line)","Gutenberg Bible (42-line), Genesis opening, vol.1 fol.5r, illuminated Staatsbibliothek Berlin copy, Mainz, c.1455, Latin Vulgate.","Original public domain; scan by Jossi, via Wikimedia Commons (File:Gutenberg Bible B42 Genesis.JPG)","Public domain","https://commons.wikimedia.org/wiki/File:Gutenberg_Bible_B42_Genesis.JPG",[],"Printed Bible editions"],[10,439136,67702,"14 Erasmus, Novum Instrumentum omne (1516)","Erasmus, Novum Instrumentum omne, title page, Basel: Johann Froben, 1516; first published Greek New Testament.","Photograph by Concord, CC BY-SA 3.0, via Wikimedia Commons (File:Erasmus 1516 title page.JPG)","CC BY-SA 3.0","https://commons.wikimedia.org/wiki/File:Erasmus_1516_title_page.JPG",[],"Printed Bible editions"],[10,506838,102576,"15 Tyndale's New Testament (1526)","Tyndale's New Testament, first page of John, Worms: Peter Schöffer the Younger, 1526, British Library copy. Hand-painted initial added after printing.","Public Domain Mark; credited British Library Board, via Wikimedia Commons (File:Tyndale Bible - Gospel of John.jpg)","Public Domain Mark","https://commons.wikimedia.org/wiki/File:Tyndale_Bible_-_Gospel_of_John.jpg",["apoc-james-ant-part6"],"Printed Bible editions"],[10,609414,154924,"16 Luther Bible, complete edition (1534)","Luther Bible, complete edition, title page, Wittenberg: Hans Lufft, 1534; copy photographed at Lutherhaus Wittenberg.","Photo Torsten Schleese, PD-self, via Wikimedia Commons (File:Lutherbibel.jpg)","Public domain (PD-self)","https://commons.wikimedia.org/wiki/File:Lutherbibel.jpg",["bible-zep"],"Printed Bible editions"],[10,764338,186736,"17 King James Bible, first edition (1611)","King James Bible, first edition, engraved title page (C. Boel), London: Robert Barker, 1611.","Public domain (US), via Wikimedia Commons (File:King-James-Version-Bible-first-edition-title-page-1611.png)","Public domain (US)","https://commons.wikimedia.org/wiki/File:King-James-Version-Bible-first-edition-title-page-1611.png",["bible-jas"],"Printed Bible editions"],[10,951074,97294,"A2 Habakkuk Commentary / Pesher Habakkuk (1QpHab)","Beginning of the Habakkuk Commentary (1QpHab) from Qumran Cave 1. Israel Museum.","Israel Museum Dead Sea Scrolls Digital Project, PD-Art (US), via Wikimedia Commons (File:Habakkuk Pesher.png)","PD-Art (US)","https://commons.wikimedia.org/wiki/File:Habakkuk_Pesher.png",["dss-habakkuk-pesher"],"Dead Sea Scrolls - manuscripts"],[10,1048368,58506,"A4 Copper Scroll (3Q15), one strip","One strip of the Copper Scroll (3Q15) from Qumran Cave 3, on display at the Jordan Museum, Amman.","Osama Shukir Muhammed Amin FRCP(Glasg), CC BY-SA 4.0, via Wikimedia Commons","CC BY-SA 4.0","https://commons.wikimedia.org/wiki/File:Strip_of_the_Copper_Scroll_from_Qumran_Cave_3_written_in_the_Hebrew_Mishnaic_dialect,_on_display_at_the_Jordan_Museum,_Amman.jpg",["dss-copper-scroll"],"Dead Sea Scrolls - manuscripts"],[10,1106874,190926,"B1 Qumran Cave 4Q entrance","Entrance to Cave 4Q at Qumran, where the largest cache of Dead Sea Scroll fragments was found.","Bahnfrend, CC BY-SA 4.0, via Wikimedia Commons (File:Cave 4Q, Caves of Qumran, 2019 (01).jpg)","CC BY-SA 4.0","https://commons.wikimedia.org/wiki/File:Cave_4Q,_Caves_of_Qumran,_2019_(01).jpg",[],"Dead Sea Scrolls - site"],[10,1297800,122838,"C1 1 Enoch, Ethiopic manuscript opening","Opening of the Ethiopic (Ge'ez) Book of Enoch, British Library Or. 485, f. 102r, 16th century. 1 Enoch survives complete only in Ge'ez; Aramaic fragments were found at Qumran.","British Library Or. 485, f. 102r, PD-Art (US), via Wikimedia Commons (File:BL Or 485 f. 102r.png)","PD-Art (US)","https://commons.wikimedia.org/wiki/File:BL_Or_485_f._102r.png",[],"Apocrypha / deuterocanon / pseudepigrapha"],[10,1420638,80972,"C3 Codex Sinaiticus on display","Codex Sinaiticus (4th century) on display at the British Library. Its surviving Greek Old Testament includes Tobit, Judith, Wisdom, Sirach, 1 and 4 Maccabees and 2 Esdras.","PotatoCow25, CC0, via Wikimedia Commons (File:Codex Sinaiticus.jpg)","CC0 1.0","https://commons.wikimedia.org/wiki/File:Codex_Sinaiticus.jpg",[],"Apocrypha / deuterocanon / pseudepigrapha"],[10,1501610,129618,"D1 Nag Hammadi Codex II, page 32","Nag Hammadi Codex II, page 32: the end of the Secret Book of John and the beginning of the Gospel of Thomas, 4th century CE. Coptic Museum, Cairo.","Coptic Museum, Cairo, PD-Art (US), via Wikimedia Commons (File:Nag Hammadi Codex II.jpg)","PD-Art (US)","https://commons.wikimedia.org/wiki/File:Nag_Hammadi_Codex_II.jpg",["nag-hammadi-catalogue-gaps"],"Nag Hammadi"],[10,1631228,128074,"E1 Berlin Codex (Papyrus Berlin 8502), pages 130 and 17","Berlin Codex (Papyrus Berlin 8502), pages 130 and 17, 4th century. This codex - found separately from Nag Hammadi - contains the Gospel of Mary and the Apocryphon of John.","Staatliche Museen zu Berlin, Ägyptisches Museum und Papyrussammlung / Sandra Steiß, CC BY-SA, via Wikimedia Commons (File:Papyrus Berlin 8502 (pages 130 and 17).tif)","CC BY-SA 4.0","https://commons.wikimedia.org/wiki/File:Papyrus_Berlin_8502_(pages_130_and_17).tif",["cdli-P273279"],"Related Gnostic codices (not Nag Hammadi)"],[11,0,55176,"A3 Xenophon - marble bust, c.120 CE","Marble bust of Xenophon, made about 120 CE, some 470 years after his death. Bibliotheca Alexandrina Antiquities Museum.","Carole Raddato, CC BY-SA 2.0, via Wikimedia Commons (File:Bust of Xenophon.jpg)","CC BY-SA 2.0","https://commons.wikimedia.org/wiki/File:Bust_of_Xenophon.jpg",[],"Greek historians"],[11,55176,91110,"B2 Euripides - bust, Vatican","Euripides. Roman marble copy after a Greek original of about 330 BC. Vatican Museums, Inv. 302.","Jastrow, via Wikimedia Commons (File:Euripides Pio-Clementino Inv302.jpg); object PD, photo released PD","Public domain (photographer Marie-Lan Nguyen releases the work into the public domain worldwide)","https://commons.wikimedia.org/wiki/File:Euripides_Pio-Clementino_Inv302.jpg",[],"Greek drama"],[11,146286,116676,"B3 Menander - statue replica at Theatre of Dionysus","Replica of the honorary statue of Menander at the entrance to the Theatre of Dionysus in Athens. The original was erected in 291-290 BC, beside the monument to the three great tragedians.","George E. Koronaios, CC0, via Wikimedia Commons","CC0 1.0","https://commons.wikimedia.org/wiki/File:The_replica_of_the_bronze_statue_of_the_poet_Menander_at_the_entrance_of_the_Theatre_of_Dionysus_(336-324_B.C.%3F)_in_Athens_(2).jpg",[],"Greek drama"],[11,262962,53140,"C1 Derveni Papyrus","Fragments of the Derveni Papyrus (c.340 BC), an allegorical commentary on an Orphic poem, preserved by the funeral fire that carbonised it. Archaeological Museum of Thessaloniki.","Gts-tg, CC BY-SA 4.0, via Wikimedia Commons (File:Derveni Papyrus - Fragments on display in the Archaelogical Museum of Thessaloniki.jpg)","CC BY-SA 4.0","https://commons.wikimedia.org/wiki/File:Derveni_Papyrus_-_Fragments_on_display_in_the_Archaelogical_Museum_of_Thessaloniki.jpg",[],"Greek philosophy"],[11,316102,185368,"C2 Plato, Apology - Clarke Plato, 895 CE","The opening of Plato's Apology in the Clarke Plato (Bodleian Library, MS. E. D. Clarke 39), copied in 895 CE - over twelve centuries after Plato wrote it.","Bodleian Library; source image from Sijthoff facsimile, PD-Art (US), via Wikimedia Commons (File:Apologia beginning. Clarke Plato.jpg)","PD-Art (US)","https://commons.wikimedia.org/wiki/File:Apologia_beginning._Clarke_Plato.jpg",["greek-plato-apology"],"Greek philosophy"],[11,501470,22704,"C5 Epicurean tetrapharmakos - Herculaneum Papyrus 1005, 1803-1806 drawing","The Epicurean 'four-part remedy' in Herculaneum Papyrus 1005 (Philodemus), in an 1803-1806 hand copy of the carbonised original.","Hand copy/drawing by Giuseppe Casanova, 1803-1806, PD-Art (US), via Wikimedia Commons (File:Tetrapharmakos PHerc 1005 col 5.png)","PD-Art (US)","https://commons.wikimedia.org/wiki/File:Tetrapharmakos_PHerc_1005_col_5.png",[],"Greek philosophy"],[11,524174,66644,"C6 Aristotle - bust, Palazzo Altemps","Aristotle. Roman marble copy after Lysippos' bronze of about 330 BC; the alabaster mantle is a modern addition. Palazzo Altemps, Rome.","Jastrow, public domain worldwide, via Wikimedia Commons (File:Aristotle Altemps Inv8575.jpg)","Public domain","https://commons.wikimedia.org/wiki/File:Aristotle_Altemps_Inv8575.jpg",[],"Greek philosophy"],[11,590818,40178,"C9 Epicurus - portrait, British Museum","Epicurus, founder of the Epicurean school. Roman marble copy after a Hellenistic original. British Museum.","British Museum GR 1873.8-20-726, public domain worldwide per file page, via Wikimedia Commons (File:Epikouros BM 1843.jpg)","Public domain (photographer Marie-Lan Nguyen releases the work into the public domain worldwide)","https://commons.wikimedia.org/wiki/File:Epikouros_BM_1843.jpg",[],"Greek philosophy"],[11,630996,129004,"A2 British Library oracle bone verso, Or. 7694/1535v","Reverse of a Shang oracle bone (British Library Or. 7694/1535v; Heji 39498v), showing the hollows where heat was applied to crack the bone for divination.","British Library, CC0, via Wikimedia Commons (File:Chinese oracle bone (16th-10th C BC) - BL Or. 7694.jpg)","CC0 1.0","https://commons.wikimedia.org/wiki/File:Chinese_oracle_bone_(16th-10th_C_BC)_-_BL_Or._7694.jpg",[],"Oracle bones (Shang, Yinxu/Anyang)"],[11,760000,29430,"A3 Sexagenary-cycle table, Heji 37986","Table of the sixty sexagenary day-names inscribed on an ox scapula (Heji 37986), Huang diviner group, late Shang, first half of the 11th century BCE.","Gary Lee Todd, cropped by Kanguole, CC0, via Wikimedia Commons (File:Heji 37986 Ganzhi table.jpg)","CC0 1.0","https://commons.wikimedia.org/wiki/File:Heji_37986_Ganzhi_table.jpg",[],"Oracle bones (Shang, Yinxu/Anyang)"],[11,789430,92692,"B1 Mao Gong ding, vessel exterior","The Mao Gong ding, late Western Zhou (reign of King Xuan, c.827-782 BCE), National Palace Museum, Taipei. Its interior - not visible here - carries 32 lines of inscription (counted 497-500 characters), the longest known on an ancient Chinese bronze, recording King Xuan's charge to the Duke of Mao.","Gary Todd, CC0, via Wikimedia Commons (File:Bronze Mao Gong Ding, Late Western Zhou- Longest Bronze Inscription in the World b.jpg)","CC0 1.0","https://commons.wikimedia.org/wiki/File:Bronze_Mao_Gong_Ding,_Late_Western_Zhou-_Longest_Bronze_Inscription_in_the_World_b.jpg",["mao-gong-ding"],"Chinese bronze inscriptions (jinwen)"],[11,882122,80594,"B3 Da Ke ding, vessel exterior","The Da Ke ding, late Western Zhou, Shanghai Museum. Its inner wall - not visible here - carries an inscription of about 290 characters recording a royal appointment and grants to Ke.","Mountain, CC BY-SA 3.0, via Wikimedia Commons (File:Da Ke ding.jpg)","CC BY-SA 3.0","https://commons.wikimedia.org/wiki/File:Da_Ke_ding.jpg",[],"Chinese bronze inscriptions (jinwen)"]];
    var __tpUrls={},__tpBufs={},__tpPromises={},__tpIO=null;
    function tpImg(e,cls){return '<img class="'+(cls||"lab-shelf-cover")+'" data-tp="'+TEXT_PHOTOS.indexOf(e)+'" alt="'+esc(e[4]||e[3])+'" loading="lazy" decoding="async"'+inspectAttrs({caption:e[4],attribution:e[5],licence:e[6],source_page_url:e[7]},e[3])+'>';}
    /* lane6-v335: in-flight pack promise + IO gating, as app.js. */
    function hydrateTextPhotos(root){(root||document).querySelectorAll('img[data-tp]:not([src])').forEach(function(img){
      if(img.__tpQueued) return; img.__tpQueued=1;
      var load=function(){ img.__tpQueued=0; if(img.getAttribute('src')) return;
      var e=TEXT_PHOTOS[+img.getAttribute('data-tp')];if(!e)return;var key=e[0]+':'+e[1];
      if(__tpUrls[key]){img.src=__tpUrls[key];return;}
      var file='assets/atlas-texts-pack-'+e[0]+'.pack';
      var slice=function(buf){var u=URL.createObjectURL(new Blob([buf.slice(e[1],e[1]+e[2])],{type:'image/webp'}));__tpUrls[key]=u;img.src=u;};
      if(__tpBufs[file]){slice(__tpBufs[file]);return;}
      if(!__tpPromises[file]){
        __tpPromises[file]=fetch(file,{headers:{Range:'bytes='+e[1]+'-'+(e[1]+e[2]-1)}}).then(function(r){
          if(r.status===206) return r.arrayBuffer().then(function(b){return {partial:b,off:e[1]};});
          return r.arrayBuffer().then(function(buf){__tpBufs[file]=buf;return {full:buf};});
        }).catch(function(){ return null; }).then(function(res){ delete __tpPromises[file]; return res; });
      }
      __tpPromises[file].then(function(res){ if(!res) return;
        if(res.full){ slice(res.full); return; }
        if(res.off===e[1]){ var u=URL.createObjectURL(new Blob([res.partial],{type:'image/webp'}));__tpUrls[key]=u;img.src=u; return; }
        fetch(file,{headers:{Range:'bytes='+e[1]+'-'+(e[1]+e[2]-1)}}).then(function(r){
          if(r.status===206) return r.arrayBuffer().then(function(b){var u2=URL.createObjectURL(new Blob([b],{type:'image/webp'}));__tpUrls[key]=u2;img.src=u2;});
          return r.arrayBuffer().then(function(buf){__tpBufs[file]=buf;slice(buf);});
        }).catch(function(){});
      });};
      if(typeof IntersectionObserver==="function"){
        if(!__tpIO) __tpIO=new IntersectionObserver(function(es){es.forEach(function(en){
          if(en.isIntersecting){ __tpIO.unobserve(en.target); if(en.target.__tpLoad) en.target.__tpLoad(); }});},{rootMargin:"600px"});
        img.__tpLoad=load; __tpIO.observe(img);
      } else load();
    });}
    function textPhotoFor(id){for(var i=0;i<TEXT_PHOTOS.length;i++){if(TEXT_PHOTOS[i][8]&&TEXT_PHOTOS[i][8].indexOf(id)>=0)return TEXT_PHOTOS[i];}return null;}
    function textGalleryHtml(wing){var lanes={1:['lane01','lane02','lane03','lane05','lane06'],2:['lane09','lane10'],3:['lane12','lane13','lane14','lane15','lane11']}[wing]||[];
      var mine=TEXT_PHOTOS.filter(function(e){return true;}).slice(wing===1?0:wing===2?120:84,wing===1?84:wing===2?150:160);
      if(wing===3)mine=TEXT_PHOTOS.slice(84,120).concat(TEXT_PHOTOS.slice(150,160));
      return '<details class="lab-details"><summary>Exact photographs in this wing — '+mine.length+' wired, captioned &amp; credited</summary><div class="lab-fc-shelf-grid">'+mine.map(function(e){return '<figure class="lab-tp-card">'+tpImg(e)+'<figcaption><b>'+esc(e[3])+'</b><span>'+esc(e[4]||"")+'</span><span>'+esc(e[5]||"")+'</span><span>Licence: '+esc(e[6]||"")+' (as recorded)</span>'+(e[7]?'<a class="lab-link" href="'+esc(e[7])+'" target="_blank" rel="noopener">Source page ↗</a>':"")+'</figcaption></figure>';}).join("")+'</div></details>';}
    var TABLET_GALLERY_EXTRA = [];
    function tabletPhotosFor(id) {
      return TABLET_PHOTOS.filter(function (x) { return x.reader_id === id; });
    }
    function tabletPhotoTotals() {
      /* v307: distinct photographs — a cross-reference card (Atrahasis
         SB II repeating SB I's K.6235) adds no new photograph. */
      var seen = {}, n = 0;
      TABLET_PHOTOS.forEach(function (x) {
        if (x.photo && x.photo.image_url && !seen[x.photo.image_url]) {
          seen[x.photo.image_url] = 1; n++;
        }
      });
      return { photographed: n, total: TABLET_PHOTOS.length };
    }
    function firstTabletPhoto(id) {
      var mine = tabletPhotosFor(id).filter(function (x) { return !!x.photo; });
      return mine.length ? mine[0] : null;
    }
    function tabletGalleryHtml(it) {
      var mine = it && it.id ? tabletPhotosFor(it.id) : [];
      if (!mine.length) return "";
      var totals = tabletPhotoTotals();
      var here = mine.filter(function (x) { return !!x.photo; }).length;
      var cards = mine.map(function (x) {
        var label = x.work === x.tablet ? x.work : x.work + " \u2014 " + x.tablet;
        if (x.photo) {
          var ph = x.photo;
          var nc = /NC|NonCommercial/i.test(ph.licence || "");
          var lic = ph.licence_url
            ? '<a class="lab-link" href="' + esc(ph.licence_url) + '" target="_blank" rel="noopener">' + esc(ph.licence) + " (as recorded)</a>"
            : esc(ph.licence || "not recorded") + " (as recorded)";
          var multi = x.photos && x.photos.length > 1;
          var sideOf = function (p) {
            var s = String(p.image_url || "") + " " + String(p.caption || "");
            return /reverse/i.test(s) && !/obverse/i.test(String(p.image_url || ""))
              ? "Reverse" : /obverse/i.test(s) ? "Obverse" : "";
          };
          var sideTag = function (p) {
            var side = multi ? sideOf(p) : "";
            return side ? '<span class="lab-pill lab-tp-side">' + side + "</span>" : "";
          };
          return '<figure class="lab-tp-card" data-tablet-photo="exact" data-reader-id="' + esc(x.reader_id) + '">' +
            '<a class="lab-tp-img" href="' + esc(ph.image_url) + '" target="_blank" rel="noopener" aria-label="Inspect photograph of ' + esc(label) + " (" + esc(ph.accession) + ') with pinch, zoom and loupe">' +
            '<img src="' + esc(ph.image_url) + '" alt="' + esc(ph.caption) + '" loading="lazy" decoding="async"' + inspectAttrs(ph, label) + ' ' +
            'onerror="this.closest(\'figure\').classList.add(\'lab-tp-failed\')"></a>' + sideTag(ph) +
            (multi ? x.photos.slice(1).map(function (px) {
              return '<a class="lab-tp-img" href="' + esc(px.image_url) + '" target="_blank" rel="noopener" aria-label="Inspect ' + esc(sideOf(px).toLowerCase() || "further") + ' photograph of ' + esc(label) + ' (' + esc(px.accession) + ') with pinch, zoom and loupe">' +
                '<img src="' + esc(px.image_url) + '" alt="' + esc(px.caption) + '" loading="lazy" decoding="async"' + inspectAttrs(px, label) + '></a>' + sideTag(px);
            }).join("") : "") +
            '<div class="lab-tp-plate lab-tp-fallback" role="img" aria-label="The exact tablet photograph is not displayed here due to non-commercial licence restrictions \u2014 ' + esc(label) + '">' +
            '<span class="lab-tp-plate-label">' + esc(label) + "</span>" +
            "<span>The exact tablet photograph is not displayed here due to non-commercial licence restrictions \u2014 see the source page below</span>" +
            '<span class="lab-tp-plate-lead">' + esc(ph.accession) + "</span></div>" +
            "<figcaption><b>" + esc(label) + "</b>" +
            '<span class="lab-tp-cap">' +
            esc(dedupeCaption(label, ph.caption).caption) + "</span>" +
            '<span><b>Accession:</b> ' + esc(ph.accession) + " \u00b7 " + esc(ph.museum) + "</span>" +
            '<span><b>Photograph licence:</b> ' + lic + "</span>" +
            (nc ? '<span class="lab-pill lab-tp-nc" data-nc-label="1">Non-commercial (NC)</span>' : "") +
            (ph.cross_reference ? '<span class="lab-pill" data-cross-reference="1">Cross-reference — same tablet as SB I</span>' : "") +
            '<span class="lab-tp-attr">' + esc(ph.attribution) + "</span>" +
            '<a class="lab-link lab-tp-source" href="' + esc(ph.source_page_url) + '" target="_blank" rel="noopener">Source page \u2197</a>' +
            (ph.notes ? '<details class="lab-tp-notes"><summary>Fragment / join notes</summary><p>' + esc(ph.notes) + "</p></details>" : "") +
            "</figcaption></figure>";
        }
        var lead = [x.accession_lead, x.museum_lead].filter(Boolean).join(" \u00b7 ");
        return '<figure class="lab-tp-card lab-tp-nophoto" data-tablet-photo="no-lawful-exact" data-reader-id="' + esc(x.reader_id) + '">' +
          '<div class="lab-tp-plate" role="img" aria-label="No lawful exact photograph found for this tablet yet \u2014 ' + esc(label) + '">' +
          '<span class="lab-tp-plate-label">' + esc(label) + "</span>" +
          "<span>No lawful exact photograph found for this tablet yet</span>" +
          (lead ? '<span class="lab-tp-plate-lead">' + esc(lead) + "</span>" : "") + "</div>" +
          "<figcaption><b>" + esc(label) + "</b>" +
          "<span>No lawful exact photograph found for this tablet yet.</span>" +
          (lead ? '<span><b>Accession lead:</b> ' + esc(lead) + "</span>" : "") +
          (x.source_page_url ? '<a class="lab-link lab-tp-source" href="' + esc(x.source_page_url) + '" target="_blank" rel="noopener">Source page ↗</a>' : "") +
          (x.no_photo_reason ? '<details class="lab-tp-notes"><summary>Why no photograph</summary><p>' + esc(x.no_photo_reason) + "</p></details>" : "") +
          "</figcaption></figure>";
      }).join("");
      var extras = TABLET_GALLERY_EXTRA.filter(function (x) { return x.reader_id === it.id; }).map(function (x) {
        return '<figure class="lab-tp-card" data-tablet-photo="exact-extra" data-reader-id="' + esc(x.reader_id) + '">' +
          '<span class="lab-tp-img"><img src="' + esc(x.image_url) + '" alt="' + esc(x.caption) + '" loading="lazy" decoding="async"></span>' +
          '<figcaption><b>' + esc(x.label) + '</b><span>' + esc(x.caption) + '</span>' +
          '<span><b>Accession:</b> ' + esc(x.accession) + ' \u00b7 ' + esc(x.museum) + '</span>' +
           '<span><b>Photograph licence:</b> <a class="lab-link" href="' + esc(x.licence_url) + '" target="_blank" rel="noopener">' + esc(x.licence) + ' (as recorded)</a></span>' +
          '<span class="lab-tp-attr">' + esc(x.attribution) + '</span></figcaption></figure>';
      }).join("");
      return '<section class="lab-tp" data-tablet-gallery="' + esc(it.id) + '" aria-label="Photographs of the actual tablets">' +
        "<h3>The actual tablets</h3>" +
        '<p class="lab-small" data-tablet-count>' + totals.photographed + " distinct photographs of " + totals.total +
        " famous tablets in total \u00b7 this text: " + here + " of " + mine.length +
        " tablet cards show the exact tablet. Each picture is the exact tablet named " +
        "under it; a cross-reference card repeats the same tablet\u2019s photograph and adds no new photograph to the total; where no lawful exact photograph was found, an honest plate stands instead \u2014 never a different tablet.</p>" +
        '<div class="lab-tp-grid">' + cards + extras + "</div></section>";
    }
    /* Exact-object-only tablet picture (locked): a photograph is
       shown ONLY when this very item carries a open-licence image with licence and source recorded with
       its CDLI P-number / museum accession and licence URL on file.
       Everything else gets an honest typographic plate naming the exact
       text — never a stock, similar-looking or AI tablet. */
    function tabletPlateHtml(it, big) {
      it = it || {};
      var ref = it.cdli_p_number || it.accession || it.p || "";
      var lines = it.stub ? it.lc : (it.lines ? it.lines.length : it.lc);
      var checked = it.photo_url && it.photo_licence_url &&
        (it.cdli_p_number || it.accession) &&
        (it.commercial_safe === 1 || it.commercial_safe === "1");
      if (checked) {
        return '<span class="lab-tablet-slot' + (big ? " lab-tablet-slot-big" : "") +
          '" data-tablet-photo="exact"><img src="' + esc(it.photo_url) + '" alt="' +
          esc(it.photo_alt || ("Photograph of " + (it.des || it.title || "this tablet") +
            (ref ? " (" + ref + ")" : ""))) + '" loading="lazy" decoding="async"' +
          inspectAttrs({caption:it.photo_alt,attribution:it.photo_attribution,licence:it.photo_licence,accession:ref}, it.des || it.title) + '>' +
          (big ? '<span class="lab-tablet-cap">' + esc(it.photo_attribution || "") +
            ' <a class="lab-link" href="' + esc(it.photo_licence_url) +
            '" target="_blank" rel="noopener">Photograph licence (as recorded)</a></span>' : "") + "</span>";
      }
      var firstTp = it.id ? firstTabletPhoto(it.id) : null;
      if (firstTp) {
        /* Round 55: the NC pill and full attribution sit BELOW the
           64x80 thumbnail slot, readable in full \u2014 inside the
           overflow:hidden slot they were cropped to a sliver. */
        var ncHtml = ncCoverLabel(firstTp.photo, true);
        return '<span class="lab-tablet-fig' + (big ? " lab-tablet-fig-big" : "") +
          '"><span class="lab-tablet-slot' + (big ? " lab-tablet-slot-big" : "") +
          '" data-tablet-photo="exact"><img src="' + esc(firstTp.photo.image_url) + '" alt="' +
          esc(firstTp.photo.caption) + '" loading="lazy" decoding="async"' + inspectAttrs(firstTp.photo, firstTp.work) + '></span>' +
          ncHtml + "</span>";
      }
      if (!big) return ""; /* Round 46: no repeated placeholder boxes in lists */
      var refLabel = ref && ref.length <= 30 ? ref
        : String(it.des || it.title || "Text").split(/[—·(]/)[0].trim().split(" ").slice(0, 2).join(" ");
      var meta = [ref, it.per, it.prov,
        lines ? fcPlural(lines, it.coll === "bible" ? "verse" : "line", it.coll === "bible" ? "verses" : "lines") : ""].filter(Boolean).join(" · ");
      return '<span class="lab-tablet-slot lab-tablet-plate' +
        (big ? " lab-tablet-slot-big" : "") + '" data-tablet-photo="typographic-plate" ' +
        'role="img" aria-label="Typographic plate for ' +
        esc(it.des || it.title || "this text") +
        ' — no open-licence photograph with licence and source recorded on file">' +
        '<span class="lab-tablet-plate-ref">' + esc(refLabel) + "</span>" +
        (meta ? '<span class="lab-tablet-plate-meta">' + esc(meta) + "</span>" : "") +
        '<span class="lab-tablet-plate-note">No open-licence photograph with licence and source recorded on file — typographic plate</span></span>';
    }
    /* Famous texts as searchable cards at the top of the reader.
       Readable ones open here; only the excluded modern work is inert. */
    function fcFamousHtml() {
      var t = fcTitlesMatching();
      if (!t.length) return "";
      var tpTotals = tabletPhotoTotals();
      return '<div class="lab-fc-famous" data-fc-famous><h3 class="lab-fc-famous-h">' +
        "Start here \u2014 full English here, gaps labelled</h3>" +
        '<p class="lab-small" data-tablet-count>' + tpTotals.photographed + " distinct photographs of " + tpTotals.total +
        " famous tablets \u2014 open a text to see its actual tablets.</p>" +
        '<div class="lab-fc-famous-row">' +
        t.map(function (x) {
          /* Round 55: famous-card badge reads the text's own stored
             status token, like every list card \u2014 a Full text no
             longer wears a blanket Partial badge. */
          var fit = x.open_id ? fcAllItems().filter(function (it) {
            return it.id === x.open_id; })[0] : null;
          var ftok = fit ? statusTokenOf(fit) : "";
          var inner = tabletPlateHtml({ id: x.open_id, des: x.title, per: x.state }) +
            '<span class="lab-fc-card-main"><b>' + esc(x.title) + "</b><span>" + esc(x.state) + "</span>" +
            '<span data-honesty-state="' + (isLinkOnlyRow(x) ? 3 : (fit ? honestyOf(fit) : 2)) + '">' +
            esc(isLinkOnlyRow(x) ? HONESTY_STATES[3] : (ftok || HONESTY_STATES[2])) + "</span>";
          if (x.access_mode === "IN_APP" && x.open_id)
            return '<button type="button" class="lab-fc-famous-card" data-act="fc-open" ' +
              'data-id="' + esc(x.open_id) + '" data-fc-famous-card>' + inner +
              translitLinkOnlyBadgeHtml(x) +
              "<span class=\"lab-fc-famous-go\">Read here in English \u2192</span></span></button>";
          if (isLinkOnlyRow(x)) {
            var u = safeHttps(x.url);
            return '<div class="lab-fc-famous-card" data-fc-famous-card data-access-mode="LINK_ONLY">' + inner +
              linkOnlyBadgeHtml() +
              (u ? '<a class="lab-link" style="min-height:44px" data-link-only-url="1" href="' + esc(u) +
                '" target="_blank" rel="noopener">Open this exact text at the source \u2192</a>'
                : '<span class="lab-fc-famous-go">No per-text source URL recorded</span>') + "</span></div>";
          }
          return '<div class="lab-fc-famous-card" data-fc-famous-card>' + inner +
            "<span class=\"lab-fc-famous-go\">Catalogue entry — see honest note</span></span></div>";
        }).join("") + "</div></div>";
    }
    function fcDetailHtml(it) {
      var coll = fcCollOf(it), sound = fcSoundOn();
      var isText = ["kanesh", "rimanum", "epsd2"].indexOf(it.coll) < 0;
      var hasSound = it.lines.some(function (l) { return !!l[1]; });
      var chapters = [], seenCh = {};
      it.lines.forEach(function (l, i) { if (l[4] && !seenCh[l[4]]) { seenCh[l[4]] = i + 1; chapters.push([l[4], i + 1]); } });
      var headPhoto = "", headCaption = "", headPhotoLicence = "";
      var ftp = it.id ? firstTabletPhoto(it.id) : null;
      if (ftp && ftp.photo && ftp.photo.image_url && !(/NC|NonCommercial/i.test(ftp.photo.licence || "") && /^assets\/rm-/.test(ftp.photo.image_url))) {
        headPhotoLicence = ftp.photo.licence || "";
        headPhoto = '<figure class="lab-reader-photo" data-tablet-photo="exact" role="button" tabindex="0" aria-label="Exact photograph — tap to inspect with pinch, zoom and loupe" title="Tap to inspect photograph with loupe"><img src="' +
          esc(ftp.photo.image_url) + '" alt="' + esc(ftp.photo.caption || ("Photograph of " + it.des)) +
          '" loading="lazy" decoding="async"' + inspectAttrs(ftp.photo, ftp.work || it.des) + '></figure>';
        headCaption = '<details class="lab-tp-capwrap"><summary>Exact photograph — caption &amp; licence</summary><figcaption>' +
          esc(ftp.photo.caption || "") +
          (ftp.photo.attribution ? " · " + esc(ftp.photo.attribution) : "") +
          (ftp.photo.licence ? " \u00b7 Photograph licence: " + esc(ftp.photo.licence) + " (as recorded)" : "") +
          '<span class="lab-nc-row">' + ncCoverLabel(ftp.photo) + "</span></figcaption></details>";
      } else if (it.id && textPhotoFor(it.id)) { var _te2=textPhotoFor(it.id); headPhotoLicence=_te2[6]||""; headPhoto='<figure class="lab-reader-photo" data-tablet-photo="exact">'+tpImg(_te2,"lab-reader-photo-img")+'</figure>'; headCaption='<details class="lab-tp-capwrap"><summary>Exact photograph — caption &amp; licence</summary><figcaption>'+esc(_te2[4]||"")+' · '+esc(_te2[5]||"")+' · Photograph licence: '+esc(_te2[6]||"")+' (as recorded)</figcaption></details>';
      } else if (it.id === "law-hammurabi-harper") {
        /* Round 57: the exact stele photograph already bundled as the
           Wing 3 cover, with its credit — TABLET_PHOTOS counts stay 36/50. */
        headPhotoLicence = "CC BY 3.0";
        headPhoto = '<figure class="lab-reader-photo" data-tablet-photo="exact" role="button" tabindex="0" aria-label="Exact photograph — tap to inspect with pinch, zoom and loupe" title="Tap to inspect photograph with loupe"><img src="assets/cover-hammurabi.webp" ' +
          'alt="Code of Hammurabi stele, Louvre — exact stele" loading="lazy" decoding="async"' + inspectAttrs({caption:"Code of Hammurabi stele, Louvre",attribution:"Mbzt, via Wikimedia Commons",licence:"CC BY 3.0",museum:"Louvre"},"Code of Hammurabi") + '></figure>';
        headCaption = '<details class="lab-tp-capwrap"><summary>Exact photograph — caption &amp; licence</summary>' +
          "<figcaption>Code of Hammurabi stele, Louvre. Mbzt, CC BY 3.0 via Wikimedia Commons (as recorded).</figcaption></details>";
      } else if (it.photo_url && it.photo_licence_url && (it.cdli_p_number || it.accession) &&
                 (it.commercial_safe === 1 || it.commercial_safe === "1")) {
        headPhotoLicence = it.photo_licence || "";
        headPhoto = '<figure class="lab-reader-photo" data-tablet-photo="exact" role="button" tabindex="0" aria-label="Exact photograph — tap to inspect with pinch, zoom and loupe" title="Tap to inspect photograph with loupe"><img src="' +
          esc(it.photo_url) + '" alt="' + esc(it.photo_alt || ("Photograph of " + it.des)) +
          '" loading="lazy" decoding="async"' + inspectAttrs({caption:it.photo_alt,attribution:it.photo_attribution,licence:it.photo_licence,accession:it.cdli_p_number||it.accession}, it.des) + '></figure>';
        headCaption = '<details class="lab-tp-capwrap"><summary>Exact photograph — caption &amp; licence</summary><figcaption>' +
          esc(it.photo_attribution || "") +
          (it.photo_licence ? " \u00b7 Photograph licence: " + esc(it.photo_licence) + " (as recorded)" : "") +
          (it.photo_licence_url ? ' · <a class="lab-link" href="' + esc(it.photo_licence_url) + '" target="_blank" rel="noopener">Licence</a>' : "") +
          "</figcaption></details>";
      }
      /* No exact photograph: the licence line under the head says so
         plainly ("Photograph: none bundled — text only") instead of a
         separate header paragraph burying the verbatim text. */
      var _acc = String(it.des || "").match(/^([A-Z]{2,} [0-9][0-9 ]* \([^)]+\)) (.+)$/);
      var _title = _acc ? _acc[2] : it.des;
      var _tabletChs = chapters.filter(function (ch) { return /^Tablet/.test(ch[0]); });
      var _chKind = _tabletChs.length ? "Tablet" : (it.coll === "bible" ? "Chapter" : "Section");
      var _chCount = _tabletChs.length || chapters.length;
      var _rom = function (s) { var m = String(s).match(/^Tablet\s+([IVX]+)/); return m ? m[1] : String(s).replace(/^Tablet\s+/, ""); };
      var _chSuffix = chapters.some(function (ch) { return /epilogue/i.test(ch[0]); })
        ? " \u00b7 epilogue after " + _rom(_tabletChs[_tabletChs.length - 1][0]) : "";
      var _chFirst = _tabletChs.length ? _rom(_tabletChs[0][0]) : "1";
      var _chLast = _tabletChs.length ? _rom(_tabletChs[_tabletChs.length - 1][0]) : String(_chCount);
      var h = '<div class="lab-fc-detail" data-fc-detail style="--fc-size:' +
        state.fcFont + 'px">' +
        '<div class="lab-read-progress" aria-hidden="true"><span data-fc-progress></span></div>' +
        /* Compact head (29 Dec self-audit): title, badge and the exact
           photograph only, then one whole licence line — translator,
           five-layer metadata and edition notes live in About this
           edition below the text, so several whole verbatim lines are
           on the first 390px screen for every reader. */
        '<div class="lab-reader-head' + (headPhoto.indexOf("lab-reader-photo") < 0 ? " no-photo" : "") + '"><div class="lab-reader-head-main">' +
        "<h2 class=\"lab-fc-title\">" + esc(_title) + "</h2>" +
        (_acc ? '<p class="lab-small lab-reader-catalogue">Catalogue: ' + esc(_acc[1]) + (/^BM /.test(_acc[1]) ? " (British Museum accession)" : "") + "</p>" : "") +
        '<p class="lab-fc-badge" data-fc-badge data-honesty-state="' + honestyOf(it) + '">' + esc(fcBadge(it, true)) + "</p>" +
        "</div>" + headPhoto + "</div>" +
        readerLicenceLineHtml(it, headPhotoLicence,
          headPhoto.indexOf("lab-reader-photo") >= 0) +
        (chapters.length > 1
          ? '<div class="lab-row lab-chapter-row"><label class="lab-field"><span data-chapter-pos data-chapter-kind="' + _chKind + '" data-chapter-suffix="' + esc(_chSuffix) + '">' + _chKind + ' ' + esc(_chFirst) + ' of ' +
            esc(_chLast) + esc(_chSuffix) + '</span>' +
            '<select class="lab-select" data-change="fc-chapter" aria-label="Jump to ' + _chKind.toLowerCase() + '">' +
            chapters.map(function (ch, ci) { return '<option value="' + ch[1] + '">' +
              esc(ch[0]) + "</option>"; }).join("") +
            '</select></label>' +
            '<button type="button" class="lab-btn lab-primary" style="min-height:48px" data-act="fc-next-chapter">Next ' + _chKind.toLowerCase() + ' \u2193</button></div>' : "");
      if (it.coll === "epsd2") {
        h += '<p class="lab-small" data-epsd2-withheld>' + esc(honestyLabel(it)) +
          ". The bundled transliteration and English for this ePSD2 text are withheld " +
          "here until the upstream licence is captured verbatim; the catalogue entry " +
          "and source link below remain so the gap is visible, not hidden.</p>" +
'';
      } else if (!it.lines.length) {
        h += '<p class="lab-small">The source catalogue lists this tablet but ' +
          "holds no edition lines for it, so there is nothing honest to read " +
          "here yet. It stays listed so the gap is visible, not hidden.</p>";
      } else {
        var surface = null;
        var winLines = it.lines.slice(0, state.fcWindow || 400);
        h += '<div class="lab-fc-text" data-fc-text>' + winLines.map(function (l, i) {
          var div = "";
          if (l[4] && l[4] !== surface) {
            surface = l[4];
            div = '<div class="lab-fc-surface">' + esc(String(surface).replace(/^surface\s+/i, "Surface ")) + "</div>";
          }
          var body;
          if (l[2] && String(l[2]).length > 650) {
            var _txt = (it.id === "law-hammurabi-harper" && i === 0)
              ? String(l[2]).replace(/^Prologue\s+/, "") : String(l[2]);
            var _sents = _txt.match(/[^.!?;]+[.!?;]+\s*/g) || [_txt];
            var _paras = [], _cur = "";
            _sents.forEach(function (s) { var _cap = _paras.length ? 650 : 260;
              if (_cur.length + s.length > _cap && _cur) { _paras.push(_cur); _cur = s; } else _cur += s; });
            if (_cur) _paras.push(_cur);
            body = _paras.map(function (p, pi) { return '<p class="lab-fc-en">' + esc(p.trim()) + "</p>" +
              (i === 0 && pi === 0 && _paras.length > 1
                ? '<p class="lab-small" data-line-continues>Line 1 continues below \u2014 shown in display paragraphs, wording unchanged.</p>' : ""); }).join("");
          }
          else if (l[2]) body = '<p class="lab-fc-en">' + esc(it.id === "law-hammurabi-harper" && i === 0
            ? String(l[2]).replace(/^Prologue\s+/, "") : l[2]) + "</p>";
          else if (l[3]) body = '<p class="lab-fc-gloss"><span class="lab-fc-tag">' +
            "word meanings</span> " + esc(l[3]) + "</p>";
          else if (l[1] && it.english_kind === "greek") body = '<p class="lab-fc-en" lang="grc">' + esc(l[1]) + "</p>";
          else body = '<p class="lab-fc-none">' + (isText
            ? "Gap — no preserved English for this line (lost or broken in the source)."
            : "No English for this line in the source edition.") + "</p>";
          if (sound && l[1] && !(it.english_kind === "greek" && !l[2]))
            body += '<p class="lab-fc-sound">' + esc(l[1]) + "</p>";
          return div + '<div class="lab-fc-line' +
            (i === state.fcJumpLine ? " lab-fc-jumped" : "") +
            '" data-fc-line="' + (i + 1) + '"><span class="lab-fc-ref">' +
            esc((function () { var cm = String(surface || "").match(/Chapter\s+(\d+)/i); var ref = String(l[0] || (i + 1)); return (cm && ref.indexOf(":") < 0 && /^\d+$/.test(ref)) ? cm[1] + ":" + ref : ref; })()) + "</span>" + body + "</div>";
        }).join("") + "</div>" +
        (it.lines.length > winLines.length
          ? '<div class="lab-row"><button type="button" class="lab-btn lab-primary" style="min-height:48px;flex:1" data-act="fc-more-lines">Show more lines (' + winLines.length.toLocaleString("en-GB") + " of " + it.lines.length.toLocaleString("en-GB") + " shown) \u2193</button></div>" +
            '<p class="lab-small" data-fc-more-note>Not the end yet \u2014 ' + (it.lines.length - winLines.length).toLocaleString("en-GB") + " more lines below the button.</p>"
          : '<p class="lab-fc-end" data-fc-end>\u2014 End of ' + (isText ? "text" : "tablet") + ' \u2014</p>');
      }
      if (chapters.length > 1)
        h += '<div class="lab-row"><button type="button" class="lab-btn lab-primary" style="min-height:48px;flex:1" data-act="fc-next-chapter">Next ' + _chKind.toLowerCase() + ' \u2193</button></div>' +
          '<p class="lab-small">All ' + _chKind.toLowerCase() + 's are on this page, continuous \u2014 Next ' + _chKind.toLowerCase() + ' jumps to the next heading; the menu at the top jumps anywhere.</p>';
      h += '<p class="lab-small lab-fc-meta4" data-fc-meta>' + esc(fcMetaLine(it)) + "</p>" +
        '<div class="lab-row" role="group" aria-label="Previous and next text"><button type="button" class="lab-btn" style="min-height:48px;flex:1" data-act="fc-prev">\u2190 Previous text</button>' +
        '<button type="button" class="lab-btn" style="min-height:48px;flex:1" data-act="fc-next">Next text \u2192</button></div>' +
        '<p class="lab-small">Swipe or tap Previous / Next. Back to Texts returns to your exact place in the list.</p>' +
        (tabletGalleryHtml(it) || tabletPlateHtml(it, true)) +
        translitLinkOnlyBadgeHtml(it) + bracketLegendHtml() +
        '<p class="lab-small" data-transliteration-scheme>Transliteration scheme: ' +
        esc(it.transliteration_scheme) + "</p>";
      /* Meta, source, licence, attribution, text size, jump and legend
         below the text, collapsed: the English itself comes first. */
      h += '<details class="lab-details" data-details="fc-about">' +
        "<summary>About this edition \u25b8 source, licence, metadata, text size</summary>" +
        translatorLineHtml(it) + fcFiveLayerHtml(it) +
        (it.id === "law-hammurabi-harper" ? '<p class="lab-small">Prologue — one passage in Harper 1904, in display paragraphs; 368-line count unchanged.</p>' : "") +
        readerRightsHtml(it, headPhoto.indexOf("lab-reader-photo") >= 0) + headCaption +
        '<p class="lab-small" data-fc-meta-fields><b>Civilisation:</b> ' + esc(fcMeta(it).civilisation) +
        "<br><b>Date / era:</b> " + esc(fcMeta(it).dateEra) +
        "<br><b>Medium / script:</b> " + esc(fcMeta(it).mediumScript) +
        "<br><b>Genre / function:</b> " + esc(fcMeta(it).genre) + "</p>" +
        '<p class="lab-small" data-fc-linecount>All ' + it.lines.length.toLocaleString("en-GB") +
        " " + fcUnit(it, it.lines.length) + " shown, continuous. " +
        (it.coll === "bible" ? "Verse numbers are the edition's own." : "Numbers are the edition's own.") +
        (hasSound ? "" : " No transliteration is bundled for this text, so " +
          "Transliteration adds nothing here; the source edition is linked below.") +
        "</p>" +
        fcLegendHtml() +
        '<div class="lab-fc-controls"><span class="lab-small">Text size</span>' +
        fcFontHtml() + "</div>" +
        (it.lines.length
          ? '<div class="lab-row"><label class="lab-field"><span>Jump to ' + fcUnit(it, 1) + '</span>' +
            '<input type="text" autocomplete="off" aria-label="Line number" class="lab-input" data-input="fc-jump-input" inputmode="numeric" value="' +
            esc(state.fcJump) + '" placeholder="Line number, 1\u2013' + it.lines.length +
            '" aria-label="Jump to line number"></label>' +
            '<button type="button" class="lab-btn" data-act="fc-jump">Go to line</button></div>'
          : "") +
        '<div class="lab-fc-source" data-fc-source>' +
        ([it.per, it.prov, it.witness].filter(Boolean).length
          ? '<p class="lab-small lab-fc-meta">' +
            esc([it.per, it.prov, it.witness].filter(Boolean).join(" · ")) + "</p>" : "") +
        (it.complete ? '<p class="lab-small">' + esc(it.complete) + "</p>" : "") +
        '<p class="lab-small"><b>Source:</b> ' + esc(it.source || coll.source || "") +
        (it.url ? ' <a class="lab-link" href="' + esc(it.url) +
          '" target="_blank" rel="noopener">' + esc(it.url_label || "Source edition") + "</a>" : "") +
        "<br><b>Text licence:</b> " + esc(it.licence_text || coll.licence || it.lic || "not recorded") + " (licence as recorded)" + "<br><b>Photograph licence:</b> separate from the text licence — see the photograph caption/credit on this page; licence verification: not_recorded" +
        (/^https?:\/\//.test(it.licence_url || coll.licence_url || "")
          ? ' <a class="lab-link" href="' + esc(it.licence_url || coll.licence_url) +
            '" target="_blank" rel="noopener">Licence</a>' : "") +
        (it.attribution ? "<br><b>Attribution:</b> " + esc(it.attribution) : "") +
        "<br><b>Honesty state:</b> " + esc(honestyLabel(it)) +
        "<br><b>Translator:</b> " + esc(it.translator) +
        "<br><b>Edition:</b> " + esc(it.edition) + " (" + esc(it.edition_date) + ")" +
        "<br><b>Licence code:</b> " + esc(it.licence_code) +
        "<br><b>Commercial use:</b> " + (it.commercial_safe === 1 ? "yes" :
          it.commercial_safe === 0 ? "no" : "unknown \u2014 check the licence") +
        "</p></div></details>";
      var _recs = it.record_ids || [];
      if (!_recs.length && window.__atlasVerbatimMap) { Object.keys(window.__atlasVerbatimMap.rows).forEach(function (rid) { if ((window.__atlasVerbatimMap.rows[rid].ids || []).indexOf(it.id) >= 0) _recs.push(rid); }); }
      if (_recs.length) h += '<div class="lab-row">' + _recs.map(function (rid) { return '<button type="button" class="lab-btn" data-full-record="' + esc(rid) + '">Full record \u2192</button>'; }).join("") + "</div>";
      return h + "</div>";
    }
    function fcTotalsHtml(total) {
      var pct = total.lines ? Math.round(1000 * total.eng / total.lines) / 10 : 0;
      var perGroup = fcGroups().map(function (g) {
        var cc = fcCounts(fcAllItems().filter(function (it) {
          return fcGroupOf(it) === g.id;
        }));
        return esc(g.label) + " " + fcPlural(cc.items, "text", "texts") + " / " +
          cc.eng.toLocaleString("en-GB") + " English lines";
      }).join(" · ");
      return '<p class="lab-small" data-fc-totals>' +
        total.items.toLocaleString("en-GB") +
        " texts, tablets and catalogue entries · " +
        fcPlural(total.lines, "reading line", "reading lines") + " · " +
        fcPlural(total.eng, "line", "lines") + " with English (" + pct +
        "%; " + total.autoEng.toLocaleString("en-GB") +
        " of them CDLI automated translation on Kanesh, labelled; provisional, " +
        "abridged, partial and catalogue texts labelled on every card) · " +
        fcPlural(total.gloss, "more line", "more lines") + " with word meanings only · " +
        fcPlural(total.neither, "line", "lines") + " with neither (gaps " +
        "and broken lines, shown as gaps) · " +
        fcPlural(total.noEng, "text", "texts") +
        " with no sentence English at all. Catalogue entries with no " +
        "bundled text are counted and labelled on their cards, never hidden " +
        "and never counted as read-throughs. Cuneiform is " +
        fcCounts(fcAllItems().filter(function (it) { return fcGroupOf(it) === "cuneiform"; })).items.toLocaleString("en-GB") +
        " items, not that many readable tablets. " + perGroup +
        ". Lazy texts load in full only when opened; search covers every " +
        "title and catalogue detail, plus full English already loaded. " +
        "Counts worked out from the texts themselves.</p>";
    }
    /* Compact entry in the specimen view: the reader is one tap away at
       the top, never buried under the photograph controls. */
    function fcEntryHtml() {
      var h = '<section class="lab-layer lab-fc-entry" data-fc-reader>' +
        "<h3>Texts library — read ancient texts in full English</h3>";
      if (state.fcData) {
        h += '<p class="lab-small">Cuneiform, Dead Sea Scrolls, Bible, Egyptian, ' +
          "Greek and Roman, Asian and Norse/Irish texts, English first.</p>" +
          '<div class="lab-row"><button type="button" class="lab-btn lab-primary" ' +
          'data-act="fc-enter">Open the Texts library</button></div>';
      } else if (state.fcLoading) {
        h += '<p class="lab-small">Loading the Texts library…</p>';
      } else if (state.fcError) {
        h += '<div class="lab-banner"><p>' + esc(state.fcError) +
          '</p><button type="button" class="lab-btn" data-act="fc-load">Try again</button></div>';
      } else {
        h += '<p class="lab-small">Read Gilgamesh and the clay tablets, the Dead ' +
          "Sea Scrolls with lawful open English, the complete Bible with " +
          "Deuterocanon, and Egyptian, Greek, Roman, Asian and Norse/Irish " +
          "texts in full English here. Gaps and licences are labelled plainly. " +
          "Loads only on tap.</p>" +
          '<div class="lab-row"><button type="button" class="lab-btn lab-primary" ' +
          'data-act="fc-load">Open the Texts library</button></div>';
      }
      return h + "</section>";
    }
    function fcHtml() {
      var h = '<section class="lab-layer lab-fc-reader" data-fc-reader>';
      if (!state.fcData) {
        h += '<h2 class="lab-fc-reader-h">Read ancient texts in English</h2>';
        if (state.fcLoading) h += '<p class="lab-small" data-fc-loading>Loading the Texts library\u2026</p>';
        else if (state.fcError) h += '<div class="lab-banner"><p>' + esc(state.fcError) +
          '</p><button type="button" class="lab-btn" data-act="fc-load">Try again</button></div>';
        else h += '<div class="lab-row"><button type="button" class="lab-btn lab-primary" ' +
          'data-act="fc-load">Open the Texts library</button></div>';
        return h + "</section>";
      }
      var open = fcOpenItem();
      if (open) return h + fcDetailHtml(open) + "</section>";
      if (state.fcOpen) {
        var stub = fcStubOf(state.fcOpen);
        if (stub) {
          fcEnsureShard(stub);
          h += '<h2 class="lab-fc-reader-h">' + esc(stub.des) + "</h2>" +
            '<p class="lab-fc-badge" data-fc-badge>' + esc(fcBadge(stub)) + "</p>";
          if (state.fcOpenError)
            h += '<div class="lab-banner"><p>' + esc(state.fcOpenError) +
              '</p><button type="button" class="lab-btn" data-act="fc-retry-open">' +
              "Try again</button></div>";
          else
            h += '<p class="lab-small" data-fc-loading>Loading this text\u2026</p>';
h += "";
          return h + "</section>";
        }
      }
      var total = fcGrandCounts();
      var list = fcFiltered();
      var fcPages = Math.max(1, Math.ceil(list.length / FC_CHUNK));
      if (state.fcPage >= fcPages) state.fcPage = fcPages - 1;
      if (state.fcPage < 0) state.fcPage = 0;
      var shownList = list.slice(state.fcPage * FC_CHUNK, (state.fcPage + 1) * FC_CHUNK);
      var famous = fcTitlesMatching();
      var showFamous = !state.fcEnglishOnly &&
        (state.fcColl !== "all" || !!state.fcQuery.trim());
      var showCollections = state.fcColl === "all" && !state.fcQuery.trim() &&
        !state.fcEnglishOnly;
      h += (state.fcColl.indexOf("shelf:") === 0 || showCollections ? "" : '<h2 class="lab-fc-reader-h">Read ancient texts in English</h2>') +
        (showCollections
          ? '<nav class="lab-wing-jump" aria-label="Choose a wing">' +
            '<button type="button" class="lab-chip" data-act="fc-wing-jump" aria-pressed="' + ((state.fcWing || "wing-1") === "wing-1") + '" data-v="wing-1">1 Mythology<small>' + fcWingCounts()[1].toLocaleString("en-GB") + ' texts</small></button>' +
            '<button type="button" class="lab-chip" data-act="fc-wing-jump" aria-pressed="' + (state.fcWing === "wing-2") + '" data-v="wing-2">2 Biblical &amp; religious<small>' + fcWingCounts()[2].toLocaleString("en-GB") + ' texts</small></button>' +
            '<button type="button" class="lab-chip" data-act="fc-wing-jump" aria-pressed="' + (state.fcWing === "wing-3") + '" data-v="wing-3">3 Archive<small>' + fcWingCounts()[3].toLocaleString("en-GB") + ' texts</small></button>' +
            '<button type="button" class="lab-chip" data-act="fc-wing-jump" aria-pressed="' + (state.fcWing === "collections") + '" data-v="collections">Collections<small>' + Number(total.items).toLocaleString('en-GB') + ' reader items</small></button></nav>'
          : "") +
        (state.fcLastOpen && fcStubOf(state.fcLastOpen) ? '<div class="lab-row"><button type="button" class="lab-btn lab-primary" style="min-height:48px" data-act="fc-open" data-id="' + esc(state.fcLastOpen) + '">Continue: ' + esc(fcStubOf(state.fcLastOpen).des) + ' \u2192</button></div>' : "");
      var _searchBlock = (state.fcColl.indexOf("shelf:") === 0 ? "" : '<details class="lab-details lab-fc-howto"><summary>How texts are labelled \u25b8</summary>' +
        '<p class="lab-small lab-fc-sub">Choose a collection, then tap a text ' +
        "to read it in full English here. Plain is English only; English + transliteration adds " +
        "the sound of the original under each line where transliteration is " +
        "bundled. Provisional, abridged, partial and catalogue texts are " +
        "labelled on every card. Searching every title and catalogue name, plus the English of texts already loaded — a text not loaded yet is still found by name; tap it and it loads. " +
        "<span data-r60-badge-legend>Badges: Full = complete English here; Partial = gaps shown, or a partial edition with every bundled line translated (the edition itself is partial — all bundled lines shown); Provisional = AI-assisted, not a scholarly edition; Automated = computer translation; Retelling = not a direct translation; Catalogue entry = listed, not readable here; Undeciphered = locked, no translation exists.</span></p></details>") +
        (state.fcIndexError ? '<div class="lab-banner"><p>' +
          esc(state.fcIndexError) + "</p></div>" : "") +
        '<div class="lab-search-row"><label class="lab-field"><span class="sr-only">Search texts</span>' +
        '<input type="search" autocomplete="off" class="lab-input" data-input="fc-query" value="' + esc(state.fcQuery) +
        '" placeholder="Search titles, references, loaded English…" ' +
        'aria-label="Search titles and catalogue details; full English and transliteration in texts already loaded"></label>' +
        (state.fcQuery ? '<button type="button" class="lab-btn lab-search-clear" data-act="fc-clear-query" aria-label="Clear search">\u00d7</button>' : "") + "</div>" +
        (state.fcColl.indexOf("shelf:") === 0 ? "" : '<p class="lab-small" data-fc-search-scope>Titles + catalogue names; English of loaded texts.</p>');
      if (!showCollections) h += _searchBlock;
      if (showCollections) {
        /* Full read-through shelves FIRST, before the collection cards:
           on a phone these were buried under nine giant cards and
           looked missing. Counts computed live from shelf tags;
           catalogue gaps counted separately, never as read-throughs. */
        var shelfItems = function (shelf) {
          return fcAllItems().filter(function (it) {
            var sh = Array.isArray(it.shelves) ? it.shelves.join(" ") : (it.shelves || "");
            return (" " + sh + " ").indexOf(" " + shelf + " ") >= 0;
          });
        };
        var SHELF_COVER = {
          "myth-egyptian": ["assets/cover-rosetta.webp", "Rosetta Stone, front face — exact Egyptian texts stone"],
          "myth-mesopotamian": ["assets/cover-standard-ur.webp", "Standard of Ur, front — exact Mesopotamian artefact"],
          "myth-greek": ["assets/cover-greek-francois-vase.webp", "François Vase drawing, c.570 BCE — exact Greek mythology vase"],
          "myth-norse": ["assets/cover-norse-codex-regius.webp", "Poetic Edda Codex Regius opening — exact Norse manuscript"],
          "myth-roman": ["assets/cover-roman-augustus.webp", "Augustus of Prima Porta, Vatican Museums Braccio Nuovo — exact Roman statue"],
          "myth-hindu": ["assets/cover-hindu-nataraja.webp", "Shiva as Lord of Dance (Nataraja), Metropolitan Museum 1987.80.1 — exact Hindu bronze"],
          "myth-celtic": ["assets/cover-celtic-kells.webp", "Book of Kells Chi Rho folio 34r, Trinity College Dublin Ms. A. I. 6,58 — exact Celtic manuscript page"],
          "myth-chinese": ["assets/cover-chinese-oracle-bone.webp", "Inscribed Shang oracle bone, Metropolitan Museum 67.43.16 — exact Chinese oracle bone"],
          "myth-japanese": ["assets/cover-japanese-haniwa.webp", "Haniwa warrior head, Kofun period, Metropolitan Museum 1975.268.414 — exact Japanese tomb sculpture"],
          "myth-aztec": ["assets/cover-aztec-sun-stone.webp", "Aztec Sun Stone, Museo Nacional de Antropología, INAH — exact Aztec stone"],
          "myth-maya": ["assets/cover-maya-dresden-codex.webp", "Dresden Codex page, SLUB Dresden Mscr.Dresd.R.310 — exact Maya codex page"],
          "wing3-law": ["assets/cover-hammurabi.webp", "Code of Hammurabi stele, Louvre — exact law stele"]
        };
var SHELF_COVER_TP={"bible-web": 136, "bible-asv": 126, "bible-douay": 135, "bible-ylt": 131, "bible-darby": 130, "bible-geneva": 137, "bible-bsb": 125, "bible-rv": 127, "bible-lxx": 132, "canon-protestant": 136, "canon-catholic": 135, "canon-orthodox": 130, "apocrypha": 144, "wing2-religious": 146, "wing3-archives": 90, "wing3-scrolls": 142, "wing3-history": 151, "wing3-law": 104, "wing3-undeciphered": 112};
                var shelfCards = function (rows) {
          return '<div class="lab-fc-shelf-grid">' + rows.map(function (r) {
            var mine = shelfItems(r[0]), cc = fcCounts(mine);
            var gaps = mine.filter(function (it) { return it.english_kind === "catalogue"; }).length;
            var shelfLabel = r[1].replace(/\s*\u00b7\s*\d+\s*(books)?\s*(\(WEB\)|\(Douay-Rheims\))?\s*$/, function (m, b, v) { return v ? " " + v : ""; });
            return '<button type="button" class="lab-fc-shelf-card" data-r63-shelf-placeholder data-act="fc-coll" data-v="shelf:' +
              r[0] + '" data-fc-shelf="' + r[0] + '" aria-pressed="' +
              (state.fcColl === "shelf:" + r[0]) + '">' +
              (SHELF_COVER[r[0]] ? '<img class="lab-shelf-cover" src="' + SHELF_COVER[r[0]][0] + '" alt="' + esc(SHELF_COVER[r[0]][1]) + '" loading="lazy" decoding="async">'
                : (SHELF_COVER_TP[r[0]]!=null && TEXT_PHOTOS[SHELF_COVER_TP[r[0]]] ? tpImg(TEXT_PHOTOS[SHELF_COVER_TP[r[0]]]) : '<span class="lab-motif-plate">No photograph — text only</span>')) +
              '<b>' + esc(shelfLabel) + "</b><span>" +
              (cc.items===1 ? "1 " + (r[0].indexOf("bible-") === 0 || r[0].indexOf("canon-") === 0 ? "book" : "text")
                : fcPlural(cc.items, r[0].indexOf("bible-") === 0 || r[0].indexOf("canon-") === 0 ? "book" : "text", r[0].indexOf("bible-") === 0 || r[0].indexOf("canon-") === 0 ? "books" : "texts")) + " \u00b7 " +
              cc.eng.toLocaleString("en-GB") + " English lines" +
              (gaps ? '</span><span class="lab-gap-badge">' + gaps + " honest gap" + (gaps === 1 ? "" : "s") + " labelled" : "") +
              '</span></button>';
          }).join("") + "</div>";
        };
        var motifBtn = function (id, label) {
          var tp = firstTabletPhoto(id);
          if(!tp){var _te=textPhotoFor(id); if(_te) tp={photo:{image_url:"",caption:_te[4],museum:"",licence:_te[6]},_tp:_te};}
          return '<button type="button" class="lab-fc-shelf-card" data-act="fc-open" data-id="' + id + '">' +
            (tp ? (tp._tp ? tpImg(tp._tp) : '<img class="lab-shelf-cover" src="' + esc(tp.photo.image_url) + '" alt="' + esc(tp.photo.caption) + '" loading="lazy" decoding="async">') : '<span class="lab-motif-plate">No photograph \u2014 text only</span>') +
            '<b>' + label + "</b>" + (tp ? '<span class="lab-motif-credit" data-r62-motif-credit>' + esc(tp.photo.museum || "") + (tp.photo.museum ? " \u00b7 " : "") + esc("Photograph licence: " + (tp.photo.licence || "not recorded") + " (as recorded)") + (/NC|NonCommercial/i.test(tp.photo.licence || "") ? ' <span class="lab-pill lab-tp-nc" data-nc-label="1">Non-commercial (NC)</span>' : "") + "</span>" : '<span data-r61-motifs>Text only \u2014 text licence shown on the opened text</span>') + "<span>Open text \u2192</span></button>";
        };
        var fcWingSel = state.fcWing || "wing-1";
        h += '<section data-fc-shelves>' + (fcWingSel === "wing-1" ?
          '<h3 id="wing-1">1 \u00b7 Mythology &amp; Sacred Epics</h3>' +
          '<img class="lab-wing-cover" src="assets/cover-baal-stele.webp" alt="Baal stele, Louvre AO 15775 — exact Wing 1 stele" loading="lazy" decoding="async">' +
          '<p class="lab-wing-cover-cap">Baal stele, Louvre AO 15775. Jastrow, public domain photograph via Wikimedia Commons (as recorded).</p>' +
          '<details class="lab-details"><summary>How counted — ' + fcWingCounts()[1].toLocaleString("en-GB") + ' texts</summary><p class="lab-small">' + fcWingCounts()[1].toLocaleString("en-GB") + ' texts by tradition. Every card carries one status \u2014 Full, Partial, Provisional, Retelling or Catalogue gap \u2014 with its English line count, the same on the card and in the opened text; gaps never hidden. The tradition shelves sum to ' + fcWingCounts()[1].toLocaleString("en-GB") + ': every Wing 1 text sits on exactly one tradition shelf.</p></details>' +
          '<div class="lab-chart" role="img" aria-label="Texts by wing, logarithmic scale: Mythology 347, Biblical and Religious 709, Archive 9797 of 10853"><b>Texts by wing</b><span class="lab-chart-scale">Bar length: logarithmic scale, so every wing stays visible — counts are exact.</span>'+[["Mythology",347],["Biblical & Religious",709],["Archive",9797]].map(function(r){return '<div class="lab-chart-row"><span>'+r[0]+'</span><span class="lab-chart-bar" style="width:'+(Math.log10(r[1])/Math.log10(9797)*100).toFixed(1)+'%"></span><b>'+r[1].toLocaleString("en-GB")+'</b></div>'}).join("")+'</div>' + shelfCards([["myth-greek","Greek"],["myth-roman","Roman"],["myth-norse","Norse, Irish, Finnish & Old English"],
            ["myth-egyptian","Egyptian"],["myth-mesopotamian","Mesopotamian"],["myth-hindu","Hindu"],
            ["myth-celtic","Celtic & Arthurian"],["myth-chinese","Chinese"],["myth-japanese","Japanese"],
            ["myth-aztec","Aztec"],["myth-maya","Maya"]]) +
          '<p class="lab-small lab-shelf-credits">Shelf covers are exact objects, credited here: Greek François Vase drawing (public domain via Wikimedia Commons); Norse Poetic Edda Codex Regius opening (public domain via Wikimedia Commons); Roman Augustus of Prima Porta, Vatican Museums (Till Niermann, public domain via Wikimedia Commons); Egyptian Rosetta Stone (Hillewaert, CC BY-SA 4.0 via Wikimedia Commons); Mesopotamian Standard of Ur (BabelStone, CC BY-SA 3.0 via Wikimedia Commons); Hindu Shiva as Lord of Dance, Metropolitan Museum 1987.80.1 (CC0 Open Access); Celtic Book of Kells Chi Rho folio 34r, Trinity College Dublin (public domain via Wikimedia Commons); Chinese inscribed Shang oracle bone, Metropolitan Museum 67.43.16 (CC0 Open Access); Japanese Haniwa warrior head, Metropolitan Museum 1975.268.414 (CC0 Open Access); Aztec Sun Stone, Museo Nacional de Antropología (Gary Todd, CC0 via Wikimedia Commons); Maya Dresden Codex page, SLUB Dresden Mscr.Dresd.R.310 (public domain via Wikimedia Commons). A cover is the exact object named; it is not claimed to be a text inside its shelf. Photograph licences above are as recorded.</p>' + textGalleryHtml(1) : "") + (fcWingSel === "wing-2" ?
          '<h3 id="wing-2">2 \u00b7 Biblical &amp; Religious Texts</h3>' +
          '<img class="lab-wing-cover lab-wing-cover-pano" src="assets/isaiah-scroll.webp" alt="Great Isaiah Scroll, 1QIsa — exact Wing 2 scroll" loading="lazy" decoding="async">' +
          '<p class="lab-wing-cover-cap">Great Isaiah Scroll (1QIsa). Public domain photograph via Wikimedia Commons (as recorded).</p>' +
          
          '<details class="lab-details"><summary>How counted — ' + fcWingCounts()[2].toLocaleString("en-GB") + ' texts</summary><p class="lab-small">Nine complete Bibles book by book: 616 edition-books across nine versions (overlapping translations of largely the same books), plus 76 Apocrypha collection items, 12 Josephus parts, 3 Dead Sea Scrolls texts, 1 King James catalogue gap and 1 Anderson Sinaiticus Matthew = 709 in this wing — edition-books and texts, not 700 distinct works. The 76 Apocrypha collection items include the Mattison Secret Book of James and Letter of Peter to Philip, shelved under both Apocrypha and the Nag Hammadi / religious shelf below \u2014 shelf cards cross-link, the wing count counts each text once. Every version is public domain or dedicated \u2014 tap a version and read it straight through in canonical order. The King James Version is link-only in the United Kingdom (Crown prerogative), explained on its card, never hidden.</p></details>' +
          shelfCards([["bible-web","World English Bible + Deuterocanon \u00b7 81 books"],
            ["bible-asv","American Standard Version 1901 \u00b7 66"],
            ["bible-douay","Douay-Rheims Challoner \u00b7 73"],
            ["bible-ylt","Young's Literal Translation (1898) \u00b7 66"],
            ["bible-darby","Darby Translation (1871/1884) \u00b7 66"],
            ["bible-geneva","Geneva Bible 1599 \u00b7 66"],
            ["bible-bsb","Berean Standard Bible \u00b7 66"],
            ["bible-rv","English Revised Version + Apocrypha \u00b7 80"],
            ["bible-lxx","Brenton's Septuagint 1851 \u00b7 52"]]) + '<details class="lab-details lab-covers-details"><summary>More covers &amp; credits</summary>' +
          '<img class="lab-wing-cover" src="assets/cover-codex-sinaiticus.webp" alt="Codex Sinaiticus page (British Library Add MS 43725) — exact codex containing apocryphal books" loading="lazy" decoding="async">' +
          '<p class="lab-wing-cover-cap">Codex Sinaiticus, British Library Add MS 43725 — the exact codex containing apocryphal books. Public domain (as recorded).</p></details>' + 
          '<h3>Canon views \u2014 one version each, in book order</h3>' +
          shelfCards([["canon-protestant","Protestant canon \u00b7 66 books (WEB)"],
            ["canon-catholic","Catholic canon \u00b7 73 books (Douay-Rheims)"],
            ["canon-orthodox","Orthodox canon \u00b7 81 books (WEB)"]]) +
          '<h3>Apocrypha &amp; pseudepigrapha \u2014 full read-throughs</h3>' +
          '<p class="lab-small">Deuterocanon in full, Charles 1913 Pseudepigrapha work by work (Jubilees, 1 and 2 Enoch, Testaments, Sibylline Oracles, 2 and 3 Baruch, 4 Ezra, Ahikar and the rest), and M. R. James, The Apocryphal New Testament 1924, complete. Scan-OCR texts are labelled as such.</p>' +
          shelfCards([["apocrypha","Apocrypha & pseudepigrapha"],["wing2-religious","Qur'an, Avesta, Apostolic Fathers & Nag Hammadi"]]) +
          textGalleryHtml(2) + '<h3>Shared motifs \u2014 ancient Near Eastern parallels, cross-wing</h3>' +
          "" +
          '<details class="lab-details"><summary>How to read these parallels — the Flood</summary><p class="lab-small"><strong>The Flood (ancient Near Eastern traditions):</strong> Sumerian Eridu Genesis \u2192 Atrahasis \u2192 Gilgamesh Tablet XI \u2192 Genesis \u2192 1 Enoch. Parallel flood traditions — scholars debate direct vs indirect transmission, and the arrows show the order to read them in, not proof of borrowing. Greek (Deucalion, in Apollodorus) and Hindu (Manu and the fish, in the Mahabharata) flood parallels are bundled in Wing 1 and cross-linked from their tradition shelves; the arrows here show reading order, not proof of borrowing. Gaps inside each text are shown as gaps (1 Enoch opens at part 1 of 3; Next walks the parts).</p></details>' +
          '<div class="lab-fc-shelf-grid">' +
          motifBtn("eridu_genesis","Eridu Genesis \u2014 Sumerian flood") +
          motifBtn("atrahasis","Atrahasis \u2014 Babylonian flood") +
          motifBtn("gilgamesh_thompson","Gilgamesh \u2014 Tablets I\u2013XII") +
          motifBtn("bible-gen","Genesis \u2014 World English Bible") +
          motifBtn("apoc-charles-1-enoch-part1","1 Enoch \u2014 Charles 1913 (part 1 of 3; Next walks the parts)") +
          motifBtn("myth-greek-apollodorus","Deucalion \u2014 Apollodorus, The Library (Greek flood)") +
          motifBtn("asia-mahabharata-vol1-part1","Manu and the fish \u2014 Mahabharata, Volume 1 (Hindu flood)") + "</div>" +
          '<p class="lab-small"><strong>Law-giving:</strong> Hammurabi, Moses and Manu — parallel law traditions, read side by side; no borrowing is claimed.</p>' +
          '<div class="lab-fc-shelf-grid">' +
          motifBtn("law-hammurabi-harper","Code of Hammurabi \u2014 Harper 1904") +
          motifBtn("bible-exo","Exodus \u2014 World English Bible") +
          motifBtn("asia-mahabharata-vol1-part1","Manu \u2014 Mahabharata, Volume 1") + "</div>" +
          '<p class="lab-small"><strong>Mesopotamian creation &amp; the quest for life:</strong> Enuma Elish, Adapa, Etana and the Descent of Inanna — all four are Mesopotamian traditions, not a cross-civilisation set.</p>' +
          '<div class="lab-fc-shelf-grid">' +
          motifBtn("enuma_elish_complete","Enuma Elish \u2014 Tablets I\u2013VII") +
          motifBtn("adapa","Adapa \u2014 the mortal who refused life") +
          motifBtn("etana","Etana \u2014 the flight to heaven") +
          motifBtn("descent_inanna","Descent of Inanna") + "</div>" : "") + (fcWingSel === "wing-3" ?
          '<h3 id="wing-3">3 \u00b7 Historical, Legal &amp; Archival Corpora</h3>' +
          '<img class="lab-wing-cover" src="assets/cover-hammurabi.webp" alt="Code of Hammurabi stele, Louvre — exact Wing 3 stele" loading="lazy" decoding="async">' +
          '<p class="lab-wing-cover-cap">Code of Hammurabi stele, Louvre. Mbzt, CC BY 3.0 via Wikimedia Commons (as recorded).</p>' +
          
          '<details class="lab-details"><summary>How counted — ' + fcWingCounts()[3].toLocaleString("en-GB") + ' texts</summary><p class="lab-small">' + fcWingCounts()[3].toLocaleString("en-GB") + ' texts, mostly archival — 7,142 Kanesh tablets. Tap a sub-shelf to read its texts: cuneiform archives \u00b7 scrolls \u00b7 history &amp; philosophy \u00b7 law (Code of Hammurabi, Harper 1904) \u00b7 undeciphered. Every Wing 3 text sits on exactly one sub-shelf. Mostly archival: 7,142 Kanesh merchant tablets, 2,073 royal inscriptions, 338 Rimanum and 82 ePSD2 tablets and the Cyrus Cylinder, plus the remaining texts (including 21 scout-expansion archive/history items, 29 Dec 2026): 40 classical history and philosophy, 19 Dead Sea Scrolls, 3 Buddhist texts (Dhammapada and Jatakamala), the Code of Hammurabi, 5 undeciphered catalogue entries, and 43 verbatim-patch items (Rosetta, Amarna selections, Ashoka Girnar, Mesha, Siloam, Palermo, Kadesh treaty, Edwin Smith, Orkhon, Oxyrhynchus Logia, Elephantine, Nabataean, Ebers and Bamboo Annals selections, Diamond Sutra, Raphia Decree, and specific catalogue gaps including Merer and Vindolanda). No Norse or Irish texts are counted here \u2014 all 42 sit in Wing 1. The sacred epics (Gilgamesh, Enuma Elish, Baal) are counted in Wing 1, not here. Every text sits in exactly one wing; wing counts above are counted live.</p></details>' +
          shelfCards([["wing3-archives","Cuneiform archives"],["wing3-scrolls","Scrolls"],
            ["wing3-history","History & philosophy"],["wing3-law","Law"],
            ["wing3-undeciphered","Undeciphered \u2014 locked"]]) + textGalleryHtml(3) + '<details class="lab-details lab-covers-details"><summary>More covers &amp; credits</summary>' +
          '<img class="lab-wing-cover" src="assets/cover-enuma-anu-enlil.webp" alt="Cuneiform tablet: Enuma Anu Enlil tablets 26 and 27, Metropolitan Museum 86.11.353" loading="lazy" decoding="async">' +
          '<p class="lab-wing-cover-cap">Enuma Anu Enlil, tablets 26–27 — Metropolitan Museum of Art 86.11.353, CC0 Open Access.</p>' +
          '<img class="lab-wing-cover" src="assets/cover-copper-scroll.webp" alt="Copper Scroll strip 13, Qumran Cave 3, Jordan Museum — exact Dead Sea Scroll" loading="lazy" decoding="async">' +
          '<p class="lab-wing-cover-cap">Copper Scroll strip 13, Qumran Cave 3 (Jordan Museum). Osama Shukir Muhammed Amin, CC BY-SA 4.0 via Wikimedia Commons (as recorded).</p></details>' : "") +
          "</section>";
        if (fcWingSel === "collections") {
        h += '<h3>Browse by collection \u2014 crosses all three wings</h3>' +
          '<p class="lab-small">' + Number(fcGrandCounts().items).toLocaleString('en-GB') + ' reader items across the three wings — reader items, never independent works; distinct compositions not_assessed. Kanesh merchant tablets are in Automated English, labelled on every tablet.</p>' +
          '<details class="lab-details"><summary>How collections cross the wings</summary><p class="lab-small">The cuneiform card includes the 20 Wing 1 sacred epics; the Bible, Mythology and Apocrypha cards belong to Wings 1\u20132.</p></details>';
        h += '<div class="lab-fc-collections" data-fc-collections>' +
          fcGroups().map(function (g) {
            var cc = fcCounts(fcAllItems().filter(function (it) {
              return fcGroupOf(it) === g.id;
            }));
            var ex = { cuneiform: ["assets/enuma-elish-tablet.webp", "Enuma Elish tablet — Wing 1 epic, cross-linked in this collection"],
              dss: ["assets/isaiah-scroll.webp", "Example: the Great Isaiah Scroll"],
              bible: ["assets/nag-hammadi-codex.webp", "Example: a Nag Hammadi codex"],
              egyptian: ["assets/rosetta-stone.webp", "Example: the Rosetta Stone"],
              grecoroman: ["assets/homeric-venetus-a.webp", "Example: the Venetus A Iliad manuscript"],
              asia: ["assets/rigveda-ms.webp", "Example: a Rigveda manuscript"],
              norseirish: ["assets/vindolanda-tablet-291.jpg", "Example: a Vindolanda writing tablet"],
              mythology: ["assets/codex-mendoza.webp", "Example: the Codex Mendoza"],
              apocrypha: ["assets/dead-sea-scrolls_02.webp", "Example: Dead Sea Scrolls fragments"] }[g.id];
            return '<button type="button" class="lab-fc-collection-card" ' +
              'data-act="fc-coll" data-v="' + esc(g.id) + '" data-fc-collection-card="' +
              esc(g.id) + '">' + (ex ? '<span class="lab-fc-coll-photo"><img src="' + ex[0] +
              '" alt="' + esc(ex[1]) + '" loading="lazy" decoding="async"></span>' : "") +
              '<b>' + esc(g.id === "norseirish" ? "Norse, Irish, Finnish & Old English" : g.label) + "</b>" +
              '<span class="lab-fc-famous-go">' + fcPlural(cc.items, "text", "texts") + " · " +
              cc.eng.toLocaleString("en-GB") + " English lines</span>" +
              (ex ? '<span class="lab-coll-cap">' + esc(ex[1]) + "</span>" : "") + "<span>" + esc(g.blurb) +
              "</span></button>";
          }).join("") + "</div>";
        }
      }
      if (showCollections) h += _searchBlock;
      if (state.fcColl.indexOf("shelf:") === 0) {
        var shelfName = state.fcColl.slice(6), shelfCc = fcCounts(list);
        var shelfGaps = list.filter(function (it) { return it.english_kind === "catalogue"; }).length;
        var tokenMix = {};
        list.forEach(function (it) {
          var t = statusTokenOf(it).split(" \u00b7 ")[0];
          tokenMix[t] = (tokenMix[t] || 0) + 1;
        });
        var mixText = Object.keys(tokenMix).sort(function (a, b) { return tokenMix[b] - tokenMix[a]; })
          .map(function (t) { return tokenMix[t].toLocaleString("en-GB") + " " + t; }).join(" \u00b7 ");
        var shelfTitle = { "myth-greek": "Greek mythology",
          "myth-roman": "Roman mythology",
          "myth-norse": "Norse, Irish, Finnish & Old English", "myth-egyptian": "Egyptian mythology",
          "myth-mesopotamian": "Mesopotamian mythology", "myth-hindu": "Hindu texts",
          "myth-celtic": "Celtic & Arthurian", "myth-chinese": "Chinese texts",
          "myth-japanese": "Japanese texts", "myth-aztec": "Aztec texts", "myth-maya": "Maya texts",
          "mythology": "Mythology", "apocrypha": "Apocrypha & pseudepigrapha",
          "wing2-religious": "Qur'an, Avesta, Apostolic Fathers & Nag Hammadi",
          "bible-web": "World English Bible + Deuterocanon", "bible-asv": "American Standard Version 1901",
          "bible-douay": "Douay-Rheims Challoner", "bible-ylt": "Young's Literal Translation (1898)",
          "bible-darby": "Darby Translation (1871/1884)", "bible-geneva": "Geneva Bible 1599",
          "bible-bsb": "Berean Standard Bible", "bible-rv": "English Revised Version + Apocrypha",
          "bible-lxx": "Brenton's Septuagint 1851",
          "canon-protestant": "Protestant canon (WEB)", "canon-catholic": "Catholic canon (Douay-Rheims)",
          "canon-orthodox": "Orthodox canon (WEB)",
          "undeciphered-locked": "Undeciphered \u2014 locked",
          "wing3-archives": "Cuneiform archives",
          "wing3-scrolls": "Scrolls", "wing3-history": "History & philosophy",
          "wing3-law": "Law", "wing3-undeciphered": "Undeciphered \u2014 locked" }[shelfName] ||
          shelfName.replace(/-/g, " ").replace(/\b\w/g, function (c) { return c.toUpperCase(); });
        var shelfBreak = "";
        if (shelfName === "apocrypha") {
          var _b = list.filter(function (it) { return it.coll === "bible"; }).length;
          var _a = list.filter(function (it) { return it.coll === "apocrypha"; }).length;
          var _d = list.filter(function (it) { return it.coll === "dss"; }).length;
          shelfBreak = " " + _b + " deuterocanon edition-books (3 versions) + " + _a +
            " Charles/James &amp; related + " + _d + " Dead Sea Scrolls texts. Wing 2's 70 counts the whole Apocrypha collection incl. Qur'an/Avesta on the next shelf.";
        }
        h += '<div class="lab-banner" data-fc-shelf-banner data-r61-clear-shelf data-r62-shelf-chrome><p><strong>' +
          esc(shelfTitle) + " \u2014</strong> " +
          fcPlural(shelfCc.items, "text", "texts") + " \u00b7 " +
          shelfCc.eng.toLocaleString("en-GB") + " English lines.</p>" +
          '<button type="button" class="lab-chip" data-act="fc-coll" data-v="all" aria-label="Clear shelf filter">Clear shelf \u00d7</button>' +
          '<details class="lab-details"><summary>How this shelf is counted</summary><p class="lab-small">' +
          esc(mixText) + (shelfGaps ? " \u00b7 catalogue gaps sit at the end of the list, labelled \u2014 not read-throughs" : "") + "." +
          shelfBreak + " Tap a text to read it; Previous/Next walks the shelf in order.</p></details></div>";
      }
      if (showCollections) {
        h += '<p class="lab-small lab-fc-home-hint">Tap a shelf to read its texts. Search above reaches all texts across the three wings.</p>';
      } else {
      var _chromeCollapsed = !!state.fcQuery.trim() || state.fcColl.indexOf("shelf:") === 0;
      h += (_chromeCollapsed ? '<details class="lab-details lab-fc-filters" data-fc-filters-compact><summary style="min-height:44px">Filters — ' + (state.fcColl.indexOf("shelf:")===0 ? esc(shelfTitle || "Shelf") + " shelf" : "All collections") + " · Start-here first</summary>" : "") +
        '<div class="lab-row"><span class="lab-small">Coverage:</span><button type="button" class="lab-chip" data-act="fc-engonly" aria-pressed="' + state.fcEnglishOnly + '">English only</button></div>' +
        '<div class="lab-fc-chiprow" data-r62-shelf-name role="group" aria-label="Filter by collection">' +
        (state.fcColl.indexOf("shelf:") === 0
          ? '<button type="button" class="lab-chip" data-act="fc-coll" data-v="' + esc(state.fcColl) + '" aria-pressed="true">' + esc(shelfTitle || "Shelf") + ' shelf</button>' : "") +
        [["all", "All"]].concat(fcGroups().map(function (g) {
          var _short = { norseirish: "Norse, Irish, Finnish & Old English" };
          return [g.id, _short[g.id] || g.short || g.label];
        })).map(function (f) {
          return '<button type="button" class="lab-chip" data-act="fc-coll" data-v="' +
            esc(f[0]) + '" aria-pressed="' + (state.fcColl === f[0]) + '">' +
            esc(f[1]) + "</button>";
        }).join("") + '</div>' +
        '<label class="lab-field"><span>Order texts</span><select class="lab-select" data-change="fc-sort" aria-label="Order texts">' +
        [["literary", "Start-here first"], ["kanesh", "Cuneiform first"], ["english", "Most English lines"], ["az", "Name A\u2013Z"]].map(function (o) {
          return '<option value="' + o[0] + '"' + (state.fcSort === o[0] ? " selected" : "") + ">" + o[1] + "</option>";
        }).join("") + "</select></label>" +
        '<details class="lab-details" data-r61-badges-collapse><summary>What do the badges mean?</summary><p class="lab-small" data-r60-badge-legend>Full = complete English here; Partial = gaps shown, or a partial edition with every bundled line translated (the edition itself is partial — all bundled lines shown); Provisional = AI-assisted, not a scholarly edition; Automated = computer translation; Retelling = not a direct translation; Catalogue entry = listed, not readable here; Undeciphered = locked, no translation exists.</p></details>' +
        (_chromeCollapsed ? "</details>" : "") +
        (function () {
          var kaneshN = list.filter(function (it) { return it.coll === "kanesh"; }).length;
          var reason = (list.length > 100 && kaneshN >= list.length * 0.9)
            ? " \u2014 Kanesh merchant tablets, Old Assyrian (c. 1950\u20131850 BCE) \u00b7 Automated English labelled on every tablet. Search a P-number (e.g. P361249) to narrow." : "";
          if (state.fcColl.indexOf("shelf:") === 0 && !state.fcQuery.trim()) return "";
          return '<p class="lab-small" data-fc-count>' + fcPlural(list.length, "matching text", "matching texts") + reason + " \u00b7 Showing " +
            (list.length ? (state.fcPage * FC_CHUNK + 1) + "\u2013" + (state.fcPage * FC_CHUNK + shownList.length) : "0") +
            " \u00b7 page " + (state.fcPage + 1) + " of " + fcPages + (fcPages > 10 ? " \u00b7 30 per page" : "") +
            (state.fcQuery.trim() && famous.length ? " \u00b7 " + famous.length + " start-here text" +
              (famous.length === 1 ? "" : "s") + " also match" : "") + ".</p>" +
            "";
        })();
      state.fcSharedProv = shownList.length > 1 && shownList.every(function (it) { return it.prov && it.prov === shownList[0].prov; });
      if (showFamous) h += fcFamousHtml();
      h += '<div class="lab-fc-list" style="--fc-size:' + state.fcFont + 'px">' +
        shownList.map(function (it) {
          var firstEn = it.stub ? null
            : it.lines.filter(function (l) { return l[2]; })[0];
          var firstGloss = !firstEn && !it.stub &&
            it.lines.filter(function (l) { return l[3]; })[0];
          var exactPhoto = !!firstTabletPhoto(it.id) || !!(it.photo_url && it.photo_licence_url &&
            (it.cdli_p_number || it.accession) &&
            (it.commercial_safe === 1 || it.commercial_safe === "1"));
          if (!exactPhoto) {
            /* Round 46: unphotographed texts are compact 56px rows —
               never a wall of identical placeholder boxes. */
            return '<button type="button" class="lab-compact-row' +
              (it.id === state.fcHighlight ? " lab-fc-highlight" : "") +
              '" data-act="fc-open" data-id="' + esc(it.id) + '">' +
              '<span class="lab-compact-main"><b>' + fcPartBadge(it) + (it.coll === "kanesh" && it.p ? esc(it.p) + " \u00b7 " + esc(fcDes(it)) : (it.coll === "kanesh" && fcDes(it).indexOf("Kanesh") < 0 ? "Kanesh tablet — " : "") + esc(fcDes(it)) + (it.p && fcDes(it).indexOf(it.p) < 0 ? " · " + esc(it.p) : "")) + "</b>" +
              (fcCompactMeta(it, firstEn) ? '<span class="lab-compact-meta">' + esc(fcCompactMeta(it, firstEn)) + (state.fcQuery.trim() && it._tier === 4 ? " \u00b7 matched in loaded English" : "") + "</span>" : "") +
              '<span class="lab-compact-meta" data-text-licence>' + esc(textLicenceLabel(it)) + "</span></span>" +
              '<span class="lab-compact-badge" title="' + esc(fcBadge(it)) + '"><span>' + esc(fcShortBadge(it).split(" \u00b7 ")[0]) + "</span><span>" + esc(fcShortBadge(it).split(" \u00b7 ").slice(1).join(" \u00b7 ")) + "</span></span>" +
              '<span class="lab-compact-chev" aria-hidden="true">\u203a</span></button>';
          }
          return '<button type="button" class="lab-fc-card' +
            (it.id === state.fcHighlight ? " lab-fc-highlight" : "") +
            '" data-act="fc-open" ' +
            'data-id="' + esc(it.id) + '">' + tabletPlateHtml(it) +
            '<span class="lab-fc-card-main"><span class="lab-fc-card-t"><b>' +
            fcPartBadge(it) + esc(fcDes(it)) + "</b>" + (it.p && fcDes(it).indexOf(it.p) < 0 ? " \u00b7 " + esc(it.p) : "") + "</span>" +
            '<span class="lab-fc-card-m">' +
            esc(fcMetaLine(it)) + "</span>" +
            '<span class="lab-fc-card-m">' + esc([fcShortColl(it.coll), it.prov, textLicenceLabel(it)].filter(Boolean).join(" \u00b7 ")) + "</span>" +
            '<span class="lab-fc-card-b">' + esc(fcBadge(it)) + "</span>" +
            translitLinkOnlyBadgeHtml(it) +
            (firstEn ? '<span class="lab-fc-card-en">' + esc(firstEn[2]) + "</span>"
              : firstGloss ? '<span class="lab-fc-card-en"><span class="lab-fc-tag">' +
                  "word meanings</span> " + esc(firstGloss[3]) + "</span>" : "") +
            "</span></button>";
        }).join("") + "</div>";
      if (!list.length && !(showFamous && famous.length))
        h += '<div class="lab-banner" role="status"><p><strong>Nothing matches that search in the reader yet.</strong> Try a shorter word, or clear the search to see every text again.</p><button type="button" class="lab-btn" style="min-height:48px" data-act="fc-reset-search">Clear search &amp; filters</button></div>';
      if (fcPages > 1)
        h += '<div class="lab-row lab-fc-pager">' +
          '<button type="button" class="lab-btn" data-act="fc-first-page"' +
          (state.fcPage <= 0 ? " disabled" : "") + ">First</button>" +
          '<button type="button" class="lab-btn" data-act="fc-prev-page"' +
          (state.fcPage <= 0 ? " disabled" : "") + ">\u2190 Previous</button>" +
          '<label class="lab-small">Page <select class="lab-select" data-change="fc-page-jump" aria-label="Jump to page">' +
          Array.from({ length: fcPages }, function (_, pi) {
            return '<option value="' + pi + '"' + (pi === state.fcPage ? " selected" : "") + ">" + (pi + 1) + "</option>";
          }).join("") + "</select> of " + fcPages + " \u00b7 " +
          fcPlural(list.length, "text", "texts") + "</label>" +
          '<button type="button" class="lab-btn" data-act="fc-more"' +
          (state.fcPage >= fcPages - 1 ? " disabled" : "") + ">Next \u2192</button>" +
          '<button type="button" class="lab-btn" data-act="fc-last-page" data-v="' + (fcPages - 1) + '"' +
          (state.fcPage >= fcPages - 1 ? " disabled" : "") + ">Last</button></div>";
      }
      /* Totals, order, text size, legend and the licence appendix live
         collapsed at the bottom, never as a wall above the tablets. */
      h += '<details class="lab-details" data-details="fc-about-list">' +
        "<summary>About these texts \u2014 totals, order, text size, licences</summary>" +
        fcTotalsHtml(total) + fcMetaCoverageHtml() + fcLegendHtml() +
        '<div class="lab-fc-controls">' +
        '<span class="lab-small">Text size</span>' + fcFontHtml() + "</div>" +
        '<details class="lab-details" data-details="fc-licences"><summary>Licence register &amp; verbatim captures</summary>' + fcRegisterHtml() + "</details>" +
        fcTitlesHtml() + "</details>";
      return h + "</section>";
    }
    function photoControls(r) {
      var meds = media(r), h = "";
      if (meds.length > 1) {
        h += '<div class="lab-row" role="group" aria-label="Choose photograph">' + meds.map(function (m, i) {
          return '<button type="button" class="lab-chip" data-act="media" data-i="' + i +
            '" aria-pressed="' + (state.mediaIdx === i) + '">Photo ' + (i + 1) + " of " + meds.length + "</button>";
        }).join("") + "</div>";
      }
      if (meds.some(function (m) { return m.hires_url; })) {
        h += '<button type="button" class="lab-btn" data-act="hires" aria-pressed="' + state.useHires + '">' +
          (state.useHires ? "Showing high-resolution photo" : "Use high-resolution photo") + "</button>";
      }
      var m = meds[Math.min(state.mediaIdx, Math.max(0, meds.length - 1))];
      if (m && (m.caption || m.credit_line)) {
        h += '<p class="lab-small lab-caption">' + esc(m.caption || "") +
          (m.credit_line ? " <span>Credit: " + esc(m.credit_line) + "</span>" : "") +
          (m.source_url ? ' <a class="lab-link" href="' + esc(m.source_url) +
            '" target="_blank" rel="noopener">Photo source</a>' : "") + "</p>";
      }
      return h;
    }
    function activeLineHtml(lines) {
      if (!lines.length) return "";
      var i = Math.min(lines.length - 1, Math.max(0, state.activeLine)), l = lines[i];
      var h = '<div class="lab-layer lab-line-detail" data-lab-linedetail><h3>Line ' +
        esc(l.line_ref || (i + 1)) + " of " + lines.length + "</h3>";
      if (!state.plain && l.transcription) h += '<div class="lab-kv"><b>Signs as copied by editors (transcription):</b> ' + esc(l.transcription) + "</div>";
      if (!state.plain && l.transliteration) h += '<div class="lab-kv"><b>Sound / reading (transliteration):</b> ' + esc(l.transliteration) + "</div>";
      if (state.plain && (l.transcription || l.transliteration)) h += '<div class="lab-kv">Transliteration is hidden in Plain English — switch to English + transliteration above to see it.</div>';
      if (l.english) h += '<div class="lab-kv"><b>English:</b> ' + esc(l.english) + "</div>";
      h += '<div class="lab-kv"><b>Condition:</b> ' + esc(plainLabel(l.status)) +
        (l.confidence ? " · <b>Confidence:</b> " + esc(plainLabel(l.confidence)) : "") + "</div>";
      if (!state.plain && (l.alternatives || []).length) h += '<div class="lab-kv"><b>Alternative readings:</b> ' +
        esc(l.alternatives.join("; ")) + "</div>";
      if (l.source) h += '<div class="lab-kv"><b>Edition source:</b> ' + esc(l.source) + "</div>";
      h += '<div class="lab-row"><button type="button" class="lab-btn" style="min-height:44px" data-act="jump-plate">Jump to plate — line ' +
        esc(l.line_ref || (i + 1)) + '</button></div>' +
        '<div class="lab-row"><button type="button" class="lab-btn" data-act="line-prev"' +
        (i === 0 ? " disabled" : "") + '>← Previous line</button>' +
        '<button type="button" class="lab-btn" data-act="line-next"' +
        (i >= lines.length - 1 ? " disabled" : "") + ">Next line →</button></div></div>";
      return h;
    }
    function readHtml() {
      if (state.fcMode) return fcHtml();
      var r = rec(), t = tm(r) || {}, undec = isUndec(r), lines = linesOf(state.specimenId);
      var _picker = specimenSelect("specimen", state.specimenId, specimenIds);
      var h = "<h2 data-r60-lab-content-first>" + esc(r.title || "") + "</h2>"; /* Round 60: title, plate and reading first; chooser/filters/prev-next below */
      /* Plate first (above the fold at 390px once the drawer is shut);
         view controls stay collapsed under it. */
      var _plateSync = '<p class="lab-small" data-lab-plate-sync>' +
        (lines.length && !undec
          ? "Plate sync: line " + esc((lines[Math.min(lines.length - 1, Math.max(0, state.activeLine))] || {}).line_ref ||
              (Math.min(lines.length - 1, Math.max(0, state.activeLine)) + 1)) + " of " + lines.length +
            " in reading order" + (state.plateSyncNote ? " \u00b7 " + esc(state.plateSyncNote) : "") +
            ". The outline is reading-order only, never traced around signs."
          : undec ? "Plate sync locked with the script: sign shapes only, no reading or translation."
          : "No line-by-line reading in the Atlas for this record, so no line outline is shown.") + "</p>";
      var _controls = '<details class="lab-details" data-details="read-photo-controls">' +
        '<summary style="min-height:44px">Photograph &amp; view controls</summary>' + _plateSync +
        photoControls(r) +
        '<div class="lab-row"><button type="button" class="lab-btn" style="min-height:44px" data-act="boxes" aria-pressed="' +
        (state.boxes === "active") + '">Highlight line: ' +
        (state.boxes === "active" ? "on" : "off") + "</button></div>" +
        viewControls() + "</details>";
      h += '<div data-lab-plate>' + stageHtml({ read: true }) + "</div>";
      var _mid = "";
      _mid += pills(r) + '<p class="lab-sub">' + esc([t.script_system, t.language, t.medium].filter(Boolean).join(" · ")) + "</p>";
      if (!undec && isCuneiform(r)) _mid += fcEntryHtml();
      _mid += '<div class="lab-row">' +
        '<button type="button" class="lab-btn" data-act="goto-transcribe">Transcribe this</button>' +
        '<button type="button" class="lab-btn" data-act="dossier" data-id="' + esc(state.specimenId) + '">Full record</button></div>';
      if (!undec) h += activeLineHtml(lines);
      var sheets = [["translation", "Translation"], ["words", "Word by word"],
        ["signs", "Sign by sign"], ["notes", "Notes & Sources"]];
      h += '<div class="lab-sheet-tabs" role="group" aria-label="Reading sheet">' + sheets.map(function (s) {
        return '<button type="button" class="lab-chip" data-act="sheet" data-v="' + s[0] +
          '" aria-pressed="' + (state.readSheet === s[0]) + '">' + s[1] + "</button>";
      }).join("") + "</div>";
      if (state.readSheet === "translation") {
        if (undec) {
          h += '<div class="lab-banner lab-lock"><b>Undeciphered Script — No Quoted translation excerpt Exists.</b>' +
            '<p>Nobody can read this yet, so there is no honest translation to show. Look at the signs themselves, or investigate it properly.</p></details>' +
            '<button type="button" class="lab-btn" data-act="investigate" data-id="' + esc(state.specimenId) + '">Investigate in Decipher</button></div>';
        } else if (lines.length) {
          h += lines.map(function (l, i) {
            return '<button type="button" class="lab-line-btn" data-act="line" data-i="' + i +
              '" aria-pressed="' + (state.activeLine === i) + '"><span class="lab-line-ref">' +
              esc(l.line_ref || ("Line " + (i + 1))) + "</span><span>" +
              esc(l.english || "No English for this line in the Atlas.") + "</span></button>";
          }).join("");
        } else if (t.verified_translation) {
          h += '<div class="lab-layer"><p>' + esc(t.verified_translation) + "</p></div>";
        } else {
          h += '<div class="lab-layer"><p>No English for this record in the Atlas yet. That is a gap to work on, not a dead end — the tablet can be transcribed in the worksheet.</p>' +
            '<button type="button" class="lab-btn" data-act="goto-transcribe">Start transcribing</button></div>';
        }
      } else if (state.readSheet === "words") {
        if (undec) h += '<div class="lab-banner lab-lock"><b>Locked.</b><p>Word readings do not exist for an undeciphered script. Sign shapes only.</p></div>';
        else if (!lines.length) h += '<p class="lab-small">No line-by-line reading in the Atlas for this record.</p>';
        else h += (state.plain ? '<p class="lab-small">Transliteration is hidden in Plain English — switch to English + transliteration above to see it.</p>' : "") + lines.map(function (l, i) {
          var toks = state.plain ? [] : tokensOfLine(l);
          return '<div class="lab-layer"><h3>' + esc(l.line_ref || ("Line " + (i + 1))) + "</h3>" +
            (toks.length ? '<div class="lab-token-row">' + toks.map(function (tok) {
              return '<button type="button" class="lab-token lab-token-btn" style="min-height:44px;min-width:44px" data-act="word" data-i="' + i + '" data-v="' +
                esc(tok) + '" aria-pressed="' + (state.tokenSel === tok) + '">' + esc(tok) + "</button>";
            }).join("") + "</div>" : "") +
            (!state.plain && l.transliteration ? '<p class="lab-small">Sound / reading: ' + esc(l.transliteration) + "</p>" : "") +
            (l.english ? "<p>" + esc(l.english) + "</p>" : "") + "</div>";
        }).join("");
        if (!undec && state.tokenSel && !state.plain) {
          var occ = editionTokens().filter(function (x) { return x.tok === state.tokenSel; });
          h += '<div class="lab-layer" data-lab-worddetail><h3>' + esc(state.tokenSel) + "</h3>" +
            '<p class="lab-small">This exact word piece appears ' + occ.length +
            " time(s) in the published edition lines held in the Atlas. Tap another word to compare. " +
            "Same spelling does not always mean same word — context decides.</p>" +
            '<div class="lab-row"><button type="button" class="lab-btn" style="min-height:44px" data-act="jump-plate">Jump to plate for this word</button></div>' +
            occ.slice(0, 8).map(function (x) {
              return '<div class="lab-kv"><b>' + esc(data.records[x.id] ? data.records[x.id].title : x.id) +
                "</b> · line " + esc(x.ref) + "</div>";
            }).join("") + "</div>";
        }
      } else if (state.readSheet === "signs") {
        if (undec) {
          h += '<div class="lab-layer"><h3>Sign shapes only</h3><p>' + esc(t.script_system || "") +
            '</p><p class="lab-small">The Atlas holds no sign-by-sign list for this script, so none is shown. Marking signs yourself happens in Transcribe; honest counting tools are in Decipher.</p>' +
            '<button type="button" class="lab-btn" data-act="investigate" data-id="' + esc(state.specimenId) + '">Investigate in Decipher</button></div>';
        } else if (!lines.length) h += '<p class="lab-small">No sign-by-sign reading in the Atlas for this record.</p>';
        else h += lines.map(function (l, i) {
          var kind = tokenKindOf(l);
          return '<div class="lab-layer"><h3><button type="button" class="lab-btn" style="min-height:44px" data-act="line" data-i="' + i +
            '" aria-pressed="' + (state.activeLine === i) + '">' + esc(l.line_ref || ("Line " + (i + 1))) +
            " — jump to plate</button></h3>" +
            (!state.plain && l.transcription ? '<p>Original signs, as copied by editors: ' + esc(l.transcription) + "</p>" : "") +
            (!state.plain && l.transliteration ? '<p>Sound / reading: ' + esc(l.transliteration) + "</p>" : "") +
            (state.plain ? '<p class="lab-small">Transliteration is hidden in Plain English — switch to English + transliteration above to see it.</p>' + (l.english ? "<p>" + esc(l.english) + "</p>" : "") : "") +
            '<p class="lab-small">' + (kind === "sign"
              ? "Each separated piece above is one sign as editors copy it."
              : "Editors record this line word by word; separate sign copies are not in the Atlas.") +
            " Condition: " + esc(plainLabel(l.status)) + ".</p></div>";
        }).join("");
      } else {
        h += '<div class="lab-layer"><h3>Notes &amp; sources</h3>' +
          (r.dating ? '<div class="lab-kv"><b>Dating:</b> ' + esc(r.dating) + "</div>" : "") +
          (t.holding_institution ? '<div class="lab-kv"><b>Held by:</b> ' + esc(t.holding_institution) + "</div>" : "") +
          (t.catalogue_id ? '<div class="lab-kv"><b>Museum / catalogue number:</b> ' + esc(t.catalogue_id) + "</div>" : "") +
          '<div class="lab-kv"><b>' + (state.plain ? "Published version" : "Edition") +
          ":</b> " + esc(state.plain
            ? editionOf(r).label.replace(/^Edition: /, "")
                .replace(/^none found after check/, "none found after checking")
                .replace(/^not recorded in Atlas — not checked$/,
                  "not recorded in the Atlas — not checked yet")
            : editionOf(r).label) + "</div>" +
          (media(r).length ? '<div class="lab-kv"><b>Photographs:</b> ' + media(r).length +
            " in the Atlas, each with caption, credit and licence on the photo itself.</div>" : "") +
          (state.plain ? "" : '<div class="lab-kv"><b>Provenance:</b> ' +
            esc(provenanceLabel(provenanceMode(data, state.specimenId))) + "</div>") +
          "<h3>Sources</h3>" + sourceList(r) + "</div>";
      }
      h += _mid + _controls + _picker;
      return h;
    }
    function transcribeHtml() {
      var r = rec(), undec = !state.customStage && isUndec(r), segs = currentSegments();
      var steps = [[1, "Inspect"], [2, "Mark"], [3, "Identify"], [4, "Save"]];
      var h = '<div class="lab-steps" role="group" aria-label="Transcription steps">' + steps.map(function (s) {
        return '<button type="button" class="lab-step" data-lab-step="' + s[0] +
          '" data-act="step" data-v="' + s[0] + '" aria-pressed="' + (state.step === s[0]) + '">' +
          s[0] + ". " + s[1] + "</button>";
      }).join("") + "</div>";
      if (state.customStage) {
        h += '<div class="lab-banner"><b>' + esc(state.customStage.title) + "</b><p>" +
          esc(state.customStage.note) + '</p><button type="button" class="lab-btn" data-act="custom-clear">Back to Atlas tablets</button></div>';
      } else {
        h += specimenSelect("specimen", state.specimenId, specimenIds, true);
      }
      h += "<h2>" + esc(state.customStage ? state.customStage.title : (r.title || "")) + "</h2>";
      if (!state.customStage) h += pills(r);
      h += '<details class="lab-details" data-details="lab-resume" data-lab-resume><summary style="min-height:44px">' +
        (state.resumedDraft ? "Local draft resumed — step " + state.step + " of 4 · " + segs.length + " mark(s) · local draft"
          : "4 steps: Inspect \u2192 Mark \u2192 Identify \u2192 Save · local draft") + "</summary><p>" +
        (state.draftSaveFailed
          ? "Local draft storage failed in this browser (storage unavailable or full) — the draft is kept in this session only. Download a draft file in step 4 to keep it."
          : state.resumedDraft
            ? "Local draft resumed at step " + state.step + " with " + segs.length +
              " mark(s) on this tablet" + (state.draftSavedAt ? " (last saved " + esc(String(state.draftSavedAt).slice(0, 16).replace("T", " ")) + ")" : "") +
              ". Atlas records are unchanged."
            : "Step, tablet and draft marks are stored in this browser for resuming the worksheet. " +
              segs.length + " mark(s) on this tablet so far.") +
        '</p><div class="lab-row"><button type="button" class="lab-btn" style="min-height:44px" data-act="resume-reset">Restart at step 1 (marks kept)</button>' +
        '<button type="button" class="lab-btn" style="min-height:44px" data-act="save">Store local draft</button></div></details>';
      if (state.step === 1) {
        h += '<p class="lab-sub">Step 1 — Inspect. Look closely first: zoom, turn and light the tablet until the marks stand out.</p>';
        h += stageHtml({ custom: true });
        h += viewControls();
        if (!state.customStage) h += photoControls(r);
        h += '<button type="button" class="lab-btn lab-primary" data-act="step" data-v="2">Next: mark signs</button>';
      } else if (state.step === 2) {
        h += '<p class="lab-sub">Step 2 — Mark. Tap the tablet to drop a numbered pin on a sign or line, or drag to draw a box. Only the selected box is outlined, so the tablet stays readable. Switch to Move to drag the photograph around when zoomed — marks stay fixed to the signs.</p>' +
          '<div class="lab-row" role="group" aria-label="Mark or move">' +
          '<button type="button" class="lab-chip" data-act="mark-mode" data-v="mark" aria-pressed="' + (state.markMode === "mark") + '">Mark signs</button>' +
          '<button type="button" class="lab-chip" data-act="mark-mode" data-v="move" aria-pressed="' + (state.markMode === "move") + '">Move photograph</button></div>';
        h += stageHtml({ mark: true, custom: true });
        h += viewControls();
        h += '<p class="lab-small" data-lab-segcount>' + segs.length + " marked</p>" +
          '<div class="lab-row"><button type="button" class="lab-btn" data-act="seg-undo"' +
          (segs.length ? "" : " disabled") + '>Undo last mark</button>' +
          '<button type="button" class="lab-btn" data-act="seg-delete"' +
          (state.selectedSeg >= 0 ? "" : " disabled") + ">Delete selected</button></div>" +
          '<div class="lab-row"><button type="button" class="lab-btn" data-act="step" data-v="1">Back: inspect</button>' +
          '<button type="button" class="lab-btn lab-primary" data-act="step" data-v="3">Next: identify</button></div>';
      } else if (state.step === 3) {
        var allowed = undec ? UNDECIPHERED_STATUSES : CHAR_STATUSES;
        var sel = segs[state.selectedSeg];
        h += '<p class="lab-sub">Step 3 — Identify. Say what condition each marked sign is in' +
          (undec ? ". This script is undeciphered, so no reading can be entered — shape and condition only." :
            ", and the proposed reading. Draft readings are working notes, never a checked edition.") + "</p>";
        h += '<div data-lab-plate>' + stageHtml({ mark: true, custom: true }) +
          '<p class="lab-small" data-lab-plate-sync>Plate sync: tap a numbered pin to select that mark here. Pins are draft marks on the photograph, not a scholarly sign list.</p></div>';
        if (!segs.length) {
          h += '<div class="lab-layer"><p>Nothing marked yet.</p>' +
            '<button type="button" class="lab-btn" data-act="step" data-v="2">Go to marking</button></div>';
        } else {
          h += '<div class="lab-token-row">' + segs.map(function (s, i) {
            return '<button type="button" class="lab-chip" data-act="seg-select" data-i="' + i +
              '" aria-pressed="' + (state.selectedSeg === i) + '">Mark ' + (i + 1) + ": " +
              esc(plainLabel(s.status)) + "</button>";
          }).join("") + "</div>";
          if (sel) {
            h += '<div class="lab-layer"><h3>Mark ' + (state.selectedSeg + 1) + "</h3>" +
              '<div class="lab-token-row">' + allowed.map(function (st) {
                return '<button type="button" class="lab-chip" data-act="seg-status" data-v="' + st +
                  '" aria-pressed="' + (sel.status === st) + '">' + esc(plainLabel(st)) +
                  (state.plain ? "" : " (" + esc(st) + ")") + "</button>";
              }).join("") + "</div>";
            if (!undec) {
              h += '<label class="lab-field"><span>Draft reading of this sign (working draft)</span>' +
                '<input type="text" autocomplete="off" spellcheck="false" aria-label="Draft reading of this sign" class="lab-input" data-input="seg-label" value="' + esc(sel.label || "") + '"></label>';
            }
            h += '<label class="lab-field"><span>Sign note</span>' +
              '<input type="text" autocomplete="off" aria-label="Sign note" class="lab-input" data-input="seg-note" value="' + esc(sel.note || "") + '"></label>' +
              '<button type="button" class="lab-btn" data-act="seg-delete">Delete this mark</button></div>';
          }
          h += undec ? '<div class="lab-banner lab-lock"><b>Undeciphered: sign shapes only.</b><p>Token search is locked for undeciphered records; no readings are invented.</p></div>' : tokenSearchHtml();
          var lines = linesOf(state.specimenId);
          if (!state.customStage && lines.length && !undec) {
            h += '<div class="lab-layer"><h3>Compare with the published edition</h3>' +
              lines.map(function (l) {
                return '<div class="lab-line"><span class="lab-line-ref">' + esc(l.line_ref || "") +
                  "</span><div>" + (!state.plain && l.transliteration ? '<div class="lab-line-sound">' + esc(l.transliteration) + "</div>" : "") +
                  (l.english ? "<div>" + esc(l.english) + "</div>" : "") + "</div></div>";
              }).join("") + "</div>";
          } else if (!state.customStage && !undec) {
            h += '<p class="lab-small">No published edition lines in the Atlas to compare against for this record.</p>';
          }
        }
        h += '<div class="lab-row"><button type="button" class="lab-btn" data-act="step" data-v="2">Back: mark</button>' +
          '<button type="button" class="lab-btn lab-primary" data-act="step" data-v="4">Next: draft file</button></div>';
      } else {
        var w = workOf(workKey());
        h += '<p class="lab-sub">Step 4 — Local draft file. Worksheet entries describe the tablet, its signs and the evidence. Drafts are stored in this browser only and do not alter Atlas bundle records.</p>';
        h += '<div class="lab-layer"><h3>Draft transcription worksheet</h3>' +
          (segs.length ? '<ul class="lab-list">' + segs.map(function (s, i) {
            return "<li>Mark " + (i + 1) + " — " + esc(plainLabel(s.status)) +
              (!undec && s.label ? ": " + esc(s.label) : "") +
              (s.note ? " (" + esc(s.note) + ")" : "") + "</li>";
          }).join("") + "</ul>" : '<p class="lab-small">No marks yet.</p>');
        if (!undec) {
          h += '<label class="lab-field"><span>Draft transcription (signs copied from the tablet)</span>' +
            '<textarea autocomplete="off" spellcheck="false" aria-label="Draft transcription, signs copied from the tablet" class="lab-textarea" data-input="work-transcription">' + esc(w.transcription || "") + "</textarea></label>" +
            '<label class="lab-field"><span>Draft reading (sounds)</span>' +
            '<textarea autocomplete="off" spellcheck="false" aria-label="Draft reading, sounds" class="lab-textarea" data-input="work-transliteration">' + esc(w.transliteration || "") + "</textarea></label>" +
            '<label class="lab-field"><span>Draft English rendering (working draft)</span>' +
            '<textarea autocomplete="off" aria-label="Draft English rendering, working draft" class="lab-textarea" data-input="work-translation">' + esc(w.translation || "") + "</textarea></label>";
        }
        h += '<label class="lab-field"><span>Draft notes (tablet and signs)</span>' +
          '<textarea autocomplete="off" aria-label="Draft notes on the tablet and signs" class="lab-textarea" data-input="work-notes">' + esc(w.notes || "") + "</textarea></label></div>";
        h += '<p class="lab-small">Draft entries are stored in this browser as the worksheet changes. A version snapshot freezes a copy for later comparison.</p>' +
          '<div class="lab-row"><button type="button" class="lab-btn" data-act="version-snapshot">Store a version snapshot (' +
          (w.versions || []).length + " so far)</button>" +
          '<label class="lab-btn lab-import">Open a local draft file (JSON)<input type="file" accept=".json,application/json" data-import hidden aria-label="Open a local Atlas Lab draft JSON file"></label></div>' +
          ((w.versions || []).length ? '<ul class="lab-list">' + w.versions.map(function (v, vi) {
            return "<li>Version " + (vi + 1) + " — " + esc(v.at || "") + " · " +
              (v.segments ? v.segments.length : 0) + " marks" +
              ' <button type="button" class="lab-btn" data-act="version-restore" data-i="' + vi + '">Restore</button></li>';
          }).join("") + "</ul>" : "");
        h += '<div class="lab-row"><button type="button" class="lab-btn lab-primary" data-act="save">Store local draft</button>' +
          '<button type="button" class="lab-btn" data-act="export-text">Download plain-text draft</button>' +
          '<button type="button" class="lab-btn" data-act="export-md">Download sign-copy draft (ATF)</button>' +
          '<button type="button" class="lab-btn" data-act="export-json">Download draft data (JSON)</button></div>' +
          '<button type="button" class="lab-btn" data-act="step" data-v="3">Back: identify</button>';
      }
      return h;
    }
    function editionTokens() {
      var out = [];
      Object.keys(data.line_readings || {}).forEach(function (id) { if (isUndec(data.records[id])) return;
        (data.line_readings[id].lines || []).forEach(function (l) {
          tokensOfLine(l).forEach(function (tok) { out.push({ tok: tok, id: id, ref: l.line_ref || "" }); });
        });
      });
      return out;
    }
    function tokenSearchHtml() {
      var q = state.tokenQuery.trim().toLowerCase();
      var all = editionTokens();
      var hits = q ? all.filter(function (x) { return x.tok.toLowerCase().indexOf(q) >= 0; }) : [];
      var shown = hits.slice(0, 20);
      return '<div class="lab-layer"><h3>Look up a sign reading</h3>' +
        '<p class="lab-small">The Atlas holds no sign catalogue (no sign-number list), so there is no fake lookup here. ' +
        "What it does hold is " + all.length + " word pieces from published editions — search those, " +
        'or use the outside sign lists, clearly labelled: <a class="lab-link" href="https://cdli.earth" target="_blank" rel="noopener">CDLI — outside catalogue of cuneiform tablets</a>, ' +
        '<a class="lab-link" href="http://oracc.museum.upenn.edu" target="_blank" rel="noopener">ORACC — outside sign and text lists</a>.</p>' +
        '<label class="lab-field"><span>Search edition word pieces</span>' +
        '<input type="search" autocomplete="off" class="lab-input" data-input="token-query" value="' + esc(state.tokenQuery) +
        '" placeholder="Type part of a reading"></label>' +
        (q ? '<p class="lab-small" data-lab-tokenhits>' + hits.length + " matches" +
          (hits.length > shown.length ? ", showing first " + shown.length : "") + "</p>" +
          '<div class="lab-token-row">' + shown.map(function (x) {
            return '<span class="lab-token-pair"><button type="button" class="lab-chip" data-act="token-use" data-v="' +
              esc(x.tok) + '">Use “' + esc(x.tok) + '” as my reading</button>' +
              '<button type="button" class="lab-chip" data-act="token-open" data-id="' + esc(x.id) + '">See it in ' +
              esc(data.records[x.id] ? data.records[x.id].title : x.id) + " · line " + esc(x.ref) + "</button></span>";
          }).join("") + "</div>" : "") + "</div>";
    }
    function gtdnEnsure() {
      if (state.gtdn || state.gtdnLoading) return;
      state.gtdnLoading = true; state.gtdnError = "";
      fetch("assets/data/atlas-gtdn.json").then(function (r) {
        if (!r.ok) throw new Error("catalogue " + r.status);
        return r.json();
      }).then(function (d) {
        state.gtdn = d; state.gtdnLoading = false; render();
      }).catch(function (e) {
        state.gtdnLoading = false;
        state.gtdnError = "The tablet catalogue could not load (" + (e && e.message ? e.message : "error") + ").";
        render();
      });
    }
    function gtdnRows() { if (!state.gtdn || !state.gtdn.finish) return []; return (state.gtdn.finish.rows || []).concat(state.gtdn.finish.nc_segregated_rows || []); }
    function queueRows() { return gtdnRows().filter(function (r) { return (r.labels || []).indexOf("C") >= 0; }); }
    function metRows() { return gtdnRows().filter(function (r) { return r.source === "Met Open Access"; }); }
    function gtdnCard(r, action) {
      var dims = r.dimensions_mm || {};
      var dimTxt = [dims.height, dims.width, dims.thickness].filter(Boolean).join(" × ");
      var langs = (r.languages || []).filter(Boolean);
      var h = '<article class="lab-rec">';
      if (r.image_url && !/^https?:\/\//.test(r.image_url)) h += '<img loading="lazy" alt="' + esc(r.designation || "Cuneiform tablet") +
        '" src="' + esc(r.image_url) + '"' + inspectAttrs(r, r.designation) + '>';
      else if (r.image_url) h += '<p class="lab-small"><a class="lab-link" style="min-height:44px" href="' + esc(r.image_url) + '" target="_blank" rel="noopener">View photograph at the source \u2192</a> (not fetched into the Atlas)</p>';
      h += "<h3>" + esc(r.designation || r.ebl_key || r.p_number || r.accession || "Tablet") + "</h3>";
      if (isLinkOnlyRow(r)) h += linkOnlyBadgeHtml();
      var plainLab = { A: "Catalogued", B: "Photo available",
        C: "No transcription found in sources checked", D: "Partly transcribed",
        E: "Transcribed", F: "Translated", G: "Undeciphered script",
        H: "Damaged or incomplete", I: "Research required" };
      h += '<div class="lab-pills">' + (r.labels || []).map(function (k) {
        return '<span class="lab-pill">' + esc(state.plain ? (plainLab[k] || k)
          : k + " · " + (GTDN_LABELS[k] || k)) + "</span>";
      }).join("") + "</div>";
      var bits = [];
      if (r.p_number) bits.push("Catalogue " + r.p_number);
      if (r.accession) bits.push("Museum number " + r.accession);
      if (r.museum_no) bits.push("Museum number " + r.museum_no);
      if (r.provenience) bits.push("From " + r.provenience);
      if (r.period) bits.push(r.period);
      if (langs.length) bits.push("Language: " + langs.join(", "));
      if (dimTxt) bits.push(dimTxt + " mm");
      if (bits.length) h += '<div class="lab-meta">' + esc(bits.join(" · ")) + "</div>";
      var det = [];
      function kv(k2, v2) { if (v2) det.push('<div class="lab-kv"><b>' + k2 + ":</b> " + esc(v2) + "</div>"); }
      var copiedMap = { none_found_in_sources_checked: "No transcription found in sources checked",
        partial: "Partly transcribed",
        present_no_fragmentary_markers: "Transcribed — published sign copy held" };
      var photoPlain = /CC0/.test(r.image_status || "")
        ? "Free-to-use photo (CC0), shown from the museum — not copied into the Atlas"
        : "No photo copied into the Atlas — see it on the source record";
      var licencePlain = /CC0/.test(r.licence || "")
        ? "Free to use (CC0)"
        : (r.access_mode === "LINK_ONLY"
          ? "Link only (" + (r.licence || "source licence") + ") — no text or photo copied into the Atlas; read it at the source"
          : "Text may be reused for study with a CDLI mention; photos stay with their owners (see source record)");
      function checkedPlain(x) {
        if (/CDLI official API/.test(x)) return "CDLI catalogue (official API)";
        if (/ORACC/.test(x)) return "ORACC catalogue";
        return plainLabel(x);
      }
      kv("Listed by", r.source);
      kv("Collection", (r.collection || []).join("; "));
      kv("Excavation number", r.excavation_no);
      kv("Type of text", (r.genres || []).join(", "));
      kv("Material", (r.materials || []).join(", "));
      kv("Object type", r.artifact_type);
      kv("Copied yet?", (r.transcription_state && r.transcription_state !== "None")
        ? (state.plain ? (copiedMap[r.transcription_state] || plainLabel(r.transcription_state))
                       : plainLabel(r.transcription_state)) : "");
      kv("Photo", state.plain ? photoPlain : r.image_status);
      kv("Photo permission", (state.plain ? licencePlain : (r.licence || "not recorded")) + " (as recorded)");
      kv("Publications", (r.publications || []).join("; "));
      kv("Sources checked", (r.sources_checked || [])
        .map(function (x) { return state.plain ? checkedPlain(x) : x; }).join("; "));
      kv("Checked", r.checked_at ? String(r.checked_at).slice(0, 10) : "");
      if (r.atf_excerpt) det.push('<div class="lab-kv"><b>Published sign copy (scholars\' ATF format):</b></div>' +
        '<pre class="lab-pre">' + esc(r.atf_excerpt) + "</pre>");
      if ((r.translation_lines_en || []).length) det.push(
        '<div class="lab-kv"><b>Published English lines:</b></div>' +
        r.translation_lines_en.map(function (x) {
          return '<div class="lab-kv">' + esc(typeof x === "string" ? x : (x.english || x.text || "")) + "</div>";
        }).join(""));
      if (det.length) h += '<details class="lab-details" data-details="gtdn-' +
        esc(r.p_number || r.accession || r.designation || "") +
        '"><summary>Full catalogue entry</summary>' +
        det.join("") + "</details>";
      h += '<div class="lab-actions">';
      var perText = safeHttps(r.ebl_url) || safeHttps(r.source_url);
      if (isLinkOnlyRow(r)) {
        h += perText
          ? '<a class="lab-btn" style="min-height:44px" data-link-only-url="1" href="' + esc(perText) +
            '" target="_blank" rel="noopener">Open this exact tablet at eBL (' +
            esc(r.ebl_key || r.designation || "source record") + ', link only)</a>'
          : '<span class="lab-small">No per-text source URL is recorded for this link-only row, so no generic catalogue link is substituted.</span>';
      } else if (perText) {
        h += '<a class="lab-btn" style="min-height:44px" href="' + esc(perText) +
          '" target="_blank" rel="noopener">Open source record</a>';
      } else if (safeHttp(r.source_url)) {
        h += '<a class="lab-btn" style="min-height:44px" href="' + esc(safeHttp(r.source_url)) +
          '" target="_blank" rel="noopener">Open source record (http link as recorded)</a>';
      } else {
        h += '<span class="lab-small">No source-record URL is recorded for this row, so no generic catalogue link is substituted.</span>';
      }
      if (action === "met" && r.image_url) h += '<button type="button" class="lab-btn" data-act="met-transcribe" data-id="' +
        esc(r.internal_id || r.accession || "") + '">Transcribe this photo</button>';
      h += "</div></article>";
      return h;
    }
    function kaneshTokens() {
      var tl = data.tablet_lines || [], toks = [];
      tl.forEach(function (l) {
        String(l.transliteration || "").split(/\s+/).filter(Boolean).forEach(function (t) { toks.push(t); });
      });
      return { lines: tl, toks: toks };
    }
    function frequencyHtml() {
      var sel = data.records[state.scriptSel] || {};
      var h = '<div class="lab-layer"><h3>Sign frequency — counting what repeats</h3>' +
        '<p class="lab-small">Counting repeats (cryptanalysis) in plain words: in real writing some signs repeat far more than others. ' +
        "Counting repeats is a first clue to how a script works — but only if a real sign-by-sign list exists.</p>" +
        '<label class="lab-field"><span>Undeciphered script</span><select class="lab-select" data-change="script-sel">' +
        TRACK_B.map(function (s) {
          return '<option value="' + s[0] + '"' + (state.scriptSel === s[0] ? " selected" : "") + ">" + s[1] + "</option>";
        }).join("") + "</select></label>";
      if (state.freqMode === "empty") {
        h += '<div class="lab-banner lab-lock"><b>No sign list in the Atlas for ' + esc(sel.title || "this script") + ".</b>" +
          "<p>All 16 undeciphered records are locked and the Atlas holds zero counted signs for them, so a frequency chart here would be invented. It is not shown.</p></div>" +
          '<div class="lab-row"><button type="button" class="lab-btn" data-act="freq-demo">Show me on an example we can already read (Kanesh)</button>' +
          '<button type="button" class="lab-btn" data-act="freq-mine">Count marked signs</button></div>';
      } else if (state.freqMode === "demo") {
        var k = kaneshTokens(), freq = {};
        k.toks.forEach(function (t) { freq[t] = (freq[t] || 0) + 1; });
        var top = Object.keys(freq).map(function (t) { return [t, freq[t]]; })
          .sort(function (a, b) { return b[1] - a[1] || a[0].localeCompare(b[0]); }).slice(0, 12);
        var max = top.length ? top[0][1] : 1;
        h += '<p class="lab-small"><b>Example — Kanesh tablets (already deciphered).</b> ' + k.lines.length +
          " published lines, " + k.toks.length + " word pieces counted by splitting each published reading on spaces. " +
          "This shows the method on writing we can read; it says nothing about any undeciphered script.</p>" +
          top.map(function (x) {
            return '<div class="lab-kv"><b>' + esc(x[0]) + ":</b> " + x[1] + "</div>" +
              '<div class="lab-bar"><i style="width:' + Math.round(100 * x[1] / max) + '%"></i></div>';
          }).join("") +
          '<button type="button" class="lab-btn" data-act="freq-empty">Back</button>';
      } else {
        var segs = currentSegments(), byStatus = {}, byLabel = {};
        segs.forEach(function (s) {
          byStatus[s.status] = (byStatus[s.status] || 0) + 1;
          if (s.label) byLabel[s.label] = (byLabel[s.label] || 0) + 1;
        });
        h += '<p class="lab-small"><b>Marked signs on ' +
          esc(state.customStage ? state.customStage.title : (rec().title || "this tablet")) + ":</b> " +
          segs.length + " draft marks counted in this browser.</p>" +
          (segs.length ? "<h4>By condition</h4>" + Object.keys(byStatus).map(function (st) {
            return '<div class="lab-kv"><b>' + esc(plainLabel(st)) + ":</b> " + byStatus[st] + "</div>";
          }).join("") + (Object.keys(byLabel).length
            ? "<h4>By draft reading</h4>" + Object.keys(byLabel).sort(function (a, b) {
                return byLabel[b] - byLabel[a]; }).map(function (lb) {
                return '<div class="lab-kv"><b>' + esc(lb) + ":</b> " + byLabel[lb] + "</div>";
              }).join("")
            : '<p class="lab-small">No draft readings on the marks yet — add them in Transcribe, step 3.</p>')
          : '<p class="lab-small">No marks yet — mark signs in Transcribe first.</p>') +
          '<div class="lab-row"><button type="button" class="lab-btn" data-act="tab" data-v="transcribe">Go to Transcribe</button>' +
          '<button type="button" class="lab-btn" data-act="freq-empty">Back</button></div>';
      }
      return h + "</div>";
    }
    /* Cryptanalytic Zipf + bigram view. Undeciphered scripts stay
       locked: the Atlas holds no counted sign list for them, so no
       rank, pair, reading or translation is invented. The method is
       shown only on material already read (Kanesh) or on the user's
       own labelled marks for a deciphered/custom tablet. */
    function zipfHtml() {
      var sel = data.records[state.scriptSel] || {};
      var h = '<div class="lab-layer" data-lab-zipf><h3>Zipf &amp; bigrams — counting structure, honestly</h3>' +
        '<p class="lab-small">Zipf check: in real writing the commonest pieces repeat far more than rare ones, ' +
        "so rank \u00d7 frequency stays roughly level. Bigrams are the pairs that sit next to each other. " +
        "Both need a real counted list — without one, any chart would be invented.</p>" +
        '<label class="lab-field"><span>Undeciphered script</span><select class="lab-select" style="min-height:44px" data-change="script-sel">' +
        TRACK_B.map(function (s) {
          return '<option value="' + s[0] + '"' + (state.scriptSel === s[0] ? " selected" : "") + ">" + s[1] + "</option>";
        }).join("") + "</select></label>" +
        '<div class="lab-banner lab-lock" data-lab-zipf-lock><b>Locked for ' + esc(sel.title || "this script") +
        ".</b><p>Undeciphered: no counted sign list in the Atlas, zero Zipf ranks, zero bigrams, " +
        "zero readings and zero translation are shown for it. Sign shapes only.</p></div>" +
        '<div class="lab-row" role="group" aria-label="Zipf example source">' +
        '<button type="button" class="lab-chip" style="min-height:44px;min-width:44px" data-act="zipf-source" data-v="kanesh" aria-pressed="' + (state.zipfSource === "kanesh") + '">Example we can read (Kanesh)</button>' +
        '<button type="button" class="lab-chip" style="min-height:44px;min-width:44px" data-act="zipf-source" data-v="mine" aria-pressed="' + (state.zipfSource === "mine") + '">Labelled draft marks</button>' +
        '<button type="button" class="lab-chip" style="min-height:44px;min-width:44px" data-act="zipf-source" data-v="locked" aria-pressed="' + (state.zipfSource === "locked") + '">Locked view</button></div>';
      var seqs = [], sourceNote = "";
      if (state.zipfSource === "kanesh") {
        seqs = (data.tablet_lines || []).map(function (l) {
          return String(l.transliteration || "").split(/\s+/).filter(Boolean);
        }).filter(function (x) { return x.length; });
        sourceNote = "Example — Kanesh tablets (already deciphered): " + seqs.length +
          " published lines. Method only; it says nothing about any undeciphered script.";
      } else if (state.zipfSource === "mine") {
        if (!state.customStage && isUndec(rec())) {
          return h + '<div class="lab-banner lab-lock"><b>The selected tablet is undeciphered, so mark readings are locked.</b>' +
            "<p>Only mark count and condition can be counted; no label, Zipf rank, bigram or translation is derived from it.</p></div></div>";
        }
        var mine = currentSegments().map(function (sg) { return sg.label || ""; }).filter(Boolean);
        if (mine.length) seqs = [mine];
        sourceNote = mine.length + " labelled draft mark(s), in marking order, stored in this browser. " +
          "Draft labels are working notes, never a checked reading.";
      } else {
        return h + '<p class="lab-small">Choose the Kanesh example or the labelled draft marks to see the counting method. The undeciphered script above stays locked either way.</p></div>';
      }
      var freq = {}, total = 0, pairs = {}, pairTotal = 0;
      seqs.forEach(function (seq) {
        seq.forEach(function (tok, i) {
          freq[tok] = (freq[tok] || 0) + 1; total++;
          if (i + 1 < seq.length) { var g = tok + " \u2192 " + seq[i + 1]; pairs[g] = (pairs[g] || 0) + 1; pairTotal++; }
        });
      });
      if (!total) return h + '<p class="lab-small">' + esc(sourceNote) +
        " Nothing labelled to count yet — mark signs and label them in Transcribe, step 3.</p>" +
        '<button type="button" class="lab-btn" style="min-height:44px" data-act="tab" data-v="transcribe">Go to Transcribe</button></div>';
      var ranked = Object.keys(freq).map(function (t) { return [t, freq[t]]; })
        .sort(function (a, b) { return b[1] - a[1] || a[0].localeCompare(b[0]); });
      var hapax = ranked.filter(function (x) { return x[1] === 1; }).length;
      h += '<p class="lab-small">' + esc(sourceNote) + "</p>" +
        '<div class="lab-kv"><b>Counted:</b> ' + total + " pieces · " + ranked.length +
        " different · " + hapax + " seen once · " + pairTotal + " neighbouring pairs.</div>" +
        "<h4>Zipf rank table (top 15)</h4>" +
        ranked.slice(0, 15).map(function (x, i) {
          var rank = i + 1, pct = Math.round(1000 * x[1] / total) / 10;
          return '<div class="lab-kv" data-lab-zipf-row><b>#' + rank + " " + esc(x[0]) + ":</b> " + x[1] +
            " (" + pct + "%) · rank \u00d7 count = " + (rank * x[1]) + "</div>" +
            '<div class="lab-bar"><i style="width:' + Math.round(100 * x[1] / ranked[0][1]) + '%"></i></div>';
        }).join("") +
        '<p class="lab-small">A roughly level rank \u00d7 count is Zipf-like; a tiny or hand-labelled sample can look Zipf-like by chance, so this is a clue, never a decipherment.</p>' +
        "<h4>Commonest bigrams (neighbour pairs)</h4>";
      var topPairs = Object.keys(pairs).map(function (g) { return [g, pairs[g]]; })
        .sort(function (a, b) { return b[1] - a[1] || a[0].localeCompare(b[0]); })
        .filter(function (x) { return x[1] > 1; }).slice(0, 12);
      h += topPairs.length ? topPairs.map(function (x) {
          return '<div class="lab-kv" data-lab-bigram-row><b>' + esc(x[0]) + ":</b> " + x[1] + " times</div>";
        }).join("")
        : '<p class="lab-small">No neighbouring pair repeats in this sample.</p>';
      return h + "</div>";
    }
    function contextHtml() {
      var k = kaneshTokens(), freq = {};
      k.toks.forEach(function (t) { freq[t] = (freq[t] || 0) + 1; });
      var top = Object.keys(freq).sort(function (a, b) { return freq[b] - freq[a]; }).slice(0, 10);
      var tok = state.contextToken || top[0] || "";
      var pos = { start: 0, middle: 0, end: 0 }, before = {}, after = {}, seen = 0;
      k.lines.forEach(function (l) {
        var parts = String(l.transliteration || "").split(/\s+/).filter(Boolean);
        parts.forEach(function (p, i) {
          if (p !== tok) return;
          seen++;
          if (i === 0) pos.start++; else if (i === parts.length - 1) pos.end++; else pos.middle++;
          if (i > 0) before[parts[i - 1]] = (before[parts[i - 1]] || 0) + 1;
          if (i < parts.length - 1) after[parts[i + 1]] = (after[parts[i + 1]] || 0) + 1;
        });
      });
      function neigh(obj) {
        var ks = Object.keys(obj).sort(function (a, b) { return obj[b] - obj[a]; }).slice(0, 5);
        return ks.length ? ks.map(function (x) { return esc(x) + " (" + obj[x] + ")"; }).join(", ") : "none in this sample";
      }
      return '<div class="lab-layer"><h3>Where does a sign sit, and what sits next to it?</h3>' +
        '<p class="lab-small">This neighbour method helped crack Linear B. For undeciphered scripts the Atlas has no sign list to run it on, ' +
        "so here it runs on the Kanesh example, which scholars can already read (" + k.lines.length + " lines, " + k.toks.length +
        " word pieces, split on spaces) — method only, no claim about unread scripts.</p>" +
        '<div class="lab-token-row">' + top.map(function (t) {
          return '<button type="button" class="lab-chip" data-act="context-token" data-v="' + esc(t) +
            '" aria-pressed="' + (tok === t) + '">' + esc(t) + "</button>";
        }).join("") + "</div>" +
        '<div class="lab-kv"><b>' + esc(tok) + "</b> appears " + seen + " times: " +
        pos.start + " at line start, " + pos.middle + " in the middle, " + pos.end + " at line end.</div>" +
        '<div class="lab-kv"><b>Comes after:</b> ' + neigh(before) + "</div>" +
        '<div class="lab-kv"><b>Comes before:</b> ' + neigh(after) + "</div></div>";
    }
    function comparatorHtml() {
      function sel(act, val) {
        return '<select class="lab-select" data-change="' + act + '" aria-label="Choose a record to compare">' +
          comparePool.map(function (id) {
            return '<option value="' + esc(id) + '"' + (id === val ? " selected" : "") + ">" +
              esc(data.records[id].title) + "</option>";
          }).join("") + "</select>";
      }
      var cmp = compareRecords(data, state.compareA, state.compareB);
      var h = '<div class="lab-layer"><h3>Compare two records, honestly</h3>' +
        '<p class="lab-small">This compares whole records — script, language, material, dating — not individual sign shapes. ' +
        "Looking alike never proves contact: independent invention is common.</p>" +
        '<label class="lab-field"><span>First record</span>' + sel("compare-a", state.compareA) + "</label>" +
        '<label class="lab-field"><span>Second record</span>' + sel("compare-b", state.compareB) + "</label>";
      if (cmp) {
        h += '<div class="lab-banner"><b>How they compare: ' + esc(plainLabel(cmp.similarity_class)) + "</b>" +
          (cmp.similarity_class === "DOCUMENTED"
            ? "<p>An audited Atlas link of a transmission kind joins these records.</p>"
            : "<p>No audited transmission link joins these records in the Atlas. Resemblance alone proves nothing.</p>") + "</div>";
        if (cmp.shared.length) h += "<h4>Shared</h4><ul class=\"lab-list\">" +
          cmp.shared.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ul>";
        if (cmp.divergent.length) h += "<h4>Different</h4><ul class=\"lab-list\">" +
          cmp.divergent.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ul>";
      }
      h += "<h4>The five comparison classes</h4><ul class=\"lab-list\">" +
        SIMILARITY_CLASSES.map(function (c) {
          var reachable = c === "VISUAL" || c === "DOCUMENTED";
          return "<li><b>" + esc(plainLabel(c)) + "</b>" +
            (state.plain ? "" : " (" + esc(c) + ")") +
            (reachable ? " — reachable from Atlas records." : " — legend only: not assessed in the Atlas, never assigned here.") + "</li>";
        }).join("") + "</ul></div>";
      return h;
    }
    function notebookHtml() {
      var pool = specimenIds.filter(function (id) {
        var t = tm(data.records[id]);
        return t && t.decipherment_status !== "deciphered";
      });
      if (pool.indexOf(state.notebookId) < 0) state.notebookId = pool[0] || "";
      var notes = researchOf(state.notebookId);
      var total = Object.keys(state.research).reduce(function (n, id) {
        return n + (state.research[id] || []).length;
      }, 0);
      return '<div class="lab-layer"><h3>Hypothesis worksheet</h3>' +
        '<p class="lab-small">Draft hypotheses about the selected record, stored in this browser only. Worksheet entries describe the record and its evidence; they are never presented as history.</p>' +
        '<label class="lab-field"><span>Record</span><select class="lab-select" data-change="notebook-id">' +
        pool.map(function (id) {
          return '<option value="' + esc(id) + '"' + (id === state.notebookId ? " selected" : "") + ">" +
            esc(data.records[id].title) + "</option>";
        }).join("") + "</select></label>" +
        '<label class="lab-field"><span>Hypothesis (draft, unchecked)</span>' +
        '<textarea autocomplete="off" aria-label="Hypothesis, draft and unchecked" class="lab-textarea" data-input="notebook-text" placeholder="For example: possibly a tally of goods">' +
        esc(state.notebookText) + "</textarea></label>" +
        '<label class="lab-field"><span>Evidence for it</span>' +
        '<textarea autocomplete="off" aria-label="Evidence for the hypothesis" class="lab-textarea" data-input="nb-for" placeholder="Observed evidence supporting the hypothesis">' +
        esc(state.nbFor) + "</textarea></label>" +
        '<label class="lab-field"><span>Evidence against it</span>' +
        '<textarea autocomplete="off" aria-label="Evidence against the hypothesis" class="lab-textarea" data-input="nb-against" placeholder="Evidence that does not fit the hypothesis">' +
        esc(state.nbAgainst) + "</textarea></label>" +
        '<label class="lab-field"><span>Test that could confirm or refute it</span>' +
        '<textarea autocomplete="off" aria-label="Test that could confirm or refute the hypothesis" class="lab-textarea" data-input="nb-test" placeholder="For example: the same sequence beside a picture of grain on another tablet">' +
        esc(state.nbTest) + "</textarea></label>" +
        '<label class="lab-field"><span>Confidence level</span>' +
        '<select class="lab-select" data-change="nb-confidence">' +
        [["low", "Low — a first idea"], ["medium", "Medium — some evidence"], ["high", "High — strong evidence, still unproven"]]
          .map(function (o) {
            return '<option value="' + o[0] + '"' + (state.nbConfidence === o[0] ? " selected" : "") + ">" + o[1] + "</option>";
          }).join("") + "</select></label>" +
        '<div class="lab-row"><button type="button" class="lab-btn lab-primary" data-act="notebook-add">Add to worksheet</button>' +
        '<button type="button" class="lab-btn" data-act="notebook-export" ' + (total ? "" : "disabled") +
        ">Download worksheet file (" + total + ")</button></div>" +
        notes.map(function (n, i) {
          return '<div class="lab-note"><span class="lab-amber">Unworking hypothesis — not historical fact</span>' +
            "<p>" + esc(n.title || n.reading || "") + "</p>" +
            (n.evidenceFor ? '<div class="lab-kv"><b>For:</b> ' + esc(n.evidenceFor) + "</div>" : "") +
            (n.evidenceAgainst ? '<div class="lab-kv"><b>Against:</b> ' + esc(n.evidenceAgainst) + "</div>" : "") +
            (n.test ? '<div class="lab-kv"><b>Test:</b> ' + esc(n.test) + "</div>" : "") +
            '<div class="lab-kv"><b>Confidence:</b> ' + esc(plainLabel(n.confidence || "low")) + "</div>" +
            '<button type="button" class="lab-btn" data-act="notebook-delete" data-i="' + i + '">Delete</button></div>';
        }).join("") + "</div>";
    }
    function sequencesHtml() {
      var mine = currentSegments().map(function (sg) { return sg.label || ""; }).filter(Boolean);
      var useMine = state.seqSource === "mine";
      var seqs = [];
      if (useMine) { if (mine.length) seqs = [mine]; }
      else seqs = (data.tablet_lines || []).map(function (l) {
        return String(l.transliteration || "").split(/\s+/).filter(Boolean);
      });
      function ngrams(n) {
        var f = {};
        seqs.forEach(function (seq) {
          for (var i = 0; i + n <= seq.length; i++) {
            var g = seq.slice(i, i + n).join(" ");
            f[g] = (f[g] || 0) + 1;
          }
        });
        return Object.keys(f).filter(function (g) { return f[g] > 1; })
          .sort(function (a, b) { return f[b] - f[a] || a.localeCompare(b); })
          .slice(0, 12).map(function (g) { return [g, f[g]]; });
      }
      var total = seqs.reduce(function (n, x) { return n + x.length; }, 0);
      var h = '<div class="lab-layer"><h3>Repeated sequences — phrases that come back</h3>' +
        '<p class="lab-small">In real writing, names, titles and set phrases repeat. Finding a sequence that ' +
        "comes back again and again is often the first crack in an unread script — it suggests a word or name, " +
        "never proves one.</p>" +
        '<div class="lab-row" role="group" aria-label="Sequence source">' +
        '<button type="button" class="lab-chip" data-act="seq-source" data-v="mine" aria-pressed="' + useMine + '">Marked draft signs</button>' +
        '<button type="button" class="lab-chip" data-act="seq-source" data-v="kanesh" aria-pressed="' + !useMine + '">Try an example (Kanesh, already read)</button></div>';
      if (useMine && mine.length < 2) {
        h += '<p class="lab-small">' + mine.length + " labelled draft mark(s) on this tablet. " +
          "Mark signs in reading order and give each a reading in Transcribe, step 3 — then repeated pairs " +
          "and triples in the draft sequence are counted here.</p>" +
          '<button type="button" class="lab-btn" data-act="tab" data-v="transcribe">Go to Transcribe</button>';
      } else {
        h += '<p class="lab-small">' + (useMine
          ? total + " labelled draft marks, in marking order."
          : "Example — Kanesh tablets (already deciphered): " + seqs.length + " published lines, " + total +
            " word pieces. Method only — it says nothing about any undeciphered script.") + "</p>";
        [[2, "Repeated pairs"], [3, "Repeated triples"]].forEach(function (cfg) {
          var top = ngrams(cfg[0]);
          h += "<h4>" + cfg[1] + "</h4>" + (top.length ? top.map(function (x) {
            return '<div class="lab-kv"><b>' + esc(x[0]) + ":</b> " + x[1] + " times</div>";
          }).join("") : '<p class="lab-small">None repeat in this sample.</p>');
        });
      }
      return h + "</div>";
    }
    function decipherHtml() {
      gtdnEnsure();
      var tools = [["queue", "Tablets to transcribe"], ["scripts", "Undeciphered scripts"],
        ["frequency", "Sign frequency"], ["zipf", "Zipf & bigrams"], ["context", "Neighbours"],
        ["sequences", "Repeated sequences"], ["compare", "Compare"], ["notebook", "Worksheet"]];
      var _decIntro = '<p class="lab-sub">Two honest jobs. First: cuneiform tablets in a script scholars <b>can</b> read, ' +
        "but which nobody has transcribed yet — real work waiting to be done. Second: scripts nobody can read at all, " +
        "including proto-cuneiform, an early form of cuneiform, and Proto-Elamite, a contemporary undeciphered script whose relationship to cuneiform is not established. " +
        "No invented translations, ever.</p>";
      var _decPlate = '<figure class="lab-decipher-plate"><img src="assets/cover-standard-ur.webp" alt="Standard of Ur, front face \u2014 exact Mesopotamian artefact with cuneiform-era imagery" loading="lazy" decoding="async"><figcaption>Standard of Ur (front). BabelStone, CC BY-SA 3.0 via Wikimedia Commons (as recorded). A real, credited object \u2014 undeciphered scripts themselves stay sign-shape only.</figcaption></figure>' +
        '<div class="lab-layer lab-method"><h3>How decipherment actually works</h3><ol class="lab-list">' +
        "<li><b>Catalogue the signs.</b> Mark every sign and build the sign list — how many different signs are there?</li>" +
        "<li><b>Count what repeats.</b> Real writing has common signs and rare ones. A flat count suggests tallies or decoration, not language.</li>" +
        "<li><b>Watch the neighbours.</b> Which signs start lines, which end them, which always sit together?</li>" +
        "<li><b>Find repeated sequences.</b> Names and set phrases come back. A returning sequence is a candidate word.</li>" +
        "<li><b>Form a hypothesis.</b> Write it down with evidence for and against — in the Worksheet, labelled unchecked.</li>" +
        "<li><b>Test it on new material.</b> A reading only counts when it works on tablets it was not built from, " +
        "and other scholars can check it. Until then it stays a hypothesis.</li></ol></div>" +
        "";
      var _decFigure = _decPlate.split('<div class="lab-layer lab-method">')[0];
      var _decMethod = '<div class="lab-layer lab-method">' + _decPlate.split('<div class="lab-layer lab-method">')[1];
      var h = _decIntro +
        '<div class="lab-token-row" data-decipher-tools-first role="group" aria-label="Decipher tools">' + tools.map(function (t) {
          return '<button type="button" class="lab-chip" data-act="tool" data-v="' + t[0] +
            '" aria-pressed="' + (state.decipherTool === t[0]) + '">' + t[1] + "</button>";
        }).join("") + "</div>" + _decFigure;
      if (state.decipherTool === "queue") {
        if (state.gtdnLoading) h += '<p class="lab-small">Loading the tablet catalogue…</p>';
        else if (state.gtdnError) h += '<div class="lab-banner"><p>' + esc(state.gtdnError) + "</p>" +
          '<button type="button" class="lab-btn" data-act="gtdn-retry">Try again</button></div>';
        else if (state.gtdn) {
          var qAll = queueRows(), met = metRows();
          var qq = state.queueQuery.trim().toLowerCase();
          var q = qq ? qAll.filter(function (r) {
            return ([r.designation, r.ebl_key, r.p_number, r.museum_no, r.accession, r.provenience, r.period, r.source, r.licence]
              .filter(Boolean).join(" ") + linkOnlyHay(r)).toLowerCase().indexOf(qq) >= 0;
          }) : qAll;
          h += "<h2>Job 1 — writing we can read, not copied yet</h2>" +
            '<p class="lab-small" data-lab-queuecount>' + q.length +
            " catalogued cuneiform tablets with no transcription found in the sources checked. " +
            "The writing system can be read, so real transcription work is possible. Photographs stay with their owners; open the source record to see each tablet.</p>" +
            '<label class="lab-field"><span>Search these tablets</span>' +
            '<input type="search" autocomplete="off" class="lab-input" data-input="queue-query" value="' + esc(state.queueQuery) +
            '" placeholder="Search tablets…"></label>' +
            '<p class="lab-small" data-lab-queue-shown>' + q.length + " match.</p>" +
            (q.length === 0 ? '<p class="lab-small">Nothing matches that search in this queue.</p>' : "") +
            '<div class="lab-grid">' + q.slice(0, state.queueShown).map(function (r) { return gtdnCard(r); }).join("") + "</div>" +
            (state.queueShown < q.length
              ? '<button type="button" class="lab-btn" data-act="queue-more">Show more (' +
                state.queueShown + " of " + q.length + ")</button>" : "");
          h += "<h2>Met tablets — not yet assessed</h2>" +
            '<p class="lab-small">' + met.length +
            " Metropolitan Museum tablets with free-to-use photographs (CC0). Nobody has checked yet whether transcriptions exist for them — " +
            "that is different from unedited, and it is not claimed. The photograph can be transcribed in the worksheet.</p>" +
            '<div class="lab-grid">' + met.slice(0, state.metShown).map(function (r) { return gtdnCard(r, "met"); }).join("") + "</div>" +
            (state.metShown < met.length
              ? '<button type="button" class="lab-btn" data-act="met-more">Show more (' +
                state.metShown + " of " + met.length + ")</button>" : "");
        }
      } else if (state.decipherTool === "scripts") {
        h += "<h2>Job 2 — scripts nobody can read</h2>" +
          '<p class="lab-small">Six famous undeciphered scripts, locked: no translation exists and none is invented here. ' +
          "Corpus sizes in the records are attributed prose, never charted as counted data.</p>" +
          TRACK_B.map(function (s) {
            var r = data.records[s[0]] || {}, t = tm(r) || {}, m = media(r)[0];
            return '<article class="lab-rec">' + (m ? '<img loading="lazy" alt="' + labAlt(m, r) +
              '" src="' + esc(m.url) + '"' + inspectAttrs(m, s[1]) + '>' : "") + "<h3>" + esc(s[1]) + "</h3>" + pills(r) +
              '<div class="lab-meta">' + esc(t.script_system || "") + "</div>" +
              '<div class="lab-banner lab-lock"><b>Undeciphered Script — No Quoted translation excerpt Exists.</b></div>' +
              '<div class="lab-actions"><button type="button" class="lab-btn" data-act="script-open" data-id="' +
              esc(s[0]) + '">Read about it</button>' +
              '<button type="button" class="lab-btn" data-act="script-tools" data-id="' + esc(s[0]) +
              '">Counting tools</button>' +
              '<button type="button" class="lab-btn" data-act="dossier" data-id="' + esc(s[0]) +
              '">Full record</button></div></article>';
          }).join("");
        var others = specimenIds.filter(function (id) {
          return isUndec(data.records[id]) && TRACK_B.every(function (s) { return s[0] !== id; });
        });
        h += "<h3>Every other locked script in the Atlas (" + others.length + ")</h3>" +
          '<div class="lab-grid">' + others.map(function (id) {
            var r2 = data.records[id], t2 = tm(r2) || {}, m2 = media(r2)[0];
            return '<article class="lab-rec">' + (m2 ? '<img loading="lazy" alt="' + labAlt(m2, r2) +
              '" src="' + esc(m2.url) + '"' + inspectAttrs(m2, r2.title) + '>' : "") + "<h3>" + esc(r2.title) + "</h3>" + pills(r2) +
              '<div class="lab-meta">' + esc((t2.script_system || "").slice(0, 140)) + "</div>" +
              '<div class="lab-actions"><button type="button" class="lab-btn" data-act="script-open" data-id="' +
              esc(id) + '">Read about it</button>' +
              '<button type="button" class="lab-btn" data-act="dossier" data-id="' + esc(id) +
              '">Full record</button></div></article>';
          }).join("") + "</div>";
      } else if (state.decipherTool === "sequences") h += sequencesHtml();
      else if (state.decipherTool === "frequency") h += frequencyHtml();
      else if (state.decipherTool === "zipf") h += zipfHtml();
      else if (state.decipherTool === "context") h += contextHtml();
      else if (state.decipherTool === "compare") h += comparatorHtml();
      else if (state.decipherTool === "notebook") h += notebookHtml();
      return h + '<details class="lab-details"><summary>How decipherment works</summary>' + _decMethod + "</details>";
    }
    function recordCard(id) {
      var r = data.records[id], m = media(r)[0], t = tm(r);
      var h = '<article class="lab-rec">';
      if (m) h += '<img loading="lazy" alt="' + labAlt(m, r) + '" src="' + esc(m.url) + '"' + inspectAttrs(m, r.title) + '>';
      h += "<h3>" + esc(r.title) + "</h3>" + pills(r);
      var bits = [];
      if (t && t.script_system) bits.push(t.script_system);
      if (t && t.medium) bits.push(t.medium);
      if (bits.length) h += '<div class="lab-meta">' + esc(bits.join(" · ")) + "</div>";
      h += '<div class="lab-actions"><button type="button" class="lab-btn" data-act="dossier" data-id="' +
        esc(id) + '">Full record</button>';
      if (t && media(r).length) h += '<button type="button" class="lab-btn" data-act="open-read" data-id="' +
        esc(id) + '">Read</button>';
      if (r.coordinates) h += '<button type="button" class="lab-btn" data-act="map" data-id="' +
        esc(id) + '">Map pin</button>';
      h += "</div></article>";
      return h;
    }
    function cardGrid(ids, shown) {
      var q = state.archiveQuery.trim().toLowerCase();
      if (q) ids = ids.filter(function (id) {
        var r = data.records[id], t = tm(r) || {};
        return (r.title + " " + (t.script_system || "") + " " + (t.language || ""))
          .toLowerCase().indexOf(q) >= 0;
      });
      if (!ids.length) return '<p class="lab-small">No records match.</p>';
      return '<p class="lab-small">Showing ' + Math.min(shown, ids.length) + " of " + ids.length + ".</p>" +
        '<div class="lab-grid">' + ids.slice(0, shown).map(recordCard).join("") + "</div>" +
        (ids.length > shown
          ? '<button type="button" class="lab-btn" data-act="archive-more">Show more</button>' : "");
    }
    function archiveHtml() {
      gtdnEnsure();
      var views = [["catalogue", "Tablet catalogue"], ["discovery", "Discovery"],
        ["symbols", "Symbols"], ["rock", "Rock art"], ["writing", "Writing systems"],
        ["materials", "Materials"], ["map", "Map"], ["compare", "Compare"]];
      var h = '<div class="lab-token-row" role="group" aria-label="Archive sections">' + views.map(function (v) {
        return '<button type="button" class="lab-chip" data-act="archive-view" data-v="' + v[0] +
          '" aria-pressed="' + (state.archiveView === v[0]) + '">' + v[1] + "</button>";
      }).join("") + "</div>";
      var m = data.memberships;
      if (["symbols", "rock", "discovery", "map"].indexOf(state.archiveView) >= 0) {
        h += '<label class="lab-field"><span>Search this section</span>' +
          '<input type="search" autocomplete="off" class="lab-input" data-input="archive-query" value="' + esc(state.archiveQuery) +
          '" placeholder="Record name, script or language"></label>';
      }
      if (state.archiveView === "catalogue") {
        if (state.gtdnLoading) h += '<p class="lab-small">Loading the tablet catalogue…</p>';
        else if (state.gtdnError) h += '<div class="lab-banner"><p>' + esc(state.gtdnError) + "</p>" +
          '<button type="button" class="lab-btn" data-act="gtdn-retry">Try again</button></div>';
        else if (state.gtdn) {
          var rows = gtdnRows(), countsBy = {};
          rows.forEach(function (r) { (r.labels || []).forEach(function (k) { countsBy[k] = (countsBy[k] || 0) + 1; }); });
          h += "<h2>Global Tablet Catalogue</h2>" +
            '<p class="lab-small" data-lab-counts-note>How the counts fit together: this catalogue lists ' + rows.length + ' catalogue rows (one row per catalogue entry, counted per catalogue \u2014 not a world total). The Texts reader and the ' + C.specimens + ' photographed specimens are different shelves of the same Atlas, so their totals differ on purpose and are never added together.</p>' +
            '<p class="lab-small">' + rows.length + " tablets listed by the big tablet catalogues (CDLI, ORACC, ePSD2), the Metropolitan Museum (the Met) and eBL link-only records — counted per catalogue, not a world total. Link-only tablets carry no copied text or photo; each card links to its exact source record. Filter by what work each tablet still needs:</p>" +
            '<div class="lab-token-row"><button type="button" class="lab-chip" data-act="cat-label" data-v="all" aria-pressed="' +
            (state.catalogueLabel === "all") + '">All (' + rows.length + ")</button>" +
            Object.keys(GTDN_LABELS).map(function (k) {
              var plainLab2 = { A: "Catalogued", B: "Photo available",
                C: "No transcription found in sources checked", D: "Partly transcribed",
                E: "Transcribed", F: "Translated", G: "Undeciphered script",
                H: "Damaged or incomplete", I: "Research required" };
              return '<button type="button" class="lab-chip" data-act="cat-label" data-v="' + k +
                '" aria-pressed="' + (state.catalogueLabel === k) + '">' +
                esc(state.plain ? plainLab2[k] : k + " · " + GTDN_LABELS[k]) +
                " (" + (countsBy[k] || 0) + ")</button>";
            }).join("") + "</div>" +
            '<label class="lab-field"><span>Search the catalogue</span>' +
            '<input type="search" autocomplete="off" class="lab-input" data-input="cat-query" value="' + esc(state.catalogueQuery) +
            '" placeholder="Name, number or place"></label>';
          var q = state.catalogueQuery.trim().toLowerCase();
          var shownRows = rows.filter(function (r) {
            if (state.catalogueLabel !== "all" && (r.labels || []).indexOf(state.catalogueLabel) < 0) return false;
            if (!q) return true;
            var hay = ([r.designation, r.ebl_key, r.p_number, r.museum_no, r.accession, r.provenience, r.period, r.source, r.licence,
              (r.languages || []).join(" "), (r.genres || []).join(" ")]
              .filter(Boolean).join(" ") + linkOnlyHay(r)).toLowerCase();
            return hay.indexOf(q) >= 0;
          });
          h += '<p class="lab-small" data-lab-catcount>' + shownRows.length +
            (shownRows.length === 1 ? " tablet matches." : " tablets match.") + "</p>" +
            (shownRows.length === 0 ? '<div class="lab-banner" role="status"><p><strong>Nothing matches that search in the catalogue.</strong></p><button type="button" class="lab-btn" style="min-height:48px" data-act="cat-reset">Show the whole catalogue</button></div>' : "") +
            '<div class="lab-grid">' + shownRows.slice(0, state.catalogueShown).map(function (r) {
              return gtdnCard(r, r.source === "Met Open Access" ? "met" : "");
            }).join("") + "</div>" +
            (state.catalogueShown < shownRows.length
              ? '<button type="button" class="lab-btn" data-act="cat-more">Show more (' +
                state.catalogueShown + " of " + shownRows.length + ")</button>" : "");
        }
      } else if (state.archiveView === "discovery") {
        var filters = [["all", "All tablets"], ["no_english", "No English yet"],
          ["untranscribed", "Not transcribed in the Atlas"], ["partial", "Partly deciphered"],
          ["undeciphered", "Undeciphered"], ["open_image", "Free-to-use photo"]];
        var pool = discoveryPool(data, { scope: "tablet", filter: state.discoveryFilter });
        h += "<h2>Discovery — tablets needing work</h2>" +
          '<div class="lab-token-row">' + filters.map(function (f) {
            return '<button type="button" class="lab-chip" data-act="disc-filter" data-v="' + f[0] +
              '" aria-pressed="' + (state.discoveryFilter === f[0]) + '">' + f[1] + "</button>";
          }).join("") + "</div>" +
          '<p class="lab-small">' + pool.length + " tablet records match.</p>" +
          cardGrid(pool, state.discoveryShown) +
          (state.discoveryShown < pool.length
            ? '<button type="button" class="lab-btn" data-act="disc-more">Show more</button>' : "");
      } else if (state.archiveView === "symbols") {
        var sids = m.symbols_core.concat(m.symbols_context);
        h += "<h2>Symbol Dictionary</h2><p class=\"lab-sub\">" + sids.length +
          " symbol-bearing records. A symbol is not automatically writing.</p>" + cardGrid(sids, state.archiveShown);
      } else if (state.archiveView === "rock") {
        var rids = m.rock_core.concat(m.rock_context);
        h += "<h2>Rock Art Atlas</h2><p class=\"lab-sub\">" + rids.length +
          " rock-art records, disputed ones labelled as disputed.</p>" + cardGrid(rids, state.archiveShown);
      } else if (state.archiveView === "writing") {
        var groups = {};
        m.text_metadata.forEach(function (id) {
          var t = tm(data.records[id]); if (!t) return;
          (groups[t.script_system] = groups[t.script_system] || []).push(id);
        });
        h += "<h2>Writing Systems</h2><p class=\"lab-sub\">" + m.text_metadata.length +
          " text records in " + Object.keys(groups).length + " script groups.</p>" +
          Object.keys(groups).sort().map(function (g) {
            return '<div class="lab-layer"><h3>' + esc(g) + " (" + groups[g].length + ")</h3>" +
              '<div class="lab-token-row">' + groups[g].map(function (id) {
                return '<button type="button" class="lab-chip" data-act="open-read" data-id="' + esc(id) + '">' +
                  esc(data.records[id].title) + "</button>";
              }).join("") + "</div></div>";
          }).join("");
      } else if (state.archiveView === "materials") {
        var facets = {};
        m.text_metadata.forEach(function (id) {
          var t = tm(data.records[id]); if (!t) return;
          (facets[t.medium] = facets[t.medium] || []).push(id);
        });
        h += "<h2>Writing Materials &amp; Tools</h2><p class=\"lab-sub\">What people wrote on and with: " +
          Object.keys(facets).length + " kinds of surface in the Atlas.</p>" +
          Object.keys(facets).sort().map(function (f) {
            return '<div class="lab-layer"><h3>' + esc(f) + " (" + facets[f].length + ")</h3>" +
              '<div class="lab-token-row">' + facets[f].map(function (id) {
                return '<button type="button" class="lab-chip" data-act="open-read" data-id="' + esc(id) + '">' +
                  esc(data.records[id].title) + "</button>";
              }).join("") + "</div></div>";
          }).join("");
      } else if (state.archiveView === "map") {
        var pinned = m.lab_union.filter(function (id) { return data.records[id].coordinates; });
        h += "<h2>Map</h2><p class=\"lab-sub\">" + pinned.length +
          " Laboratory records have a map pin. Pins mark recorded places, not always exact findspots.</p>" +
          '<div class="lab-token-row">' + pinned.filter(function (id) {
            var q2 = state.archiveQuery.trim().toLowerCase();
            return !q2 || data.records[id].title.toLowerCase().indexOf(q2) >= 0;
          }).slice(0, state.archiveShown).map(function (id) {
            return '<button type="button" class="lab-chip" data-act="map" data-id="' + esc(id) + '">' +
              esc(data.records[id].title) + "</button>";
          }).join("") + "</div>";
      } else if (state.archiveView === "compare") {
        h += comparatorHtml();
      }
      if (!state.plain) {
        h += '<div class="lab-layer"><h3>Evidence &amp; methodology</h3>' +
          '<button type="button" class="lab-btn" data-act="evidence" aria-pressed="' + state.evidenceOpen + '">' +
          (state.evidenceOpen ? "Hide evidence drawer" : "Open evidence drawer") + "</button>" +
          (state.evidenceOpen ? evidenceHtml() : "") + "</div>";
      }
      return h;
    }
    function evidenceHtml() {
      var D = dashboardCounts(data);
      var pipe = pipelineOf(data, state.specimenId, { segments: currentSegments(),
        hypotheses: researchOf(state.specimenId).length });
      return '<div data-lab-evidence><h3>Research dashboard (scholarly)</h3>' +
        '<div class="lab-kv">Specimens: ' + D.specimens + " · English " + D.verifiedEnglish +
        "/" + D.specimens + " · undeciphered locked " + D.byStatus.undeciphered + "/" + D.specimens +
        " · reader lines " + (C.autoLines + D.tabletLines) + " (" + C.autoLines + " specimen + " +
        D.tabletLines + " tablet) · queue with no English " + D.noVerifiedEnglishQueue +
        "/" + D.readable + " readable.</div>" +
        '<div class="lab-kv">' + esc(provenanceLabel(provenanceMode(data, state.specimenId))) +
        " · OFFLINE_PIPELINE_MEASURED: 0 of " + D.specimens + " specimens.</div>" +
        "<h3>Evidence pipeline — 11 checks for " + esc(rec().title || "") + "</h3>" +
        pipe.map(function (p) {
          return '<div class="lab-kv"><b>' + p.stage + ". " + esc(p.label) + ":</b> " +
            esc(p.status) + " — " + esc(p.evidence) + (p.detail ? " " + esc(p.detail) : "") + "</div>";
        }).join("") + baselineCardHtml() + ocrCardHtml() + "</div>";
    }
    /* Scroll discipline (19 Dec fix): every render rebuilds the Lab
     * with innerHTML, which used to destroy the scroll anchor, clamp
     * scrollY to the new page height, close open <details> drawers and
     * drop focus — the editor's "click and it scrolls me off". render(mode):
     *   "keep"   (default) same scrollY — filters, zoom, Show more,
     *            saves, typing, async catalogue load;
     *   "anchor" tapped control stays at the same viewport offset —
     *            insertions above/around it (glossary, line, word...);
     *   "top"    navigation — land on the sticky tab bar, every time.
     * All restores use behavior:"instant": the host sets
     * html{scroll-behavior:smooth}, so a plain scrollTo would animate
     * and itself look like scrolling off. Focus restores with
     * preventScroll for the same reason. */
    var lastTap = null;
    function attrSel(name, val) {
      return "[" + name + '="' + String(val).replace(/\\/g, "\\\\").replace(/"/g, '\\"') + '"]';
    }
    function tapSelector(e) {
      if (!e || !e.getAttribute) return null;
      var a = e.getAttribute("data-act"), inp = e.getAttribute("data-input"),
          chg = e.getAttribute("data-change");
      if (a) {
        var sel = attrSel("data-act", a);
        ["data-v", "data-i", "data-id"].forEach(function (k) {
          var val = e.getAttribute(k);
          if (val != null) sel += attrSel(k, val);
        });
        return sel;
      }
      if (inp) return attrSel("data-input", inp);
      if (chg) return attrSel("data-change", chg);
      return null;
    }
    function rememberTap(e) {
      var sel = tapSelector(e);
      if (!sel) { lastTap = null; return; }
      var matches = el.querySelectorAll(sel), idx = 0;
      for (var i = 0; i < matches.length; i++) if (matches[i] === e) { idx = i; break; }
      lastTap = { sel: sel, idx: idx, top: e.getBoundingClientRect().top };
    }
    function findTap(tap) {
      if (!tap) return null;
      var matches = el.querySelectorAll(tap.sel);
      return matches[tap.idx] || matches[0] || null;
    }
    function render(mode) {
      var active = document.activeElement;
      var focusKey = active && active.getAttribute ? active.getAttribute("data-input") : null;
      var caret = null;
      try { if (focusKey && active.selectionStart != null) caret = active.selectionStart; } catch (e) {}
      var tap = lastTap; lastTap = null;
      if (!tap && active && el.contains(active)) {
        var sel0 = tapSelector(active);
        if (sel0) tap = { sel: sel0, idx: 0, top: active.getBoundingClientRect().top };
      }
      var y = window.scrollY || 0;
      var visible = !!(el.getClientRects && el.getClientRects().length);
      var openDetails = {};
      if (state._renderTab === state.tab) {
        el.querySelectorAll("details[data-details][open]").forEach(function (d) {
          openDetails[d.getAttribute("data-details")] = 1;
        });
      }
      state._renderTab = state.tab;
      state.section = LAB_TABS.indexOf(state.tab);
      var body = state.tab === "read" ? readHtml()
        : state.tab === "transcribe" ? transcribeHtml()
        : state.tab === "decipher" ? decipherHtml() : archiveHtml();
      /* Round 55 blank-guard: hold the mount height across the
         innerHTML rebuild so the page can never collapse under the
         scroll position and paint a blank canvas while card images
         re-decode. Released two frames later, once layout settles. */
      var holdH = el.offsetHeight || 0;
      if (holdH) el.style.minHeight = holdH + "px";
      el.setAttribute("aria-busy",
        (state.fcLoading || state.fcShardLoading) ? "true" : "false");
      el.innerHTML = '<div class="lab-root' +
        (state.fcMode && state.tab === "read" ? " lab-root-reader" : "") +
        '" data-lab-workspace="' + state.tab + '" data-blank-guard="1">' +
        headerHtml() + body +
        (state.toast ? '<div class="lab-toast" role="status">' + esc(state.toast) + "</div>" : "") +
        "</div>";
      if (holdH && window.requestAnimationFrame)
        requestAnimationFrame(function () {
          requestAnimationFrame(function () { el.style.minHeight = ""; });
        });
      el.querySelectorAll("details[data-details]").forEach(function (d) {
        if (openDetails[d.getAttribute("data-details")]) d.open = true;
      });
      bindStage();
      hydrateTextPhotos(el);
      bindFcSentinel();
      if (visible) {
        if (mode === "top") {
          /* Land the sticky bar (Lab tabs, or the Texts breadcrumb in
             the reader) at the very top of the screen. Use document
             position, not the stuck rect. */
          var crumb = el.querySelector("[data-fc-crumb]");
          var head = el.querySelector(".lab-head");
          var natural = crumb
            ? el.getBoundingClientRect().top + (window.scrollY || 0)
            : head ? head.getBoundingClientRect().bottom + (window.scrollY || 0) : 0;
          /* Round 55: land below the 52px sticky topbar, never under it. */
          window.scrollTo({ top: Math.max(0, natural - 64), behavior: "instant" });
        } else if (mode === "anchor" && tap) {
          var again = findTap(tap);
          if (again) window.scrollTo({ top: Math.max(0,
            (window.scrollY || 0) + again.getBoundingClientRect().top - tap.top),
            behavior: "instant" });
          else window.scrollTo({ top: y, behavior: "instant" });
        } else { /* keep: same scrollY, clamped to the new page height
                    so a shorter list never lands in empty space */
          var maxY = Math.max(0,
            document.documentElement.scrollHeight - window.innerHeight);
          window.scrollTo({ top: Math.min(y, maxY), behavior: "instant" });
        }
        var next = focusKey ? el.querySelector(attrSel("data-input", focusKey)) : findTap(tap);
        /* Never focus an off-screen control (e.g. Show more pushed far
           below by new items): browsers may scroll to it despite
           preventScroll, which is the jump we are fixing. */
        if (next && !focusKey) {
          var nr = next.getBoundingClientRect();
          if (nr.bottom < 0 || nr.top > window.innerHeight) next = null;
        }
        if (next && !next.disabled) {
          try { next.focus({ preventScroll: true }); } catch (e) { next.focus(); }
          try { if (caret != null && next.setSelectionRange) next.setSelectionRange(caret, caret); } catch (e) {}
        }
      }
    }
    function bindFcSentinel() { /* Round 46: no infinite scroll — bounded pages only. */ }
    if (!window.__atlasReaderHist) {
      window.__atlasReaderHist = true;
      window.addEventListener("popstate", function (ev) {
        if (ev.state && ev.state.atlasReader) return;
        if (state.fcOpen) {
          state.fcOpen = ""; state.fcHighlight = state.fcLastOpen;
          notifyReader(); render();
          window.scrollTo({ top: state.fcListScroll || 0, behavior: "instant" });
        }
      });
    }
    function resetView() {
      state.scale = 1; state.rotate = 0; state.tx = 0; state.ty = 0;
      state.brightness = 100; state.contrast = 100; state.invert = false; state.grayscale = false;
    }
    function bindStage() {
      var wrap = el.querySelector("#lab-stage-wrap");
      if (!wrap) return;
      var marking = state.tab === "transcribe" && state.step === 2 && state.markMode === "mark";
      var start = null, startTx = 0, startTy = 0, moved = false;
      function rel(e) {
        var rect = wrap.getBoundingClientRect();
        return { x: (e.clientX - rect.left) / rect.width,
                 y: (e.clientY - rect.top) / rect.height, rect: rect };
      }
      /* Screen point -> untransformed stage fraction, inverting
       * translate(tx,ty) scale(s) rotate(r) about the stage centre, so a
       * mark lands on the sign the user actually tapped at any zoom. */
      function untransform(pt) {
        var rect = pt.rect, cx = rect.width / 2, cy = rect.height / 2;
        var dx = (pt.x * rect.width - cx - state.tx) / state.scale;
        var dy = (pt.y * rect.height - cy - state.ty) / state.scale;
        var rad = -state.rotate * Math.PI / 180;
        var ux = dx * Math.cos(rad) - dy * Math.sin(rad);
        var uy = dx * Math.sin(rad) + dy * Math.cos(rad);
        return { x: (cx + ux) / rect.width, y: (cy + uy) / rect.height };
      }
      wrap.addEventListener("pointerdown", function (e) {
        if (e.target.closest && e.target.closest("[data-act]")) return;
        start = { x: e.clientX, y: e.clientY, pt: rel(e) };
        startTx = state.tx; startTy = state.ty; moved = false;
      });
      wrap.addEventListener("pointermove", function (e) {
        if (!start || marking) return;
        var dx = e.clientX - start.x, dy = e.clientY - start.y;
        if (Math.abs(dx) + Math.abs(dy) > 4) moved = true;
        if (!moved) return;
        var rect = wrap.getBoundingClientRect();
        var limX = rect.width * state.scale, limY = rect.height * state.scale;
        state.tx = Math.max(-limX, Math.min(limX, startTx + dx));
        state.ty = Math.max(-limY, Math.min(limY, startTy + dy));
        var stage = wrap.querySelector("#lab-stage");
        var layer = wrap.querySelector(".lab-overlay-layer");
        var tr = "translate(" + state.tx + "px," + state.ty + "px) scale(" +
          state.scale + ") rotate(" + state.rotate + "deg)";
        if (stage) stage.style.transform = tr;
        if (layer) layer.style.transform = tr;
      });
      wrap.addEventListener("pointerup", function (e) {
        if (!start) return;
        var wasMarking = marking, startPt = start.pt;
        start = null;
        if (!wasMarking) { return; } /* pan already applied live; rerendering would jump the page */
        if (e.target.closest && e.target.closest("[data-act]")) return;
        var a = untransform(startPt), b = untransform(rel(e));
        var w = Math.abs(b.x - a.x), hgt = Math.abs(b.y - a.y), box;
        if (w < 0.03 && hgt < 0.03) {
          box = [Math.max(0, Math.min(0.88, b.x - 0.06)),
                 Math.max(0, Math.min(0.88, b.y - 0.06)), 0.12, 0.12];
        } else {
          box = [Math.max(0, Math.min(a.x, b.x)), Math.max(0, Math.min(a.y, b.y)),
                 Math.min(1, w), Math.min(1, hgt)];
        }
        var undec = !state.customStage && isUndec(rec());
        var segs = currentSegments();
        segs.push({ bbox_norm: box, status: undec ? "UNDECIPHERED" : "UNCERTAIN", label: "", note: "" });
        state.selectedSeg = segs.length - 1;
        saveDrafts(true);
        render();
      });
      wrap.addEventListener("pointercancel", function () { start = null; });
    }
    function exportDraft(kind) {
      var exp;
      if (state.customStage) {
        exp = { kind: "atlas_lab_lab_draft",
          header: "Local working draft — not a checked Atlas edition.",
          record_id: state.customStage.key, title: state.customStage.title,
          evidence_classification: "not_in_atlas", decipherment_status: "not_assessed",
          script_system: "Cuneiform (Metropolitan Museum photograph, CC0)",
          catalogue_id: state.customStage.accession || null,
          holding_institution: "Metropolitan Museum of Art",
          transliteration: null, verified_translation: null, translation_locked: false,
          segments: currentSegments().map(function (sg, i) {
            return { index: i + 1, bbox_norm: sg.bbox_norm,
              coordinate_space: "stage_box_normalised", status: sg.status,
              sign_label: sg.label || null, sign_note: sg.note || null };
          }),
          line_readings_ref: { line_count: 0, alignment: "none" },
          evidence_pipeline: [], provenance_mode: "LOCAL_WORKSHEET_DRAFT",
          offline_pipeline_measured: false,
          disclaimer: DISCLAIMER,
          provenance: state.customStage.note };
      } else {
        exp = buildExport(data, state.specimenId, currentSegments());
      }
      var w = workOf(workKey());
      exp.lab_work = (!state.customStage && isUndec(rec())) ? { notes: w.notes || "" }
        : { transcription: w.transcription || "", transliteration: w.transliteration || "",
            translation: w.translation || "", notes: w.notes || "" };
      var text, name, mime = "text/plain";
      if (kind === "json") { text = JSON.stringify(exp, null, 1); name = "atlas-lab-draft.json"; mime = "application/json"; }
      else if (kind === "md") { text = exportMarkdown(exp); name = "atlas-lab-draft.md"; }
      else {
        text = exp.title + " — local working draft (not a checked Atlas edition)\n" +
          exp.segments.map(function (s) {
            return "Mark " + s.index + ": " + plainLabel(s.status) +
              ((s.sign_label||s.user_label) ? " — " + (s.sign_label||s.user_label) : "") + ((s.sign_note||s.user_note) ? " (" + (s.sign_note||s.user_note) + ")" : "");
          }).join("\n") +
          (exp.lab_work.transcription ? "\n\nTranscription:\n" + exp.lab_work.transcription : "") +
          (exp.lab_work.translation ? "\n\nEnglish (working draft):\n" + exp.lab_work.translation : "") +
          (exp.translation_locked ? "\n\nUndeciphered — no translation exists." : "");
        name = "atlas-lab-draft.txt";
      }
      if (guardedDownload(name, text, mime)) toast("Draft file downloaded: " + name);
      else guardedCopy(text, function (ok) {
        toast(ok ? "Draft copied to clipboard." : "Draft file could not be downloaded or copied in this browser.");
      });
    }
    /* Swipe vocabulary: horizontal swipe on a title moves to the
       previous/next text or tablet; every swipe has visible
       Previous/Next buttons and arrow-key equivalents. */
    var swipeStart = null;
    el.addEventListener("pointerdown", function (e) {
      swipeStart = (e.target.closest &&
        e.target.closest("h1,h2,.lab-fc-title,.lab-tablet-slot") &&
        !e.target.closest("button,a,input,select,textarea,summary"))
        ? { x: e.clientX, y: e.clientY } : null;
    });
    el.addEventListener("pointerup", function (e) {
      if (!swipeStart) return;
      var dx = e.clientX - swipeStart.x, dy = e.clientY - swipeStart.y;
      swipeStart = null;
      if (Math.abs(dx) < 60 || Math.abs(dx) < 1.4 * Math.abs(dy)) return;
      var act = state.fcOpen ? (dx < 0 ? "fc-next" : "fc-prev")
        : (dx < 0 ? "pick-next" : "pick-prev");
      var b = el.querySelector('[data-act="' + act + '"]');
      if (b) b.click();
    });
    document.addEventListener("keydown", function (e) {
      if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
      var view = document.getElementById("view-lab");
      if (!view || view.hidden) return;
      if (/INPUT|TEXTAREA|SELECT/.test((document.activeElement || {}).tagName || "")) return;
      var act = state.fcOpen ? (e.key === "ArrowRight" ? "fc-next" : "fc-prev")
        : (state.tab === "read" || state.tab === "transcribe")
          ? (e.key === "ArrowRight" ? "pick-next" : "pick-prev") : null;
      if (!act) return;
      var b = el.querySelector('[data-act="' + act + '"]');
      if (b) { e.preventDefault(); b.click(); }
    });
    el.addEventListener("click", function (e) {
      var btn = e.target.closest ? e.target.closest("[data-act]") : null;
      if (!btn || btn.disabled) return;
      var act = btn.getAttribute("data-act"), id = btn.getAttribute("data-id");
      var v = btn.getAttribute("data-v"), i = +btn.getAttribute("data-i");
      rememberTap(btn);
      state.toast = "";
      switch (act) {
        case "tab": state.tab = v; clearReader(); notifyReader(); if (v === "decipher" || v === "archive") gtdnEnsure(); render("top"); break;
        case "mode":
          state.plain = v === "plain";
          state.fcSound = !state.plain;
          if (storage) { try { storage.setItem(MODE_KEY, v); } catch (err) {} }
          render("anchor"); break;
        case "glossary": state.glossary = !state.glossary; render("anchor"); break;
        case "controls": state.controlsOpen = !state.controlsOpen; render("anchor"); break;
        case "jump-plate": state.boxes = "active"; render("anchor"); jumpToPlate(); break;
        case "resume-reset": state.step = 1; state.resumedDraft = false; saveDrafts(true); render("top"); break;
        case "zipf-source": state.zipfSource = v; render("anchor"); break;
        case "boxes": state.boxes = state.boxes === "active" ? "off" : "active"; render("anchor"); break;
        case "pick-filter": state.pickFilter = v; render("anchor"); break;
        case "pick-prev": case "pick-next": {
          var ids2 = pickIds(), at = ids2.indexOf(state.specimenId);
          if (ids2.length) {
            var nx = act === "pick-next"
              ? ids2[(at + 1) % ids2.length]
              : ids2[(at - 1 + ids2.length) % ids2.length];
            state.specimenId = nx; state.customStage = null;
            state.activeLine = 0; state.mediaIdx = 0; state.selectedSeg = -1; resetView();
          }
          render(); break;
        }
        case "word": {
          state.tokenSel = state.tokenSel === v ? "" : v;
          if (state.tokenSel) {
            var wl = linesOf(state.specimenId);
            var wi = (i >= 0 && wl[i] && tokensOfLine(wl[i]).indexOf(v) >= 0) ? i : -1;
            if (wi < 0) for (var wj = 0; wj < wl.length; wj++)
              if (tokensOfLine(wl[wj]).indexOf(v) >= 0) { wi = wj; break; }
            if (wi >= 0) { state.activeLine = wi; state.boxes = "active";
              state.plateSyncNote = "word \u201c" + v + "\u201d on this line"; }
          } else state.plateSyncNote = "";
          render("anchor"); if (state.tokenSel) jumpToPlate(); break;
        }
        case "line-prev": state.activeLine = Math.max(0, state.activeLine - 1); state.boxes = "active"; state.plateSyncNote = ""; render("anchor"); jumpToPlate(); break;
        case "line-next": state.activeLine = Math.min(Math.max(0, linesOf(state.specimenId).length - 1), state.activeLine + 1); state.boxes = "active"; state.plateSyncNote = ""; render("anchor"); jumpToPlate(); break;
        case "mark-mode": state.markMode = v; render(); break;
        case "bright-up": state.brightness = Math.min(160, state.brightness + 15); render(); break;
        case "bright-down": state.brightness = Math.max(40, state.brightness - 15); render(); break;
        case "grayscale": state.grayscale = !state.grayscale; render(); break;
        case "seq-source": state.seqSource = v; render(); break;
        case "archive-more": state.archiveShown += 24; render(); break;
        case "token-use": {
          var sg = currentSegments()[state.selectedSeg];
          if (sg && (state.customStage || !isUndec(rec()))) {
            sg.label = v; saveDrafts(true);
            toast("Reading set on mark " + (state.selectedSeg + 1) + " — draft reading, stored in this browser.");
          } else toast("Select a mark first, then use a reading.");
          break;
        }
        case "version-snapshot": {
          var wk = workOf(workKey());
          wk.versions = wk.versions || [];
          wk.versions.push({ at: new Date().toISOString().slice(0, 16).replace("T", " "),
            segments: JSON.parse(JSON.stringify(currentSegments())),
            transcription: wk.transcription || "", transliteration: wk.transliteration || "",
            translation: wk.translation || "", notes: wk.notes || "" });
          saveDrafts(true);
          toast("Version " + wk.versions.length + " snapshot stored in this browser.");
          break;
        }
        case "version-restore": {
          var wk2 = workOf(workKey()), ver = (wk2.versions || [])[i];
          if (ver) {
            state.segments[workKey()] = JSON.parse(JSON.stringify(ver.segments || []));
            wk2.transcription = ver.transcription || "";
            wk2.transliteration = ver.transliteration || "";
            wk2.translation = ver.translation || "";
            wk2.notes = ver.notes || "";
            state.selectedSeg = -1; saveDrafts(true);
            toast("Version " + (i + 1) + " restored. The snapshot itself is kept.");
          }
          break;
        }
        case "sheet": state.readSheet = v; render("anchor"); break;
        case "line": state.activeLine = i; state.boxes = "active"; state.plateSyncNote = ""; render("anchor"); jumpToPlate(); break;
        case "zoom-in": state.scale = Math.min(3, Math.round(state.scale * 125) / 100); render(); break;
        case "zoom-out": state.scale = Math.max(0.5, Math.round(state.scale * 80) / 100); render(); break;
        case "rotate": state.rotate = (state.rotate + 90) % 360; render(); break;
        case "contrast": state.contrast = state.contrast === 100 ? 140 : state.contrast === 140 ? 70 : 100; render(); break;
        case "invert": state.invert = !state.invert; render(); break;
        case "view-reset": resetView(); render(); break;
        case "media": state.mediaIdx = i; render(); break;
        case "hires": state.useHires = !state.useHires; render(); break;
        case "step": state.step = Math.min(4, Math.max(1, +v || 1)); saveDrafts(true); render("top"); break;
        case "goto-transcribe": state.customStage = null; clearReader(); notifyReader(); state.tab = "transcribe"; state.step = 1; saveDrafts(true); render("top"); break;
        case "open-read":
          if (data.records[id]) { state.specimenId = id; state.customStage = null; state.activeLine = 0; state.mediaIdx = 0; }
          clearReader(); notifyReader(); state.tab = "read"; render("top"); break;
        case "investigate":
          clearReader(); notifyReader();
          state.specimenId = id; state.scriptSel = id; state.tab = "decipher";
          state.decipherTool = "scripts"; gtdnEnsure(); render("top"); break;
        case "script-open":
          clearReader(); notifyReader();
          state.specimenId = id; state.customStage = null; state.tab = "read";
          state.readSheet = "translation"; render("top"); break;
        case "script-tools":
          state.scriptSel = id; state.decipherTool = "zipf"; state.zipfSource = "locked"; state.freqMode = "empty"; render("top"); break;
        case "dossier": lastTap = null; if (opts.onOpenDossier) opts.onOpenDossier(id); else toast("Full record opens in the Atlas."); break;
        case "map": lastTap = null; if (opts.onOpenMap) opts.onOpenMap(id, state); else toast("Map opens in the Atlas."); break;
        case "seg-select": state.selectedSeg = i; saveDrafts(true); render("anchor"); jumpToPlate(); break;
        case "seg-undo": currentSegments().pop(); state.selectedSeg = currentSegments().length - 1; saveDrafts(true); render(); break;
        case "seg-delete":
          if (state.selectedSeg >= 0) currentSegments().splice(state.selectedSeg, 1);
          state.selectedSeg = Math.min(state.selectedSeg, currentSegments().length - 1);
          saveDrafts(true); render(); break;
        case "seg-status":
          if (currentSegments()[state.selectedSeg]) currentSegments()[state.selectedSeg].status = v;
          saveDrafts(true); render(); break;
        case "save": saveDrafts(false); break;
        case "export-text": exportDraft("text"); break;
        case "export-md": exportDraft("md"); break;
        case "export-json": exportDraft("json"); break;
        case "token-open": clearReader(); notifyReader(); state.specimenId = id; state.tab = "read"; render("top"); break;
        case "tool": state.decipherTool = v; gtdnEnsure(); render("top"); break;
        case "queue-more": state.queueShown += 12; render(); break;
        case "met-more": state.metShown += 6; render(); break;
        case "cat-more": state.catalogueShown += 24; render(); break;
        case "cat-label": state.catalogueLabel = v; state.catalogueShown = 24; render(); break;
        case "disc-filter": state.discoveryFilter = v; state.discoveryShown = 12; render(); break;
        case "disc-more": state.discoveryShown += 12; render(); break;
        case "archive-view": state.archiveView = v; state.archiveShown = 24; state.archiveQuery = ""; gtdnEnsure(); render("top"); break;
        case "evidence": state.evidenceOpen = !state.evidenceOpen; render("anchor"); break;
        case "fc-load": state.fcMode = true; state.fcOpen = ""; resetReaderList(); notifyReader(); fcEnsure(); render("top"); break;
        case "fc-enter": state.fcMode = true; state.fcOpen = ""; resetReaderList(); notifyReader(); render("top"); break;
        case "fc-coll": state.fcColl = v; state.fcPage = 0; render(v.indexOf("shelf:") === 0 ? "top" : "anchor"); break;
        case "fc-engonly":
          state.fcEnglishOnly = !state.fcEnglishOnly; state.fcPage = 0;
          render("anchor"); break;
        case "fc-more": state.fcPage += 1; render("top"); break;
        case "fc-more-lines": state.fcWindow = (state.fcWindow || 400) + 800; render("anchor"); break;
        case "fc-prev-page": state.fcPage = Math.max(0, state.fcPage - 1); render("top"); break;
        case "fc-first-page": state.fcPage = 0; render("top"); break;
        case "fc-last-page": state.fcPage = Math.max(0, parseInt(v, 10) || 0); render("top"); break;
        case "fc-retry-open": state.fcOpenError = ""; render("top"); break;
        case "fc-wing-jump": {
          /* Round 46: wings filter — one wing on screen at a time. */
          state.fcWing = v; state.fcColl = "all"; state.fcPage = 0;
          render("top");
          break;
        }
        case "fc-sound": state.plain = v !== "sound"; state.fcSound = !state.plain; render("anchor"); break;
        case "fc-font-up": case "fc-font-down": {
          var fi = FC_FONTS.indexOf(state.fcFont) + (act === "fc-font-up" ? 1 : -1);
          state.fcFont = FC_FONTS[Math.max(0, Math.min(FC_FONTS.length - 1, fi))];
          render("anchor"); break;
        }
        case "fc-open": state.fcWindow = 400;
          if (!state.fcOpen) {
            state.fcListScroll = window.scrollY || 0;
            try { history.pushState({ atlasReader: id }, ""); } catch (e) {}
          }
          state.fcMode = true; state.fcOpen = id; state.fcLastOpen = id;
          state.fcHighlight = "";
          state.fcJump = ""; state.fcJumpLine = -1; notifyReader(); render("top"); break;
        case "fc-next-chapter": {
          var openNc = fcOpenItem();
          if (openNc && openNc.lines.length > (state.fcWindow || 400)) {
            /* Widen the window so later chapters exist in the page at
               all; without this Next silently stops at line 400. */
            var yNow = window.scrollY;
            state.fcWindow = openNc.lines.length; render("anchor");
            window.scrollTo({ top: yNow, behavior: "instant" });
          }
          var surfaces = Array.prototype.slice.call(el.querySelectorAll(".lab-fc-surface"));
          var y = window.scrollY + 140, nxt = null, nxtIdx = -1;
          for (var si = 0; si < surfaces.length; si++) {
            var top = surfaces[si].getBoundingClientRect().top + window.scrollY;
            if (top > y) { nxt = surfaces[si]; nxtIdx = si; break; }
          }
          if (nxt) { nxt.scrollIntoView({ block: "start", behavior: "instant" });
            var posEl = el.querySelector("[data-chapter-pos]");
            if (posEl) posEl.textContent = (posEl.getAttribute("data-chapter-kind") || "Chapter") + " " + (nxtIdx + 1) + " of " + surfaces.length + (posEl.getAttribute("data-chapter-suffix") || "");
            var chSel = el.querySelector('[data-change="fc-chapter"]');
            if (chSel) chSel.selectedIndex = nxtIdx;
          }
          else toast("That was the last chapter \u2014 Previous / Next text below moves to another text.");
          break;
        }
        case "fc-prev": case "fc-next": {
          var fl = fcFiltered(), fi2 = -1;
          for (var fj = 0; fj < fl.length; fj++) if (fl[fj].id === state.fcOpen) { fi2 = fj; break; }
          if (fl.length && fi2 >= 0) {
            var fnx = fl[(fi2 + (act === "fc-next" ? 1 : -1) + fl.length) % fl.length];
            state.fcOpen = fnx.id; state.fcLastOpen = fnx.id; state.fcJump = ""; state.fcJumpLine = -1; state.fcWindow = 400;
            notifyReader(); render("top");
          } else toast("Open a text first, then Previous/Next moves through the list.");
          break;
        }
        case "fc-search-focus": {
          var inp = el.querySelector('[data-input="fc-query"]');
          if (inp) { inp.scrollIntoView({ block: "center", behavior: "instant" }); inp.focus(); }
          else { state.fcOpen = ""; render("top");
            var inp2 = el.querySelector('[data-input="fc-query"]');
            if (inp2) inp2.focus(); }
          break;
        }
        case "fc-map": {
          var mb = document.querySelector('[data-nav="map"]');
          if (mb) mb.click();
          break;
        }
        case "fc-clear-query":
          state.fcQuery = ""; state.fcPage = 0; render(); break;
        case "fc-reset-search":
          state.fcQuery = ""; state.fcColl = "all"; state.fcEnglishOnly = false; state.fcPage = 0;
          render("top"); break;
        case "cat-reset":
          state.catalogueQuery = ""; state.catalogueLabel = "all"; state.catalogueShown = 24;
          render("top"); break;
        case "fc-close": {
          if (history.state && history.state.atlasReader) { history.back(); break; }
          state.fcOpen = ""; state.fcHighlight = state.fcLastOpen;
          notifyReader(); render();
          window.scrollTo({ top: state.fcListScroll || 0, behavior: "instant" });
          break;
        }
        case "fc-jump": {
          var openIt = fcOpenItem();
          var n = parseInt(state.fcJump, 10);
          if (openIt && n >= 1) {
            n = Math.min(n, openIt.lines.length);
            state.fcJumpLine = n - 1;
            if (n > (state.fcWindow || 400)) state.fcWindow = n + 400;
          }
          render("anchor");
          var hit = el.querySelector('[data-fc-line="' + n + '"]');
          if (hit) hit.scrollIntoView({ block: "center", behavior: "instant" });
          break;
        }
        case "gtdn-retry": state.gtdn = null; state.gtdnError = ""; gtdnEnsure(); render(); break;
        case "met-transcribe": {
          var row = metRows().filter(function (r) { return (r.internal_id || r.accession) === id; })[0];
          if (row) {
            state.customStage = { title: row.designation || "Met cuneiform tablet",
              key: "met:" + (row.internal_id || row.accession || id),
              accession: row.accession || "", img: row.image_url,
              note: "Metropolitan Museum photograph (free CC0 image, shown from the Met). Not yet assessed for an existing transcription — draft marks are a local working draft in this browser." };
            state.tab = "transcribe"; state.step = 1; state.selectedSeg = -1; resetView();
          }
          render("top"); break;
        }
        case "custom-clear": state.customStage = null; render("top"); break;
        case "freq-demo": state.freqMode = "demo"; render(); break;
        case "freq-mine": state.freqMode = "mine"; render(); break;
        case "freq-empty": state.freqMode = "empty"; render(); break;
        case "context-token": state.contextToken = v; render(); break;
        case "notebook-add": {
          var text = state.notebookText.trim();
          if (!text) { toast("Enter a hypothesis first."); break; }
          researchOf(state.notebookId).push({ title: text, reading: text,
            evidenceFor: state.nbFor.trim(), evidenceAgainst: state.nbAgainst.trim(),
            test: state.nbTest.trim(), confidence: state.nbConfidence,
            author: "mine", joinType: "none", joinWith: "",
            badge: "Unworking hypothesis — not historical fact" });
          state.notebookText = ""; state.nbFor = ""; state.nbAgainst = ""; state.nbTest = "";
          var ok = saveDrafts(true);
          toast(ok ? "Hypothesis added to the local worksheet — unchecked, not historical fact."
                   : "Hypothesis kept in this session only — unchecked, not historical fact.");
          break;
        }
        case "notebook-delete":
          researchOf(state.notebookId).splice(i, 1); saveDrafts(true); render(); break;
        case "notebook-export": {
          var all = [];
          Object.keys(state.research).forEach(function (rid) {
            (state.research[rid] || []).forEach(function (n) {
              all.push({ record_id: rid,
                record_title: data.records[rid] ? data.records[rid].title : rid,
                badge: "Unworking hypothesis — not historical fact",
                hypothesis: n.title || n.reading || "",
                evidence_for: n.evidenceFor || "", evidence_against: n.evidenceAgainst || "",
                test: n.test || "", confidence: n.confidence || "low" });
            });
          });
          var payload = JSON.stringify({ kind: "atlas_lab_hypotheses", notes: all }, null, 1);
          if (guardedDownload("atlas-lab-hypotheses.json", payload, "application/json"))
            toast("Worksheet file downloaded (" + all.length + ").");
          else guardedCopy(payload, function (ok2) {
            toast(ok2 ? "Worksheet entries copied (" + all.length + ")." : "Worksheet file could not be downloaded or copied in this browser.");
          });
          break;
        }
        default: break;
      }
    });
    el.addEventListener("change", function (e) {
      var sel = e.target.closest ? e.target.closest("[data-change]") : null;
      if (!sel) return;
      var k = sel.getAttribute("data-change");
      rememberTap(sel);
      state.toast = "";
      if (k === "specimen") {
        state.specimenId = sel.value; state.customStage = null;
        state.activeLine = 0; state.mediaIdx = 0; state.selectedSeg = -1; state.plateSyncNote = ""; resetView();
        saveDrafts(true);
      } else if (k === "script-sel") { state.scriptSel = sel.value; state.freqMode = "empty"; state.zipfSource = "locked"; }
      else if (k === "compare-a") state.compareA = sel.value;
      else if (k === "compare-b") state.compareB = sel.value;
      else if (k === "notebook-id") state.notebookId = sel.value;
      else if (k === "nb-confidence") state.nbConfidence = sel.value;
      else if (k === "fc-sort") { state.fcSort = sel.value; state.fcPage = 0; }
      else if (k === "fc-page-jump") { state.fcPage = Math.max(0, parseInt(sel.value, 10) || 0); render("top"); return; }
      else if (k === "fc-chapter") {
        var target = parseInt(sel.value, 10) || 1;
        var idxWanted = sel.selectedIndex, nCh = sel.options.length;
        if (target > (state.fcWindow || 400)) {
          state.fcWindow = target + 400; render("anchor");
        }
        var chHit = el.querySelector('[data-fc-line="' + target + '"]');
        if (chHit) {
          chHit.scrollIntoView({ block: "start", behavior: "instant" });
          var posEl2 = el.querySelector("[data-chapter-pos]");
          if (posEl2) posEl2.textContent = (posEl2.getAttribute("data-chapter-kind") || "Chapter") + " " + (idxWanted + 1) + " of " + nCh + (posEl2.getAttribute("data-chapter-suffix") || "");
          var sel2 = el.querySelector('[data-change="fc-chapter"]');
          if (sel2) sel2.selectedIndex = idxWanted;
        } else toast("That chapter could not be shown yet — tap Show more lines, then jump again.");
        return;
      }
      render();
    });
    el.addEventListener("input", function (e) {
      var inp = e.target.closest ? e.target.closest("[data-input]") : null;
      if (!inp) return;
      var k = inp.getAttribute("data-input");
      if (k === "seg-label" && currentSegments()[state.selectedSeg] &&
          (state.customStage || !isUndec(rec()))) {
        currentSegments()[state.selectedSeg].label = inp.value; saveDrafts(true); return;
      }
      if (k === "seg-note" && currentSegments()[state.selectedSeg]) {
        currentSegments()[state.selectedSeg].note = inp.value; saveDrafts(true); return;
      }
      if (k.indexOf("work-") === 0) {
        var wf = k.slice(5);
        if (state.customStage || !isUndec(rec()) || wf === "notes") {
          workOf(workKey())[wf] = inp.value; saveDrafts(true);
        }
        return;
      }
      if (k === "notebook-text") { state.notebookText = inp.value; return; }
      if (k === "nb-for") { state.nbFor = inp.value; return; }
      if (k === "nb-against") { state.nbAgainst = inp.value; return; }
      if (k === "nb-test") { state.nbTest = inp.value; return; }
      rememberTap(inp);
      /* Search renders are debounced: typing must never rebuild the
         whole workspace per keystroke on a phone. */
      var applyQuery=function(){
        if (k === "pick-query") state.pickQuery = inp.value;
        else if (k === "queue-query") { state.queueQuery = inp.value; state.queueShown = 12; }
        else if (k === "archive-query") { state.archiveQuery = inp.value; state.archiveShown = 24; }
        else if (k === "token-query") state.tokenQuery = inp.value;
        else if (k === "cat-query") { state.catalogueQuery = inp.value; state.catalogueShown = 24; }
        else if (k === "fc-query") { state.fcQuery = inp.value; state.fcPage = 0; }
        else return;
        render();
      };
      if (["pick-query","queue-query","archive-query","token-query","cat-query","fc-query"].indexOf(k)>-1){
        clearTimeout(state.__queryTimer);
        state.__queryTimer=setTimeout(applyQuery,140);
        return;
      }
      if (k === "fc-jump-input") { state.fcJump = inp.value; return; }
    });
    el.addEventListener("change", function (e) {
      var inp = e.target.closest ? e.target.closest("[data-import]") : null;
      if (!inp || !inp.files || !inp.files[0]) return;
      var file = inp.files[0];
      function done(text) {
        try {
          var obj = JSON.parse(text);
          if (!obj || obj.kind !== "atlas_lab_lab_draft" || !Array.isArray(obj.segments)) {
            toast("That file is not an Atlas Lab draft file."); return;
          }
          if (!state.customStage && obj.record_id && data.records[obj.record_id]) {
            state.specimenId = obj.record_id;
          }
          var undec2 = !state.customStage && isUndec(rec());
          state.segments[workKey()] = obj.segments.map(function (sg) {
            return { bbox_norm: Array.isArray(sg.bbox_norm) ? sg.bbox_norm : [0, 0, 0.12, 0.12],
              status: sg.status || "UNCERTAIN",
              label: undec2 ? "" : ((sg.sign_label||sg.user_label) || ""), note: (sg.sign_note||sg.user_note) || "" };
          });
          if ((obj.lab_work||obj.personal_work) && !undec2) {
            var wk3 = workOf(workKey());
            wk3.transcription = (obj.lab_work||obj.personal_work).transcription || "";
            wk3.transliteration = (obj.lab_work||obj.personal_work).transliteration || "";
            wk3.translation = (obj.lab_work||obj.personal_work).translation || "";
            wk3.notes = (obj.lab_work||obj.personal_work).notes || "";
          }
          state.selectedSeg = -1; saveDrafts(true);
          toast("Local draft file opened for this tablet — " + obj.segments.length +
            " marks. The local working draft is stored in this browser.");
        } catch (err) { toast("That file could not be read as a draft."); }
      }
      if (file.text) file.text().then(done, function () { toast("Draft file could not be opened in this browser."); });
      else {
        var rd = new FileReader();
        rd.onload = function () { done(String(rd.result || "")); };
        rd.onerror = function () { toast("Draft file could not be opened in this browser."); };
        rd.readAsText(file);
      }
    });
    if (!window.__fcProgressWired) { window.__fcProgressWired = true;
      window.addEventListener("scroll", function () {
        var bar = document.querySelector("[data-fc-progress]");
        if (!bar) return;
        var doc = document.documentElement;
        var max = doc.scrollHeight - window.innerHeight;
        bar.style.width = (max > 0 ? Math.min(100, Math.max(0, window.scrollY / max * 100)) : 0) + "%";
      }, { passive: true });
    }
    if (state.intent === "reader") { fcEnsure(); if (window.__atlasPendingText && (window.__atlasPendingText.openId || window.__atlasPendingText.shelf || window.__atlasPendingText.query)) { var _p = window.__atlasPendingText; window.__atlasPendingText = null; setTimeout(function(){ window.__atlasOpenText(_p); }, 0); } }
    render();
    return { state: state, counts: C,
      setIntent: function (intent) {
        state.intent = intent === "reader" ? "reader" : "lab";
        state.tab = "read"; state.glossary = false; state.evidenceOpen = false; state.controlsOpen = false;
        state.toast = "";
        if (state.intent === "reader") {
          state.plain = true; state.fcSound = false;
          state.fcMode = true;
          if (window.__atlasPendingText && (window.__atlasPendingText.openId || window.__atlasPendingText.shelf || window.__atlasPendingText.query)) { var _p2 = window.__atlasPendingText; window.__atlasPendingText = null; resetReaderList(); window.__atlasOpenText(_p2); }
          else { state.fcOpen = ""; resetReaderList(); fcEnsure(); }
        } else {
          clearReader();
        }
        render("top");
      }, dashboardCounts: function () { return dashboardCounts(data); },
      pipelineOf: function (id) { return pipelineOf(data, id, { segments: state.segments[id] || [] }); },
      discoveryPool: function (o) { return discoveryPool(data, o); },
      setReaderHover: function (line, token, seg) {
        state.readerHoverLine = line; state.readerHoverToken = token; state.readerHoverSeg = seg;
      },
      paintReaderSync: function () {}, render: render };
  }

  var api = { mount: mount, LABELS: LABELS, SIMILARITY_CLASSES: SIMILARITY_CLASSES,
    CHAR_STATUSES: CHAR_STATUSES, UNDECIPHERED_STATUSES: UNDECIPHERED_STATUSES,
    DISCLAIMER: DISCLAIMER, counts: counts, compareRecords: compareRecords,
    buildExport: buildExport, exportMarkdown: exportMarkdown,
    licenceClass: licenceClass, licenceClassLabel: licenceClassLabel,
    isOpenQueueLicence: isOpenQueueLicence, isOpenImageLicence: isOpenImageLicence,
    dashboardCounts: dashboardCounts, pipelineOf: pipelineOf, discoveryPool: discoveryPool,
    provenanceMode: provenanceMode, editionOf: editionOf, BASELINE: BASELINE,
    baselineCardHtml: baselineCardHtml, tokenKindOf: tokenKindOf,
    tokenSourceField: tokenSourceField, tokensOfLine: tokensOfLine,
    PIPELINE_STATUSES: PIPELINE_STATUSES,
    LAB_TABS: LAB_TABS, plainLabel: plainLabel };
  global.AtlasLab = api;
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  /* Harness autoload only when explicitly marked; integration lazy-loads. */
  if (typeof document !== "undefined") {
    var root = document.querySelector("[data-lab-autoload]");
    if (root) {
      fetch(root.getAttribute("data-lab-autoload")).then(function (r) { return r.json(); })
        .then(function (data) { mount(root, { data: data }); })
        .catch(function () {
          root.innerHTML = '<div class="lab-root"><p>Lab data failed to load. ' +
            "Serve this folder over http (fetch does not work from file:// in most browsers).</p></div>";
        });
    }
  }
})(typeof window !== "undefined" ? window : globalThis);
