// Telefona yüklenen uygulama (ana ekrandan açılınca) için açılış efekti.
// Android'in kendi açılış ekranı (manifest: mavi zemin + logo) bittiği anda aynı mavi ekranda
// logo büyüyüp parlar, "Almanca Okulum" yazısı belirir ve ekran yukarı kayarak açılır.
// Yalnızca yüklü uygulamada ve oturumun ilk açılışında görünür; tarayıcıda hiç çıkmaz.
// Test için: herhangi bir sayfaya ?aq-splash=1 eklenebilir.

import "@fontsource/nunito/800.css";

const SCRIPT = `(function(){try{
var q=location.search.indexOf('aq-splash=1')>-1;
var sa=(window.matchMedia&&matchMedia('(display-mode: standalone)').matches)||navigator.standalone===true;
if(!q&&(!sa||sessionStorage.getItem('aq_splash_done')))return;
sessionStorage.setItem('aq_splash_done','1');
var d=document.documentElement;d.classList.add('aq-splash');
var rm=matchMedia('(prefers-reduced-motion: reduce)').matches;
setTimeout(function(){d.classList.add('aq-splash-out');},rm?500:1500);
setTimeout(function(){d.classList.remove('aq-splash','aq-splash-out');var e=document.getElementById('aq-splash');if(e)e.remove();},rm?800:2100);
}catch(e){}})();`;

const CSS = `
#aq-splash{display:none}
html.aq-splash{overflow:hidden}
html.aq-splash #aq-splash{display:flex;position:fixed;inset:0;z-index:2147483000;flex-direction:column;align-items:center;justify-content:center;
  background:radial-gradient(120% 80% at 50% 45%,#2B6DFF 0%,#0052FD 45%,#003FD0 100%);color:#fff;
  transition:transform .6s cubic-bezier(.7,0,.3,1),opacity .6s ease}
html.aq-splash-out #aq-splash{transform:translateY(-100%);opacity:.6}
#aq-splash .aq-logo-wrap{position:relative;display:flex;align-items:center;justify-content:center}
#aq-splash .aq-ring{position:absolute;width:150px;height:150px;border-radius:50%;border:2px solid rgba(255,255,255,.55);opacity:0;animation:aq-ring 1.3s ease-out .25s both}
#aq-splash .aq-ring.r2{animation-delay:.55s}
#aq-splash img{width:96px;height:auto;animation:aq-pop .9s cubic-bezier(.2,.9,.3,1.25) both}
#aq-splash .aq-name{margin-top:26px;font:800 22px/1.1 Nunito,ui-rounded,system-ui,sans-serif;letter-spacing:.01em;opacity:0;animation:aq-up .5s ease-out .55s both}
#aq-splash .aq-tag{margin-top:6px;font:600 13px/1.3 system-ui,sans-serif;color:rgba(255,255,255,.8);opacity:0;animation:aq-up .5s ease-out .75s both}
@keyframes aq-pop{0%{transform:scale(1)}40%{transform:scale(1.14)}70%{transform:scale(.97)}100%{transform:scale(1.02)}}
@keyframes aq-ring{0%{transform:scale(.6);opacity:.8}100%{transform:scale(2.1);opacity:0}}
@keyframes aq-up{0%{transform:translateY(10px);opacity:0}100%{transform:translateY(0);opacity:1}}
@media (prefers-reduced-motion: reduce){#aq-splash *{animation:none!important;opacity:1!important}html.aq-splash-out #aq-splash{transform:none;opacity:0}}
`;

export default function AppSplash() {
  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <div id="aq-splash" aria-hidden="true">
        <div className="aq-logo-wrap">
          <span className="aq-ring" />
          <span className="aq-ring r2" />
          <img src="/images/logo-white.png" alt="" />
        </div>
        <div className="aq-name">Almanca Okulum</div>
        <div className="aq-tag">Almanca öğren, sınavına hazırlan</div>
      </div>
      <script dangerouslySetInnerHTML={{ __html: SCRIPT }} />
    </>
  );
}
