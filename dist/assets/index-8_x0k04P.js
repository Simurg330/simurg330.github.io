(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))s(i);new MutationObserver(i=>{for(const a of i)if(a.type==="childList")for(const n of a.addedNodes)n.tagName==="LINK"&&n.rel==="modulepreload"&&s(n)}).observe(document,{childList:!0,subtree:!0});function r(i){const a={};return i.integrity&&(a.integrity=i.integrity),i.referrerPolicy&&(a.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?a.credentials="include":i.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function s(i){if(i.ep)return;i.ep=!0;const a=r(i);fetch(i.href,a)}})();const k="simurg_ux_",w={get(e,t=null){try{const r=window.localStorage.getItem(k+e);return r!==null?JSON.parse(r):t}catch{return t}},set(e,t){try{window.localStorage.setItem(k+e,JSON.stringify(t))}catch{}}},h={brand:{name:"Simurg"},navigation:[{id:"home",label:"Başlangıç",numeral:"0"},{id:"about",label:"Hakkımda",numeral:"I"},{id:"skills",label:"Yetkinlikler",numeral:"II"},{id:"projects",label:"Projeler",numeral:"III"},{id:"writing",label:"Yazılar",numeral:"IV"},{id:"journey",label:"Deneyim & Eğitim",numeral:"V"},{id:"contact",label:"İletişim",numeral:"VI"}],atmosphere:{defaultEnabled:!0,fogPuffCount:8,parallaxFactor:.22},architectureLayers:[{id:"presentation",name:"Sunum & UI Katmanı",tech:"Tailwind CSS + Modüler Bileşenler",path:"src/components/*"},{id:"state",name:"Durum (State) Katmanı",tech:"Reactive Pub/Sub Store",path:"src/state/store.js"},{id:"service",name:"Servis & İş Mantığı Katmanı",tech:"API, Storage & Canvas Atmosfer Motoru",path:"src/services/*"},{id:"data",name:"Veri & Konfigürasyon Katmanı",tech:"Yapılandırılmış Veri Modeli",path:"src/data/* & src/config/*"},{id:"server",name:"Sunucu & API Katmanı",tech:"Node.js HTTP / Vite Middleware",path:"server/api.js & server/index.js"}]};class A{constructor(){this.state={activeSection:"home",scrollProgress:0,projectCategory:"all",skillCategory:"all",selectedProject:null,architectureModalOpen:!1,mobileMenuOpen:!1,atmosphereEnabled:w.get("atmosphere_enabled",h.atmosphere.defaultEnabled),serverStatus:{online:!1,checking:!0,label:"Node.js Katmanı Kontrol Ediliyor..."},contactForm:{submitting:!1,status:null,message:""},toast:null},this.listeners=new Set}getState(){return this.state}setState(t){const r=typeof t=="function"?t(this.state):t;this.state={...this.state,...r},"atmosphereEnabled"in r&&w.set("atmosphere_enabled",this.state.atmosphereEnabled),this.notify()}subscribe(t){return this.listeners.add(t),()=>this.listeners.delete(t)}notify(){for(const t of this.listeners)t(this.state)}showToast(t,r="info"){this.setState({toast:{id:Date.now(),message:t,type:r}}),this._toastTimer&&clearTimeout(this._toastTimer),this._toastTimer=setTimeout(()=>{this.setState({toast:null})},3600)}}const c=new A,v=[{top:"10%",width:78,duration:10.2,delay:.1,waveDuration:3.4,flap:.48,flapDelay:0,endY:"-24px",waveUp:"-28px",waveDown:"22px",rotUp:"-7deg",rotDown:"5deg",color:"#783F97",opacity:.8},{top:"18%",width:94,duration:9.6,delay:.65,waveDuration:3.1,flap:.45,flapDelay:.16,endY:"-32px",waveUp:"-34px",waveDown:"24px",rotUp:"-8deg",rotDown:"5deg",color:"#9e66bd",opacity:.85},{top:"26%",width:56,duration:12.9,delay:.35,waveDuration:4.2,flap:.56,flapDelay:.09,endY:"-14px",waveUp:"22px",waveDown:"-24px",rotUp:"5deg",rotDown:"-6deg",color:"#5c2e75",opacity:.54},{top:"33%",width:72,duration:11.1,delay:1.25,waveDuration:3.6,flap:.5,flapDelay:.24,endY:"12px",waveUp:"-26px",waveDown:"24px",rotUp:"-6deg",rotDown:"6deg",color:"#783F97",opacity:.72},{top:"14%",width:62,duration:12.3,delay:1.85,waveDuration:3.9,flap:.53,flapDelay:.07,endY:"-18px",waveUp:"-22px",waveDown:"20px",rotUp:"-6deg",rotDown:"4deg",color:"#6b3687",opacity:.64},{top:"42%",width:88,duration:10,delay:1.55,waveDuration:3.2,flap:.46,flapDelay:.2,endY:"-22px",waveUp:"-32px",waveDown:"22px",rotUp:"-8deg",rotDown:"5deg",color:"#8d52ad",opacity:.82},{top:"50%",width:54,duration:14.1,delay:.9,waveDuration:4.5,flap:.58,flapDelay:.3,endY:"10px",waveUp:"24px",waveDown:"-20px",rotUp:"5deg",rotDown:"-5deg",color:"#522769",opacity:.48},{top:"38%",width:68,duration:11.7,delay:2.3,waveDuration:3.7,flap:.51,flapDelay:.13,endY:"-12px",waveUp:"-26px",waveDown:"22px",rotUp:"-7deg",rotDown:"5deg",color:"#783F97",opacity:.68},{top:"58%",width:82,duration:10.6,delay:2,waveDuration:3.4,flap:.47,flapDelay:.05,endY:"-24px",waveUp:"-30px",waveDown:"20px",rotUp:"-7deg",rotDown:"4deg",color:"#864ba6",opacity:.76},{top:"66%",width:60,duration:13.4,delay:1.35,waveDuration:4.1,flap:.55,flapDelay:.26,endY:"14px",waveUp:"-20px",waveDown:"24px",rotUp:"-5deg",rotDown:"6deg",color:"#63317d",opacity:.58},{top:"22%",width:76,duration:11,delay:2.75,waveDuration:3.5,flap:.49,flapDelay:.17,endY:"-20px",waveUp:"-32px",waveDown:"18px",rotUp:"-8deg",rotDown:"4deg",color:"#783F97",opacity:.74},{top:"74%",width:52,duration:14.6,delay:2.15,waveDuration:4.6,flap:.6,flapDelay:.11,endY:"-10px",waveUp:"20px",waveDown:"-22px",rotUp:"4deg",rotDown:"-6deg",color:"#572a6e",opacity:.46},{top:"46%",width:96,duration:9.8,delay:3.1,waveDuration:3.2,flap:.45,flapDelay:.22,endY:"-28px",waveUp:"-36px",waveDown:"22px",rotUp:"-8deg",rotDown:"5deg",color:"#a874c7",opacity:.85},{top:"63%",width:66,duration:12.2,delay:3.5,waveDuration:3.8,flap:.52,flapDelay:.14,endY:"-8px",waveUp:"-24px",waveDown:"22px",rotUp:"-6deg",rotDown:"5deg",color:"#783F97",opacity:.66}];class D{constructor(){this.fogCanvas=null,this.batContainer=null,this.starContainer=null,this.fx=null,this.width=0,this.height=0,this.running=!1,this.rafId=null,this.puffs=[],this.hasLaunchedBats=!1,this.hasInitializedStars=!1,this.handleResize=this.resize.bind(this)}injectBatStyles(){if(typeof document>"u")return;let t=document.getElementById("simurg-bat-flight-styles");t||(t=document.createElement("style"),t.id="simurg-bat-flight-styles",document.head.appendChild(t)),t.textContent=`
      @keyframes simurgStarLifecycle {
        0% {
          opacity: 0;
          transform: scale(0.6);
        }
        50% {
          opacity: var(--star-max-op, 0.82);
          transform: scale(1.1);
        }
        100% {
          opacity: 0;
          transform: scale(0.6);
        }
      }

      .starfield-speck {
        position: absolute;
        border-radius: 9999px;
        opacity: 0;
        pointer-events: none;
        will-change: opacity, transform;
        animation-name: simurgStarLifecycle;
        animation-duration: var(--star-dur, 5.5s);
        animation-delay: var(--star-delay, -2s);
        animation-timing-function: ease-in-out;
        animation-iteration-count: infinite;
        animation-direction: normal;
      }

      .starfield-sparkle {
        position: absolute;
        opacity: 0;
        pointer-events: none;
        will-change: opacity, transform;
        animation-name: simurgStarLifecycle;
        animation-duration: var(--star-dur, 6s);
        animation-delay: var(--star-delay, -1.5s);
        animation-timing-function: ease-in-out;
        animation-iteration-count: infinite;
        animation-direction: normal;
      }

      @keyframes batFlyAcross {
        0% {
          transform: translate3d(-240px, 0px, 0);
        }
        100% {
          transform: translate3d(calc(114vw + 260px), var(--bat-end-y, -20px), 0);
        }
      }

      @keyframes batOpacityEnvelope {
        0% {
          opacity: 0;
        }
        7% {
          opacity: var(--bat-opacity, 0.72);
        }
        93% {
          opacity: var(--bat-opacity, 0.72);
        }
        100% {
          opacity: 0;
        }
      }

      @keyframes batGlideWave {
        0% {
          transform: translate3d(0, var(--bat-wave-up, -28px), 0) rotate(var(--bat-rot-up, -7deg));
        }
        100% {
          transform: translate3d(0, var(--bat-wave-down, 22px), 0) rotate(var(--bat-rot-down, 5deg));
        }
      }

      @keyframes batWingFlapLeft {
        0% {
          transform: rotate(24deg) scaleY(0.75) skewY(-6deg);
        }
        100% {
          transform: rotate(-25deg) scaleY(0.84) skewY(7deg);
        }
      }

      @keyframes batWingFlapRight {
        0% {
          transform: rotate(-24deg) scaleY(0.75) skewY(6deg);
        }
        100% {
          transform: rotate(25deg) scaleY(0.84) skewY(-7deg);
        }
      }

      @keyframes batBodyBob {
        0% {
          transform: translateY(3px);
        }
        100% {
          transform: translateY(-4px);
        }
      }

      .bat-flyer {
        position: absolute;
        left: -12%;
        opacity: 0;
        pointer-events: none;
        will-change: transform, opacity;
        animation-name: batFlyAcross, batOpacityEnvelope;
        animation-duration: var(--bat-duration, 11s), var(--bat-duration, 11s);
        animation-delay: var(--bat-delay, 0s), var(--bat-delay, 0s);
        animation-timing-function: linear, linear;
        animation-iteration-count: 1, 1;
        animation-fill-mode: forwards, forwards;
      }

      .bat-glide-arc {
        will-change: transform;
        animation: batGlideWave var(--bat-wave-duration, 3.5s) ease-in-out var(--bat-delay, 0s) infinite alternate;
      }

      .bat-svg {
        display: block;
        width: 100%;
        height: auto;
        overflow: visible;
        filter: drop-shadow(0 0 12px rgba(120, 63, 151, 0.38));
        animation: batBodyBob var(--bat-flap, 0.5s) ease-in-out var(--bat-flap-delay, 0s) infinite alternate;
      }

      .bat-wing-left {
        transform-origin: 56px 28px;
        animation: batWingFlapLeft var(--bat-flap, 0.5s) ease-in-out var(--bat-flap-delay, 0s) infinite alternate;
      }

      .bat-wing-right {
        transform-origin: 64px 28px;
        animation: batWingFlapRight var(--bat-flap, 0.5s) ease-in-out var(--bat-flap-delay, 0s) infinite alternate;
      }
    `}init(t,r,s=!0){if(this.fogCanvas=t,this.batContainer=this.ensureBatContainer(r),this.injectBatStyles(),this.initStarfield(),this.fogCanvas){this.fx=this.fogCanvas.getContext("2d"),this.resize(),window.addEventListener("resize",this.handleResize,{passive:!0});const{fogPuffCount:i}=h.atmosphere;this.puffs=Array.from({length:i},()=>({x:Math.random(),y:.55+Math.random()*.45,r:220+Math.random()*260,s:7e-5+Math.random()*14e-5}))}s&&!this.hasLaunchedBats&&this.launchOneTimeBats(),this.setEnabled(s)}initStarfield(){if(typeof document>"u"||this.hasInitializedStars)return;this.hasInitializedStars=!0;let t=document.getElementById("starfield");if(!t){t=document.createElement("div"),t.id="starfield",t.className="fixed inset-0 z-0 pointer-events-none overflow-hidden",t.setAttribute("aria-hidden","true");const o=document.querySelector(".ambient-backdrop");o&&o.parentNode?o.insertAdjacentElement("afterend",t):document.body.prepend(t)}if(this.starContainer=t,t.dataset.starsReady==="true"&&t.children.length>0)return;t.dataset.starsReady="true",t.innerHTML="";const r=[{color:"#f3e8ff",glow:"rgba(243, 232, 255, 0.78)"},{color:"#c49bd8",glow:"rgba(196, 155, 216, 0.72)"},{color:"#783F97",glow:"rgba(120, 63, 151, 0.85)"}],s=76,i=11,a=document.createDocumentFragment(),n=o=>{const d=(1.5+Math.random()*97).toFixed(2),l=(2+Math.random()*95).toFixed(2);o.style.left=`${d}%`,o.style.top=`${l}%`};for(let o=0;o<s;o++){const d=o<i,l=r[o%r.length],x=(1.5+Math.random()*97).toFixed(2),u=(2+Math.random()*95).toFixed(2),b=4+(o*.53+Math.random()*.8)%4,M=b.toFixed(2),S=(-.1-Math.random()*b).toFixed(2),z=(.75+o%4*.05).toFixed(2);let p;if(d){const g=5+o%3;p=document.createElement("span"),p.className="starfield-sparkle",p.style.width=`${g}px`,p.style.height=`${g}px`,p.style.color=l.color,p.style.filter=`drop-shadow(0 0 4px ${l.glow})`,p.innerHTML=`<svg width="${g}" height="${g}" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path fill="currentColor" d="M12 1.5 C13.1 8.4, 15.6 10.9, 22.5 12 C15.6 13.1, 13.1 15.6, 12 22.5 C10.9 15.6, 8.4 13.1, 1.5 12 C8.4 10.9, 10.9 8.4, 12 1.5 Z"/></svg>`}else{const g=[1.5,1.8,2,2.2,2.5],y=g[o%g.length];p=document.createElement("span"),p.className="starfield-speck",p.style.width=`${y}px`,p.style.height=`${y}px`,p.style.backgroundColor=l.color,p.style.boxShadow=`0 0 ${Math.round(y*3.2)}px ${l.glow}`}p.style.left=`${x}%`,p.style.top=`${u}%`,p.style.setProperty("--star-dur",`${M}s`),p.style.setProperty("--star-delay",`${S}s`),p.style.setProperty("--star-max-op",z),p.addEventListener("animationiteration",()=>{n(p)}),a.appendChild(p)}t.appendChild(a)}ensureBatContainer(t){if(typeof document>"u")return null;const r=t||document.getElementById("bats");if(!r)return null;if(r.tagName&&r.tagName.toLowerCase()==="canvas"){const s=document.createElement("div");return s.id="bats",s.className="fixed inset-0 z-[2] pointer-events-none overflow-hidden",s.setAttribute("aria-hidden","true"),r.replaceWith(s),s}return r}createBatSvgMarkup(){return`
      <div class="bat-glide-arc">
        <svg class="bat-svg" viewBox="0 0 120 64" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <path
            class="bat-wing-left"
            fill="currentColor"
            stroke="none"
            d="M56 25 C43 11 23 7 3 14 C11 22 14 31 11 39 C22 31 31 34 36 43 C42 35 49 36 56 40 Z"
          />
          <path
            class="bat-wing-right"
            fill="currentColor"
            stroke="none"
            d="M64 25 C77 11 97 7 117 14 C109 22 106 31 109 39 C98 31 89 34 84 43 C78 35 71 36 64 40 Z"
          />
          <path
            class="bat-body"
            fill="currentColor"
            stroke="none"
            d="M60 22 L56 12 L54 24 C53 28 53 35 55 41 L60 49 L65 41 C67 35 67 28 66 24 L64 12 Z"
          />
        </svg>
      </div>
    `}launchOneTimeBats(){if(this.hasLaunchedBats||!this.batContainer||(this.hasLaunchedBats=!0,this.batContainer.dataset.batsLaunched==="true"))return;this.batContainer.dataset.batsLaunched="true",this.batContainer.innerHTML="";let t=v.length;const r=()=>{this.batContainer&&this.batContainer.parentNode&&(this.batContainer.style.display="none",this.batContainer.innerHTML="",this.batContainer.remove(),this.batContainer=null)};v.forEach(i=>{const a=document.createElement("div");a.className="bat-flyer",a.style.top=i.top,a.style.width=`${i.width}px`,a.style.color=i.color,a.style.setProperty("--bat-duration",`${i.duration}s`),a.style.setProperty("--bat-delay",`${i.delay}s`),a.style.setProperty("--bat-wave-duration",`${i.waveDuration}s`),a.style.setProperty("--bat-flap",`${i.flap}s`),a.style.setProperty("--bat-flap-delay",`${i.flapDelay}s`),a.style.setProperty("--bat-end-y",i.endY),a.style.setProperty("--bat-wave-up",i.waveUp),a.style.setProperty("--bat-wave-down",i.waveDown),a.style.setProperty("--bat-rot-up",i.rotUp),a.style.setProperty("--bat-rot-down",i.rotDown),a.style.setProperty("--bat-opacity",String(i.opacity)),a.innerHTML=this.createBatSvgMarkup(),a.addEventListener("animationend",n=>{n.animationName==="batFlyAcross"&&(a.remove(),t-=1,t<=0&&r())}),this.batContainer.appendChild(a)});const s=Math.max(...v.map(i=>(i.duration+i.delay)*1e3))+600;setTimeout(r,s)}resize(){this.fogCanvas&&(this.width=window.innerWidth,this.height=window.innerHeight,this.fogCanvas.width=this.width,this.fogCanvas.height=this.height)}setEnabled(t){t&&!this.running?(this.running=!0,this.rafId=requestAnimationFrame(()=>this.loop())):!t&&this.running?(this.running=!1,this.rafId&&cancelAnimationFrame(this.rafId),this.clear(),this.batContainer&&(this.batContainer.style.display="none")):t||(this.clear(),this.batContainer&&(this.batContainer.style.display="none"))}clear(){this.fx&&this.fx.clearRect(0,0,this.width,this.height)}loop(){if(this.running){if(this.clear(),this.fx)for(const t of this.puffs){t.x=(t.x+t.s)%1.3;const r=(t.x-.15)*this.width,s=t.y*this.height,i=this.fx.createRadialGradient(r,s,0,r,s,t.r);i.addColorStop(0,"rgba(120, 63, 151, 0.14)"),i.addColorStop(1,"transparent"),this.fx.fillStyle=i,this.fx.fillRect(r-t.r,s-t.r,t.r*2,t.r*2)}this.rafId=requestAnimationFrame(()=>this.loop())}}}const $=new D;function C(){return typeof window>"u"?!1:(window.location.hostname||"").endsWith("github.io")||window.location.protocol==="file:"}const E={async checkHealth(){if(C())return{online:!1,checking:!1,label:"Statik Mod (Yerel Veri Katmanı)"};try{const e=await fetch("./api/health",{headers:{Accept:"application/json"}});if(!e.ok)throw new Error("API yanıt vermedi");return{online:!0,checking:!1,label:"Node.js API Aktif",details:await e.json()}}catch{return{online:!1,checking:!1,label:"Statik Mod (Yerel Veri Katmanı)"}}},async sendContactMessage(e){if(C()){const s=`Gönderen: ${e.name} (${e.email})

Mesaj:
${e.message}`;return window.location.href=`mailto:iremnaytar5115@gmail.com?subject=${encodeURIComponent((e.subject||"Portfolyo İletişim")+" — "+e.name)}&body=${encodeURIComponent(s)}`,{success:!0,message:"Mesajınız e-posta istemcinize aktarıldı."}}const t=await fetch("./api/contact",{method:"POST",headers:{"Content-Type":"application/json",Accept:"application/json"},body:JSON.stringify(e)}),r=await t.json();if(!t.ok||!r.success)throw new Error(r.error||"Mesaj gönderilirken bir hata oluştu.");return r}},m={hero:{badge:"Selçuk Üniversitesi · Bilgisayar Mühendisliği | HSD Selçuk Core Team Member",subtitle:"YAZILIM GELİŞTİRİCİ",title:"Simurg",tagline:"Karanlığın içinden temiz, hızlı ve zarif dijital deneyimler çıkarıyorum.",primaryCta:{label:"Projelerimi İncele",href:"#projects"},secondaryCta:{label:"İletişime Geç",href:"#contact"}},about:{numeral:"I",title:"Hakkımda",subtitle:"Merakla başlayan, mühendislik disipliniyle büyüyen bir yolculuk.",avatar:"./profil.jpg",avatarAlt:"Simurg - İrem Naz Aytar",paragraphs:["Ben İrem Naz Aytar. Çocukluğumdan beri bilgisayar ve kodlamayla ilgileniyorum. Kablolarla ve civatalarla oynamaktan Arduino kurslarına, oradan da bilgisayar mühendisliği bölümüne... Henüz gelişimin ve kariyerimdeki ilerlemenin çok başlarındayım, ama ilerlemeye ve öğrenmeye hevesliyim. Mutlu yarınlara!"],highlights:[{label:"Akademik Odak",value:"Bilgisayar Mühendisliği @ Selçuk Üniversitesi"},{label:"Topluluk Rolü",value:"Huawei Student Developers — Core Team"},{label:"Tasarım Yaklaşımı",value:"Gotik Estetik & Modern UI/UX Dengesi"}],stats:[{value:"01+",label:"Ödüllü Proje",detail:"National Quality Label"},{value:"04+",label:"Temel Yetkinlik",detail:"Analitik & Sosyal Beceriler"},{value:"06+",label:"Yetkinlik & Odak",detail:"Mühendislik & İletişim"},{value:"2026",label:"Aktif Yolculuk",detail:"Mühendislik & Topluluk"}]},skills:{categories:[{id:"all",label:"Tümü"},{id:"core",label:"Temel Yetkinlikler"},{id:"tech",label:"Teknik Odak & Araçlar"}],items:[{id:"problem-solving",name:"Problem Çözme",category:"core",tag:"Analitik Düşünce"},{id:"leadership",name:"Liderlik & Organizasyon",category:"core",tag:"HSD Core Team"},{id:"creative-thinking",name:"Yaratıcı Düşünme",category:"core",tag:"UI / UX & Konsept"},{id:"teamwork",name:"Takım Çalışması",category:"core",tag:"Uluslararası İşbirliği"},{id:"arduino-hardware",name:"Arduino & Donanım Temelleri",category:"tech",tag:"Gömülü Sistem Merakı"},{id:"technical-writing",name:"Teknik Yazarlık & İletişim",category:"tech",tag:"Medium & İngilizce"}]},projects:{numeral:"III",title:"Projeler",subtitle:"Seçilmiş çalışmalar ve ödüllü topluluk projeleri.",categories:[],items:[{id:"online-speaking-cafe",numeral:"I",title:"Online Speaking Cafe",category:"community",categoryLabel:"eTwinning · Uluslararası Proje",badge:"National Quality Label Ödüllü",featured:!0,summary:"Öğrencilerin İngilizce konuşma yeteneklerini arttırmayı, dijital araçları öğrenmeyi ve okullar arası işbirliği yapmayı amaçlayan ödüllü bir eTwinning projesi.",description:"Online Speaking Cafe projesi kapsamında öğrencilerin belirlediği güncel konular üzerine İngilizce münazaralar ve etkileşimli konuşma oturumları düzenlendi. Dijital web araçlarının etkin kullanımı ve projeye sağladığım aktif katkılarla okuluma Avrupa standartlarında National Quality Label (Ulusal Kalite Etiketi) kazandırdım.",achievements:["Farklı okullardan öğrencilerle İngilizce münazara ve konuşma oturumları","Modern dijital web araçlarıyla interaktif içerik ve işbirliği üretimi","Aktif katılım ve liderlik ile kazanılan National Quality Label başarısı"],tags:["eTwinning","İngilizce","Web Araçları","Münazara","National Quality Label"],link:"https://school-education.ec.europa.eu/en/etwinning/projects/online-speaking-cafe?prefLang=tr",linkLabel:"eTwinning Sayfasını Aç"},{id:"upcoming-placeholder",numeral:"II",isPlaceholder:!0,title:"Gelecek Projeler",summary:"Şimdilik burada görülecek daha fazla bir şey yok, ama gelecekte niceleri eklenecek. Mutlu yarınlara!"}]},writing:{numeral:"IV",title:"Yazılar & Düşünceler",subtitle:"Teknoloji, yazılım yolculuğum ve öğrendiklerim üzerine Medium notlarım.",profileUrl:"https://medium.com/@iremnaytar5115",handle:"@iremnaytar5115",featuredCard:{badge:"Medium Yayınlarım",title:"Simurg’un Kaleminden Teknoloji & Gelişim Notları",description:"Bilgisayar mühendisliği serüvenimde karşılaştığım kavramları, yazılım dünyasına dair gözlemlerimi ve öğrenme sürecimi Medium profilimde paylaşıyorum.",topics:["Yazılım Geliştirme","Bilgisayar Mühendisliği","Teknoloji Notları","Kişisel Gelişim"],ctaLabel:"Medium Profilimde Yazıları Oku"}},journey:{numeral:"V",title:"Deneyim & Eğitim",subtitle:"Akademik temel ve teknoloji topluluklarındaki aktif sorumluluklarım.",experience:[{id:"hsd-core-team",role:"Teknik Etkinlik Komite Üyesi",organization:"Huawei Student Developers (HSD)",period:"2026 – Günümüz",badge:"Core Team Member",description:"Geliştirici ekosistemine yönelik teknik etkinliklerin, atölyelerin ve seminerlerin kurgulanması, konuşmacı ve içerik koordinasyonunun sağlanması süreçlerinde aktif Core Team üyesi olarak görev alıyorum.",skills:["Etkinlik Yönetimi","Teknik Topluluk","Takım Çalışması","Liderlik"]}],education:[{id:"selcuk-ce",degree:"Bilgisayar Mühendisliği (Lisans)",institution:"Selçuk Üniversitesi",period:"2026 – Günümüz",badge:"Mühendislik Fakültesi",description:"Algoritma ve programlama, bilgisayar bilimleri, yazılım tasarımı ve donanım temelleri üzerine kapsamlı mühendislik eğitimi.",skills:["Algoritmalar","Yazılım Mühendisliği","Bilgisayar Mimarisi","Problem Çözme"]}]},contact:{numeral:"VI",title:"İletişim",subtitle:"Birlikte üretmek, projeler üzerine konuşmak veya tanışmak için bana ulaşabilirsiniz.",email:"iremnaytar5115@gmail.com",availability:"Projeler, topluluk işbirlikleri ve staj/öğrenci programları için iletişime açık.",channels:[{id:"email",label:"E-posta",value:"iremnaytar5115@gmail.com",href:"mailto:iremnaytar5115@gmail.com",actionLabel:"E-posta Gönder",icon:"mail"},{id:"github",label:"GitHub",value:"github.com/Simurg330",href:"https://github.com/Simurg330",actionLabel:"Repoları Gör",icon:"github"},{id:"linkedin",label:"LinkedIn",value:"İrem Naz Aytar",href:"https://www.linkedin.com/in/irem-naz-aytar-099982439",actionLabel:"Bağlantı Kur",icon:"linkedin"},{id:"medium",label:"Medium",value:"@iremnaytar5115",href:"https://medium.com/@iremnaytar5115",actionLabel:"Yazıları Oku",icon:"book"}]}};function B(e){const t=h.navigation,r=Math.max(0,t.findIndex(n=>n.id===e.activeSection)),s=r>0?t[r-1]:null,i=r<t.length-1?t[r+1]:null,a=t.map((n,o)=>{const d=o===r;return`
        <button
          type="button"
          data-nav-link="${n.id}"
          data-side-dot="${n.id}"
          aria-label="${n.label}"
          class="side-nav-star ${d?"side-nav-star-active":""}"
        >
          <svg width="10" height="10" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path
              fill="currentColor"
              d="M12 1.5 C13.1 8.4, 15.6 10.9, 22.5 12 C15.6 13.1, 13.1 15.6, 12 22.5 C10.9 15.6, 8.4 13.1, 1.5 12 C8.4 10.9, 10.9 8.4, 12 1.5 Z"
            />
          </svg>
        </button>
      `}).join("");return`
    <!-- Sağ Kenar Göksel (Hilal & Yıldız) Görünüm Navigasyonu (Kutusuz & Çerçevesiz - Desktop Only) -->
    <aside
      id="side-view-controller"
      class="side-view-nav"
      aria-label="Görünümler Arası Göksel Geçiş Kontrolü"
    >
      <!-- Önceki Görünüm (Yukarı Bakan İnce Hilal) -->
      <button
        type="button"
        id="side-nav-prev"
        data-step-dir="prev"
        ${s?`data-nav-link="${s.id}"`:'disabled aria-disabled="true"'}
        aria-label="${s?s.label:"İlk görünüm"}"
        class="side-nav-crescent ${s?"":"side-nav-crescent-hidden"}"
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            fill="currentColor"
            d="M3.5 7.5 C6.5 15.8, 17.5 15.8, 20.5 7.5 C17.8 19.8, 6.2 19.8, 3.5 7.5 Z"
          />
        </svg>
      </button>

      <!-- 4 Köşeli Yıldız Işıltısı Sayfa Göstergeleri -->
      <div class="side-nav-stars">
        ${a}
      </div>

      <!-- Sonraki Görünüm (Aşağı Bakan İnce Hilal) -->
      <button
        type="button"
        id="side-nav-next"
        data-step-dir="next"
        ${i?`data-nav-link="${i.id}"`:'disabled aria-disabled="true"'}
        aria-label="${i?i.label:"Son görünüm"}"
        class="side-nav-crescent ${i?"":"side-nav-crescent-hidden"}"
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            fill="currentColor"
            d="M3.5 16.5 C6.5 8.2, 17.5 8.2, 20.5 16.5 C17.8 4.2, 6.2 4.2, 3.5 16.5 Z"
          />
        </svg>
      </button>
    </aside>
  `}function L(e){const t=h.navigation.map(s=>{const i=e.activeSection===s.id;return`
        <a
          href="#${s.id}"
          data-nav-link="${s.id}"
          class="relative py-1.5 font-display text-[11px] tracking-[0.2em] uppercase transition-colors duration-300 ${i?"text-amethyst-bright":"text-parchment/75 hover:text-amethyst-light"}"
        >
          <span class="text-amethyst/70 mr-1 text-[10px]">${s.numeral}.</span>${s.label}
          <span class="absolute left-0 -bottom-0.5 h-[1.5px] bg-amethyst transition-all duration-300 ${i?"w-full opacity-100":"w-0 opacity-0"}"></span>
        </a>
      `}).join(""),r=h.navigation.map(s=>{const i=e.activeSection===s.id;return`
        <a
          href="#${s.id}"
          data-mobile-nav="${s.id}"
          class="flex items-center justify-between px-4 py-3 rounded border transition-all ${i?"bg-amethyst/20 border-amethyst/60 text-amethyst-bright":"bg-nocturne/60 border-amethyst/15 text-parchment/80 hover:border-amethyst/40"}"
        >
          <span class="font-display text-xs tracking-[0.2em] uppercase">${s.label}</span>
          <span class="font-gothic text-lg text-amethyst">${s.numeral}</span>
        </a>
      `}).join("");return`
    <!-- Okuma İlerleme Çubuğu -->
    <div class="fixed top-0 left-0 right-0 h-[2.5px] bg-obsidian/50 z-50">
      <div
        id="scroll-progress-bar"
        class="h-full bg-gradient-to-r from-amethyst-dark via-amethyst to-amethyst-light shadow-glow transition-[width] duration-75"
        style="width: ${e.scrollProgress}%"
      ></div>
    </div>

    <!-- Üst Navigasyon -->
    <header class="fixed top-0 inset-x-0 z-40 bg-obsidian/85 backdrop-blur-md border-b border-amethyst/20">
      <div class="max-w-7xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-4">
        <!-- Marka & Katman Durumu -->
        <div class="flex items-center gap-3">
          <a href="#home" data-nav-link="home" class="group flex items-center gap-2.5 focus:outline-none">
            <span class="font-gothic text-3xl text-amethyst-light group-hover:text-amethyst-bright transition-colors">
              ${h.brand.name}
            </span>
            <span class="hidden sm:inline-block text-[11px] font-display tracking-[0.18em] uppercase text-amethyst-muted border-l border-amethyst/25 pl-2.5">
              İrem Naz Aytar
            </span>
          </a>

          <!-- Katmanlı Mimari & Node.js Durum Rozeti -->
          <button
            type="button"
            data-action="open-architecture"
            title="Katmanlı Mimari ve Node.js Sistem Durumunu İncele"
            class="hidden md:inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-sanctum/90 border border-amethyst/25 hover:border-amethyst/60 text-[11px] text-parchment/85 transition-all"
          >
            <span class="w-2 h-2 rounded-full ${e.serverStatus.online?"bg-emerald-400 animate-pulse":"bg-amethyst"}"></span>
            <span class="font-sans text-[11px] font-medium">Mimari & Node.js</span>
          </button>
        </div>

        <!-- Masaüstü Menü -->
        <nav class="hidden lg:flex items-center gap-5 xl:gap-6" aria-label="Ana Navigasyon">
          ${t}
        </nav>

        <!-- UX Kontrolleri (Atmosfer Aç/Kapat & Mobil Menü) -->
        <div class="flex items-center gap-2.5">
          <button
            type="button"
            data-action="toggle-atmosphere"
            aria-pressed="${e.atmosphereEnabled}"
            title="Sis ve Yarasa Atmosfer Efektlerini Aç/Kapat (Odak Modu)"
            class="inline-flex items-center gap-2 px-3 py-1.5 rounded border text-xs transition-all duration-300 ${e.atmosphereEnabled?"bg-amethyst/15 border-amethyst/50 text-amethyst-bright":"bg-nocturne border-amethyst/20 text-amethyst-muted hover:text-parchment"}"
          >
            <span class="text-sm">${e.atmosphereEnabled?"✦":"◇"}</span>
            <span class="hidden sm:inline font-display text-[10px] tracking-[0.16em] uppercase">
              Atmosfer: ${e.atmosphereEnabled?"Açık":"Sakin"}
            </span>
          </button>

          <!-- Mobil Menü Butonu -->
          <button
            type="button"
            data-action="toggle-mobile-menu"
            aria-label="Menüyü Aç/Kapat"
            class="lg:hidden inline-flex items-center justify-center w-9 h-9 rounded border border-amethyst/30 bg-nocturne text-amethyst-light hover:border-amethyst"
          >
            ${e.mobileMenuOpen?'<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M6 18L18 6M6 6l12 12"/></svg>':'<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M4 7h16M4 12h16M4 17h16"/></svg>'}
          </button>
        </div>
      </div>

      <!-- Mobil Çekmece Menü -->
      ${e.mobileMenuOpen?`
        <div class="lg:hidden bg-obsidian/95 backdrop-blur-xl border-b border-amethyst/30 px-5 pt-3 pb-6 space-y-3">
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            ${r}
          </div>
          <div class="pt-2 flex items-center justify-between border-t border-amethyst/15 text-xs text-amethyst-muted">
            <span>${e.serverStatus.label}</span>
            <button
              type="button"
              data-action="open-architecture"
              class="text-amethyst-light underline font-display text-[11px] tracking-wider uppercase"
            >
              Katmanlı Mimariyi Gör →
            </button>
          </div>
        </div>
      `:""}
    </header>
    ${B(e)}
  `}function f(e){return`
    <svg
      class="hero-corner-ornament ${e}"
      viewBox="0 0 96 96"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <!-- Dış Gotik Sivri Kemer ve Kıvrımlı Filigran Dalı -->
      <path
        d="M2 74 V18 C2 8 8 2 18 2 H74"
        stroke="#783F97"
        stroke-width="1.6"
        stroke-linecap="round"
      />
      <!-- İç İnce Çift Çizgi Kemer -->
      <path
        d="M9 58 V22 C9 14 14 9 22 9 H58"
        stroke="rgba(216, 180, 254, 0.55)"
        stroke-width="1"
        stroke-linecap="round"
      />
      <!-- Köşe Victoria/Gotik Sarmal Kıvrımları (Scrollwork Tendrils) -->
      <path
        d="M2 38 C14 38 22 30 22 20 C22 13 16 10 12 14 C8 18 12 25 19 25 C29 25 36 16 38 2"
        stroke="rgba(216, 180, 254, 0.72)"
        stroke-width="1.25"
        stroke-linecap="round"
      />
      <path
        d="M20 9 C26 19 35 23 45 20 C51 18 52 12 47 10 C42 8 38 13 41 18"
        stroke="#783F97"
        stroke-width="1.15"
        stroke-linecap="round"
      />
      <path
        d="M9 20 C19 26 23 35 20 45 C18 51 12 52 10 47 C8 42 13 38 18 41"
        stroke="#783F97"
        stroke-width="1.15"
        stroke-linecap="round"
      />
      <!-- Köşe Elmas & Yaprak Rozeti -->
      <path
        d="M6 6 L14 9 L11 11 L9 14 Z"
        fill="rgba(216, 180, 254, 0.8)"
      />
      <circle cx="29" cy="29" r="1.8" fill="rgba(216, 180, 254, 0.65)" />
      <circle cx="52" cy="9" r="1.4" fill="#783F97" />
      <circle cx="9" cy="52" r="1.4" fill="#783F97" />
    </svg>
  `}function j(e){return`
    <svg
      class="hero-edge-crest ${e}"
      viewBox="0 0 220 28"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M4 14 H68 C80 14 86 5 94 5 C100 5 103 11 98 14 C94 16 89 12 92 8"
        stroke="#783F97"
        stroke-width="1.2"
        stroke-linecap="round"
      />
      <path
        d="M216 14 H152 C140 14 134 5 126 5 C120 5 117 11 122 14 C126 16 131 12 128 8"
        stroke="#783F97"
        stroke-width="1.2"
        stroke-linecap="round"
      />
      <path
        d="M74 14 C86 14 92 22 101 20 C106 19 108 15 110 14 C112 15 114 19 119 20 C128 22 134 14 146 14"
        stroke="rgba(216, 180, 254, 0.6)"
        stroke-width="1.1"
        stroke-linecap="round"
      />
      <path
        d="M110 3 L115 14 L110 25 L105 14 Z"
        fill="#783F97"
        stroke="rgba(216, 180, 254, 0.85)"
        stroke-width="1"
      />
      <circle cx="110" cy="14" r="2" fill="#f5eef8" />
      <circle cx="56" cy="14" r="1.6" fill="rgba(216, 180, 254, 0.65)" />
      <circle cx="164" cy="14" r="1.6" fill="rgba(216, 180, 254, 0.65)" />
    </svg>
  `}function K(){const{hero:e}=m;return`
    <section
      id="home"
      class="relative min-h-screen flex flex-col items-center justify-center text-center px-4 sm:px-6 pt-24 pb-16 overflow-hidden"
    >
      <!-- Paralaks Ay ve Genişletilmiş Arka Plan Gotik Kemer -->
      <div id="moon" class="gothic-moon absolute top-[11vh] pointer-events-none"></div>
      <div class="gothic-arch absolute bottom-0 pointer-events-none"></div>

      <!-- Genişletilmiş Gotik Filigran İşlemeli Ana Çerçeve -->
      <div class="hero-gothic-frame relative z-10 flex flex-col items-center">
        <!-- 4 Köşe Gotik Filigran Kıvrımları (Pointer-Events None) -->
        ${f("hero-corner-tl")}
        ${f("hero-corner-tr")}
        ${f("hero-corner-bl")}
        ${f("hero-corner-br")}

        <!-- Üst ve Alt Kenar Orta Gotik Arma Kıvrımları -->
        ${j("hero-crest-top")}
        ${j("hero-crest-bottom")}

        <!-- Üst Başlık -->
        <p class="font-display text-xs sm:text-sm text-amethyst-light tracking-[0.45em] uppercase mb-2">
          ${e.subtitle}
        </p>

        <!-- Ana Gotik Başlık -->
        <h1
          class="font-gothic text-7xl sm:text-8xl md:text-9xl text-amethyst-bright leading-none my-2 select-none"
          style="text-shadow: 0 3px 0 #4a255f, 0 0 45px rgba(120, 63, 151, 0.45);"
        >
          ${e.title}
        </h1>

        <!-- Gotik Süsleme -->
        <div class="flex items-center justify-center gap-4 text-amethyst my-5" aria-hidden="true">
          <span class="w-20 sm:w-28 h-[1px] bg-gradient-to-r from-transparent to-amethyst"></span>
          <span class="text-sm tracking-[0.4em] text-amethyst-light">✦ ❖ ✦</span>
          <span class="w-20 sm:w-28 h-[1px] bg-gradient-to-l from-transparent to-amethyst"></span>
        </div>

        <!-- Slogan -->
        <p class="font-serif italic text-xl sm:text-2xl text-parchment/95 max-w-2xl leading-relaxed">
          “${e.tagline}”
        </p>

        <!-- Aksiyon Butonları -->
        <div class="mt-8 flex flex-wrap items-center justify-center gap-4">
          <a href="${e.primaryCta.href}" data-nav-link="projects" class="gothic-btn-primary">
            <span>${e.primaryCta.label}</span>
            <span aria-hidden="true">→</span>
          </a>
          <a href="${e.secondaryCta.href}" data-nav-link="contact" class="gothic-btn-secondary">
            <span>${e.secondaryCta.label}</span>
          </a>
        </div>

        <!-- Kutusuz, Zarif Akademik & Topluluk Alt Başlığı (Geniş Çerçeve İçinde Tek/Dengeli Satır) -->
        <p class="mt-9 pt-6 w-full max-w-3xl border-t border-amethyst/25 font-display text-xs sm:text-[13px] tracking-[0.18em] uppercase text-amethyst-light/95 leading-relaxed">
          ${e.badge}
        </p>

        <!-- Yükseltilmiş Gotik "Keşfet" CTA Butonu (Hakkımda Görünümüne Doğrudan Geçiş) -->
        <div class="mt-7">
          <a
            href="#about"
            data-nav-link="about"
            class="group inline-flex items-center justify-center gap-3.5 px-10 py-4 rounded-sm bg-gradient-to-r from-sanctum/95 via-amethyst/25 to-sanctum/95 hover:from-amethyst/25 hover:via-amethyst/40 hover:to-amethyst/25 border border-amethyst hover:border-amethyst-bright text-amethyst-bright font-display text-sm sm:text-base tracking-[0.28em] uppercase shadow-glow hover:shadow-glow-lg transition-all duration-300 hover:-translate-y-0.5 active:scale-[0.99]"
          >
            <span class="text-amethyst-light group-hover:rotate-45 transition-transform duration-300">✦</span>
            <span>Keşfet</span>
            <span class="text-amethyst-light group-hover:translate-x-1 transition-transform duration-300">→</span>
          </a>
        </div>
      </div>
    </section>
  `}function P(){return`
    <!-- Üst Kemer Tacı Gotik Filigran İşlemesi -->
    <svg
      class="portrait-filigree portrait-filigree-crown"
      viewBox="0 0 260 140"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        class="filigree-stroke-primary"
        d="M12 134 C12 62 64 14 130 14 C196 14 248 62 248 134"
        stroke="currentColor"
        stroke-width="1.4"
        stroke-linecap="round"
      />
      <path
        class="filigree-stroke-secondary"
        d="M84 18 C98 6 114 4 130 14 C146 4 162 6 176 18"
        stroke="currentColor"
        stroke-width="1.35"
        stroke-linecap="round"
      />
      <path
        class="filigree-stroke-secondary"
        d="M52 40 C42 28 52 16 64 22 C72 26 68 36 60 35"
        stroke="currentColor"
        stroke-width="1.2"
        stroke-linecap="round"
      />
      <path
        class="filigree-stroke-secondary"
        d="M208 40 C218 28 208 16 196 22 C188 26 192 36 200 35"
        stroke="currentColor"
        stroke-width="1.2"
        stroke-linecap="round"
      />
      <path
        class="filigree-fill-accent"
        d="M130 1 L135 12 L130 22 L125 12 Z"
        fill="currentColor"
      />
      <circle class="filigree-fill-accent" cx="102" cy="15" r="1.8" fill="currentColor" />
      <circle class="filigree-fill-accent" cx="158" cy="15" r="1.8" fill="currentColor" />
    </svg>

    <!-- Sol Alt Köşe Gotik Filigran Kıvrımı -->
    <svg
      class="portrait-filigree portrait-filigree-bl"
      viewBox="0 0 72 72"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        class="filigree-stroke-primary"
        d="M4 10 V54 C4 63 9 68 18 68 H62"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-linecap="round"
      />
      <path
        class="filigree-stroke-secondary"
        d="M4 34 C14 34 20 42 20 50 C20 56 14 58 11 54 C8 50 12 44 18 45 C26 46 32 54 34 68"
        stroke="currentColor"
        stroke-width="1.25"
        stroke-linecap="round"
      />
      <circle class="filigree-fill-accent" cx="24" cy="48" r="1.7" fill="currentColor" />
    </svg>

    <!-- Sağ Alt Köşe Gotik Filigran Kıvrımı -->
    <svg
      class="portrait-filigree portrait-filigree-br"
      viewBox="0 0 72 72"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        class="filigree-stroke-primary"
        d="M4 10 V54 C4 63 9 68 18 68 H62"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-linecap="round"
      />
      <path
        class="filigree-stroke-secondary"
        d="M4 34 C14 34 20 42 20 50 C20 56 14 58 11 54 C8 50 12 44 18 45 C26 46 32 54 34 68"
        stroke="currentColor"
        stroke-width="1.25"
        stroke-linecap="round"
      />
      <circle class="filigree-fill-accent" cx="24" cy="48" r="1.7" fill="currentColor" />
    </svg>
  `}function H(){const{about:e}=m,t=e.paragraphs.map(i=>`
      <p class="text-parchment/90 font-sans text-base sm:text-[17px] leading-relaxed">
        ${i}
      </p>
    `).join(""),r=e.highlights.map(i=>`
      <div class="p-3.5 rounded bg-sanctum/70 border border-amethyst/20 flex flex-col justify-between">
        <span class="font-display text-[10px] tracking-[0.18em] uppercase text-amethyst">${i.label}</span>
        <span class="mt-1 font-sans text-xs sm:text-sm font-medium text-amethyst-bright">${i.value}</span>
      </div>
    `).join(""),s=e.stats.map(i=>`
      <div class="gothic-card p-5 text-center">
        <b class="block font-display text-2xl sm:text-3xl text-amethyst-light">${i.value}</b>
        <span class="mt-1 block font-display text-[11px] tracking-[0.16em] uppercase text-amethyst-bright">
          ${i.label}
        </span>
        <span class="mt-1 block font-sans text-xs text-amethyst-muted">${i.detail}</span>
      </div>
    `).join("");return`
    <section id="about" class="pt-28 pb-24 px-5 sm:px-8 max-w-6xl mx-auto min-h-[calc(100vh-140px)] flex flex-col justify-center">
      <!-- Bölüm Başlığı -->
      <div class="mb-12">
        <div class="flex items-center gap-4">
          <span class="font-display text-sm text-amethyst tracking-[0.25em] px-3 py-1 border border-amethyst/35 bg-sanctum/80">
            ${e.numeral}
          </span>
          <h2 class="font-gothic text-4xl sm:text-5xl text-amethyst-bright font-normal">
            ${e.title}
          </h2>
          <div class="flex-1 h-[1px] bg-gradient-to-r from-amethyst-dark to-transparent"></div>
        </div>
        <p class="mt-3 font-serif italic text-lg sm:text-xl text-amethyst-muted">
          ${e.subtitle}
        </p>
      </div>

      <!-- Biyografi & Portre Grid -->
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        <!-- Portre Çerçevesi ve Gotik Filigran Hover Parlaması -->
        <div class="lg:col-span-4 flex flex-col items-center">
          <div class="portrait-wrapper relative p-2.5 flex items-center justify-center group">
            ${P()}
            <div class="portrait-frame relative w-60 h-80 sm:w-64 sm:h-84 bg-gradient-to-b from-sanctum to-obsidian overflow-hidden">
              <img
                src="${e.avatar}"
                alt="${e.avatarAlt}"
                class="w-full h-full object-cover object-[47%_30%] saturate-[0.92] contrast-[1.04] group-hover:scale-105 transition-transform duration-700"
                onerror="this.style.display='none'; this.nextElementSibling.style.display='grid';"
              />
              <div class="hidden w-full h-full place-items-center font-gothic text-7xl text-amethyst">
                S
              </div>
            </div>
          </div>
          <div class="mt-3 text-center">
            <span class="font-display text-xs tracking-[0.22em] uppercase text-amethyst-light">
              Simurg · İrem Naz Aytar
            </span>
          </div>
        </div>

        <!-- Hikaye ve Öne Çıkanlar -->
        <div class="lg:col-span-8 space-y-6">
          <div class="gothic-card p-6 sm:p-8 space-y-4">
            ${t}
            <div class="pt-4 grid grid-cols-1 sm:grid-cols-3 gap-3 border-t border-amethyst/15">
              ${r}
            </div>
          </div>

          <!-- İstatistik Kartları -->
          <div class="grid grid-cols-2 sm:grid-cols-4 gap-4">
            ${s}
          </div>
        </div>
      </div>
    </section>
  `}function I(e){const{skills:t}=m,r=e.skillCategory==="all"?t.items:t.items.filter(a=>a.category===e.skillCategory),s=t.categories.map(a=>{const n=e.skillCategory===a.id;return`
        <button
          type="button"
          data-skill-filter="${a.id}"
          class="filter-pill ${n?"filter-pill-active":"filter-pill-idle"}"
        >
          ${a.label}
        </button>
      `}).join(""),i=r.map(a=>`
      <div class="gothic-card p-5 flex items-center justify-between gap-3">
        <h4 class="font-display text-sm tracking-[0.1em] uppercase text-amethyst-bright flex items-center gap-2.5">
          <span class="text-amethyst text-xs">◆</span>
          <span>${a.name}</span>
        </h4>
        <span class="px-3 py-1 text-[11px] font-sans rounded bg-amethyst/15 border border-amethyst/30 text-amethyst-light shrink-0">
          ${a.tag}
        </span>
      </div>
    `).join("");return`
    <section id="skills" class="pt-28 pb-24 px-5 sm:px-8 max-w-6xl mx-auto min-h-[calc(100vh-140px)] flex flex-col justify-center">
      <div class="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
        <div class="flex-1">
          <div class="flex items-center gap-4">
            <span class="font-display text-sm text-amethyst tracking-[0.25em] px-3 py-1 border border-amethyst/35 bg-sanctum/80">
              II
            </span>
            <h2 class="font-gothic text-4xl sm:text-5xl text-amethyst-bright font-normal">
              Yetkinlik & Teknoloji Matrisi
            </h2>
            <div class="flex-1 h-[1px] bg-gradient-to-r from-amethyst-dark to-transparent"></div>
          </div>
          <p class="mt-3 font-serif italic text-lg sm:text-xl text-amethyst-muted">
            Sosyal liderlik becerileri ile mühendislik odağının dengeli birleşimi.
          </p>
        </div>

        <div class="flex flex-wrap gap-2">
          ${s}
        </div>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        ${i}
      </div>
    </section>
  `}function T(e){const{projects:t}=m,r=!e.projectCategory||e.projectCategory==="all"?t.items:t.items.filter(a=>a.category===e.projectCategory),s=(t.categories||[]).map(a=>{const n=e.projectCategory===a.id;return`
        <button
          type="button"
          data-project-filter="${a.id}"
          class="filter-pill ${n?"filter-pill-active":"filter-pill-idle"}"
        >
          ${a.label}
        </button>
      `}).join(""),i=r.map(a=>{if(a.isPlaceholder)return`
          <article class="gothic-card h-full p-7 sm:p-9 flex flex-col items-center justify-center text-center border-dashed border-amethyst/30 hover:translate-y-0 hover:shadow-none select-none">
            <!-- Arka Plan Romen Rakamı -->
            <span class="absolute top-4 right-6 font-gothic text-5xl text-amethyst/15 select-none">
              ${a.numeral}
            </span>

            <div class="max-w-md mx-auto py-8 flex flex-col items-center">
              <div class="w-12 h-12 rounded-full bg-sanctum/80 border border-amethyst/30 flex items-center justify-center text-amethyst-light mb-5">
                <span class="text-lg tracking-widest">✦</span>
              </div>

              <span class="font-display text-[10px] tracking-[0.22em] uppercase text-amethyst-muted mb-3">
                Gelecek Vizyonu · Yer Tutucu
              </span>

              <p class="font-serif italic text-xl sm:text-2xl text-amethyst-bright leading-relaxed">
                "${a.summary}"
              </p>

              <div class="mt-6 flex items-center justify-center gap-3 text-amethyst/40">
                <span class="w-10 h-[1px] bg-gradient-to-r from-transparent to-amethyst/40"></span>
                <span class="text-xs tracking-[0.3em]">❖</span>
                <span class="w-10 h-[1px] bg-gradient-to-l from-transparent to-amethyst/40"></span>
              </div>
            </div>
          </article>
        `;const n=(a.tags||[]).map(d=>`
          <span class="px-2.5 py-1 text-[11px] font-display tracking-wider border border-amethyst/30 bg-sanctum/70 text-amethyst-light">
            ${d}
          </span>
        `).join(""),o=(a.achievements||[]).map(d=>`
          <li class="flex items-start gap-2 text-xs sm:text-sm text-parchment/80 font-sans">
            <span class="text-amethyst mt-0.5">✦</span>
            <span>${d}</span>
          </li>
        `).join("");return`
        <article class="gothic-card h-full p-7 flex flex-col justify-between group">
          <!-- Arka Plan Romen Rakamı -->
          <span class="absolute top-4 right-6 font-gothic text-5xl text-amethyst/15 group-hover:text-amethyst/30 transition-colors select-none">
            ${a.numeral}
          </span>

          <div>
            <!-- Üst Kategori & Ödül Rozeti -->
            <div class="flex flex-wrap items-center gap-2 mb-3 pr-10">
              <span class="font-display text-[10px] tracking-[0.18em] uppercase text-amethyst-muted">
                ${a.categoryLabel}
              </span>
              ${a.badge?`
                <span class="px-2.5 py-0.5 rounded-full text-[11px] font-sans font-medium bg-amethyst/20 border border-amethyst/45 text-amethyst-bright">
                  ★ ${a.badge}
                </span>
              `:""}
            </div>

            <!-- Proje Başlığı -->
            <h3 class="font-display text-xl sm:text-2xl text-amethyst-bright tracking-wide mb-3 group-hover:text-amethyst-light transition-colors">
              ${a.title}
            </h3>

            <!-- Özet -->
            <p class="font-sans text-sm sm:text-[15px] text-parchment/85 leading-relaxed mb-4">
              ${a.summary}
            </p>

            <!-- Kazanımlar Listesi -->
            <ul class="space-y-1.5 mb-6 border-l-2 border-amethyst/30 pl-3.5">
              ${o}
            </ul>
          </div>

          <div>
            <!-- Etiketler -->
            <div class="flex flex-wrap gap-2 mb-6">
              ${n}
            </div>

            <!-- Aksiyon Çubuğu -->
            <div class="pt-4 border-t border-amethyst/15 flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                data-open-project="${a.id}"
                class="font-display text-xs tracking-[0.18em] uppercase text-amethyst-light hover:text-amethyst-bright inline-flex items-center gap-1.5 transition-colors"
              >
                <span>Detayları İncele</span>
                <span>✦</span>
              </button>

              ${a.link?`
                <a
                  href="${a.link}"
                  ${a.link.startsWith("http")?'target="_blank" rel="noopener noreferrer"':""}
                  class="px-3.5 py-1.5 bg-amethyst/15 hover:bg-amethyst/30 border border-amethyst/40 text-amethyst-bright font-display text-[11px] tracking-[0.16em] uppercase transition-all"
                >
                  ${a.linkLabel||"Projeyi Gör"} →
                </a>
              `:""}
            </div>
          </div>
        </article>
      `}).join("");return`
    <section id="projects" class="pt-28 pb-24 px-5 sm:px-8 max-w-6xl mx-auto min-h-[calc(100vh-140px)] flex flex-col justify-center">
      <!-- Başlık ve Filtreler -->
      <div class="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
        <div class="flex-1">
          <div class="flex items-center gap-4">
            <span class="font-display text-sm text-amethyst tracking-[0.25em] px-3 py-1 border border-amethyst/35 bg-sanctum/80">
              ${t.numeral}
            </span>
            <h2 class="font-gothic text-4xl sm:text-5xl text-amethyst-bright font-normal">
              ${t.title}
            </h2>
            <div class="flex-1 h-[1px] bg-gradient-to-r from-amethyst-dark to-transparent"></div>
          </div>
          <p class="mt-3 font-serif italic text-lg sm:text-xl text-amethyst-muted">
            ${t.subtitle}
          </p>
        </div>

        ${s?`
          <!-- Kategori Sekmeleri -->
          <div class="flex flex-wrap gap-2">
            ${s}
          </div>
        `:""}
      </div>

      <!-- Proje Kartları Grid (2 Kart Ortalı & Simetrik Düzen) -->
      <div class="grid grid-cols-1 md:grid-cols-2 gap-7 items-stretch max-w-5xl mx-auto">
        ${i}
      </div>
    </section>
  `}function Y(){const{writing:e}=m,t=e.featuredCard.topics.map(r=>`
      <span class="px-3 py-1 text-xs font-display tracking-wider border border-amethyst/30 bg-obsidian/60 text-amethyst-light">
        ◆ ${r}
      </span>
    `).join("");return`
    <!-- III. YAZILAR BÖLÜMÜ -->
    <section id="writing" class="pt-28 pb-24 px-5 sm:px-8 max-w-6xl mx-auto min-h-[calc(100vh-140px)] flex flex-col justify-center">
      <div class="mb-10">
        <div class="flex items-center gap-4">
          <span class="font-display text-sm text-amethyst tracking-[0.25em] px-3 py-1 border border-amethyst/35 bg-sanctum/80">
            ${e.numeral}
          </span>
          <h2 class="font-gothic text-4xl sm:text-5xl text-amethyst-bright font-normal">
            ${e.title}
          </h2>
          <div class="flex-1 h-[1px] bg-gradient-to-r from-amethyst-dark to-transparent"></div>
        </div>
        <p class="mt-3 font-serif italic text-lg sm:text-xl text-amethyst-muted">
          ${e.subtitle}
        </p>
      </div>

      <!-- Medium Vitrin Kartı -->
      <div class="gothic-card p-8 sm:p-10 relative overflow-hidden">
        <span class="absolute -bottom-6 right-6 font-gothic text-[120px] text-amethyst/10 select-none pointer-events-none">
          M
        </span>

        <div class="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div class="lg:col-span-8 space-y-4">
            <div class="inline-flex items-center gap-2 px-3 py-1 rounded bg-amethyst/15 border border-amethyst/35 text-xs font-display tracking-widest uppercase text-amethyst-light">
              <span>✎ ${e.featuredCard.badge}</span>
              <span class="text-amethyst-muted">|</span>
              <span class="font-sans normal-case">${e.handle}</span>
            </div>

            <h3 class="font-display text-2xl sm:text-3xl text-amethyst-bright">
              ${e.featuredCard.title}
            </h3>

            <p class="font-sans text-sm sm:text-base text-parchment/85 leading-relaxed max-w-2xl">
              ${e.featuredCard.description}
            </p>

            <div class="pt-2 flex flex-wrap gap-2">
              ${t}
            </div>
          </div>

          <div class="lg:col-span-4 flex lg:justify-end">
            <a
              href="${e.profileUrl}"
              target="_blank"
              rel="noopener noreferrer"
              class="gothic-btn-primary w-full sm:w-auto text-center"
            >
              <span>${e.featuredCard.ctaLabel}</span>
              <span>↗</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  `}function G(){const{journey:e}=m,t=e.experience.map(s=>`
      <div class="relative pl-8 pb-4">
        <span class="absolute left-0 top-6 w-3.5 h-3.5 rotate-45 bg-obsidian border-2 border-amethyst shadow-glow"></span>
        <div class="gothic-card p-6 sm:p-7">
          <div class="flex flex-wrap items-center justify-between gap-2 mb-2">
            <span class="font-display text-xs tracking-[0.18em] uppercase text-amethyst">
              ${s.period}
            </span>
            <span class="px-2.5 py-0.5 rounded text-xs font-sans font-medium bg-amethyst/20 border border-amethyst/40 text-amethyst-bright">
              ${s.badge}
            </span>
          </div>
          <h4 class="font-display text-lg sm:text-xl text-amethyst-bright mb-1">
            ${s.role}
          </h4>
          <p class="font-serif italic text-base sm:text-lg text-amethyst-light mb-3">
            ${s.organization}
          </p>
          <p class="font-sans text-sm text-parchment/80 leading-relaxed mb-4">
            ${s.description}
          </p>
          <div class="flex flex-wrap gap-2">
            ${s.skills.map(i=>`<span class="px-2.5 py-0.5 text-[11px] font-sans bg-sanctum border border-amethyst/25 text-amethyst-muted">${i}</span>`).join("")}
          </div>
        </div>
      </div>
    `).join(""),r=e.education.map(s=>`
      <div class="relative pl-8 pb-4">
        <span class="absolute left-0 top-6 w-3.5 h-3.5 rotate-45 bg-obsidian border-2 border-amethyst-light shadow-glow"></span>
        <div class="gothic-card p-6 sm:p-7">
          <div class="flex flex-wrap items-center justify-between gap-2 mb-2">
            <span class="font-display text-xs tracking-[0.18em] uppercase text-amethyst">
              ${s.period}
            </span>
            <span class="px-2.5 py-0.5 rounded text-xs font-sans font-medium bg-sanctum border border-amethyst/35 text-amethyst-light">
              ${s.badge}
            </span>
          </div>
          <h4 class="font-display text-lg sm:text-xl text-amethyst-bright mb-1">
            ${s.degree}
          </h4>
          <p class="font-serif italic text-base sm:text-lg text-amethyst-light mb-3">
            ${s.institution}
          </p>
          <p class="font-sans text-sm text-parchment/80 leading-relaxed mb-4">
            ${s.description}
          </p>
          <div class="flex flex-wrap gap-2">
            ${s.skills.map(i=>`<span class="px-2.5 py-0.5 text-[11px] font-sans bg-sanctum border border-amethyst/25 text-amethyst-muted">${i}</span>`).join("")}
          </div>
        </div>
      </div>
    `).join("");return`
    <!-- IV. DENEYİM & EĞİTİM ZAMAN ÇİZELGESİ -->
    <section id="journey" class="pt-28 pb-24 px-5 sm:px-8 max-w-6xl mx-auto min-h-[calc(100vh-140px)] flex flex-col justify-center">
      <div class="mb-12">
        <div class="flex items-center gap-4">
          <span class="font-display text-sm text-amethyst tracking-[0.25em] px-3 py-1 border border-amethyst/35 bg-sanctum/80">
            ${e.numeral}
          </span>
          <h2 class="font-gothic text-4xl sm:text-5xl text-amethyst-bright font-normal">
            ${e.title}
          </h2>
          <div class="flex-1 h-[1px] bg-gradient-to-r from-amethyst-dark to-transparent"></div>
        </div>
        <p class="mt-3 font-serif italic text-lg sm:text-xl text-amethyst-muted">
          ${e.subtitle}
        </p>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-2 gap-10">
        <!-- Deneyim Sütunu -->
        <div>
          <div class="flex items-center gap-3 mb-6">
            <span class="text-amethyst text-lg">✦</span>
            <h3 class="font-display text-base tracking-[0.2em] uppercase text-amethyst-light">
              Topluluk & Deneyim
            </h3>
          </div>
          <div class="relative before:content-[''] before:absolute before:left-[6px] before:top-6 before:bottom-4 before:w-[1px] before:bg-gradient-to-b before:from-amethyst before:to-transparent">
            ${t}
          </div>
        </div>

        <!-- Eğitim Sütunu -->
        <div>
          <div class="flex items-center gap-3 mb-6">
            <span class="text-amethyst text-lg">❖</span>
            <h3 class="font-display text-base tracking-[0.2em] uppercase text-amethyst-light">
              Akademik Eğitim
            </h3>
          </div>
          <div class="relative before:content-[''] before:absolute before:left-[6px] before:top-6 before:bottom-4 before:w-[1px] before:bg-gradient-to-b before:from-amethyst-light before:to-transparent">
            ${r}
          </div>
        </div>
      </div>
    </section>
  `}function N(e){switch(e){case"mail":return'<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.6" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>';case"github":return'<svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path fill-rule="evenodd" clip-rule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/></svg>';case"linkedin":return'<svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M19 3a2 2 0 012 2v14a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h14m-.5 15.5v-5.3a3.26 3.26 0 00-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 011.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 001.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 00-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z"/></svg>';default:return'<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.6" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"/></svg>'}}function F(e){const{contact:t}=m,r=t.channels.map(s=>`
      <a
        href="${s.href}"
        ${s.href.startsWith("http")?'target="_blank" rel="noopener noreferrer"':""}
        class="gothic-card p-5 flex items-center justify-between gap-4 group"
      >
        <div class="flex items-center gap-3.5 min-w-0">
          <div class="w-10 h-10 rounded bg-sanctum border border-amethyst/30 flex items-center justify-center text-amethyst-light group-hover:text-amethyst-bright group-hover:border-amethyst transition-colors shrink-0">
            ${N(s.icon)}
          </div>
          <div class="min-w-0">
            <span class="block font-display text-xs tracking-[0.16em] uppercase text-amethyst-muted">
              ${s.label}
            </span>
            <span class="block font-sans text-sm text-amethyst-bright truncate">
              ${s.value}
            </span>
          </div>
        </div>
        <span class="font-display text-[11px] tracking-widest uppercase text-amethyst group-hover:translate-x-1 transition-transform shrink-0">
          →
        </span>
      </a>
    `).join("");return`
    <section id="contact" class="pt-28 pb-24 px-5 sm:px-8 max-w-6xl mx-auto min-h-[calc(100vh-140px)] flex flex-col justify-center">
      <!-- Bölüm Başlığı -->
      <div class="mb-12">
        <div class="flex items-center gap-4">
          <span class="font-display text-sm text-amethyst tracking-[0.25em] px-3 py-1 border border-amethyst/35 bg-sanctum/80">
            ${t.numeral}
          </span>
          <h2 class="font-gothic text-4xl sm:text-5xl text-amethyst-bright font-normal">
            ${t.title}
          </h2>
          <div class="flex-1 h-[1px] bg-gradient-to-r from-amethyst-dark to-transparent"></div>
        </div>
        <p class="mt-3 font-serif italic text-lg sm:text-xl text-amethyst-muted">
          ${t.subtitle}
        </p>
      </div>

      <div class="space-y-5">
        <div class="p-4 sm:p-5 rounded bg-sanctum/80 border border-amethyst/25 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div class="flex items-start sm:items-center gap-3">
            <span class="w-2.5 h-2.5 rounded-full bg-emerald-400 mt-1.5 sm:mt-0 shrink-0"></span>
            <p class="font-sans text-xs sm:text-sm text-parchment/90 leading-relaxed">
              ${t.availability}
            </p>
          </div>
          <button
            type="button"
            data-action="copy-email"
            class="inline-flex items-center gap-1.5 font-display text-[11px] tracking-[0.16em] uppercase text-amethyst-light hover:text-amethyst-bright shrink-0"
          >
            <span>📋 E-posta Adresini Kopyala</span>
          </button>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
          ${r}
        </div>
      </div>
    </section>
  `}function O(e){const t=e.selectedProject,r=t?`
    <div
      class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-obsidian/85 backdrop-blur-md"
      data-action="backdrop-close"
    >
      <div class="gothic-card max-w-xl w-full p-7 sm:p-9 relative max-h-[90vh] overflow-y-auto" onclick="event.stopPropagation()">
        <button
          type="button"
          data-action="close-modal"
          aria-label="Kapat"
          class="absolute top-5 right-5 w-9 h-9 rounded border border-amethyst/30 bg-obsidian text-amethyst-light hover:border-amethyst flex items-center justify-center"
        >
          ✕
        </button>

        <div class="flex items-center gap-2 mb-3">
          <span class="font-display text-xs tracking-[0.2em] uppercase text-amethyst">
            Bölüm ${t.numeral}
          </span>
          <span class="text-amethyst/40">•</span>
          <span class="font-display text-xs tracking-wider uppercase text-amethyst-muted">
            ${t.categoryLabel}
          </span>
        </div>

        <h3 class="font-display text-2xl sm:text-3xl text-amethyst-bright mb-4">
          ${t.title}
        </h3>

        <p class="font-sans text-sm sm:text-base text-parchment/90 leading-relaxed mb-6">
          ${t.description}
        </p>

        <div class="mb-6">
          <h4 class="font-display text-xs tracking-[0.18em] uppercase text-amethyst-light mb-3">
            Öne Çıkan Kazanımlar & Detaylar
          </h4>
          <ul class="space-y-2 border-l-2 border-amethyst/40 pl-4">
            ${(t.achievements||[]).map(a=>`
              <li class="font-sans text-xs sm:text-sm text-parchment/85 flex items-start gap-2">
                <span class="text-amethyst">✦</span>
                <span>${a}</span>
              </li>
            `).join("")}
          </ul>
        </div>

        <div class="flex flex-wrap gap-2 mb-7">
          ${(t.tags||[]).map(a=>`<span class="px-3 py-1 text-xs font-display border border-amethyst/30 bg-sanctum text-amethyst-light">${a}</span>`).join("")}
        </div>

        <div class="flex flex-wrap items-center justify-end gap-3 pt-4 border-t border-amethyst/20">
          <button type="button" data-action="close-modal" class="gothic-btn-secondary">
            Kapat
          </button>
          ${t.link?`
            <a
              href="${t.link}"
              ${t.link.startsWith("http")?'target="_blank" rel="noopener noreferrer"':""}
              data-action="close-modal"
              class="gothic-btn-primary"
            >
              <span>${t.linkLabel||"Projeye Git"}</span>
              <span>↗</span>
            </a>
          `:""}
        </div>
      </div>
    </div>
  `:"",s=e.architectureModalOpen?`
    <div
      class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-obsidian/85 backdrop-blur-md"
      data-action="backdrop-close"
    >
      <div class="gothic-card max-w-2xl w-full p-7 sm:p-9 relative max-h-[90vh] overflow-y-auto" onclick="event.stopPropagation()">
        <button
          type="button"
          data-action="close-modal"
          aria-label="Kapat"
          class="absolute top-5 right-5 w-9 h-9 rounded border border-amethyst/30 bg-obsidian text-amethyst-light hover:border-amethyst flex items-center justify-center"
        >
          ✕
        </button>

        <div class="inline-flex items-center gap-2 px-3 py-1 mb-3 rounded bg-amethyst/15 border border-amethyst/35 text-xs font-display tracking-widest uppercase text-amethyst-light">
          <span>✦ Sistem Mimarisi & Node.js Katmanı</span>
        </div>

        <h3 class="font-display text-2xl text-amethyst-bright mb-2">
          5 Katmanlı Frontend & Node.js Mimarisi
        </h3>
        <p class="font-sans text-xs sm:text-sm text-amethyst-muted mb-6">
          Uygulama; sorumlulukların ayrılması (Separation of Concerns) prensibiyle aşağıdaki bağımsız katmanlardan oluşur:
        </p>

        <div class="space-y-3 mb-6">
          ${h.architectureLayers.map((a,n)=>`
            <div class="p-3.5 rounded bg-sanctum/80 border border-amethyst/25 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div class="flex items-center gap-3">
                <span class="w-7 h-7 rounded bg-amethyst/20 border border-amethyst/40 font-display text-xs text-amethyst-bright flex items-center justify-center">
                  0${n+1}
                </span>
                <div>
                  <h4 class="font-display text-xs tracking-wider uppercase text-amethyst-bright">
                    ${a.name}
                  </h4>
                  <p class="font-sans text-xs text-parchment/75">${a.tech}</p>
                </div>
              </div>
              <code class="text-[11px] font-mono px-2.5 py-1 rounded bg-obsidian/80 border border-amethyst/20 text-amethyst-light">
                ${a.path}
              </code>
            </div>
          `).join("")}
        </div>

        <div class="p-4 rounded bg-obsidian/90 border border-amethyst/30 flex items-center justify-between text-xs font-sans">
          <div class="flex items-center gap-2.5">
            <span class="w-2.5 h-2.5 rounded-full ${e.serverStatus.online?"bg-emerald-400":"bg-amethyst"}"></span>
            <span class="text-parchment">Çalışma Zamanı Durumu: <b>${e.serverStatus.label}</b></span>
          </div>
          <code class="text-amethyst-light">npm run dev</code>
        </div>
      </div>
    </div>
  `:"",i=e.toast?`
    <div class="fixed bottom-6 right-6 z-50 gothic-card px-5 py-3.5 border-amethyst shadow-glow-lg flex items-center gap-3 max-w-sm">
      <span class="text-amethyst-light text-lg">✦</span>
      <p class="font-sans text-xs sm:text-sm text-amethyst-bright">${e.toast.message}</p>
    </div>
  `:"";return`
    ${r}
    ${s}
    ${i}

    <footer class="relative z-10 border-t border-amethyst/20 bg-obsidian/90 py-12 px-5 sm:px-8 text-center">
      <div class="max-w-6xl mx-auto flex flex-col items-center gap-4">
        <div class="flex items-center justify-center gap-4 text-amethyst">
          <span class="w-16 h-[1px] bg-gradient-to-r from-transparent to-amethyst"></span>
          <span class="text-xs tracking-[0.35em]">✦ ❖ ✦</span>
          <span class="w-16 h-[1px] bg-gradient-to-l from-transparent to-amethyst"></span>
        </div>

        <p class="font-gothic text-2xl text-amethyst-light">Simurg</p>

        <p class="font-sans text-xs sm:text-sm text-amethyst-muted">
          © 2026 Simurg (İrem Naz Aytar) · Gecenin kanatları altında · Katmanlı Mimari & Tailwind CSS
        </p>

        <div class="flex items-center gap-6 pt-2 text-xs font-display tracking-[0.18em] uppercase text-amethyst-light">
          <a href="#home" data-nav-link="home" class="hover:text-amethyst-bright transition-colors">Başlangıç'a Dön ↑</a>
          <button
            type="button"
            data-action="open-architecture"
            class="hover:text-amethyst-bright transition-colors"
          >
            Mimari Katmanlar
          </button>
        </div>
      </div>
    </footer>
  `}function V(e){const t=h.navigation.map(s=>{const i=e.activeSection===s.id;return`
        <a
          href="#${s.id}"
          data-nav-link="${s.id}"
          class="relative py-1.5 font-display text-[11px] tracking-[0.2em] uppercase transition-colors duration-300 ${i?"text-amethyst-bright":"text-parchment/75 hover:text-amethyst-light"}"
        >
          <span class="text-amethyst/70 mr-1 text-[10px]">${s.numeral}.</span>${s.label}
          <span class="absolute left-0 -bottom-0.5 h-[1.5px] bg-amethyst transition-all duration-300 ${i?"w-full opacity-100":"w-0 opacity-0"}"></span>
        </a>
      `}).join(""),r=h.navigation.map(s=>{const i=e.activeSection===s.id;return`
        <a
          href="#${s.id}"
          data-mobile-nav="${s.id}"
          class="flex items-center justify-between px-4 py-3 rounded border transition-all ${i?"bg-amethyst/20 border-amethyst/60 text-amethyst-bright":"bg-nocturne/60 border-amethyst/15 text-parchment/80 hover:border-amethyst/40"}"
        >
          <span class="font-display text-xs tracking-[0.2em] uppercase">${s.label}</span>
          <span class="font-gothic text-lg text-amethyst">${s.numeral}</span>
        </a>
      `}).join("");return`
    <!-- Okuma İlerleme Çubuğu -->
    <div class="fixed top-0 left-0 right-0 h-[2.5px] bg-obsidian/50 z-50">
      <div
        id="scroll-progress-bar"
        class="h-full bg-gradient-to-r from-amethyst-dark via-amethyst to-amethyst-light shadow-glow transition-[width] duration-75"
        style="width: ${e.scrollProgress}%"
      ></div>
    </div>

    <!-- Üst Navigasyon -->
    <header class="fixed top-0 inset-x-0 z-40 bg-obsidian/85 backdrop-blur-md border-b border-amethyst/20">
      <div class="max-w-7xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-4">
        <!-- Marka & Katman Durumu -->
        <div class="flex items-center gap-3">
          <a href="#home" class="group flex items-center gap-2.5 focus:outline-none">
            <span class="font-gothic text-3xl text-amethyst-light group-hover:text-amethyst-bright transition-colors">
              ${h.brand.name}
            </span>
            <span class="hidden sm:inline-block text-[11px] font-display tracking-[0.18em] uppercase text-amethyst-muted border-l border-amethyst/25 pl-2.5">
              İrem Naz Aytar
            </span>
          </a>

          <!-- Katmanlı Mimari & Node.js Durum Rozeti -->
          <button
            type="button"
            data-action="open-architecture"
            title="Katmanlı Mimari ve Node.js Sistem Durumunu İncele"
            class="hidden md:inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-sanctum/90 border border-amethyst/25 hover:border-amethyst/60 text-[11px] text-parchment/85 transition-all"
          >
            <span class="w-2 h-2 rounded-full ${e.serverStatus.online?"bg-emerald-400 animate-pulse":"bg-amethyst"}"></span>
            <span class="font-sans text-[11px] font-medium">Mimari & Node.js</span>
          </button>
        </div>

        <!-- Masaüstü Menü -->
        <nav class="hidden lg:flex items-center gap-7" aria-label="Ana Navigasyon">
          ${t}
        </nav>

        <!-- UX Kontrolleri (Atmosfer Aç/Kapat & Mobil Menü) -->
        <div class="flex items-center gap-2.5">
          <button
            type="button"
            data-action="toggle-atmosphere"
            aria-pressed="${e.atmosphereEnabled}"
            title="Sis ve Yarasa Atmosfer Efektlerini Aç/Kapat (Odak Modu)"
            class="inline-flex items-center gap-2 px-3 py-1.5 rounded border text-xs transition-all duration-300 ${e.atmosphereEnabled?"bg-amethyst/15 border-amethyst/50 text-amethyst-bright":"bg-nocturne border-amethyst/20 text-amethyst-muted hover:text-parchment"}"
          >
            <span class="text-sm">${e.atmosphereEnabled?"✦":"◇"}</span>
            <span class="hidden sm:inline font-display text-[10px] tracking-[0.16em] uppercase">
              Atmosfer: ${e.atmosphereEnabled?"Açık":"Sakin"}
            </span>
          </button>

          <!-- Mobil Menü Butonu -->
          <button
            type="button"
            data-action="toggle-mobile-menu"
            aria-label="Menüyü Aç/Kapat"
            class="lg:hidden inline-flex items-center justify-center w-9 h-9 rounded border border-amethyst/30 bg-nocturne text-amethyst-light hover:border-amethyst"
          >
            ${e.mobileMenuOpen?'<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M6 18L18 6M6 6l12 12"/></svg>':'<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M4 7h16M4 12h16M4 17h16"/></svg>'}
          </button>
        </div>
      </div>

      <!-- Mobil Çekmece Menü -->
      ${e.mobileMenuOpen?`
        <div class="lg:hidden bg-obsidian/95 backdrop-blur-xl border-b border-amethyst/30 px-5 pt-3 pb-6 space-y-3">
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            ${r}
          </div>
          <div class="pt-2 flex items-center justify-between border-t border-amethyst/15 text-xs text-amethyst-muted">
            <span>${e.serverStatus.label}</span>
            <button
              type="button"
              data-action="open-architecture"
              class="text-amethyst-light underline font-display text-[11px] tracking-wider uppercase"
            >
              Katmanlı Mimariyi Gör →
            </button>
          </div>
        </div>
      `:""}
    </header>
  `}function U(){const{hero:e}=m;return`
    <section
      id="home"
      class="relative min-h-screen flex flex-col items-center justify-center text-center px-6 pt-24 pb-16 overflow-hidden"
    >
      <!-- Paralaks Ay ve Gotik Kemer -->
      <div id="moon" class="gothic-moon absolute top-[13vh] pointer-events-none"></div>
      <div class="gothic-arch absolute bottom-0 pointer-events-none"></div>

      <!-- İçerik Katmanı -->
      <div class="relative z-10 max-w-3xl mx-auto flex flex-col items-center">
        <!-- Durum Rozeti -->
        <div class="inline-flex items-center gap-2 px-4 py-1.5 mb-6 rounded-full bg-sanctum/80 border border-amethyst/30 backdrop-blur-md">
          <span class="w-1.5 h-1.5 rounded-full bg-amethyst-light animate-ping"></span>
          <span class="text-xs font-sans text-parchment/90 tracking-wide">${e.badge}</span>
        </div>

        <!-- Üst Başlık -->
        <p class="font-display text-xs sm:text-sm text-amethyst tracking-[0.45em] uppercase mb-2">
          ${e.subtitle}
        </p>

        <!-- Ana Gotik Başlık -->
        <h1
          class="font-gothic text-7xl sm:text-8xl md:text-9xl text-amethyst-bright leading-none my-2 select-none"
          style="text-shadow: 0 3px 0 #4a3a68, 0 0 45px rgba(157, 134, 194, 0.35);"
        >
          ${e.title}
        </h1>

        <!-- Gotik Süsleme -->
        <div class="flex items-center justify-center gap-4 text-amethyst my-5" aria-hidden="true">
          <span class="w-20 sm:w-28 h-[1px] bg-gradient-to-r from-transparent to-amethyst"></span>
          <span class="text-sm tracking-[0.4em]">✦ ❖ ✦</span>
          <span class="w-20 sm:w-28 h-[1px] bg-gradient-to-l from-transparent to-amethyst"></span>
        </div>

        <!-- Slogan -->
        <p class="font-serif italic text-xl sm:text-2xl text-parchment/90 max-w-xl leading-relaxed">
          “${e.tagline}”
        </p>

        <!-- Aksiyon Butonları -->
        <div class="mt-9 flex flex-wrap items-center justify-center gap-4">
          <a href="${e.primaryCta.href}" class="gothic-btn-primary">
            <span>${e.primaryCta.label}</span>
            <span aria-hidden="true">→</span>
          </a>
          <a href="${e.secondaryCta.href}" class="gothic-btn-secondary">
            <span>${e.secondaryCta.label}</span>
          </a>
        </div>

        <!-- Hızlı Erişim Etiketleri -->
        <div class="mt-12 grid grid-cols-3 gap-4 sm:gap-8 pt-6 border-t border-amethyst/15 text-center">
          <div>
            <span class="block font-display text-xs text-amethyst-light tracking-widest uppercase">Mimari</span>
            <span class="text-xs text-amethyst-muted">Katmanlı Yapı & Tailwind</span>
          </div>
          <div>
            <span class="block font-display text-xs text-amethyst-light tracking-widest uppercase">Topluluk</span>
            <span class="text-xs text-amethyst-muted">HSD Core Team Üyesi</span>
          </div>
          <div>
            <span class="block font-display text-xs text-amethyst-light tracking-widest uppercase">Başarı</span>
            <span class="text-xs text-amethyst-muted">National Quality Label</span>
          </div>
        </div>
      </div>

      <!-- Kaydırma İpucu -->
      <a
        href="#about"
        class="absolute bottom-6 font-display text-[11px] text-amethyst tracking-[0.3em] uppercase animate-float-slow hover:text-amethyst-bright transition-colors"
      >
        Keşfet ▾
      </a>
    </section>
  `}function R(e){const{about:t,skills:r}=m,s=e.skillCategory==="all"?r.items:r.items.filter(l=>l.category===e.skillCategory),i=t.paragraphs.map(l=>`
      <p class="text-parchment/90 font-sans text-base sm:text-[17px] leading-relaxed">
        ${l}
      </p>
    `).join(""),a=t.highlights.map(l=>`
      <div class="p-3.5 rounded bg-sanctum/70 border border-amethyst/20 flex flex-col justify-between">
        <span class="font-display text-[10px] tracking-[0.18em] uppercase text-amethyst">${l.label}</span>
        <span class="mt-1 font-sans text-xs sm:text-sm font-medium text-amethyst-bright">${l.value}</span>
      </div>
    `).join(""),n=t.stats.map(l=>`
      <div class="gothic-card p-5 text-center">
        <b class="block font-display text-2xl sm:text-3xl text-amethyst-light">${l.value}</b>
        <span class="mt-1 block font-display text-[11px] tracking-[0.16em] uppercase text-amethyst-bright">
          ${l.label}
        </span>
        <span class="mt-1 block font-sans text-xs text-amethyst-muted">${l.detail}</span>
      </div>
    `).join(""),o=r.categories.map(l=>{const x=e.skillCategory===l.id;return`
        <button
          type="button"
          data-skill-filter="${l.id}"
          class="filter-pill ${x?"filter-pill-active":"filter-pill-idle"}"
        >
          ${l.label}
        </button>
      `}).join(""),d=s.map(l=>`
      <div class="gothic-card p-5 flex items-center justify-between gap-3">
        <h4 class="font-display text-sm tracking-[0.1em] uppercase text-amethyst-bright flex items-center gap-2.5">
          <span class="text-amethyst text-xs">◆</span>
          <span>${l.name}</span>
        </h4>
        <span class="px-3 py-1 text-[11px] font-sans rounded bg-amethyst/15 border border-amethyst/30 text-amethyst-light shrink-0">
          ${l.tag}
        </span>
      </div>
    `).join("");return`
    <section id="about" class="py-24 px-5 sm:px-8 max-w-6xl mx-auto">
      <!-- Bölüm Başlığı -->
      <div class="rv in mb-12">
        <div class="flex items-center gap-4">
          <span class="font-display text-sm text-amethyst tracking-[0.25em] px-3 py-1 border border-amethyst/35 bg-sanctum/80">
            ${t.numeral}
          </span>
          <h2 class="font-gothic text-4xl sm:text-5xl text-amethyst-bright font-normal">
            ${t.title}
          </h2>
          <div class="flex-1 h-[1px] bg-gradient-to-r from-amethyst-dark to-transparent"></div>
        </div>
        <p class="mt-3 font-serif italic text-lg sm:text-xl text-amethyst-muted">
          ${t.subtitle}
        </p>
      </div>

      <!-- Biyografi & Portre Grid -->
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center mb-12">
        <!-- Portre Çerçevesi -->
        <div class="lg:col-span-4 flex flex-col items-center">
          <div class="portrait-frame relative w-60 h-80 sm:w-64 sm:h-84 border border-amethyst bg-gradient-to-b from-sanctum to-obsidian overflow-hidden shadow-glow group">
            <img
              src="${t.avatar}"
              alt="${t.avatarAlt}"
              class="w-full h-full object-cover object-[47%_30%] saturate-[0.92] contrast-[1.04] group-hover:scale-105 transition-transform duration-700"
              onerror="this.style.display='none'; this.nextElementSibling.style.display='grid';"
            />
            <div class="hidden w-full h-full place-items-center font-gothic text-7xl text-amethyst">
              S
            </div>
          </div>
          <div class="mt-3 text-center">
            <span class="font-display text-xs tracking-[0.22em] uppercase text-amethyst-light">
              Simurg · İrem Naz Aytar
            </span>
          </div>
        </div>

        <!-- Hikaye ve Öne Çıkanlar -->
        <div class="lg:col-span-8 space-y-6">
          <div class="gothic-card p-6 sm:p-8 space-y-4">
            ${i}
            <div class="pt-4 grid grid-cols-1 sm:grid-cols-3 gap-3 border-t border-amethyst/15">
              ${a}
            </div>
          </div>

          <!-- İstatistik Kartları -->
          <div class="grid grid-cols-2 sm:grid-cols-4 gap-4">
            ${n}
          </div>
        </div>
      </div>

      <!-- Yetkinlikler & Beceriler Matrisi (İlerleme Çubuksuz, Sade & Orantılı Düzen) -->
      <div class="mt-16 pt-10 border-t border-amethyst/15">
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div>
            <h3 class="font-display text-lg tracking-[0.15em] uppercase text-amethyst-bright">
              Yetkinlik & Teknoloji Matrisi
            </h3>
            <p class="font-sans text-xs sm:text-sm text-amethyst-muted mt-1">
              Sosyal liderlik becerileri ile mühendislik odağının dengeli birleşimi.
            </p>
          </div>
          <div class="flex flex-wrap gap-2">
            ${o}
          </div>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          ${d}
        </div>
      </div>
    </section>
  `}function _(e){const{projects:t}=m,r=!e.projectCategory||e.projectCategory==="all"?t.items:t.items.filter(a=>a.category===e.projectCategory),s=(t.categories||[]).map(a=>{const n=e.projectCategory===a.id;return`
        <button
          type="button"
          data-project-filter="${a.id}"
          class="filter-pill ${n?"filter-pill-active":"filter-pill-idle"}"
        >
          ${a.label}
        </button>
      `}).join(""),i=r.map(a=>{if(a.isPlaceholder)return`
          <article class="gothic-card h-full p-7 sm:p-9 flex flex-col items-center justify-center text-center border-dashed border-amethyst/30 hover:translate-y-0 hover:shadow-none select-none">
            <!-- Arka Plan Romen Rakamı -->
            <span class="absolute top-4 right-6 font-gothic text-5xl text-amethyst/15 select-none">
              ${a.numeral}
            </span>

            <div class="max-w-md mx-auto py-8 flex flex-col items-center">
              <div class="w-12 h-12 rounded-full bg-sanctum/80 border border-amethyst/30 flex items-center justify-center text-amethyst-light mb-5">
                <span class="text-lg tracking-widest">✦</span>
              </div>

              <span class="font-display text-[10px] tracking-[0.22em] uppercase text-amethyst-muted mb-3">
                Gelecek Vizyonu · Yer Tutucu
              </span>

              <p class="font-serif italic text-xl sm:text-2xl text-amethyst-bright leading-relaxed">
                "${a.summary}"
              </p>

              <div class="mt-6 flex items-center justify-center gap-3 text-amethyst/40">
                <span class="w-10 h-[1px] bg-gradient-to-r from-transparent to-amethyst/40"></span>
                <span class="text-xs tracking-[0.3em]">❖</span>
                <span class="w-10 h-[1px] bg-gradient-to-l from-transparent to-amethyst/40"></span>
              </div>
            </div>
          </article>
        `;const n=(a.tags||[]).map(d=>`
          <span class="px-2.5 py-1 text-[11px] font-display tracking-wider border border-amethyst/30 bg-sanctum/70 text-amethyst-light">
            ${d}
          </span>
        `).join(""),o=(a.achievements||[]).map(d=>`
          <li class="flex items-start gap-2 text-xs sm:text-sm text-parchment/80 font-sans">
            <span class="text-amethyst mt-0.5">✦</span>
            <span>${d}</span>
          </li>
        `).join("");return`
        <article class="gothic-card h-full p-7 flex flex-col justify-between group">
          <!-- Arka Plan Romen Rakamı -->
          <span class="absolute top-4 right-6 font-gothic text-5xl text-amethyst/15 group-hover:text-amethyst/30 transition-colors select-none">
            ${a.numeral}
          </span>

          <div>
            <!-- Üst Kategori & Ödül Rozeti -->
            <div class="flex flex-wrap items-center gap-2 mb-3 pr-10">
              <span class="font-display text-[10px] tracking-[0.18em] uppercase text-amethyst-muted">
                ${a.categoryLabel}
              </span>
              ${a.badge?`
                <span class="px-2.5 py-0.5 rounded-full text-[11px] font-sans font-medium bg-amethyst/20 border border-amethyst/45 text-amethyst-bright">
                  ★ ${a.badge}
                </span>
              `:""}
            </div>

            <!-- Proje Başlığı -->
            <h3 class="font-display text-xl sm:text-2xl text-amethyst-bright tracking-wide mb-3 group-hover:text-amethyst-light transition-colors">
              ${a.title}
            </h3>

            <!-- Özet -->
            <p class="font-sans text-sm sm:text-[15px] text-parchment/85 leading-relaxed mb-4">
              ${a.summary}
            </p>

            <!-- Kazanımlar Listesi -->
            <ul class="space-y-1.5 mb-6 border-l-2 border-amethyst/30 pl-3.5">
              ${o}
            </ul>
          </div>

          <div>
            <!-- Etiketler -->
            <div class="flex flex-wrap gap-2 mb-6">
              ${n}
            </div>

            <!-- Aksiyon Çubuğu -->
            <div class="pt-4 border-t border-amethyst/15 flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                data-open-project="${a.id}"
                class="font-display text-xs tracking-[0.18em] uppercase text-amethyst-light hover:text-amethyst-bright inline-flex items-center gap-1.5 transition-colors"
              >
                <span>Detayları İncele</span>
                <span>✦</span>
              </button>

              ${a.link?`
                <a
                  href="${a.link}"
                  ${a.link.startsWith("http")?'target="_blank" rel="noopener noreferrer"':""}
                  class="px-3.5 py-1.5 bg-amethyst/15 hover:bg-amethyst/30 border border-amethyst/40 text-amethyst-bright font-display text-[11px] tracking-[0.16em] uppercase transition-all"
                >
                  ${a.linkLabel||"Projeyi Gör"} →
                </a>
              `:""}
            </div>
          </div>
        </article>
      `}).join("");return`
    <section id="projects" class="py-24 px-5 sm:px-8 max-w-6xl mx-auto">
      <!-- Başlık ve Filtreler -->
      <div class="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
        <div class="flex-1">
          <div class="flex items-center gap-4">
            <span class="font-display text-sm text-amethyst tracking-[0.25em] px-3 py-1 border border-amethyst/35 bg-sanctum/80">
              ${t.numeral}
            </span>
            <h2 class="font-gothic text-4xl sm:text-5xl text-amethyst-bright font-normal">
              ${t.title}
            </h2>
            <div class="flex-1 h-[1px] bg-gradient-to-r from-amethyst-dark to-transparent"></div>
          </div>
          <p class="mt-3 font-serif italic text-lg sm:text-xl text-amethyst-muted">
            ${t.subtitle}
          </p>
        </div>

        ${s?`
          <!-- Kategori Sekmeleri -->
          <div class="flex flex-wrap gap-2">
            ${s}
          </div>
        `:""}
      </div>

      <!-- Proje Kartları Grid (2 Kart Ortalı & Simetrik Düzen) -->
      <div class="grid grid-cols-1 md:grid-cols-2 gap-7 items-stretch max-w-5xl mx-auto">
        ${i}
      </div>
    </section>
  `}function W(){const{writing:e,journey:t}=m,r=e.featuredCard.topics.map(a=>`
      <span class="px-3 py-1 text-xs font-display tracking-wider border border-amethyst/30 bg-obsidian/60 text-amethyst-light">
        ◆ ${a}
      </span>
    `).join(""),s=t.experience.map(a=>`
      <div class="relative pl-8 pb-4">
        <span class="absolute left-0 top-6 w-3.5 h-3.5 rotate-45 bg-obsidian border-2 border-amethyst shadow-glow"></span>
        <div class="gothic-card p-6 sm:p-7">
          <div class="flex flex-wrap items-center justify-between gap-2 mb-2">
            <span class="font-display text-xs tracking-[0.18em] uppercase text-amethyst">
              ${a.period}
            </span>
            <span class="px-2.5 py-0.5 rounded text-xs font-sans font-medium bg-amethyst/20 border border-amethyst/40 text-amethyst-bright">
              ${a.badge}
            </span>
          </div>
          <h4 class="font-display text-lg sm:text-xl text-amethyst-bright mb-1">
            ${a.role}
          </h4>
          <p class="font-serif italic text-base sm:text-lg text-amethyst-light mb-3">
            ${a.organization}
          </p>
          <p class="font-sans text-sm text-parchment/80 leading-relaxed mb-4">
            ${a.description}
          </p>
          <div class="flex flex-wrap gap-2">
            ${a.skills.map(n=>`<span class="px-2.5 py-0.5 text-[11px] font-sans bg-sanctum border border-amethyst/25 text-amethyst-muted">${n}</span>`).join("")}
          </div>
        </div>
      </div>
    `).join(""),i=t.education.map(a=>`
      <div class="relative pl-8 pb-4">
        <span class="absolute left-0 top-6 w-3.5 h-3.5 rotate-45 bg-obsidian border-2 border-amethyst-light shadow-glow"></span>
        <div class="gothic-card p-6 sm:p-7">
          <div class="flex flex-wrap items-center justify-between gap-2 mb-2">
            <span class="font-display text-xs tracking-[0.18em] uppercase text-amethyst">
              ${a.period}
            </span>
            <span class="px-2.5 py-0.5 rounded text-xs font-sans font-medium bg-sanctum border border-amethyst/35 text-amethyst-light">
              ${a.badge}
            </span>
          </div>
          <h4 class="font-display text-lg sm:text-xl text-amethyst-bright mb-1">
            ${a.degree}
          </h4>
          <p class="font-serif italic text-base sm:text-lg text-amethyst-light mb-3">
            ${a.institution}
          </p>
          <p class="font-sans text-sm text-parchment/80 leading-relaxed mb-4">
            ${a.description}
          </p>
          <div class="flex flex-wrap gap-2">
            ${a.skills.map(n=>`<span class="px-2.5 py-0.5 text-[11px] font-sans bg-sanctum border border-amethyst/25 text-amethyst-muted">${n}</span>`).join("")}
          </div>
        </div>
      </div>
    `).join("");return`
    <!-- III. YAZILAR BÖLÜMÜ -->
    <section id="writing" class="py-20 px-5 sm:px-8 max-w-6xl mx-auto">
      <div class="mb-10">
        <div class="flex items-center gap-4">
          <span class="font-display text-sm text-amethyst tracking-[0.25em] px-3 py-1 border border-amethyst/35 bg-sanctum/80">
            ${e.numeral}
          </span>
          <h2 class="font-gothic text-4xl sm:text-5xl text-amethyst-bright font-normal">
            ${e.title}
          </h2>
          <div class="flex-1 h-[1px] bg-gradient-to-r from-amethyst-dark to-transparent"></div>
        </div>
        <p class="mt-3 font-serif italic text-lg sm:text-xl text-amethyst-muted">
          ${e.subtitle}
        </p>
      </div>

      <!-- Medium Vitrin Kartı -->
      <div class="gothic-card p-8 sm:p-10 relative overflow-hidden">
        <span class="absolute -bottom-6 right-6 font-gothic text-[120px] text-amethyst/10 select-none pointer-events-none">
          M
        </span>

        <div class="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div class="lg:col-span-8 space-y-4">
            <div class="inline-flex items-center gap-2 px-3 py-1 rounded bg-amethyst/15 border border-amethyst/35 text-xs font-display tracking-widest uppercase text-amethyst-light">
              <span>✎ ${e.featuredCard.badge}</span>
              <span class="text-amethyst-muted">|</span>
              <span class="font-sans normal-case">${e.handle}</span>
            </div>

            <h3 class="font-display text-2xl sm:text-3xl text-amethyst-bright">
              ${e.featuredCard.title}
            </h3>

            <p class="font-sans text-sm sm:text-base text-parchment/85 leading-relaxed max-w-2xl">
              ${e.featuredCard.description}
            </p>

            <div class="pt-2 flex flex-wrap gap-2">
              ${r}
            </div>
          </div>

          <div class="lg:col-span-4 flex lg:justify-end">
            <a
              href="${e.profileUrl}"
              target="_blank"
              rel="noopener noreferrer"
              class="gothic-btn-primary w-full sm:w-auto text-center"
            >
              <span>${e.featuredCard.ctaLabel}</span>
              <span>↗</span>
            </a>
          </div>
        </div>
      </div>
    </section>

    <!-- IV. DENEYİM & EĞİTİM ZAMAN ÇİZELGESİ -->
    <section id="journey" class="py-24 px-5 sm:px-8 max-w-6xl mx-auto">
      <div class="mb-12">
        <div class="flex items-center gap-4">
          <span class="font-display text-sm text-amethyst tracking-[0.25em] px-3 py-1 border border-amethyst/35 bg-sanctum/80">
            ${t.numeral}
          </span>
          <h2 class="font-gothic text-4xl sm:text-5xl text-amethyst-bright font-normal">
            ${t.title}
          </h2>
          <div class="flex-1 h-[1px] bg-gradient-to-r from-amethyst-dark to-transparent"></div>
        </div>
        <p class="mt-3 font-serif italic text-lg sm:text-xl text-amethyst-muted">
          ${t.subtitle}
        </p>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-2 gap-10">
        <!-- Deneyim Sütunu -->
        <div>
          <div class="flex items-center gap-3 mb-6">
            <span class="text-amethyst text-lg">✦</span>
            <h3 class="font-display text-base tracking-[0.2em] uppercase text-amethyst-light">
              Topluluk & Deneyim
            </h3>
          </div>
          <div class="relative before:content-[''] before:absolute before:left-[6px] before:top-6 before:bottom-4 before:w-[1px] before:bg-gradient-to-b before:from-amethyst before:to-transparent">
            ${s}
          </div>
        </div>

        <!-- Eğitim Sütunu -->
        <div>
          <div class="flex items-center gap-3 mb-6">
            <span class="text-amethyst text-lg">❖</span>
            <h3 class="font-display text-base tracking-[0.2em] uppercase text-amethyst-light">
              Akademik Eğitim
            </h3>
          </div>
          <div class="relative before:content-[''] before:absolute before:left-[6px] before:top-6 before:bottom-4 before:w-[1px] before:bg-gradient-to-b before:from-amethyst-light before:to-transparent">
            ${i}
          </div>
        </div>
      </div>
    </section>
  `}function Z(e){switch(e){case"mail":return'<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.6" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>';case"github":return'<svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path fill-rule="evenodd" clip-rule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/></svg>';case"linkedin":return'<svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M19 3a2 2 0 012 2v14a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h14m-.5 15.5v-5.3a3.26 3.26 0 00-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 011.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 001.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 00-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z"/></svg>';default:return'<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.6" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"/></svg>'}}function X(e){const{contact:t}=m,r=t.channels.map(s=>`
      <a
        href="${s.href}"
        ${s.href.startsWith("http")?'target="_blank" rel="noopener noreferrer"':""}
        class="gothic-card p-5 flex items-center justify-between gap-4 group"
      >
        <div class="flex items-center gap-3.5 min-w-0">
          <div class="w-10 h-10 rounded bg-sanctum border border-amethyst/30 flex items-center justify-center text-amethyst-light group-hover:text-amethyst-bright group-hover:border-amethyst transition-colors shrink-0">
            ${Z(s.icon)}
          </div>
          <div class="min-w-0">
            <span class="block font-display text-xs tracking-[0.16em] uppercase text-amethyst-muted">
              ${s.label}
            </span>
            <span class="block font-sans text-sm text-amethyst-bright truncate">
              ${s.value}
            </span>
          </div>
        </div>
        <span class="font-display text-[11px] tracking-widest uppercase text-amethyst group-hover:translate-x-1 transition-transform shrink-0">
          →
        </span>
      </a>
    `).join("");return`
    <section id="contact" class="py-24 px-5 sm:px-8 max-w-6xl mx-auto">
      <!-- Bölüm Başlığı -->
      <div class="mb-12">
        <div class="flex items-center gap-4">
          <span class="font-display text-sm text-amethyst tracking-[0.25em] px-3 py-1 border border-amethyst/35 bg-sanctum/80">
            ${t.numeral}
          </span>
          <h2 class="font-gothic text-4xl sm:text-5xl text-amethyst-bright font-normal">
            ${t.title}
          </h2>
          <div class="flex-1 h-[1px] bg-gradient-to-r from-amethyst-dark to-transparent"></div>
        </div>
        <p class="mt-3 font-serif italic text-lg sm:text-xl text-amethyst-muted">
          ${t.subtitle}
        </p>
      </div>

      <div class="space-y-5">
        <div class="p-4 sm:p-5 rounded bg-sanctum/80 border border-amethyst/25 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div class="flex items-start sm:items-center gap-3">
            <span class="w-2.5 h-2.5 rounded-full bg-emerald-400 mt-1.5 sm:mt-0 shrink-0"></span>
            <p class="font-sans text-xs sm:text-sm text-parchment/90 leading-relaxed">
              ${t.availability}
            </p>
          </div>
          <button
            type="button"
            data-action="copy-email"
            class="inline-flex items-center gap-1.5 font-display text-[11px] tracking-[0.16em] uppercase text-amethyst-light hover:text-amethyst-bright shrink-0"
          >
            <span>📋 E-posta Adresini Kopyala</span>
          </button>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
          ${r}
        </div>
      </div>
    </section>
  `}function J(e){const t=e.selectedProject,r=t?`
    <div
      class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-obsidian/85 backdrop-blur-md"
      data-action="backdrop-close"
    >
      <div class="gothic-card max-w-xl w-full p-7 sm:p-9 relative max-h-[90vh] overflow-y-auto" onclick="event.stopPropagation()">
        <button
          type="button"
          data-action="close-modal"
          aria-label="Kapat"
          class="absolute top-5 right-5 w-9 h-9 rounded border border-amethyst/30 bg-obsidian text-amethyst-light hover:border-amethyst flex items-center justify-center"
        >
          ✕
        </button>

        <div class="flex items-center gap-2 mb-3">
          <span class="font-display text-xs tracking-[0.2em] uppercase text-amethyst">
            Bölüm ${t.numeral}
          </span>
          <span class="text-amethyst/40">•</span>
          <span class="font-display text-xs tracking-wider uppercase text-amethyst-muted">
            ${t.categoryLabel}
          </span>
        </div>

        <h3 class="font-display text-2xl sm:text-3xl text-amethyst-bright mb-4">
          ${t.title}
        </h3>

        <p class="font-sans text-sm sm:text-base text-parchment/90 leading-relaxed mb-6">
          ${t.description}
        </p>

        <div class="mb-6">
          <h4 class="font-display text-xs tracking-[0.18em] uppercase text-amethyst-light mb-3">
            Öne Çıkan Kazanımlar & Detaylar
          </h4>
          <ul class="space-y-2 border-l-2 border-amethyst/40 pl-4">
            ${(t.achievements||[]).map(a=>`
              <li class="font-sans text-xs sm:text-sm text-parchment/85 flex items-start gap-2">
                <span class="text-amethyst">✦</span>
                <span>${a}</span>
              </li>
            `).join("")}
          </ul>
        </div>

        <div class="flex flex-wrap gap-2 mb-7">
          ${(t.tags||[]).map(a=>`<span class="px-3 py-1 text-xs font-display border border-amethyst/30 bg-sanctum text-amethyst-light">${a}</span>`).join("")}
        </div>

        <div class="flex flex-wrap items-center justify-end gap-3 pt-4 border-t border-amethyst/20">
          <button type="button" data-action="close-modal" class="gothic-btn-secondary">
            Kapat
          </button>
          ${t.link?`
            <a
              href="${t.link}"
              ${t.link.startsWith("http")?'target="_blank" rel="noopener noreferrer"':""}
              data-action="close-modal"
              class="gothic-btn-primary"
            >
              <span>${t.linkLabel||"Projeye Git"}</span>
              <span>↗</span>
            </a>
          `:""}
        </div>
      </div>
    </div>
  `:"",s=e.architectureModalOpen?`
    <div
      class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-obsidian/85 backdrop-blur-md"
      data-action="backdrop-close"
    >
      <div class="gothic-card max-w-2xl w-full p-7 sm:p-9 relative max-h-[90vh] overflow-y-auto" onclick="event.stopPropagation()">
        <button
          type="button"
          data-action="close-modal"
          aria-label="Kapat"
          class="absolute top-5 right-5 w-9 h-9 rounded border border-amethyst/30 bg-obsidian text-amethyst-light hover:border-amethyst flex items-center justify-center"
        >
          ✕
        </button>

        <div class="inline-flex items-center gap-2 px-3 py-1 mb-3 rounded bg-amethyst/15 border border-amethyst/35 text-xs font-display tracking-widest uppercase text-amethyst-light">
          <span>✦ Sistem Mimarisi & Node.js Katmanı</span>
        </div>

        <h3 class="font-display text-2xl text-amethyst-bright mb-2">
          5 Katmanlı Frontend & Node.js Mimarisi
        </h3>
        <p class="font-sans text-xs sm:text-sm text-amethyst-muted mb-6">
          Uygulama; sorumlulukların ayrılması (Separation of Concerns) prensibiyle aşağıdaki bağımsız katmanlardan oluşur:
        </p>

        <div class="space-y-3 mb-6">
          ${h.architectureLayers.map((a,n)=>`
            <div class="p-3.5 rounded bg-sanctum/80 border border-amethyst/25 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div class="flex items-center gap-3">
                <span class="w-7 h-7 rounded bg-amethyst/20 border border-amethyst/40 font-display text-xs text-amethyst-bright flex items-center justify-center">
                  0${n+1}
                </span>
                <div>
                  <h4 class="font-display text-xs tracking-wider uppercase text-amethyst-bright">
                    ${a.name}
                  </h4>
                  <p class="font-sans text-xs text-parchment/75">${a.tech}</p>
                </div>
              </div>
              <code class="text-[11px] font-mono px-2.5 py-1 rounded bg-obsidian/80 border border-amethyst/20 text-amethyst-light">
                ${a.path}
              </code>
            </div>
          `).join("")}
        </div>

        <div class="p-4 rounded bg-obsidian/90 border border-amethyst/30 flex items-center justify-between text-xs font-sans">
          <div class="flex items-center gap-2.5">
            <span class="w-2.5 h-2.5 rounded-full ${e.serverStatus.online?"bg-emerald-400":"bg-amethyst"}"></span>
            <span class="text-parchment">Çalışma Zamanı Durumu: <b>${e.serverStatus.label}</b></span>
          </div>
          <code class="text-amethyst-light">npm run dev</code>
        </div>
      </div>
    </div>
  `:"",i=e.toast?`
    <div class="fixed bottom-6 right-6 z-50 gothic-card px-5 py-3.5 border-amethyst shadow-glow-lg flex items-center gap-3 max-w-sm">
      <span class="text-amethyst-light text-lg">✦</span>
      <p class="font-sans text-xs sm:text-sm text-amethyst-bright">${e.toast.message}</p>
    </div>
  `:"";return`
    ${r}
    ${s}
    ${i}

    <footer class="relative z-10 border-t border-amethyst/20 bg-obsidian/90 py-12 px-5 sm:px-8 text-center">
      <div class="max-w-6xl mx-auto flex flex-col items-center gap-4">
        <div class="flex items-center justify-center gap-4 text-amethyst">
          <span class="w-16 h-[1px] bg-gradient-to-r from-transparent to-amethyst"></span>
          <span class="text-xs tracking-[0.35em]">✦ ❖ ✦</span>
          <span class="w-16 h-[1px] bg-gradient-to-l from-transparent to-amethyst"></span>
        </div>

        <p class="font-gothic text-2xl text-amethyst-light">Simurg</p>

        <p class="font-sans text-xs sm:text-sm text-amethyst-muted">
          © 2026 Simurg (İrem Naz Aytar) · Gecenin kanatları altında · Katmanlı Mimari & Tailwind CSS
        </p>

        <div class="flex items-center gap-6 pt-2 text-xs font-display tracking-[0.18em] uppercase text-amethyst-light">
          <a href="#home" class="hover:text-amethyst-bright transition-colors">Yukarı Çık ↑</a>
          <button
            type="button"
            data-action="open-architecture"
            class="hover:text-amethyst-bright transition-colors"
          >
            Mimari Katmanlar
          </button>
        </div>
      </div>
    </footer>
  `}function Q(e){return`
    ${V(e)}
    <main class="relative z-10" data-viewport="mobile">
      ${U()}
      ${R(e)}
      ${_(e)}
      ${W()}
      ${X()}
    </main>
    ${J(e)}
  `}class q{constructor(t){this.mountEl=t,this.lastRenderSignature="",this.lastRenderedView="",this.isMobileViewport=typeof window<"u"&&window.innerWidth<768}injectTransitionStyles(){if(typeof document>"u"||document.getElementById("simurg-view-transitions"))return;const t=document.createElement("style");t.id="simurg-view-transitions",t.textContent=`
      @keyframes simurgViewFadeIn {
        0% {
          opacity: 0;
          transform: translateY(10px);
        }
        100% {
          opacity: 1;
          transform: translateY(0);
        }
      }
      .view-fade-enter {
        animation: simurgViewFadeIn 360ms cubic-bezier(0.22, 1, 0.36, 1) both;
        will-change: opacity, transform;
      }
      .side-view-nav {
        position: fixed;
        right: 24px;
        top: 50%;
        transform: translateY(-50%);
        z-index: 40;
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 14px;
        background: none;
        border: none;
        padding: 0;
      }
      @media (max-width: 768px) {
        .side-view-nav {
          display: none !important;
        }
      }
      .side-nav-crescent {
        background: none;
        border: none;
        padding: 2px;
        display: flex;
        align-items: center;
        justify-content: center;
        color: rgba(196, 155, 216, 0.6);
        transition: color 0.28s ease, transform 0.28s ease, filter 0.28s ease, opacity 0.28s ease;
        cursor: pointer;
      }
      .side-nav-crescent:hover {
        color: #f5eef8;
        filter: drop-shadow(0 0 7px rgba(120, 63, 151, 0.85));
      }
      .side-nav-crescent[data-step-dir="prev"]:hover {
        transform: translateY(-2px);
      }
      .side-nav-crescent[data-step-dir="next"]:hover {
        transform: translateY(2px);
      }
      .side-nav-crescent-hidden {
        opacity: 0 !important;
        pointer-events: none !important;
      }
      .side-nav-stars {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 10px;
        background: none;
        border: none;
        padding: 0;
      }
      .side-nav-star {
        background: none;
        border: none;
        padding: 2px;
        display: flex;
        align-items: center;
        justify-content: center;
        color: rgba(120, 63, 151, 0.5);
        transform: scale(0.85);
        transition: color 0.28s ease, transform 0.28s ease, filter 0.28s ease;
        cursor: pointer;
      }
      .side-nav-star:hover {
        color: #c49bd8;
        transform: scale(1.1);
      }
      .side-nav-star-active {
        color: #f5eef8 !important;
        transform: scale(1.25) !important;
        filter: drop-shadow(0 0 6px rgba(120, 63, 151, 0.95));
      }
      .hero-gothic-frame {
        position: relative;
        width: min(92vw, 1000px);
        max-width: 1000px;
        padding: 50px 58px;
        background: linear-gradient(165deg, rgba(19, 13, 28, 0.72) 0%, rgba(10, 8, 15, 0.62) 100%);
        border: 1px solid rgba(120, 63, 151, 0.55);
        border-radius: 4px;
        backdrop-filter: blur(6px);
        -webkit-backdrop-filter: blur(6px);
        box-shadow: 0 0 32px rgba(120, 63, 151, 0.16), inset 0 0 22px rgba(120, 63, 151, 0.09);
      }
      .hero-gothic-frame::before {
        content: "";
        position: absolute;
        inset: 9px;
        border: 1px solid rgba(196, 155, 216, 0.18);
        border-radius: 2px;
        pointer-events: none;
      }
      @media (max-width: 768px) {
        .hero-gothic-frame {
          width: min(94vw, 680px);
          padding: 34px 22px;
        }
      }
      .hero-corner-ornament {
        position: absolute;
        width: 68px;
        height: 68px;
        pointer-events: none;
        z-index: 2;
        filter: drop-shadow(0 0 6px rgba(120, 63, 151, 0.45));
      }
      @media (max-width: 640px) {
        .hero-corner-ornament {
          width: 46px;
          height: 46px;
        }
      }
      .hero-corner-tl { top: -3px; left: -3px; }
      .hero-corner-tr { top: -3px; right: -3px; transform: scaleX(-1); }
      .hero-corner-bl { bottom: -3px; left: -3px; transform: scaleY(-1); }
      .hero-corner-br { bottom: -3px; right: -3px; transform: scale(-1, -1); }
      .hero-edge-crest {
        position: absolute;
        left: 50%;
        width: 190px;
        height: 24px;
        pointer-events: none;
        z-index: 2;
        filter: drop-shadow(0 0 6px rgba(120, 63, 151, 0.5));
      }
      .hero-crest-top { top: -12px; transform: translateX(-50%); }
      .hero-crest-bottom { bottom: -12px; transform: translateX(-50%) scaleY(-1); }
      .portrait-frame {
        border-radius: 130px 130px 12px 12px;
        border: 1px solid rgba(120, 63, 151, 0.75);
        box-shadow: 0 0 22px rgba(120, 63, 151, 0.25);
        transition: all 0.48s cubic-bezier(0.22, 1, 0.36, 1);
      }
      .portrait-frame::before {
        content: "";
        position: absolute;
        inset: 10px;
        border: 1px solid rgba(196, 155, 216, 0.3);
        border-radius: 120px 120px 6px 6px;
        z-index: 10;
        pointer-events: none;
        transition: all 0.48s cubic-bezier(0.22, 1, 0.36, 1);
      }
      .portrait-wrapper:hover .portrait-frame {
        border-color: #9d5ec0;
        box-shadow: 0 0 32px rgba(120, 63, 151, 0.55), 0 0 12px rgba(216, 180, 254, 0.25);
      }
      .portrait-wrapper:hover .portrait-frame::before {
        border-color: rgba(233, 216, 242, 0.58);
        box-shadow: inset 0 0 14px rgba(120, 63, 151, 0.22);
      }
      .portrait-filigree {
        position: absolute;
        pointer-events: none;
        z-index: 20;
        color: rgba(120, 63, 151, 0.78);
        filter: drop-shadow(0 0 4px rgba(120, 63, 151, 0.35));
        transition: all 0.48s cubic-bezier(0.22, 1, 0.36, 1);
      }
      .portrait-filigree .filigree-stroke-primary,
      .portrait-filigree .filigree-stroke-secondary,
      .portrait-filigree .filigree-fill-accent {
        transition: all 0.48s cubic-bezier(0.22, 1, 0.36, 1);
      }
      .portrait-filigree .filigree-stroke-secondary {
        color: rgba(196, 155, 216, 0.62);
      }
      .portrait-wrapper:hover .portrait-filigree {
        color: #c49bd8;
        filter: drop-shadow(0 0 8px rgba(120, 63, 151, 0.85)) drop-shadow(0 0 4px rgba(233, 216, 242, 0.35));
      }
      .portrait-wrapper:hover .portrait-filigree .filigree-stroke-secondary,
      .portrait-wrapper:hover .portrait-filigree .filigree-fill-accent {
        color: #e9d8f2;
      }
      .portrait-filigree-crown {
        top: -6px;
        left: 50%;
        width: calc(100% + 10px);
        height: auto;
        transform: translateX(-50%);
      }
      .portrait-filigree-bl { bottom: 2px; left: 2px; width: 58px; height: 58px; }
      .portrait-filigree-br { bottom: 2px; right: 2px; width: 58px; height: 58px; transform: scaleX(-1); }
    `,document.head.appendChild(t)}async init(){this.injectTransitionStyles();const t=document.getElementById("fog"),r=document.getElementById("bats");$.init(t,r,c.getState().atmosphereEnabled),window.addEventListener("resize",()=>{const i=window.innerWidth<768;i!==this.isMobileViewport&&(this.isMobileViewport=i,this.render(c.getState()))},{passive:!0}),c.subscribe(i=>{$.setEnabled(i.atmosphereEnabled),this.render(i)}),this.render(c.getState()),this.bindEvents(),this.bindScrollTelemetry();const s=await E.checkHealth();c.setState({serverStatus:s})}getRenderSignature(t){var r,s;return JSON.stringify({viewport:this.isMobileViewport?"mobile":"desktop",activeSection:t.activeSection,projectCategory:t.projectCategory,skillCategory:t.skillCategory,selectedProject:((r=t.selectedProject)==null?void 0:r.id)||null,architectureModalOpen:t.architectureModalOpen,mobileMenuOpen:t.mobileMenuOpen,atmosphereEnabled:t.atmosphereEnabled,serverOnline:t.serverStatus.online,serverLabel:t.serverStatus.label,contactForm:t.contactForm,toastId:((s=t.toast)==null?void 0:s.id)||null})}renderActiveDesktopView(t){switch(t.activeSection){case"about":return H();case"skills":return I(t);case"projects":return T(t);case"writing":return Y();case"journey":return G();case"contact":return F();case"home":default:return K()}}render(t){const r=document.getElementById("scroll-progress-bar");r&&(r.style.width=`${t.scrollProgress}%`);const s=this.getRenderSignature(t);if(s===this.lastRenderSignature)return;if(this.lastRenderSignature=s,this.isMobileViewport){this.mountEl.innerHTML=Q(t);return}const i=this.lastRenderedView!==t.activeSection;this.lastRenderedView=t.activeSection,this.mountEl.innerHTML=`
      ${L(t)}
      <main class="relative z-10 min-h-[calc(100vh-80px)]" data-viewport="desktop">
        <div
          id="desktop-view-stage"
          data-active-view="${t.activeSection}"
          class="${i?"view-fade-enter":""}"
          style="${i?"animation: simurgViewFadeIn 360ms cubic-bezier(0.22, 1, 0.36, 1) both;":""}"
        >
          ${this.renderActiveDesktopView(t)}
        </div>
      </main>
      ${O(t)}
    `}switchView(t){const s=new Set(h.navigation.map(i=>i.id)).has(t)?t:"home";this.lastRenderedView="",this.lastRenderSignature="",c.setState({activeSection:s,mobileMenuOpen:!1,scrollProgress:0}),window.scrollTo({top:0,behavior:"instant"})}bindEvents(){this.mountEl.addEventListener("click",async t=>{const r=t.target.closest("[data-nav-link]");if(r&&!this.isMobileViewport){t.preventDefault();const l=r.dataset.navLink;this.switchView(l);return}const s=t.target.closest("[data-mobile-nav]");if(s){if(this.isMobileViewport)c.setState({mobileMenuOpen:!1});else{t.preventDefault();const l=s.dataset.mobileNav;this.switchView(l)}return}const i=t.target.closest("[data-skill-filter]");if(i){c.setState({skillCategory:i.dataset.skillFilter});return}const a=t.target.closest("[data-project-filter]");if(a){c.setState({projectCategory:a.dataset.projectFilter});return}const n=t.target.closest("[data-open-project]");if(n){const l=n.dataset.openProject,x=m.projects.items.find(u=>u.id===l);x&&!x.isPlaceholder&&c.setState({selectedProject:x});return}const o=t.target.closest("[data-action]");if(!o)return;const d=o.dataset.action;if(d==="toggle-atmosphere"){const l=!c.getState().atmosphereEnabled;c.setState({atmosphereEnabled:l}),c.showToast(l?"Gotik atmosfer efektleri (sis ve yarasalar) etkinleştirildi.":"Sakin okuma modu: Atmosfer animasyonları duraklatıldı.")}else if(d==="toggle-mobile-menu")c.setState(l=>({mobileMenuOpen:!l.mobileMenuOpen}));else if(d==="open-architecture")c.setState({architectureModalOpen:!0,mobileMenuOpen:!1});else if(d==="close-modal"||d==="backdrop-close")c.setState({selectedProject:null,architectureModalOpen:!1});else if(d==="copy-email")try{await navigator.clipboard.writeText(m.contact.email),c.showToast(`E-posta kopyalandı: ${m.contact.email}`)}catch{c.showToast(`E-posta: ${m.contact.email}`)}}),window.addEventListener("keydown",t=>{if(t.key==="Escape"){const{selectedProject:r,architectureModalOpen:s,mobileMenuOpen:i}=c.getState();(r||s||i)&&c.setState({selectedProject:null,architectureModalOpen:!1,mobileMenuOpen:!1})}})}bindScrollTelemetry(){const t=h.navigation.map(s=>s.id),r=()=>{const s=document.documentElement,i=Math.max(1,s.scrollHeight-window.innerHeight),a=Math.min(100,Math.max(0,window.scrollY/i*100)),n=document.getElementById("moon");n&&(n.style.transform=`translateY(${window.scrollY*h.atmosphere.parallaxFactor}px)`);const o=document.getElementById("scroll-progress-bar");if(o&&(o.style.width=`${a}%`),!this.isMobileViewport){c.state.scrollProgress=a;return}let d=c.getState().activeSection;const l=window.innerHeight*.38;for(const x of t){const u=document.getElementById(x);if(!u)continue;const b=u.getBoundingClientRect();if(b.top<=l&&b.bottom>=l){d=x;break}}d!==c.getState().activeSection?c.setState({activeSection:d,scrollProgress:a}):c.state.scrollProgress=a};window.addEventListener("scroll",r,{passive:!0})}}document.addEventListener("DOMContentLoaded",()=>{const e=document.getElementById("app");e&&new q(e).init()});
