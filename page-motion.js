"use strict";
(() => {
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 const native=typeof document.startViewTransition==='function';
 document.documentElement.dataset.motion=native?'native':'fallback';
 if(native)return;
 document.documentElement.classList.add('motion-fallback');
 let leaving=false;
 document.addEventListener('click',event=>{
  const link=event.target.closest('a[href]');if(!link||leaving||event.defaultPrevented||event.button!==0||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey||link.target||link.hasAttribute('download')||reduced.matches)return;
  const url=new URL(link.href,location.href);if(url.origin!==location.origin||url.pathname===location.pathname||!/^https?:$/.test(url.protocol))return;
  event.preventDefault();leaving=true;document.documentElement.classList.add('page-leaving');setTimeout(()=>location.assign(url.href),130);
 });
 window.addEventListener('pageshow',()=>{leaving=false;document.documentElement.classList.remove('page-leaving');});
})();
