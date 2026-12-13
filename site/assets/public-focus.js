/* Copyright 2026 TitleChain Foundation. SPDX-License-Identifier: Apache-2.0 */
(()=>{'use strict';if(window.__m5PublicFocusInstalled)return;window.__m5PublicFocusInstalled=true;const script=document.currentScript,site=script.dataset.m5FocusSite,isLabs=site==='labs';let panel=null,oldMain=null;const root=new URL('../',script.src),isHome=()=>{const p=location.pathname;return(p===root.pathname||p===root.pathname+'index.html')&&(!location.hash||location.hash==='#/'||location.hash==='#top');};
function apply(){const active=isHome(),main=document.querySelector('main:not(#m5-focused-main)');if(!main)return;oldMain=main;if(!active){document.documentElement.dataset.m5PublicFocus='false';if(panel){panel.remove();panel=null;}oldMain.hidden=false;return;}if(!panel||!panel.isConnected){panel=document.createElement('main');panel.id='m5-focused-main';panel.innerHTML=isLabs?`<section class="m5-focus-hero"><div><p class="m5-focus-label">M5Labs · Scientific reference tools</p><h1>Scientific tools.<br>Human-led discovery.</h1><p>Explore calculators with clear methods, stated assumptions and results you can inspect. Begin with BankofMe, then discover the wider scientific families.</p><a class="m5-focus-button" href="${root}instruments/accounts/bom/">Try BankofMe</a><a class="m5-focus-secondary" href="${root}calculator-families/">Browse calculator families</a><p class="m5-focus-status">Public reference examples · Scientific review pending</p></div><img src="${root}instruments/assets/accounts/bom.png" alt="BankofMe scientific reference calculator" width="460" height="600"></section><details class="m5-focus-resources"><summary>Research and resources</summary><nav aria-label="Research resources"><a href="${root}research/">Research programs</a><a href="${root}whitepapers/">Papers</a><a href="${root}m5flow/">M5Flow research</a><a href="${root}observatory/">Research Observatory</a><a href="https://github.com/TitleChain-Foundation/icsn-standards">Standards</a><a href="${root}#about">About the research</a><a href="https://titlechainfoundation.org/">TitleChain Foundation</a><a href="${root}about/">Licensing and attribution</a></nav></details>`:`<section class="m5-focus-hero m5-focus-public-hero"><div>
<p class="m5-focus-label">TitleChain Foundation · M5 Sovereign Commons</p>
<h1>Human authority.<br>Public accountability.</h1>
<p>Explore what governments and institutions are deciding, the records behind those decisions, and their effects on people, communities and the economy.</p>
<a class="m5-focus-button" href="${root}global-index/">Explore current issues</a>
<a class="m5-focus-secondary" href="${root}observatory/">Read public submissions</a>
<p class="m5-focus-status">Open evidence · Independent analysis · Human-led review</p>
</div></section>
<section class="m5-focus-current" aria-labelledby="m5-focus-current-title">
<h2 id="m5-focus-current-title">On the public record</h2>
<div class="m5-focus-current-grid">
<article><p class="m5-focus-label">DECEMBER 11 · SENT EMAIL VERIFIED · PUBLIC REVIEW COPY</p><h3>Accountable synthetic intelligence</h3><p>TitleChain Foundation and M5Labs submitted the TRACE Act framework for review. Read the submitted documents and recorded status.</p><a href="${root}observatory/submissions/2026-12-11-hr11301/as-submitted/TitleChain-Foundation-M5Labs-Strategic-Policy-Framework-HR11301.pdf">Read submitted framework →</a></article>
<article><p class="m5-focus-label">PUBLIC LAW 119-155 · IMPLEMENTATION WATCH</p><h3>BAAJA / H.R. 2347</h3><p>Now enacted. Follow continuing questions across energy, land, permitting, survivor justice and economic impacts.</p><a href="${root}global-index/">Explore issues and source history →</a></article>
<article><p class="m5-focus-label">REGULATORY RECORD</p><h3>SEC public comments</h3><p>Explore existing regulatory submissions, evidence and independent monitoring.</p><a href="${root}sec-observatory/">Open SEC Observatory →</a></article>
</div></section>
<section class="m5-focus-quicklinks" aria-label="Other public resources"><a href="${root}global-index/#m5fifty">M5Fifty</a><a href="${root}observatory/participate/">Participate</a><a href="https://m5labs-8770fb.gitlab.io/research/">Research</a><a href="#/programs/">Projects &amp; programs</a><a href="#/tools/">Tools &amp; calculators</a><a href="${root}library/">Documentation</a><a href="https://github.com/TitleChain-Foundation/icsn-standards">Open standards</a></section>`;panel.insertAdjacentHTML('beforeend','<p class="m5-focus-status">© 2026 TitleChain Foundation · <a href="https://titlechainfoundation.org/contact">Contact</a> · Public software and artwork retain their applicable licenses.</p>');main.before(panel);}document.documentElement.dataset.m5PublicFocus=String(active);panel.hidden=!active;oldMain.hidden=active;}
let queued=false;function schedule(){if(!queued){queued=true;requestAnimationFrame(()=>{queued=false;apply();});}}
new MutationObserver(schedule).observe(document.documentElement,{childList:true,subtree:true});window.addEventListener('hashchange',schedule);if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',schedule);else schedule();
if (!isLabs) {
  document.addEventListener('click', event => {
    const link = event.target.closest('#m5-shared-header .m5-nav-brand, #m5-shared-header [data-m5-nav-id="site-commons"]');
    if (!link || event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    if (link.href === location.href && isHome()) {
      event.preventDefault();
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
  });
}
})();
