(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))t(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const n of s.addedNodes)n.tagName==="LINK"&&n.rel==="modulepreload"&&t(n)}).observe(document,{childList:!0,subtree:!0});function i(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function t(r){if(r.ep)return;r.ep=!0;const s=i(r);fetch(r.href,s)}})();const w="simurg_ux_",k={get(a,e=null){try{const i=window.localStorage.getItem(w+a);return i!==null?JSON.parse(i):e}catch{return e}},set(a,e){try{window.localStorage.setItem(w+a,JSON.stringify(e))}catch{}}},h={brand:{name:"Simurg"},navigation:[{id:"home",label:"Başlangıç",numeral:"0"},{id:"about",label:"Hakkımda",numeral:"I"},{id:"skills",label:"Yetkinlikler",numeral:"II"},{id:"projects",label:"Projeler",numeral:"III"},{id:"writing",label:"Yazılar",numeral:"IV"},{id:"journey",label:"Deneyim & Eğitim",numeral:"V"},{id:"contact",label:"İletişim",numeral:"VI"}],atmosphere:{defaultEnabled:!0,fogPuffCount:8,parallaxFactor:.22}};class z{constructor(){this.state={activeSection:"home",scrollProgress:0,projectCategory:"all",skillCategory:"all",selectedProject:null,architectureModalOpen:!1,mobileMenuOpen:!1,atmosphereEnabled:k.get("atmosphere_enabled",h.atmosphere.defaultEnabled),serverStatus:{online:!1,checking:!0,label:"Node.js Katmanı Kontrol Ediliyor..."},contactForm:{submitting:!1,status:null,message:""},toast:null},this.listeners=new Set}getState(){return this.state}setState(e){const i=typeof e=="function"?e(this.state):e;this.state={...this.state,...i},"atmosphereEnabled"in i&&k.set("atmosphere_enabled",this.state.atmosphereEnabled),this.notify()}subscribe(e){return this.listeners.add(e),()=>this.listeners.delete(e)}notify(){for(const e of this.listeners)e(this.state)}showToast(e,i="info"){this.setState({toast:{id:Date.now(),message:e,type:i}}),this._toastTimer&&clearTimeout(this._toastTimer),this._toastTimer=setTimeout(()=>{this.setState({toast:null})},3600)}}const d=new z,y=[{top:"10%",width:78,duration:10.2,delay:.1,waveDuration:3.4,flap:.48,flapDelay:0,endY:"-24px",waveUp:"-28px",waveDown:"22px",rotUp:"-7deg",rotDown:"5deg",color:"#783F97",opacity:.8},{top:"18%",width:94,duration:9.6,delay:.65,waveDuration:3.1,flap:.45,flapDelay:.16,endY:"-32px",waveUp:"-34px",waveDown:"24px",rotUp:"-8deg",rotDown:"5deg",color:"#9e66bd",opacity:.85},{top:"26%",width:56,duration:12.9,delay:.35,waveDuration:4.2,flap:.56,flapDelay:.09,endY:"-14px",waveUp:"22px",waveDown:"-24px",rotUp:"5deg",rotDown:"-6deg",color:"#5c2e75",opacity:.54},{top:"33%",width:72,duration:11.1,delay:1.25,waveDuration:3.6,flap:.5,flapDelay:.24,endY:"12px",waveUp:"-26px",waveDown:"24px",rotUp:"-6deg",rotDown:"6deg",color:"#783F97",opacity:.72},{top:"14%",width:62,duration:12.3,delay:1.85,waveDuration:3.9,flap:.53,flapDelay:.07,endY:"-18px",waveUp:"-22px",waveDown:"20px",rotUp:"-6deg",rotDown:"4deg",color:"#6b3687",opacity:.64},{top:"42%",width:88,duration:10,delay:1.55,waveDuration:3.2,flap:.46,flapDelay:.2,endY:"-22px",waveUp:"-32px",waveDown:"22px",rotUp:"-8deg",rotDown:"5deg",color:"#8d52ad",opacity:.82},{top:"50%",width:54,duration:14.1,delay:.9,waveDuration:4.5,flap:.58,flapDelay:.3,endY:"10px",waveUp:"24px",waveDown:"-20px",rotUp:"5deg",rotDown:"-5deg",color:"#522769",opacity:.48},{top:"38%",width:68,duration:11.7,delay:2.3,waveDuration:3.7,flap:.51,flapDelay:.13,endY:"-12px",waveUp:"-26px",waveDown:"22px",rotUp:"-7deg",rotDown:"5deg",color:"#783F97",opacity:.68},{top:"58%",width:82,duration:10.6,delay:2,waveDuration:3.4,flap:.47,flapDelay:.05,endY:"-24px",waveUp:"-30px",waveDown:"20px",rotUp:"-7deg",rotDown:"4deg",color:"#864ba6",opacity:.76},{top:"66%",width:60,duration:13.4,delay:1.35,waveDuration:4.1,flap:.55,flapDelay:.26,endY:"14px",waveUp:"-20px",waveDown:"24px",rotUp:"-5deg",rotDown:"6deg",color:"#63317d",opacity:.58},{top:"22%",width:76,duration:11,delay:2.75,waveDuration:3.5,flap:.49,flapDelay:.17,endY:"-20px",waveUp:"-32px",waveDown:"18px",rotUp:"-8deg",rotDown:"4deg",color:"#783F97",opacity:.74},{top:"74%",width:52,duration:14.6,delay:2.15,waveDuration:4.6,flap:.6,flapDelay:.11,endY:"-10px",waveUp:"20px",waveDown:"-22px",rotUp:"4deg",rotDown:"-6deg",color:"#572a6e",opacity:.46},{top:"46%",width:96,duration:9.8,delay:3.1,waveDuration:3.2,flap:.45,flapDelay:.22,endY:"-28px",waveUp:"-36px",waveDown:"22px",rotUp:"-8deg",rotDown:"5deg",color:"#a874c7",opacity:.85},{top:"63%",width:66,duration:12.2,delay:3.5,waveDuration:3.8,flap:.52,flapDelay:.14,endY:"-8px",waveUp:"-24px",waveDown:"22px",rotUp:"-6deg",rotDown:"5deg",color:"#783F97",opacity:.66}];class D{constructor(){this.fogCanvas=null,this.batContainer=null,this.starContainer=null,this.fx=null,this.width=0,this.height=0,this.running=!1,this.rafId=null,this.puffs=[],this.hasLaunchedBats=!1,this.hasInitializedStars=!1,this.handleResize=this.resize.bind(this)}injectBatStyles(){if(typeof document>"u")return;let e=document.getElementById("simurg-bat-flight-styles");e||(e=document.createElement("style"),e.id="simurg-bat-flight-styles",document.head.appendChild(e)),e.textContent=`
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
    `}init(e,i,t=!0){if(this.fogCanvas=e,this.batContainer=this.ensureBatContainer(i),this.injectBatStyles(),this.initStarfield(),this.fogCanvas){this.fx=this.fogCanvas.getContext("2d"),this.resize(),window.addEventListener("resize",this.handleResize,{passive:!0});const{fogPuffCount:r}=h.atmosphere;this.puffs=Array.from({length:r},()=>({x:Math.random(),y:.55+Math.random()*.45,r:220+Math.random()*260,s:7e-5+Math.random()*14e-5}))}t&&!this.hasLaunchedBats&&this.launchOneTimeBats(),this.setEnabled(t)}initStarfield(){if(typeof document>"u"||this.hasInitializedStars)return;this.hasInitializedStars=!0;let e=document.getElementById("starfield");if(!e){e=document.createElement("div"),e.id="starfield",e.className="fixed inset-0 z-0 pointer-events-none overflow-hidden",e.setAttribute("aria-hidden","true");const o=document.querySelector(".ambient-backdrop");o&&o.parentNode?o.insertAdjacentElement("afterend",e):document.body.prepend(e)}if(this.starContainer=e,e.dataset.starsReady==="true"&&e.children.length>0)return;e.dataset.starsReady="true",e.innerHTML="";const i=[{color:"#f3e8ff",glow:"rgba(243, 232, 255, 0.78)"},{color:"#c49bd8",glow:"rgba(196, 155, 216, 0.72)"},{color:"#783F97",glow:"rgba(120, 63, 151, 0.85)"}],t=76,r=11,s=document.createDocumentFragment(),n=o=>{const c=(1.5+Math.random()*97).toFixed(2),m=(2+Math.random()*95).toFixed(2);o.style.left=`${c}%`,o.style.top=`${m}%`};for(let o=0;o<t;o++){const c=o<r,m=i[o%i.length],u=(1.5+Math.random()*97).toFixed(2),x=(2+Math.random()*95).toFixed(2),v=4+(o*.53+Math.random()*.8)%4,M=v.toFixed(2),S=(-.1-Math.random()*v).toFixed(2),j=(.75+o%4*.05).toFixed(2);let l;if(c){const g=5+o%3;l=document.createElement("span"),l.className="starfield-sparkle",l.style.width=`${g}px`,l.style.height=`${g}px`,l.style.color=m.color,l.style.filter=`drop-shadow(0 0 4px ${m.glow})`,l.innerHTML=`<svg width="${g}" height="${g}" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path fill="currentColor" d="M12 1.5 C13.1 8.4, 15.6 10.9, 22.5 12 C15.6 13.1, 13.1 15.6, 12 22.5 C10.9 15.6, 8.4 13.1, 1.5 12 C8.4 10.9, 10.9 8.4, 12 1.5 Z"/></svg>`}else{const g=[1.5,1.8,2,2.2,2.5],b=g[o%g.length];l=document.createElement("span"),l.className="starfield-speck",l.style.width=`${b}px`,l.style.height=`${b}px`,l.style.backgroundColor=m.color,l.style.boxShadow=`0 0 ${Math.round(b*3.2)}px ${m.glow}`}l.style.left=`${u}%`,l.style.top=`${x}%`,l.style.setProperty("--star-dur",`${M}s`),l.style.setProperty("--star-delay",`${S}s`),l.style.setProperty("--star-max-op",j),l.addEventListener("animationiteration",()=>{n(l)}),s.appendChild(l)}e.appendChild(s)}ensureBatContainer(e){if(typeof document>"u")return null;const i=e||document.getElementById("bats");if(!i)return null;if(i.tagName&&i.tagName.toLowerCase()==="canvas"){const t=document.createElement("div");return t.id="bats",t.className="fixed inset-0 z-[2] pointer-events-none overflow-hidden",t.setAttribute("aria-hidden","true"),i.replaceWith(t),t}return i}createBatSvgMarkup(){return`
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
    `}launchOneTimeBats(){if(this.hasLaunchedBats||!this.batContainer||(this.hasLaunchedBats=!0,this.batContainer.dataset.batsLaunched==="true"))return;this.batContainer.dataset.batsLaunched="true",this.batContainer.innerHTML="";let e=y.length;const i=()=>{this.batContainer&&this.batContainer.parentNode&&(this.batContainer.style.display="none",this.batContainer.innerHTML="",this.batContainer.remove(),this.batContainer=null)};y.forEach(r=>{const s=document.createElement("div");s.className="bat-flyer",s.style.top=r.top,s.style.width=`${r.width}px`,s.style.color=r.color,s.style.setProperty("--bat-duration",`${r.duration}s`),s.style.setProperty("--bat-delay",`${r.delay}s`),s.style.setProperty("--bat-wave-duration",`${r.waveDuration}s`),s.style.setProperty("--bat-flap",`${r.flap}s`),s.style.setProperty("--bat-flap-delay",`${r.flapDelay}s`),s.style.setProperty("--bat-end-y",r.endY),s.style.setProperty("--bat-wave-up",r.waveUp),s.style.setProperty("--bat-wave-down",r.waveDown),s.style.setProperty("--bat-rot-up",r.rotUp),s.style.setProperty("--bat-rot-down",r.rotDown),s.style.setProperty("--bat-opacity",String(r.opacity)),s.innerHTML=this.createBatSvgMarkup(),s.addEventListener("animationend",n=>{n.animationName==="batFlyAcross"&&(s.remove(),e-=1,e<=0&&i())}),this.batContainer.appendChild(s)});const t=Math.max(...y.map(r=>(r.duration+r.delay)*1e3))+600;setTimeout(i,t)}resize(){this.fogCanvas&&(this.width=window.innerWidth,this.height=window.innerHeight,this.fogCanvas.width=this.width,this.fogCanvas.height=this.height)}setEnabled(e){e&&!this.running?(this.running=!0,this.rafId=requestAnimationFrame(()=>this.loop())):!e&&this.running?(this.running=!1,this.rafId&&cancelAnimationFrame(this.rafId),this.clear(),this.batContainer&&(this.batContainer.style.display="none")):e||(this.clear(),this.batContainer&&(this.batContainer.style.display="none"))}clear(){this.fx&&this.fx.clearRect(0,0,this.width,this.height)}loop(){if(this.running){if(this.clear(),this.fx)for(const e of this.puffs){e.x=(e.x+e.s)%1.3;const i=(e.x-.15)*this.width,t=e.y*this.height,r=this.fx.createRadialGradient(i,t,0,i,t,e.r);r.addColorStop(0,"rgba(120, 63, 151, 0.14)"),r.addColorStop(1,"transparent"),this.fx.fillStyle=r,this.fx.fillRect(i-e.r,t-e.r,e.r*2,e.r*2)}this.rafId=requestAnimationFrame(()=>this.loop())}}}const L=new D;function C(){return typeof window>"u"?!1:(window.location.hostname||"").endsWith("github.io")||window.location.protocol==="file:"}const A={async checkHealth(){if(C())return{online:!1,checking:!1,label:"Statik Mod (Yerel Veri Katmanı)"};try{const a=await fetch("./api/health",{headers:{Accept:"application/json"}});if(!a.ok)throw new Error("API yanıt vermedi");return{online:!0,checking:!1,label:"Node.js API Aktif",details:await a.json()}}catch{return{online:!1,checking:!1,label:"Statik Mod (Yerel Veri Katmanı)"}}},async sendContactMessage(a){if(C()){const t=`Gönderen: ${a.name} (${a.email})

Mesaj:
${a.message}`;return window.location.href=`mailto:iremnaytar5115@gmail.com?subject=${encodeURIComponent((a.subject||"Portfolyo İletişim")+" — "+a.name)}&body=${encodeURIComponent(t)}`,{success:!0,message:"Mesajınız e-posta istemcinize aktarıldı."}}const e=await fetch("./api/contact",{method:"POST",headers:{"Content-Type":"application/json",Accept:"application/json"},body:JSON.stringify(a)}),i=await e.json();if(!e.ok||!i.success)throw new Error(i.error||"Mesaj gönderilirken bir hata oluştu.");return i}},p={hero:{badge:"Selçuk Üniversitesi · Bilgisayar Mühendisliği | HSD Selçuk Core Team Member",subtitle:"YAZILIM GELİŞTİRİCİ",title:"Simurg",tagline:"Karanlığın içinden temiz, hızlı ve zarif dijital deneyimler çıkarıyorum.",primaryCta:{label:"Projelerimi İncele",href:"#projects"},secondaryCta:{label:"İletişime Geç",href:"#contact"}},about:{numeral:"I",title:"Hakkımda",subtitle:"Merakla başlayan, mühendislik disipliniyle büyüyen bir yolculuk.",avatar:"./profil.jpg",avatarAlt:"Simurg - İrem Naz Aytar",paragraphs:["Ben İrem Naz Aytar. Çocukluğumdan beri bilgisayar ve kodlamayla ilgileniyorum. Kablolarla ve civatalarla oynamaktan Arduino kurslarına, oradan da bilgisayar mühendisliği bölümüne... Henüz gelişimin ve kariyerimdeki ilerlemenin çok başlarındayım, ama ilerlemeye ve öğrenmeye hevesliyim. Mutlu yarınlara!"],highlights:[],stats:[{value:"01+",label:"Ödüllü Proje",detail:"National Quality Label"},{value:"6+",label:"Yetkinlikler",detail:"Analitik & Teknik Odak"},{value:"2026",label:"Topluluk Rolü",detail:"HSD Core Team & Mühendislik"}]},skills:{categories:[{id:"all",label:"Tümü"},{id:"core",label:"Temel Yetkinlikler"},{id:"tech",label:"Teknik Odak & Araçlar"}],items:[{id:"problem-solving",name:"Problem Çözme",category:"core",tag:"Analitik Düşünce"},{id:"leadership",name:"Liderlik & Organizasyon",category:"core",tag:"HSD Core Team"},{id:"creative-thinking",name:"Yaratıcı Düşünme",category:"core",tag:"UI / UX & Konsept"},{id:"teamwork",name:"Takım Çalışması",category:"core",tag:"Uluslararası İşbirliği"},{id:"arduino-hardware",name:"Arduino & Donanım Temelleri",category:"tech",tag:"Gömülü Sistem Merakı"},{id:"technical-writing",name:"Teknik Yazarlık & İletişim",category:"tech",tag:"Medium & İngilizce"}]},projects:{numeral:"III",title:"Projeler",subtitle:"Seçilmiş çalışmalar ve ödüllü topluluk projeleri.",categories:[],items:[{id:"online-speaking-cafe",numeral:"I",title:"Online Speaking Cafe",category:"community",categoryLabel:"eTwinning · Uluslararası Proje",badge:"National Quality Label Ödüllü",featured:!0,summary:"Öğrencilerin İngilizce konuşma yeteneklerini arttırmayı, dijital araçları öğrenmeyi ve okullar arası işbirliği yapmayı amaçlayan ödüllü bir eTwinning projesi.",description:"Online Speaking Cafe projesi kapsamında öğrencilerin belirlediği güncel konular üzerine İngilizce münazaralar ve etkileşimli konuşma oturumları düzenlendi. Dijital web araçlarının etkin kullanımı ve projeye sağladığım aktif katkılarla okuluma Avrupa standartlarında National Quality Label (Ulusal Kalite Etiketi) kazandırdım.",achievements:["Farklı okullardan öğrencilerle İngilizce münazara ve konuşma oturumları","Modern dijital web araçlarıyla interaktif içerik ve işbirliği üretimi","Aktif katılım ve liderlik ile kazanılan National Quality Label başarısı"],tags:["eTwinning","İngilizce","Web Araçları","Münazara","National Quality Label"],link:"https://school-education.ec.europa.eu/en/etwinning/projects/online-speaking-cafe?prefLang=tr",linkLabel:"eTwinning Sayfasını Aç"},{id:"upcoming-placeholder",numeral:"II",isPlaceholder:!0,title:"Gelecek Projeler",summary:"Şimdilik burada görülecek daha fazla bir şey yok, ama gelecekte niceleri eklenecek. Mutlu yarınlara!"}]},writing:{numeral:"IV",title:"Yazılar & Düşünceler",subtitle:"Teknoloji, yazılım yolculuğum ve öğrendiklerim üzerine Medium notlarım.",profileUrl:"https://medium.com/@iremnaytar5115",handle:"@iremnaytar5115",featuredCard:{badge:"Medium Yayınlarım",title:"Simurg’un Kaleminden Teknoloji & Gelişim Notları",description:"Bilgisayar mühendisliği serüvenimde karşılaştığım kavramları, yazılım dünyasına dair gözlemlerimi ve öğrenme sürecimi Medium profilimde paylaşıyorum.",topics:["Yazılım Geliştirme","Bilgisayar Mühendisliği","Teknoloji Notları","Kişisel Gelişim"],ctaLabel:"Medium Profilimde Yazıları Oku"}},journey:{numeral:"V",title:"Deneyim & Eğitim",subtitle:"Akademik temel ve teknoloji topluluklarındaki aktif sorumluluklarım.",experience:[{id:"hsd-core-team",role:"Teknik Etkinlik Komite Üyesi",organization:"Huawei Student Developers (HSD)",period:"2026 – Günümüz",badge:"Core Team Member",description:"Geliştirici ekosistemine yönelik teknik etkinliklerin, atölyelerin ve seminerlerin kurgulanması, konuşmacı ve içerik koordinasyonunun sağlanması süreçlerinde aktif Core Team üyesi olarak görev alıyorum.",skills:["Etkinlik Yönetimi","Teknik Topluluk","Takım Çalışması","Liderlik"]}],education:[{id:"selcuk-ce",degree:"Bilgisayar Mühendisliği (Lisans)",institution:"Selçuk Üniversitesi",period:"2026 – Günümüz",badge:"Mühendislik Fakültesi",description:"Algoritma ve programlama, bilgisayar bilimleri, yazılım tasarımı ve donanım temelleri üzerine kapsamlı mühendislik eğitimi.",skills:["Algoritmalar","Yazılım Mühendisliği","Bilgisayar Mimarisi","Problem Çözme"]}]},contact:{numeral:"VI",title:"İletişim",subtitle:"Birlikte üretmek, projeler üzerine konuşmak veya tanışmak için bana ulaşabilirsiniz.",email:"iremnaytar5115@gmail.com",availability:"Projeler, topluluk işbirlikleri ve staj/öğrenci programları için iletişime açık.",channels:[{id:"email",label:"E-posta",value:"iremnaytar5115@gmail.com",href:"mailto:iremnaytar5115@gmail.com",actionLabel:"E-posta Gönder",icon:"mail"},{id:"github",label:"GitHub",value:"github.com/Simurg330",href:"https://github.com/Simurg330",actionLabel:"Repoları Gör",icon:"github"},{id:"linkedin",label:"LinkedIn",value:"İrem Naz Aytar",href:"https://www.linkedin.com/in/irem-naz-aytar-099982439",actionLabel:"Bağlantı Kur",icon:"linkedin"},{id:"medium",label:"Medium",value:"@iremnaytar5115",href:"https://medium.com/@iremnaytar5115",actionLabel:"Yazıları Oku",icon:"book"}]}};function B(a){const e=h.navigation,i=Math.max(0,e.findIndex(n=>n.id===a.activeSection)),t=i>0?e[i-1]:null,r=i<e.length-1?e[i+1]:null,s=e.map((n,o)=>{const c=o===i;return`
        <button
          type="button"
          data-nav-link="${n.id}"
          data-side-dot="${n.id}"
          aria-label="${n.label}"
          class="side-nav-star ${c?"side-nav-star-active":""}"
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
        ${t?`data-nav-link="${t.id}"`:'disabled aria-disabled="true"'}
        aria-label="${t?t.label:"İlk görünüm"}"
        class="side-nav-crescent ${t?"":"side-nav-crescent-hidden"}"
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
        ${s}
      </div>

      <!-- Sonraki Görünüm (Aşağı Bakan İnce Hilal) -->
      <button
        type="button"
        id="side-nav-next"
        data-step-dir="next"
        ${r?`data-nav-link="${r.id}"`:'disabled aria-disabled="true"'}
        aria-label="${r?r.label:"Son görünüm"}"
        class="side-nav-crescent ${r?"":"side-nav-crescent-hidden"}"
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            fill="currentColor"
            d="M3.5 16.5 C6.5 8.2, 17.5 8.2, 20.5 16.5 C17.8 4.2, 6.2 4.2, 3.5 16.5 Z"
          />
        </svg>
      </button>
    </aside>
  `}function E(a){const e=h.navigation.map(t=>{const r=a.activeSection===t.id;return`
        <a
          href="#${t.id}"
          data-nav-link="${t.id}"
          class="relative py-1.5 font-display text-[10px] sm:text-[11px] tracking-[0.18em] sm:tracking-[0.2em] uppercase whitespace-nowrap shrink-0 transition-colors duration-300 ${r?"text-amethyst-bright":"text-parchment/75 hover:text-amethyst-light"}"
        >
          <span class="text-amethyst/70 mr-1 text-[10px]">${t.numeral}.</span>${t.label}
          <span class="absolute left-0 -bottom-0.5 h-[1.5px] bg-amethyst transition-all duration-300 ${r?"w-full opacity-100":"w-0 opacity-0"}"></span>
        </a>
      `}).join(""),i=h.navigation.map(t=>{const r=a.activeSection===t.id;return`
        <a
          href="#${t.id}"
          data-mobile-nav="${t.id}"
          class="flex items-center justify-between px-4 py-3 rounded border transition-all ${r?"bg-amethyst/20 border-amethyst/60 text-amethyst-bright":"bg-nocturne/60 border-amethyst/15 text-parchment/80 hover:border-amethyst/40"}"
        >
          <span class="font-display text-xs tracking-[0.2em] uppercase">${t.label}</span>
          <span class="font-gothic text-lg text-amethyst">${t.numeral}</span>
        </a>
      `}).join("");return`
    <!-- Okuma İlerleme Çubuğu -->
    <div class="fixed top-0 left-0 right-0 h-[2.5px] bg-obsidian/50 z-50">
      <div
        id="scroll-progress-bar"
        class="h-full bg-gradient-to-r from-amethyst-dark via-amethyst to-amethyst-light shadow-glow transition-[width] duration-75"
        style="width: ${a.scrollProgress}%"
      ></div>
    </div>

    <!-- Üst Navigasyon (Masaüstü ve Mobilde Birebir Aynı Sekmeli Görünüm Menüsü) -->
    <header class="fixed top-0 inset-x-0 z-40 bg-obsidian/85 backdrop-blur-md border-b border-amethyst/20">
      <div class="max-w-7xl mx-auto px-4 sm:px-8 h-14 sm:h-16 flex items-center justify-between gap-3">
        <!-- Marka -->
        <div class="flex items-center gap-2.5 shrink-0">
          <a href="#home" data-nav-link="home" class="group flex items-center gap-2.5 focus:outline-none">
            <span class="font-gothic text-2xl sm:text-3xl text-amethyst-light group-hover:text-amethyst-bright transition-colors">
              ${h.brand.name}
            </span>
            <span class="hidden sm:inline-block text-[11px] font-display tracking-[0.18em] uppercase text-amethyst-muted border-l border-amethyst/25 pl-2.5">
              İrem Naz Aytar
            </span>
          </a>
        </div>

        <!-- Masaüstü Tam Menü -->
        <nav class="hidden lg:flex items-center gap-5 xl:gap-6" aria-label="Ana Navigasyon">
          ${e}
        </nav>

        <!-- Mobil Menü Butonu (Dar Ekranlarda Açılır Çekmece Tetikleyicisi) -->
        <div class="lg:hidden flex items-center">
          <button
            type="button"
            data-action="toggle-mobile-menu"
            aria-label="Menüyü Aç/Kapat"
            class="inline-flex items-center justify-center w-8 h-8 sm:w-9 sm:h-9 rounded border border-amethyst/35 bg-nocturne text-amethyst-light hover:border-amethyst"
          >
            ${a.mobileMenuOpen?'<svg class="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M6 18L18 6M6 6l12 12"/></svg>':'<svg class="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M4 7h16M4 12h16M4 17h16"/></svg>'}
          </button>
        </div>
      </div>

      <!-- Mobil & Tablet Kompakt Yatay Sekme Çubuğu (Masaüstü Üst Menüsünün Orantılı Kopyası) -->
      <nav
        class="lg:hidden flex items-center justify-start sm:justify-center gap-4 overflow-x-auto px-4 py-2 bg-obsidian/90 border-t border-amethyst/15 no-scrollbar"
        aria-label="Mobil Sekme Navigasyonu"
      >
        ${e}
      </nav>

      <!-- Mobil Çekmece Menü -->
      ${a.mobileMenuOpen?`
        <div class="lg:hidden bg-obsidian/95 backdrop-blur-xl border-b border-amethyst/30 px-5 pt-3 pb-6 space-y-3">
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            ${i}
          </div>
        </div>
      `:""}
    </header>
    ${B(a)}
  `}function f(a){return`
    <svg
      class="hero-corner-ornament ${a}"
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
  `}function $(a){return`
    <svg
      class="hero-edge-crest ${a}"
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
  `}function P(){const{hero:a}=p;return`
    <section
      id="home"
      style="min-height: 100svh;"
      class="relative min-h-screen flex flex-col items-center justify-center text-center px-3 sm:px-6 pt-20 pb-12 sm:pt-24 sm:pb-16 overflow-hidden"
    >
      <!-- Paralaks Ay ve Genişletilmiş Arka Plan Gotik Kemer -->
      <div id="moon" class="gothic-moon absolute top-[11vh] pointer-events-none"></div>
      <div class="gothic-arch absolute bottom-0 pointer-events-none"></div>

      <!-- Genişletilmiş Gotik Filigran İşlemeli Ana Çerçeve (Masaüstü ve Mobilde Birebir Aynı Gotik İşlemeli Yapı) -->
      <div class="hero-gothic-frame relative z-10 flex flex-col items-center">
        <!-- 4 Köşe Gotik Filigran Kıvrımları (Pointer-Events None) -->
        ${f("hero-corner-tl")}
        ${f("hero-corner-tr")}
        ${f("hero-corner-bl")}
        ${f("hero-corner-br")}

        <!-- Üst ve Alt Kenar Orta Gotik Arma Kıvrımları -->
        ${$("hero-crest-top")}
        ${$("hero-crest-bottom")}

        <!-- Üst Başlık -->
        <p
          class="font-display text-amethyst-light uppercase mb-1.5 sm:mb-2"
          style="font-size: clamp(10px, 2.4vw, 14px); letter-spacing: clamp(0.28em, 1vw, 0.45em);"
        >
          ${a.subtitle}
        </p>

        <!-- Ana Gotik Başlık -->
        <h1
          class="font-gothic text-amethyst-bright leading-none my-1.5 sm:my-2 select-none"
          style="font-size: clamp(3.75rem, 13.5vw, 8.5rem); text-shadow: 0 3px 0 #4a255f, 0 0 45px rgba(120, 63, 151, 0.45);"
        >
          ${a.title}
        </h1>

        <!-- Gotik Süsleme -->
        <div class="flex items-center justify-center gap-3 sm:gap-4 text-amethyst my-3.5 sm:my-5" aria-hidden="true">
          <span class="w-14 sm:w-28 h-[1px] bg-gradient-to-r from-transparent to-amethyst"></span>
          <span class="text-xs sm:text-sm tracking-[0.35em] sm:tracking-[0.4em] text-amethyst-light">✦ ❖ ✦</span>
          <span class="w-14 sm:w-28 h-[1px] bg-gradient-to-l from-transparent to-amethyst"></span>
        </div>

        <!-- Slogan -->
        <p
          class="font-serif italic text-parchment/95 max-w-2xl leading-relaxed px-1"
          style="font-size: clamp(1.05rem, 3.6vw, 1.5rem);"
        >
          “${a.tagline}”
        </p>

        <!-- Aksiyon Butonları (Mobilde ve Masaüstünde Yan Yana Orantılı Simetri) -->
        <div class="mt-6 sm:mt-8 flex flex-wrap items-center justify-center gap-2.5 sm:gap-4">
          <a
            href="${a.primaryCta.href}"
            data-nav-link="projects"
            class="gothic-btn-primary !px-4 !py-2.5 sm:!px-7 sm:!py-3.5 !text-[10px] sm:!text-xs !tracking-[0.16em] sm:!tracking-[0.22em]"
          >
            <span>${a.primaryCta.label}</span>
            <span aria-hidden="true">→</span>
          </a>
          <a
            href="${a.secondaryCta.href}"
            data-nav-link="contact"
            class="gothic-btn-secondary !px-4 !py-2.5 sm:!px-6 sm:!py-3.5 !text-[10px] sm:!text-xs !tracking-[0.16em] sm:!tracking-[0.2em]"
          >
            <span>${a.secondaryCta.label}</span>
          </a>
        </div>

        <!-- Kutusuz, Zarif Akademik & Topluluk Alt Başlığı -->
        <p
          class="mt-7 sm:mt-9 pt-5 sm:pt-6 w-full max-w-3xl border-t border-amethyst/25 font-display uppercase text-amethyst-light/95 leading-relaxed"
          style="font-size: clamp(9.5px, 2.3vw, 13px); letter-spacing: clamp(0.11em, 0.45vw, 0.18em);"
        >
          ${a.badge}
        </p>

        <!-- Yükseltilmiş Gotik "Keşfet" CTA Butonu (Hakkımda Görünümüne Doğrudan Geçiş) -->
        <div class="mt-5 sm:mt-7">
          <a
            href="#about"
            data-nav-link="about"
            class="group inline-flex items-center justify-center gap-3 px-8 py-3.5 sm:px-10 sm:py-4 rounded-sm bg-gradient-to-r from-sanctum/95 via-amethyst/25 to-sanctum/95 hover:from-amethyst/25 hover:via-amethyst/40 hover:to-amethyst/25 border border-amethyst hover:border-amethyst-bright text-amethyst-bright font-display text-xs sm:text-base tracking-[0.25em] sm:tracking-[0.28em] uppercase shadow-glow hover:shadow-glow-lg transition-all duration-300 hover:-translate-y-0.5 active:scale-[0.99]"
          >
            <span class="text-amethyst-light group-hover:rotate-45 transition-transform duration-300">✦</span>
            <span>Keşfet</span>
            <span class="text-amethyst-light group-hover:translate-x-1 transition-transform duration-300">→</span>
          </a>
        </div>
      </div>
    </section>
  `}function I(){return`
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
  `}function T(){const{about:a}=p,e=a.paragraphs.map(t=>`
      <p class="text-parchment/90 font-sans text-base sm:text-[17px] leading-relaxed">
        ${t}
      </p>
    `).join(""),i=a.stats.map(t=>`
      <div class="gothic-card p-3.5 sm:p-5 text-center flex flex-col justify-center">
        <b class="block font-display text-xl sm:text-3xl text-amethyst-light">${t.value}</b>
        <span class="mt-1 block font-display text-[10px] sm:text-[11px] tracking-[0.12em] sm:tracking-[0.16em] uppercase text-amethyst-bright">
          ${t.label}
        </span>
        <span class="mt-1 block font-sans text-[10px] sm:text-xs text-amethyst-muted leading-tight">${t.detail}</span>
      </div>
    `).join("");return`
    <section id="about" class="pt-28 pb-24 px-5 sm:px-8 max-w-6xl mx-auto min-h-[calc(100vh-140px)] flex flex-col justify-center">
      <!-- Bölüm Başlığı -->
      <div class="mb-12">
        <div class="flex items-center gap-4">
          <span class="font-display text-sm text-amethyst tracking-[0.25em] px-3 py-1 border border-amethyst/35 bg-sanctum/80">
            ${a.numeral}
          </span>
          <h2 class="font-gothic text-4xl sm:text-5xl text-amethyst-bright font-normal">
            ${a.title}
          </h2>
          <div class="flex-1 h-[1px] bg-gradient-to-r from-amethyst-dark to-transparent"></div>
        </div>
        <p class="mt-3 font-serif italic text-lg sm:text-xl text-amethyst-muted">
          ${a.subtitle}
        </p>
      </div>

      <!-- Biyografi & Portre Grid -->
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        <!-- Portre Çerçevesi ve Gotik Filigran Hover Parlaması -->
        <div class="lg:col-span-4 flex flex-col items-center">
          <div class="portrait-wrapper relative p-2.5 flex items-center justify-center group">
            ${I()}
            <div class="portrait-frame relative w-60 h-80 sm:w-64 sm:h-84 bg-gradient-to-b from-sanctum to-obsidian overflow-hidden">
              <img
                src="${a.avatar}"
                alt="${a.avatarAlt}"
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

        <!-- Hikaye ve 3'lü Dengeli Vurgu Kartları (Ödüllü Proje | 6+ Yetenekler | Topluluk Rolü) -->
        <div class="lg:col-span-8 space-y-6">
          <div class="gothic-card p-6 sm:p-8 space-y-4">
            ${e}
          </div>

          <!-- İstatistik Kartları (Masaüstü ve Mobilde 3 Sütunlu Simetrik Grid) -->
          <div class="grid grid-cols-3 gap-2.5 sm:gap-4">
            ${i}
          </div>
        </div>
      </div>
    </section>
  `}function Y(){const{skills:a}=p;return`
    <section id="skills" class="pt-28 pb-24 px-5 sm:px-8 max-w-6xl mx-auto min-h-[calc(100vh-140px)] flex flex-col justify-center">
      <div class="mb-12">
        <div class="flex items-center gap-4">
          <span class="font-display text-sm text-amethyst tracking-[0.25em] px-3 py-1 border border-amethyst/35 bg-sanctum/80">
            II
          </span>
          <h2 class="font-gothic text-4xl sm:text-5xl text-amethyst-bright font-normal">
            Yetkinlikler
          </h2>
          <div class="flex-1 h-[1px] bg-gradient-to-r from-amethyst-dark to-transparent"></div>
        </div>
        <p class="mt-3 font-serif italic text-lg sm:text-xl text-amethyst-muted">
          Sosyal liderlik becerileri ile mühendislik odağının dengeli birleşimi.
        </p>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        ${a.items.map(i=>`
      <div class="gothic-card p-5 flex items-center justify-between gap-3">
        <h4 class="font-display text-sm tracking-[0.1em] uppercase text-amethyst-bright flex items-center gap-2.5">
          <span class="text-amethyst text-xs">◆</span>
          <span>${i.name}</span>
        </h4>
        <span class="px-3 py-1 text-[11px] font-sans rounded bg-amethyst/15 border border-amethyst/30 text-amethyst-light shrink-0">
          ${i.tag}
        </span>
      </div>
    `).join("")}
      </div>
    </section>
  `}function F(a){const{projects:e}=p,i=!a.projectCategory||a.projectCategory==="all"?e.items:e.items.filter(s=>s.category===a.projectCategory),t=(e.categories||[]).map(s=>{const n=a.projectCategory===s.id;return`
        <button
          type="button"
          data-project-filter="${s.id}"
          class="filter-pill ${n?"filter-pill-active":"filter-pill-idle"}"
        >
          ${s.label}
        </button>
      `}).join(""),r=i.map(s=>{if(s.isPlaceholder)return`
          <article class="gothic-card h-full p-7 sm:p-9 flex flex-col items-center justify-center text-center border-dashed border-amethyst/30 hover:translate-y-0 hover:shadow-none select-none">
            <!-- Arka Plan Romen Rakamı -->
            <span class="absolute top-4 right-6 font-gothic text-5xl text-amethyst/15 select-none">
              ${s.numeral}
            </span>

            <div class="max-w-md mx-auto py-8 flex flex-col items-center">
              <div class="w-12 h-12 rounded-full bg-sanctum/80 border border-amethyst/30 flex items-center justify-center text-amethyst-light mb-5">
                <span class="text-lg tracking-widest">✦</span>
              </div>

              <span class="font-display text-[10px] tracking-[0.22em] uppercase text-amethyst-muted mb-3">
                Gelecek Vizyonu · Yer Tutucu
              </span>

              <p class="font-serif italic text-xl sm:text-2xl text-amethyst-bright leading-relaxed">
                "${s.summary}"
              </p>

              <div class="mt-6 flex items-center justify-center gap-3 text-amethyst/40">
                <span class="w-10 h-[1px] bg-gradient-to-r from-transparent to-amethyst/40"></span>
                <span class="text-xs tracking-[0.3em]">❖</span>
                <span class="w-10 h-[1px] bg-gradient-to-l from-transparent to-amethyst/40"></span>
              </div>
            </div>
          </article>
        `;const n=(s.tags||[]).map(c=>`
          <span class="px-2.5 py-1 text-[11px] font-display tracking-wider border border-amethyst/30 bg-sanctum/70 text-amethyst-light">
            ${c}
          </span>
        `).join(""),o=(s.achievements||[]).map(c=>`
          <li class="flex items-start gap-2 text-xs sm:text-sm text-parchment/80 font-sans">
            <span class="text-amethyst mt-0.5">✦</span>
            <span>${c}</span>
          </li>
        `).join("");return`
        <article class="gothic-card h-full p-7 flex flex-col justify-between group">
          <!-- Arka Plan Romen Rakamı -->
          <span class="absolute top-4 right-6 font-gothic text-5xl text-amethyst/15 group-hover:text-amethyst/30 transition-colors select-none">
            ${s.numeral}
          </span>

          <div>
            <!-- Üst Kategori & Ödül Rozeti -->
            <div class="flex flex-wrap items-center gap-2 mb-3 pr-10">
              <span class="font-display text-[10px] tracking-[0.18em] uppercase text-amethyst-muted">
                ${s.categoryLabel}
              </span>
              ${s.badge?`
                <span class="px-2.5 py-0.5 rounded-full text-[11px] font-sans font-medium bg-amethyst/20 border border-amethyst/45 text-amethyst-bright">
                  ★ ${s.badge}
                </span>
              `:""}
            </div>

            <!-- Proje Başlığı -->
            <h3 class="font-display text-xl sm:text-2xl text-amethyst-bright tracking-wide mb-3 group-hover:text-amethyst-light transition-colors">
              ${s.title}
            </h3>

            <!-- Özet -->
            <p class="font-sans text-sm sm:text-[15px] text-parchment/85 leading-relaxed mb-4">
              ${s.summary}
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
                data-open-project="${s.id}"
                class="font-display text-xs tracking-[0.18em] uppercase text-amethyst-light hover:text-amethyst-bright inline-flex items-center gap-1.5 transition-colors"
              >
                <span>Detayları İncele</span>
                <span>✦</span>
              </button>

              ${s.link?`
                <a
                  href="${s.link}"
                  ${s.link.startsWith("http")?'target="_blank" rel="noopener noreferrer"':""}
                  class="px-3.5 py-1.5 bg-amethyst/15 hover:bg-amethyst/30 border border-amethyst/40 text-amethyst-bright font-display text-[11px] tracking-[0.16em] uppercase transition-all"
                >
                  ${s.linkLabel||"Projeyi Gör"} →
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

        ${t?`
          <!-- Kategori Sekmeleri -->
          <div class="flex flex-wrap gap-2">
            ${t}
          </div>
        `:""}
      </div>

      <!-- Proje Kartları Grid (2 Kart Ortalı & Simetrik Düzen) -->
      <div class="grid grid-cols-1 md:grid-cols-2 gap-7 items-stretch max-w-5xl mx-auto">
        ${r}
      </div>
    </section>
  `}function G(){const{writing:a}=p,e=a.featuredCard.topics.map(i=>`
      <span class="px-3 py-1 text-xs font-display tracking-wider border border-amethyst/30 bg-obsidian/60 text-amethyst-light">
        ◆ ${i}
      </span>
    `).join("");return`
    <!-- III. YAZILAR BÖLÜMÜ -->
    <section id="writing" class="pt-28 pb-24 px-5 sm:px-8 max-w-6xl mx-auto min-h-[calc(100vh-140px)] flex flex-col justify-center">
      <div class="mb-10">
        <div class="flex items-center gap-4">
          <span class="font-display text-sm text-amethyst tracking-[0.25em] px-3 py-1 border border-amethyst/35 bg-sanctum/80">
            ${a.numeral}
          </span>
          <h2 class="font-gothic text-4xl sm:text-5xl text-amethyst-bright font-normal">
            ${a.title}
          </h2>
          <div class="flex-1 h-[1px] bg-gradient-to-r from-amethyst-dark to-transparent"></div>
        </div>
        <p class="mt-3 font-serif italic text-lg sm:text-xl text-amethyst-muted">
          ${a.subtitle}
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
              <span>✎ ${a.featuredCard.badge}</span>
              <span class="text-amethyst-muted">|</span>
              <span class="font-sans normal-case">${a.handle}</span>
            </div>

            <h3 class="font-display text-2xl sm:text-3xl text-amethyst-bright">
              ${a.featuredCard.title}
            </h3>

            <p class="font-sans text-sm sm:text-base text-parchment/85 leading-relaxed max-w-2xl">
              ${a.featuredCard.description}
            </p>

            <div class="pt-2 flex flex-wrap gap-2">
              ${e}
            </div>
          </div>

          <div class="lg:col-span-4 flex lg:justify-end">
            <a
              href="${a.profileUrl}"
              target="_blank"
              rel="noopener noreferrer"
              class="gothic-btn-primary w-full sm:w-auto text-center"
            >
              <span>${a.featuredCard.ctaLabel}</span>
              <span>↗</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  `}function H(){const{journey:a}=p,e=a.experience.map(t=>`
      <div class="relative pl-8 pb-4">
        <span class="absolute left-0 top-6 w-3.5 h-3.5 rotate-45 bg-obsidian border-2 border-amethyst shadow-glow"></span>
        <div class="gothic-card p-6 sm:p-7">
          <div class="flex flex-wrap items-center justify-between gap-2 mb-2">
            <span class="font-display text-xs tracking-[0.18em] uppercase text-amethyst">
              ${t.period}
            </span>
            <span class="px-2.5 py-0.5 rounded text-xs font-sans font-medium bg-amethyst/20 border border-amethyst/40 text-amethyst-bright">
              ${t.badge}
            </span>
          </div>
          <h4 class="font-display text-lg sm:text-xl text-amethyst-bright mb-1">
            ${t.role}
          </h4>
          <p class="font-serif italic text-base sm:text-lg text-amethyst-light mb-3">
            ${t.organization}
          </p>
          <p class="font-sans text-sm text-parchment/80 leading-relaxed mb-4">
            ${t.description}
          </p>
          <div class="flex flex-wrap gap-2">
            ${t.skills.map(r=>`<span class="px-2.5 py-0.5 text-[11px] font-sans bg-sanctum border border-amethyst/25 text-amethyst-muted">${r}</span>`).join("")}
          </div>
        </div>
      </div>
    `).join(""),i=a.education.map(t=>`
      <div class="relative pl-8 pb-4">
        <span class="absolute left-0 top-6 w-3.5 h-3.5 rotate-45 bg-obsidian border-2 border-amethyst-light shadow-glow"></span>
        <div class="gothic-card p-6 sm:p-7">
          <div class="flex flex-wrap items-center justify-between gap-2 mb-2">
            <span class="font-display text-xs tracking-[0.18em] uppercase text-amethyst">
              ${t.period}
            </span>
            <span class="px-2.5 py-0.5 rounded text-xs font-sans font-medium bg-sanctum border border-amethyst/35 text-amethyst-light">
              ${t.badge}
            </span>
          </div>
          <h4 class="font-display text-lg sm:text-xl text-amethyst-bright mb-1">
            ${t.degree}
          </h4>
          <p class="font-serif italic text-base sm:text-lg text-amethyst-light mb-3">
            ${t.institution}
          </p>
          <p class="font-sans text-sm text-parchment/80 leading-relaxed mb-4">
            ${t.description}
          </p>
          <div class="flex flex-wrap gap-2">
            ${t.skills.map(r=>`<span class="px-2.5 py-0.5 text-[11px] font-sans bg-sanctum border border-amethyst/25 text-amethyst-muted">${r}</span>`).join("")}
          </div>
        </div>
      </div>
    `).join("");return`
    <!-- IV. DENEYİM & EĞİTİM ZAMAN ÇİZELGESİ -->
    <section id="journey" class="pt-28 pb-24 px-5 sm:px-8 max-w-6xl mx-auto min-h-[calc(100vh-140px)] flex flex-col justify-center">
      <div class="mb-12">
        <div class="flex items-center gap-4">
          <span class="font-display text-sm text-amethyst tracking-[0.25em] px-3 py-1 border border-amethyst/35 bg-sanctum/80">
            ${a.numeral}
          </span>
          <h2 class="font-gothic text-4xl sm:text-5xl text-amethyst-bright font-normal">
            ${a.title}
          </h2>
          <div class="flex-1 h-[1px] bg-gradient-to-r from-amethyst-dark to-transparent"></div>
        </div>
        <p class="mt-3 font-serif italic text-lg sm:text-xl text-amethyst-muted">
          ${a.subtitle}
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
            ${e}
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
  `}function O(a){switch(a){case"mail":return'<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.6" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>';case"github":return'<svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path fill-rule="evenodd" clip-rule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/></svg>';case"linkedin":return'<svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M19 3a2 2 0 012 2v14a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h14m-.5 15.5v-5.3a3.26 3.26 0 00-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 011.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 001.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 00-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z"/></svg>';default:return'<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.6" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"/></svg>'}}function K(a){const{contact:e}=p,i=e.channels.map(t=>`
      <a
        href="${t.href}"
        ${t.href.startsWith("http")?'target="_blank" rel="noopener noreferrer"':""}
        class="gothic-card p-5 flex items-center justify-between gap-4 group"
      >
        <div class="flex items-center gap-3.5 min-w-0">
          <div class="w-10 h-10 rounded bg-sanctum border border-amethyst/30 flex items-center justify-center text-amethyst-light group-hover:text-amethyst-bright group-hover:border-amethyst transition-colors shrink-0">
            ${O(t.icon)}
          </div>
          <div class="min-w-0">
            <span class="block font-display text-xs tracking-[0.16em] uppercase text-amethyst-muted">
              ${t.label}
            </span>
            <span class="block font-sans text-sm text-amethyst-bright truncate">
              ${t.value}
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

      <div class="space-y-5">
        <div class="p-4 sm:p-5 rounded bg-sanctum/80 border border-amethyst/25 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div class="flex items-start sm:items-center gap-3">
            <span class="w-2.5 h-2.5 rounded-full bg-emerald-400 mt-1.5 sm:mt-0 shrink-0"></span>
            <p class="font-sans text-xs sm:text-sm text-parchment/90 leading-relaxed">
              ${e.availability}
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
          ${i}
        </div>
      </div>
    </section>
  `}function N(a){const e=a.selectedProject,i=e?`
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
            Bölüm ${e.numeral}
          </span>
          <span class="text-amethyst/40">•</span>
          <span class="font-display text-xs tracking-wider uppercase text-amethyst-muted">
            ${e.categoryLabel}
          </span>
        </div>

        <h3 class="font-display text-2xl sm:text-3xl text-amethyst-bright mb-4">
          ${e.title}
        </h3>

        <p class="font-sans text-sm sm:text-base text-parchment/90 leading-relaxed mb-6">
          ${e.description}
        </p>

        <div class="mb-6">
          <h4 class="font-display text-xs tracking-[0.18em] uppercase text-amethyst-light mb-3">
            Öne Çıkan Kazanımlar & Detaylar
          </h4>
          <ul class="space-y-2 border-l-2 border-amethyst/40 pl-4">
            ${(e.achievements||[]).map(r=>`
              <li class="font-sans text-xs sm:text-sm text-parchment/85 flex items-start gap-2">
                <span class="text-amethyst">✦</span>
                <span>${r}</span>
              </li>
            `).join("")}
          </ul>
        </div>

        <div class="flex flex-wrap gap-2 mb-7">
          ${(e.tags||[]).map(r=>`<span class="px-3 py-1 text-xs font-display border border-amethyst/30 bg-sanctum text-amethyst-light">${r}</span>`).join("")}
        </div>

        <div class="flex flex-wrap items-center justify-end gap-3 pt-4 border-t border-amethyst/20">
          <button type="button" data-action="close-modal" class="gothic-btn-secondary">
            Kapat
          </button>
          ${e.link?`
            <a
              href="${e.link}"
              ${e.link.startsWith("http")?'target="_blank" rel="noopener noreferrer"':""}
              data-action="close-modal"
              class="gothic-btn-primary"
            >
              <span>${e.linkLabel||"Projeye Git"}</span>
              <span>↗</span>
            </a>
          `:""}
        </div>
      </div>
    </div>
  `:"",t=a.toast?`
    <div class="fixed bottom-6 right-6 z-50 gothic-card px-5 py-3.5 border-amethyst shadow-glow-lg flex items-center gap-3 max-w-sm">
      <span class="text-amethyst-light text-lg">✦</span>
      <p class="font-sans text-xs sm:text-sm text-amethyst-bright">${a.toast.message}</p>
    </div>
  `:"";return`
    ${i}
    ${t}

    <footer class="relative z-10 border-t border-amethyst/20 bg-obsidian/90 py-12 px-5 sm:px-8 text-center">
      <div class="max-w-6xl mx-auto flex flex-col items-center gap-4">
        <div class="flex items-center justify-center gap-4 text-amethyst">
          <span class="w-16 h-[1px] bg-gradient-to-r from-transparent to-amethyst"></span>
          <span class="text-xs tracking-[0.35em]">✦ ❖ ✦</span>
          <span class="w-16 h-[1px] bg-gradient-to-l from-transparent to-amethyst"></span>
        </div>

        <p class="font-gothic text-2xl text-amethyst-light">Simurg</p>

        <p class="font-sans text-xs sm:text-sm text-amethyst-muted">
          © 2026 Simurg (İrem Naz Aytar) · Gecenin kanatları altında
        </p>

        <div class="flex items-center gap-6 pt-2 text-xs font-display tracking-[0.18em] uppercase text-amethyst-light">
          <a href="#home" data-nav-link="home" class="hover:text-amethyst-bright transition-colors">Başlangıç'a Dön ↑</a>
        </div>
      </div>
    </footer>
  `}class U{constructor(e){this.mountEl=e,this.lastRenderSignature="",this.lastRenderedView=""}injectTransitionStyles(){if(typeof document>"u")return;let e=document.getElementById("simurg-view-transitions");e||(e=document.createElement("style"),e.id="simurg-view-transitions",document.head.appendChild(e)),e.textContent=`
      html, body {
        overflow-x: hidden;
        max-width: 100vw;
      }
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
      .no-scrollbar::-webkit-scrollbar {
        display: none;
      }
      .no-scrollbar {
        -ms-overflow-style: none;
        scrollbar-width: none;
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
          right: 7px;
          gap: 10px;
          transform: translateY(-50%) scale(0.84);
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
          width: min(88vw, 1000px);
          padding: 34px 20px;
        }
        .hero-gothic-frame::before {
          inset: 7px;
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
          width: 48px;
          height: 48px;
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
      @media (max-width: 640px) {
        .hero-edge-crest {
          width: 144px;
          height: 19px;
        }
      }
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
      .portrait-wrapper:hover .portrait-frame,
      .portrait-wrapper:active .portrait-frame {
        border-color: #9d5ec0;
        box-shadow: 0 0 32px rgba(120, 63, 151, 0.55), 0 0 12px rgba(216, 180, 254, 0.25);
      }
      .portrait-wrapper:hover .portrait-frame::before,
      .portrait-wrapper:active .portrait-frame::before {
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
      .portrait-wrapper:hover .portrait-filigree,
      .portrait-wrapper:active .portrait-filigree {
        color: #c49bd8;
        filter: drop-shadow(0 0 8px rgba(120, 63, 151, 0.85)) drop-shadow(0 0 4px rgba(233, 216, 242, 0.35));
      }
      .portrait-wrapper:hover .portrait-filigree .filigree-stroke-secondary,
      .portrait-wrapper:hover .portrait-filigree .filigree-fill-accent,
      .portrait-wrapper:active .portrait-filigree .filigree-stroke-secondary,
      .portrait-wrapper:active .portrait-filigree .filigree-fill-accent {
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
    `}async init(){this.injectTransitionStyles();const e=document.getElementById("fog"),i=document.getElementById("bats");L.init(e,i,!0),d.subscribe(r=>{this.render(r)}),this.render(d.getState()),this.bindEvents(),this.bindScrollTelemetry();const t=await A.checkHealth();d.setState({serverStatus:t})}getRenderSignature(e){var i,t;return JSON.stringify({activeSection:e.activeSection,projectCategory:e.projectCategory,skillCategory:e.skillCategory,selectedProject:((i=e.selectedProject)==null?void 0:i.id)||null,architectureModalOpen:e.architectureModalOpen,mobileMenuOpen:e.mobileMenuOpen,atmosphereEnabled:e.atmosphereEnabled,serverOnline:e.serverStatus.online,serverLabel:e.serverStatus.label,contactForm:e.contactForm,toastId:((t=e.toast)==null?void 0:t.id)||null})}renderActiveView(e){switch(e.activeSection){case"about":return T();case"skills":return Y();case"projects":return F(e);case"writing":return G();case"journey":return H();case"contact":return K();case"home":default:return P()}}render(e){const i=document.getElementById("scroll-progress-bar");i&&(i.style.width=`${e.scrollProgress}%`);const t=this.getRenderSignature(e);if(t===this.lastRenderSignature)return;this.lastRenderSignature=t;const r=this.lastRenderedView!==e.activeSection;this.lastRenderedView=e.activeSection,this.mountEl.innerHTML=`
      ${E(e)}
      <main class="relative z-10 min-h-[calc(100vh-80px)]" data-viewport="unified">
        <div
          id="desktop-view-stage"
          data-active-view="${e.activeSection}"
          class="${r?"view-fade-enter":""}"
          style="${r?"animation: simurgViewFadeIn 360ms cubic-bezier(0.22, 1, 0.36, 1) both;":""}"
        >
          ${this.renderActiveView(e)}
        </div>
      </main>
      ${N(e)}
    `}switchView(e){const t=new Set(h.navigation.map(r=>r.id)).has(e)?e:"home";this.lastRenderedView="",this.lastRenderSignature="",d.setState({activeSection:t,mobileMenuOpen:!1,scrollProgress:0}),window.scrollTo({top:0,behavior:"instant"})}bindEvents(){this.mountEl.addEventListener("click",async e=>{const i=e.target.closest("[data-nav-link]");if(i){e.preventDefault(),this.switchView(i.dataset.navLink);return}const t=e.target.closest("[data-mobile-nav]");if(t){e.preventDefault(),this.switchView(t.dataset.mobileNav);return}const r=e.target.closest("[data-skill-filter]");if(r){d.setState({skillCategory:r.dataset.skillFilter});return}const s=e.target.closest("[data-project-filter]");if(s){d.setState({projectCategory:s.dataset.projectFilter});return}const n=e.target.closest("[data-open-project]");if(n){const m=n.dataset.openProject,u=p.projects.items.find(x=>x.id===m);u&&!u.isPlaceholder&&d.setState({selectedProject:u});return}const o=e.target.closest("[data-action]");if(!o)return;const c=o.dataset.action;if(c==="toggle-mobile-menu")d.setState(m=>({mobileMenuOpen:!m.mobileMenuOpen}));else if(c==="close-modal"||c==="backdrop-close")d.setState({selectedProject:null,architectureModalOpen:!1});else if(c==="copy-email")try{await navigator.clipboard.writeText(p.contact.email),d.showToast(`E-posta kopyalandı: ${p.contact.email}`)}catch{d.showToast(`E-posta: ${p.contact.email}`)}}),window.addEventListener("keydown",e=>{if(e.key==="Escape"){const{selectedProject:i,architectureModalOpen:t,mobileMenuOpen:r}=d.getState();(i||t||r)&&d.setState({selectedProject:null,architectureModalOpen:!1,mobileMenuOpen:!1})}})}bindScrollTelemetry(){const e=()=>{const i=document.documentElement,t=Math.max(1,i.scrollHeight-window.innerHeight),r=Math.min(100,Math.max(0,window.scrollY/t*100)),s=document.getElementById("moon");s&&(s.style.transform=`translateY(${window.scrollY*h.atmosphere.parallaxFactor}px)`);const n=document.getElementById("scroll-progress-bar");n&&(n.style.width=`${r}%`),d.state.scrollProgress=r};window.addEventListener("scroll",e,{passive:!0})}}document.addEventListener("DOMContentLoaded",()=>{const a=document.getElementById("app");a&&new U(a).init()});
