(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))a(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const l of s.addedNodes)l.tagName==="LINK"&&l.rel==="modulepreload"&&a(l)}).observe(document,{childList:!0,subtree:!0});function i(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function a(r){if(r.ep)return;r.ep=!0;const s=i(r);fetch(r.href,s)}})();const u="simurg_ux_",b={get(e,t=null){try{const i=window.localStorage.getItem(u+e);return i!==null?JSON.parse(i):t}catch{return t}},set(e,t){try{window.localStorage.setItem(u+e,JSON.stringify(t))}catch{}}},m={brand:{name:"Simurg"},navigation:[{id:"home",label:"Başlangıç",numeral:"0"},{id:"skills",label:"Yetkinlikler",numeral:"I"},{id:"projects",label:"Projeler",numeral:"II"},{id:"writing",label:"Yazılar",numeral:"III"},{id:"journey",label:"Deneyim & Eğitim",numeral:"IV"},{id:"contact",label:"İletişim",numeral:"V"}],atmosphere:{defaultEnabled:!0,batCount:11,fogPuffCount:8,parallaxFactor:.22},architectureLayers:[{id:"presentation",name:"Sunum & UI Katmanı",tech:"Tailwind CSS + Modüler Bileşenler",path:"src/components/*"},{id:"state",name:"Durum (State) Katmanı",tech:"Reactive Pub/Sub Store",path:"src/state/store.js"},{id:"service",name:"Servis & İş Mantığı Katmanı",tech:"API, Storage & Canvas Atmosfer Motoru",path:"src/services/*"},{id:"data",name:"Veri & Konfigürasyon Katmanı",tech:"Yapılandırılmış Veri Modeli",path:"src/data/* & src/config/*"},{id:"server",name:"Sunucu & API Katmanı",tech:"Node.js HTTP / Vite Middleware",path:"server/api.js & server/index.js"}]};class v{constructor(){this.state={activeSection:"home",scrollProgress:0,projectCategory:"all",skillCategory:"all",selectedProject:null,architectureModalOpen:!1,mobileMenuOpen:!1,atmosphereEnabled:b.get("atmosphere_enabled",m.atmosphere.defaultEnabled),serverStatus:{online:!1,checking:!0,label:"Node.js Katmanı Kontrol Ediliyor..."},contactForm:{submitting:!1,status:null,message:""},toast:null},this.listeners=new Set}getState(){return this.state}setState(t){const i=typeof t=="function"?t(this.state):t;this.state={...this.state,...i},"atmosphereEnabled"in i&&b.set("atmosphere_enabled",this.state.atmosphereEnabled),this.notify()}subscribe(t){return this.listeners.add(t),()=>this.listeners.delete(t)}notify(){for(const t of this.listeners)t(this.state)}showToast(t,i="info"){this.setState({toast:{id:Date.now(),message:t,type:i}}),this._toastTimer&&clearTimeout(this._toastTimer),this._toastTimer=setTimeout(()=>{this.setState({toast:null})},3600)}}const o=new v;class k{constructor(){this.fogCanvas=null,this.batCanvas=null,this.fx=null,this.bx=null,this.width=0,this.height=0,this.running=!1,this.rafId=null,this.puffs=[],this.bats=[],this.handleResize=this.resize.bind(this)}init(t,i,a=!0){if(this.fogCanvas=t,this.batCanvas=i,!this.fogCanvas||!this.batCanvas)return;this.fx=this.fogCanvas.getContext("2d"),this.bx=this.batCanvas.getContext("2d"),this.resize(),window.addEventListener("resize",this.handleResize,{passive:!0});const{fogPuffCount:r,batCount:s}=m.atmosphere;this.puffs=Array.from({length:r},()=>({x:Math.random(),y:.55+Math.random()*.45,r:220+Math.random()*260,s:7e-5+Math.random()*14e-5})),this.bats=Array.from({length:s},()=>({x:Math.random()*this.width,y:Math.random()*this.height*.85,s:.35+Math.random()*.75,v:.55+Math.random()*1.15,a:Math.random()*Math.PI*2,f:Math.random()*6})),this.setEnabled(a)}resize(){!this.fogCanvas||!this.batCanvas||(this.width=window.innerWidth,this.height=window.innerHeight,this.fogCanvas.width=this.width,this.fogCanvas.height=this.height,this.batCanvas.width=this.width,this.batCanvas.height=this.height)}setEnabled(t){t&&!this.running?(this.running=!0,this.rafId=requestAnimationFrame(i=>this.loop(i))):!t&&this.running?(this.running=!1,this.rafId&&cancelAnimationFrame(this.rafId),this.clear()):t||this.clear()}clear(){this.fx&&this.fx.clearRect(0,0,this.width,this.height),this.bx&&this.bx.clearRect(0,0,this.width,this.height)}drawBat(t,i){const a=this.bx,r=Math.sin(i*.012*t.v+t.f);a.save(),a.translate(t.x,t.y),a.rotate(Math.sin(t.a)*.28),a.scale(t.s,t.s),a.fillStyle="#0d0914",a.strokeStyle="rgba(157, 134, 194, 0.55)",a.lineWidth=1;for(const s of[1,-1])a.save(),a.scale(s,1),a.beginPath(),a.moveTo(0,0),a.quadraticCurveTo(15,-24*r-5,44,-14*r),a.quadraticCurveTo(37,-2,31,6*r+4),a.quadraticCurveTo(23,0,17,10),a.quadraticCurveTo(10,2,0,12),a.fill(),a.stroke(),a.restore();a.beginPath(),a.ellipse(0,3,5.5,10.5,0,0,Math.PI*2),a.fill(),a.stroke(),a.beginPath(),a.moveTo(-4.5,-6),a.lineTo(-3.5,-13),a.lineTo(0,-8),a.lineTo(3.5,-13),a.lineTo(4.5,-6),a.fill(),a.stroke(),a.fillStyle="#c4b3e0",a.fillRect(-2.8,-3,1.8,1.8),a.fillRect(1,-3,1.8,1.8),a.restore()}loop(t){if(this.running){this.clear();for(const i of this.puffs){i.x=(i.x+i.s)%1.3;const a=(i.x-.15)*this.width,r=i.y*this.height,s=this.fx.createRadialGradient(a,r,0,a,r,i.r);s.addColorStop(0,"rgba(120, 96, 168, 0.13)"),s.addColorStop(1,"transparent"),this.fx.fillStyle=s,this.fx.fillRect(a-i.r,r-i.r,i.r*2,i.r*2)}for(const i of this.bats)i.a+=.009,i.x+=Math.cos(i.a)*i.v*1.4+i.v*.55,i.y+=Math.sin(i.a*1.7)*i.v*.85,i.x>this.width+60&&(i.x=-60),i.y<-60&&(i.y=this.height+50),i.y>this.height+60&&(i.y=-50),this.drawBat(i,t);this.rafId=requestAnimationFrame(i=>this.loop(i))}}}const f=new k;function y(){return typeof window>"u"?!1:(window.location.hostname||"").endsWith("github.io")||window.location.protocol==="file:"}const w={async checkHealth(){if(y())return{online:!1,checking:!1,label:"Statik Mod (Yerel Veri Katmanı)"};try{const e=await fetch("./api/health",{headers:{Accept:"application/json"}});if(!e.ok)throw new Error("API yanıt vermedi");return{online:!0,checking:!1,label:"Node.js API Aktif",details:await e.json()}}catch{return{online:!1,checking:!1,label:"Statik Mod (Yerel Veri Katmanı)"}}},async sendContactMessage(e){if(y()){const a=`Gönderen: ${e.name} (${e.email})

Mesaj:
${e.message}`;return window.location.href=`mailto:iremnaytar5115@gmail.com?subject=${encodeURIComponent((e.subject||"Portfolyo İletişim")+" — "+e.name)}&body=${encodeURIComponent(a)}`,{success:!0,message:"Mesajınız e-posta istemcinize aktarıldı."}}const t=await fetch("./api/contact",{method:"POST",headers:{"Content-Type":"application/json",Accept:"application/json"},body:JSON.stringify(e)}),i=await t.json();if(!t.ok||!i.success)throw new Error(i.error||"Mesaj gönderilirken bir hata oluştu.");return i}},d={hero:{badge:"Selçuk Üniversitesi · Bilgisayar Mühendisliği | HSD Core Team",subtitle:"YAZILIM GELİŞTİRİCİ",title:"Simurg",tagline:"Karanlığın içinden temiz, hızlı ve zarif dijital deneyimler çıkarıyorum.",primaryCta:{label:"Projelerimi İncele",href:"#projects"},secondaryCta:{label:"İletişime Geç",href:"#contact"}},about:{numeral:"I",title:"Hakkımda",subtitle:"Merakla başlayan, mühendislik disipliniyle büyüyen bir yolculuk.",avatar:"./profil.jpg",avatarAlt:"Simurg - İrem Naz Aytar",paragraphs:["Ben Simurg (İrem Naz Aytar). Çocukluğumdan beri bilgisayar ve kodlamayla ilgileniyorum. Kablolarla ve cıvatalarla oynamaktan Arduino kurslarına, oradan da Bilgisayar Mühendisliği bölümüne uzanan heyecan verici bir serüvenin içindeyim.","Henüz gelişimimin ve kariyerimdeki ilerlemenin başlarındayım; ancak yeni teknolojiler keşfetmeye, topluluklarda sorumluluk almaya ve her gün üzerine koyarak ilerlemeye tutkuyla bağlıyım. Mutlu yarınlara!"],highlights:[{label:"Akademik Odak",value:"Bilgisayar Mühendisliği @ Selçuk Üniversitesi"},{label:"Topluluk Rolü",value:"Huawei Student Developers — Core Team"},{label:"Tasarım Yaklaşımı",value:"Gotik Estetik & Modern UI/UX Dengesi"}],stats:[{value:"01+",label:"Ödüllü Proje",detail:"National Quality Label"},{value:"04+",label:"Temel Yetkinlik",detail:"Analitik & Sosyal Beceriler"},{value:"06+",label:"Yetkinlik & Odak",detail:"Mühendislik & İletişim"},{value:"2026",label:"Aktif Yolculuk",detail:"Mühendislik & Topluluk"}]},skills:{categories:[{id:"all",label:"Tümü"},{id:"core",label:"Temel Yetkinlikler"},{id:"tech",label:"Teknik Odak & Araçlar"}],items:[{id:"problem-solving",name:"Problem Çözme",category:"core",tag:"Analitik Düşünce"},{id:"leadership",name:"Liderlik & Organizasyon",category:"core",tag:"HSD Core Team"},{id:"creative-thinking",name:"Yaratıcı Düşünme",category:"core",tag:"UI / UX & Konsept"},{id:"teamwork",name:"Takım Çalışması",category:"core",tag:"Uluslararası İşbirliği"},{id:"arduino-hardware",name:"Arduino & Donanım Temelleri",category:"tech",tag:"Gömülü Sistem Merakı"},{id:"technical-writing",name:"Teknik Yazarlık & İletişim",category:"tech",tag:"Medium & İngilizce"}]},projects:{numeral:"II",title:"Projeler",subtitle:"Seçilmiş çalışmalar ve ödüllü topluluk projeleri.",categories:[],items:[{id:"online-speaking-cafe",numeral:"I",title:"Online Speaking Cafe",category:"community",categoryLabel:"eTwinning · Uluslararası Proje",badge:"National Quality Label Ödüllü",featured:!0,summary:"Öğrencilerin İngilizce konuşma yeteneklerini arttırmayı, dijital araçları öğrenmeyi ve okullar arası işbirliği yapmayı amaçlayan ödüllü bir eTwinning projesi.",description:"Online Speaking Cafe projesi kapsamında öğrencilerin belirlediği güncel konular üzerine İngilizce münazaralar ve etkileşimli konuşma oturumları düzenlendi. Dijital web araçlarının etkin kullanımı ve projeye sağladığım aktif katkılarla okuluma Avrupa standartlarında National Quality Label (Ulusal Kalite Etiketi) kazandırdım.",achievements:["Farklı okullardan öğrencilerle İngilizce münazara ve konuşma oturumları","Modern dijital web araçlarıyla interaktif içerik ve işbirliği üretimi","Aktif katılım ve liderlik ile kazanılan National Quality Label başarısı"],tags:["eTwinning","İngilizce","Web Araçları","Münazara","National Quality Label"],link:"https://school-education.ec.europa.eu/en/etwinning/projects/online-speaking-cafe?prefLang=tr",linkLabel:"eTwinning Sayfasını Aç"},{id:"upcoming-placeholder",numeral:"II",isPlaceholder:!0,title:"Gelecek Projeler",summary:"Şimdilik burada görülecek daha fazla bir şey yok, ama gelecekte niceleri eklenecek. Mutlu yarınlara!"}]},writing:{numeral:"III",title:"Yazılar & Düşünceler",subtitle:"Teknoloji, yazılım yolculuğum ve öğrendiklerim üzerine Medium notlarım.",profileUrl:"https://medium.com/@iremnaytar5115",handle:"@iremnaytar5115",featuredCard:{badge:"Medium Yayınlarım",title:"Simurg’un Kaleminden Teknoloji & Gelişim Notları",description:"Bilgisayar mühendisliği serüvenimde karşılaştığım kavramları, yazılım dünyasına dair gözlemlerimi ve öğrenme sürecimi Medium profilimde paylaşıyorum.",topics:["Yazılım Geliştirme","Bilgisayar Mühendisliği","Teknoloji Notları","Kişisel Gelişim"],ctaLabel:"Medium Profilimde Yazıları Oku"}},journey:{numeral:"IV",title:"Deneyim & Eğitim",subtitle:"Akademik temel ve teknoloji topluluklarındaki aktif sorumluluklarım.",experience:[{id:"hsd-core-team",role:"Teknik Etkinlik Komite Üyesi",organization:"Huawei Student Developers (HSD)",period:"2026 – Günümüz",badge:"Core Team Member",description:"Geliştirici ekosistemine yönelik teknik etkinliklerin, atölyelerin ve seminerlerin kurgulanması, konuşmacı ve içerik koordinasyonunun sağlanması süreçlerinde aktif Core Team üyesi olarak görev alıyorum.",skills:["Etkinlik Yönetimi","Teknik Topluluk","Takım Çalışması","Liderlik"]}],education:[{id:"selcuk-ce",degree:"Bilgisayar Mühendisliği (Lisans)",institution:"Selçuk Üniversitesi",period:"2026 – Günümüz",badge:"Mühendislik Fakültesi",description:"Algoritma ve programlama, bilgisayar bilimleri, yazılım tasarımı ve donanım temelleri üzerine kapsamlı mühendislik eğitimi.",skills:["Algoritmalar","Yazılım Mühendisliği","Bilgisayar Mimarisi","Problem Çözme"]}]},contact:{numeral:"V",title:"İletişim",subtitle:"Birlikte üretmek, projeler üzerine konuşmak veya tanışmak için bana ulaşabilirsiniz.",email:"iremnaytar5115@gmail.com",availability:"Projeler, topluluk işbirlikleri ve staj/öğrenci programları için iletişime açık.",channels:[{id:"email",label:"E-posta",value:"iremnaytar5115@gmail.com",href:"mailto:iremnaytar5115@gmail.com",actionLabel:"E-posta Gönder",icon:"mail"},{id:"github",label:"GitHub",value:"github.com/Simurg330",href:"https://github.com/Simurg330",actionLabel:"Repoları Gör",icon:"github"},{id:"linkedin",label:"LinkedIn",value:"İrem Naz Aytar",href:"https://www.linkedin.com/in/irem-naz-aytar-099982439",actionLabel:"Bağlantı Kur",icon:"linkedin"},{id:"medium",label:"Medium",value:"@iremnaytar5115",href:"https://medium.com/@iremnaytar5115",actionLabel:"Yazıları Oku",icon:"book"}]}};function $(e){const t=m.navigation.map(a=>{const r=e.activeSection===a.id;return`
        <a
          href="#${a.id}"
          data-nav-link="${a.id}"
          class="relative py-1.5 font-display text-[11px] tracking-[0.2em] uppercase transition-colors duration-300 ${r?"text-amethyst-bright":"text-parchment/75 hover:text-amethyst-light"}"
        >
          <span class="text-amethyst/70 mr-1 text-[10px]">${a.numeral}.</span>${a.label}
          <span class="absolute left-0 -bottom-0.5 h-[1.5px] bg-amethyst transition-all duration-300 ${r?"w-full opacity-100":"w-0 opacity-0"}"></span>
        </a>
      `}).join(""),i=m.navigation.map(a=>{const r=e.activeSection===a.id;return`
        <a
          href="#${a.id}"
          data-mobile-nav="${a.id}"
          class="flex items-center justify-between px-4 py-3 rounded border transition-all ${r?"bg-amethyst/20 border-amethyst/60 text-amethyst-bright":"bg-nocturne/60 border-amethyst/15 text-parchment/80 hover:border-amethyst/40"}"
        >
          <span class="font-display text-xs tracking-[0.2em] uppercase">${a.label}</span>
          <span class="font-gothic text-lg text-amethyst">${a.numeral}</span>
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
              ${m.brand.name}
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
            ${i}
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
  `}function j(){const{hero:e}=d;return`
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
          <a href="${e.primaryCta.href}" data-nav-link="projects" class="gothic-btn-primary">
            <span>${e.primaryCta.label}</span>
            <span aria-hidden="true">→</span>
          </a>
          <a href="${e.secondaryCta.href}" data-nav-link="contact" class="gothic-btn-secondary">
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
  `}function M(){const{about:e}=d,t=e.paragraphs.map(r=>`
      <p class="text-parchment/90 font-sans text-base sm:text-[17px] leading-relaxed">
        ${r}
      </p>
    `).join(""),i=e.highlights.map(r=>`
      <div class="p-3.5 rounded bg-sanctum/70 border border-amethyst/20 flex flex-col justify-between">
        <span class="font-display text-[10px] tracking-[0.18em] uppercase text-amethyst">${r.label}</span>
        <span class="mt-1 font-sans text-xs sm:text-sm font-medium text-amethyst-bright">${r.value}</span>
      </div>
    `).join(""),a=e.stats.map(r=>`
      <div class="gothic-card p-5 text-center">
        <b class="block font-display text-2xl sm:text-3xl text-amethyst-light">${r.value}</b>
        <span class="mt-1 block font-display text-[11px] tracking-[0.16em] uppercase text-amethyst-bright">
          ${r.label}
        </span>
        <span class="mt-1 block font-sans text-xs text-amethyst-muted">${r.detail}</span>
      </div>
    `).join("");return`
    <section id="about" class="py-20 px-5 sm:px-8 max-w-6xl mx-auto border-t border-amethyst/15">
      <!-- Bölüm Başlığı -->
      <div class="mb-12">
        <div class="flex items-center gap-4">
          <span class="font-display text-sm text-amethyst tracking-[0.25em] px-3 py-1 border border-amethyst/35 bg-sanctum/80">
            ✦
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
        <!-- Portre Çerçevesi -->
        <div class="lg:col-span-4 flex flex-col items-center">
          <div class="portrait-frame relative w-60 h-80 sm:w-64 sm:h-84 border border-amethyst bg-gradient-to-b from-sanctum to-obsidian overflow-hidden shadow-glow group">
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
              ${i}
            </div>
          </div>

          <!-- İstatistik Kartları -->
          <div class="grid grid-cols-2 sm:grid-cols-4 gap-4">
            ${a}
          </div>
        </div>
      </div>
    </section>
  `}function S(e){const{skills:t}=d,i=e.skillCategory==="all"?t.items:t.items.filter(s=>s.category===e.skillCategory),a=t.categories.map(s=>{const l=e.skillCategory===s.id;return`
        <button
          type="button"
          data-skill-filter="${s.id}"
          class="filter-pill ${l?"filter-pill-active":"filter-pill-idle"}"
        >
          ${s.label}
        </button>
      `}).join(""),r=i.map(s=>`
      <div class="gothic-card p-5 flex items-center justify-between gap-3">
        <h4 class="font-display text-sm tracking-[0.1em] uppercase text-amethyst-bright flex items-center gap-2.5">
          <span class="text-amethyst text-xs">◆</span>
          <span>${s.name}</span>
        </h4>
        <span class="px-3 py-1 text-[11px] font-sans rounded bg-amethyst/15 border border-amethyst/30 text-amethyst-light shrink-0">
          ${s.tag}
        </span>
      </div>
    `).join("");return`
    <section id="skills" class="pt-28 pb-24 px-5 sm:px-8 max-w-6xl mx-auto min-h-[calc(100vh-140px)] flex flex-col justify-center">
      <div class="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
        <div class="flex-1">
          <div class="flex items-center gap-4">
            <span class="font-display text-sm text-amethyst tracking-[0.25em] px-3 py-1 border border-amethyst/35 bg-sanctum/80">
              I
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
          ${a}
        </div>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        ${r}
      </div>
    </section>
  `}function C(e){const{projects:t}=d,i=!e.projectCategory||e.projectCategory==="all"?t.items:t.items.filter(s=>s.category===e.projectCategory),a=(t.categories||[]).map(s=>{const l=e.projectCategory===s.id;return`
        <button
          type="button"
          data-project-filter="${s.id}"
          class="filter-pill ${l?"filter-pill-active":"filter-pill-idle"}"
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
        `;const l=(s.tags||[]).map(c=>`
          <span class="px-2.5 py-1 text-[11px] font-display tracking-wider border border-amethyst/30 bg-sanctum/70 text-amethyst-light">
            ${c}
          </span>
        `).join(""),p=(s.achievements||[]).map(c=>`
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
              ${p}
            </ul>
          </div>

          <div>
            <!-- Etiketler -->
            <div class="flex flex-wrap gap-2 mb-6">
              ${l}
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

        ${a?`
          <!-- Kategori Sekmeleri -->
          <div class="flex flex-wrap gap-2">
            ${a}
          </div>
        `:""}
      </div>

      <!-- Proje Kartları Grid (2 Kart Ortalı & Simetrik Düzen) -->
      <div class="grid grid-cols-1 md:grid-cols-2 gap-7 items-stretch max-w-5xl mx-auto">
        ${r}
      </div>
    </section>
  `}function z(){const{writing:e}=d,t=e.featuredCard.topics.map(i=>`
      <span class="px-3 py-1 text-xs font-display tracking-wider border border-amethyst/30 bg-obsidian/60 text-amethyst-light">
        ◆ ${i}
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
  `}function A(){const{journey:e}=d,t=e.experience.map(a=>`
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
            ${a.skills.map(r=>`<span class="px-2.5 py-0.5 text-[11px] font-sans bg-sanctum border border-amethyst/25 text-amethyst-muted">${r}</span>`).join("")}
          </div>
        </div>
      </div>
    `).join(""),i=e.education.map(a=>`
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
            ${a.skills.map(r=>`<span class="px-2.5 py-0.5 text-[11px] font-sans bg-sanctum border border-amethyst/25 text-amethyst-muted">${r}</span>`).join("")}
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
            ${i}
          </div>
        </div>
      </div>
    </section>
  `}function E(e){switch(e){case"mail":return'<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.6" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>';case"github":return'<svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path fill-rule="evenodd" clip-rule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/></svg>';case"linkedin":return'<svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M19 3a2 2 0 012 2v14a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h14m-.5 15.5v-5.3a3.26 3.26 0 00-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 011.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 001.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 00-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z"/></svg>';default:return'<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.6" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"/></svg>'}}function P(e){const{contact:t}=d,i=t.channels.map(a=>`
      <a
        href="${a.href}"
        ${a.href.startsWith("http")?'target="_blank" rel="noopener noreferrer"':""}
        class="gothic-card p-5 flex items-center justify-between gap-4 group"
      >
        <div class="flex items-center gap-3.5 min-w-0">
          <div class="w-10 h-10 rounded bg-sanctum border border-amethyst/30 flex items-center justify-center text-amethyst-light group-hover:text-amethyst-bright group-hover:border-amethyst transition-colors shrink-0">
            ${E(a.icon)}
          </div>
          <div class="min-w-0">
            <span class="block font-display text-xs tracking-[0.16em] uppercase text-amethyst-muted">
              ${a.label}
            </span>
            <span class="block font-sans text-sm text-amethyst-bright truncate">
              ${a.value}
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
          ${i}
        </div>
      </div>
    </section>
  `}function T(e){const t=e.selectedProject,i=t?`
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
            ${(t.achievements||[]).map(s=>`
              <li class="font-sans text-xs sm:text-sm text-parchment/85 flex items-start gap-2">
                <span class="text-amethyst">✦</span>
                <span>${s}</span>
              </li>
            `).join("")}
          </ul>
        </div>

        <div class="flex flex-wrap gap-2 mb-7">
          ${(t.tags||[]).map(s=>`<span class="px-3 py-1 text-xs font-display border border-amethyst/30 bg-sanctum text-amethyst-light">${s}</span>`).join("")}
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
  `:"",a=e.architectureModalOpen?`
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
          ${m.architectureLayers.map((s,l)=>`
            <div class="p-3.5 rounded bg-sanctum/80 border border-amethyst/25 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div class="flex items-center gap-3">
                <span class="w-7 h-7 rounded bg-amethyst/20 border border-amethyst/40 font-display text-xs text-amethyst-bright flex items-center justify-center">
                  0${l+1}
                </span>
                <div>
                  <h4 class="font-display text-xs tracking-wider uppercase text-amethyst-bright">
                    ${s.name}
                  </h4>
                  <p class="font-sans text-xs text-parchment/75">${s.tech}</p>
                </div>
              </div>
              <code class="text-[11px] font-mono px-2.5 py-1 rounded bg-obsidian/80 border border-amethyst/20 text-amethyst-light">
                ${s.path}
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
  `:"",r=e.toast?`
    <div class="fixed bottom-6 right-6 z-50 gothic-card px-5 py-3.5 border-amethyst shadow-glow-lg flex items-center gap-3 max-w-sm">
      <span class="text-amethyst-light text-lg">✦</span>
      <p class="font-sans text-xs sm:text-sm text-amethyst-bright">${e.toast.message}</p>
    </div>
  `:"";return`
    ${i}
    ${a}
    ${r}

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
  `}function K(e){const t=m.navigation.map(a=>{const r=e.activeSection===a.id;return`
        <a
          href="#${a.id}"
          data-nav-link="${a.id}"
          class="relative py-1.5 font-display text-[11px] tracking-[0.2em] uppercase transition-colors duration-300 ${r?"text-amethyst-bright":"text-parchment/75 hover:text-amethyst-light"}"
        >
          <span class="text-amethyst/70 mr-1 text-[10px]">${a.numeral}.</span>${a.label}
          <span class="absolute left-0 -bottom-0.5 h-[1.5px] bg-amethyst transition-all duration-300 ${r?"w-full opacity-100":"w-0 opacity-0"}"></span>
        </a>
      `}).join(""),i=m.navigation.map(a=>{const r=e.activeSection===a.id;return`
        <a
          href="#${a.id}"
          data-mobile-nav="${a.id}"
          class="flex items-center justify-between px-4 py-3 rounded border transition-all ${r?"bg-amethyst/20 border-amethyst/60 text-amethyst-bright":"bg-nocturne/60 border-amethyst/15 text-parchment/80 hover:border-amethyst/40"}"
        >
          <span class="font-display text-xs tracking-[0.2em] uppercase">${a.label}</span>
          <span class="font-gothic text-lg text-amethyst">${a.numeral}</span>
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
              ${m.brand.name}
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
            ${i}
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
  `}function B(){const{hero:e}=d;return`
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
  `}function L(e){const{about:t,skills:i}=d,a=e.skillCategory==="all"?i.items:i.items.filter(n=>n.category===e.skillCategory),r=t.paragraphs.map(n=>`
      <p class="text-parchment/90 font-sans text-base sm:text-[17px] leading-relaxed">
        ${n}
      </p>
    `).join(""),s=t.highlights.map(n=>`
      <div class="p-3.5 rounded bg-sanctum/70 border border-amethyst/20 flex flex-col justify-between">
        <span class="font-display text-[10px] tracking-[0.18em] uppercase text-amethyst">${n.label}</span>
        <span class="mt-1 font-sans text-xs sm:text-sm font-medium text-amethyst-bright">${n.value}</span>
      </div>
    `).join(""),l=t.stats.map(n=>`
      <div class="gothic-card p-5 text-center">
        <b class="block font-display text-2xl sm:text-3xl text-amethyst-light">${n.value}</b>
        <span class="mt-1 block font-display text-[11px] tracking-[0.16em] uppercase text-amethyst-bright">
          ${n.label}
        </span>
        <span class="mt-1 block font-sans text-xs text-amethyst-muted">${n.detail}</span>
      </div>
    `).join(""),p=i.categories.map(n=>{const h=e.skillCategory===n.id;return`
        <button
          type="button"
          data-skill-filter="${n.id}"
          class="filter-pill ${h?"filter-pill-active":"filter-pill-idle"}"
        >
          ${n.label}
        </button>
      `}).join(""),c=a.map(n=>`
      <div class="gothic-card p-5 flex items-center justify-between gap-3">
        <h4 class="font-display text-sm tracking-[0.1em] uppercase text-amethyst-bright flex items-center gap-2.5">
          <span class="text-amethyst text-xs">◆</span>
          <span>${n.name}</span>
        </h4>
        <span class="px-3 py-1 text-[11px] font-sans rounded bg-amethyst/15 border border-amethyst/30 text-amethyst-light shrink-0">
          ${n.tag}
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
            ${r}
            <div class="pt-4 grid grid-cols-1 sm:grid-cols-3 gap-3 border-t border-amethyst/15">
              ${s}
            </div>
          </div>

          <!-- İstatistik Kartları -->
          <div class="grid grid-cols-2 sm:grid-cols-4 gap-4">
            ${l}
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
            ${p}
          </div>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          ${c}
        </div>
      </div>
    </section>
  `}function I(e){const{projects:t}=d,i=!e.projectCategory||e.projectCategory==="all"?t.items:t.items.filter(s=>s.category===e.projectCategory),a=(t.categories||[]).map(s=>{const l=e.projectCategory===s.id;return`
        <button
          type="button"
          data-project-filter="${s.id}"
          class="filter-pill ${l?"filter-pill-active":"filter-pill-idle"}"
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
        `;const l=(s.tags||[]).map(c=>`
          <span class="px-2.5 py-1 text-[11px] font-display tracking-wider border border-amethyst/30 bg-sanctum/70 text-amethyst-light">
            ${c}
          </span>
        `).join(""),p=(s.achievements||[]).map(c=>`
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
              ${p}
            </ul>
          </div>

          <div>
            <!-- Etiketler -->
            <div class="flex flex-wrap gap-2 mb-6">
              ${l}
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

        ${a?`
          <!-- Kategori Sekmeleri -->
          <div class="flex flex-wrap gap-2">
            ${a}
          </div>
        `:""}
      </div>

      <!-- Proje Kartları Grid (2 Kart Ortalı & Simetrik Düzen) -->
      <div class="grid grid-cols-1 md:grid-cols-2 gap-7 items-stretch max-w-5xl mx-auto">
        ${r}
      </div>
    </section>
  `}function H(){const{writing:e,journey:t}=d,i=e.featuredCard.topics.map(s=>`
      <span class="px-3 py-1 text-xs font-display tracking-wider border border-amethyst/30 bg-obsidian/60 text-amethyst-light">
        ◆ ${s}
      </span>
    `).join(""),a=t.experience.map(s=>`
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
            ${s.skills.map(l=>`<span class="px-2.5 py-0.5 text-[11px] font-sans bg-sanctum border border-amethyst/25 text-amethyst-muted">${l}</span>`).join("")}
          </div>
        </div>
      </div>
    `).join(""),r=t.education.map(s=>`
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
            ${s.skills.map(l=>`<span class="px-2.5 py-0.5 text-[11px] font-sans bg-sanctum border border-amethyst/25 text-amethyst-muted">${l}</span>`).join("")}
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
              ${i}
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
            ${a}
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
  `}function O(e){switch(e){case"mail":return'<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.6" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>';case"github":return'<svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path fill-rule="evenodd" clip-rule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/></svg>';case"linkedin":return'<svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M19 3a2 2 0 012 2v14a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h14m-.5 15.5v-5.3a3.26 3.26 0 00-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 011.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 001.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 00-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z"/></svg>';default:return'<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.6" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"/></svg>'}}function N(e){const{contact:t}=d,i=t.channels.map(a=>`
      <a
        href="${a.href}"
        ${a.href.startsWith("http")?'target="_blank" rel="noopener noreferrer"':""}
        class="gothic-card p-5 flex items-center justify-between gap-4 group"
      >
        <div class="flex items-center gap-3.5 min-w-0">
          <div class="w-10 h-10 rounded bg-sanctum border border-amethyst/30 flex items-center justify-center text-amethyst-light group-hover:text-amethyst-bright group-hover:border-amethyst transition-colors shrink-0">
            ${O(a.icon)}
          </div>
          <div class="min-w-0">
            <span class="block font-display text-xs tracking-[0.16em] uppercase text-amethyst-muted">
              ${a.label}
            </span>
            <span class="block font-sans text-sm text-amethyst-bright truncate">
              ${a.value}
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
          ${i}
        </div>
      </div>
    </section>
  `}function D(e){const t=e.selectedProject,i=t?`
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
            ${(t.achievements||[]).map(s=>`
              <li class="font-sans text-xs sm:text-sm text-parchment/85 flex items-start gap-2">
                <span class="text-amethyst">✦</span>
                <span>${s}</span>
              </li>
            `).join("")}
          </ul>
        </div>

        <div class="flex flex-wrap gap-2 mb-7">
          ${(t.tags||[]).map(s=>`<span class="px-3 py-1 text-xs font-display border border-amethyst/30 bg-sanctum text-amethyst-light">${s}</span>`).join("")}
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
  `:"",a=e.architectureModalOpen?`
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
          ${m.architectureLayers.map((s,l)=>`
            <div class="p-3.5 rounded bg-sanctum/80 border border-amethyst/25 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div class="flex items-center gap-3">
                <span class="w-7 h-7 rounded bg-amethyst/20 border border-amethyst/40 font-display text-xs text-amethyst-bright flex items-center justify-center">
                  0${l+1}
                </span>
                <div>
                  <h4 class="font-display text-xs tracking-wider uppercase text-amethyst-bright">
                    ${s.name}
                  </h4>
                  <p class="font-sans text-xs text-parchment/75">${s.tech}</p>
                </div>
              </div>
              <code class="text-[11px] font-mono px-2.5 py-1 rounded bg-obsidian/80 border border-amethyst/20 text-amethyst-light">
                ${s.path}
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
  `:"",r=e.toast?`
    <div class="fixed bottom-6 right-6 z-50 gothic-card px-5 py-3.5 border-amethyst shadow-glow-lg flex items-center gap-3 max-w-sm">
      <span class="text-amethyst-light text-lg">✦</span>
      <p class="font-sans text-xs sm:text-sm text-amethyst-bright">${e.toast.message}</p>
    </div>
  `:"";return`
    ${i}
    ${a}
    ${r}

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
  `}function V(e){return`
    ${K(e)}
    <main class="relative z-10" data-viewport="mobile">
      ${B()}
      ${L(e)}
      ${I(e)}
      ${H()}
      ${N()}
    </main>
    ${D(e)}
  `}class R{constructor(t){this.mountEl=t,this.lastRenderSignature="",this.lastRenderedView="",this.isMobileViewport=typeof window<"u"&&window.innerWidth<768}injectTransitionStyles(){if(typeof document>"u"||document.getElementById("simurg-view-transitions"))return;const t=document.createElement("style");t.id="simurg-view-transitions",t.textContent=`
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
    `,document.head.appendChild(t)}async init(){this.injectTransitionStyles();const t=document.getElementById("fog"),i=document.getElementById("bats");f.init(t,i,o.getState().atmosphereEnabled),window.addEventListener("resize",()=>{const r=window.innerWidth<768;r!==this.isMobileViewport&&(this.isMobileViewport=r,this.render(o.getState()))},{passive:!0}),o.subscribe(r=>{f.setEnabled(r.atmosphereEnabled),this.render(r)}),this.render(o.getState()),this.bindEvents(),this.bindScrollTelemetry();const a=await w.checkHealth();o.setState({serverStatus:a})}getRenderSignature(t){var i,a;return JSON.stringify({viewport:this.isMobileViewport?"mobile":"desktop",activeSection:t.activeSection,projectCategory:t.projectCategory,skillCategory:t.skillCategory,selectedProject:((i=t.selectedProject)==null?void 0:i.id)||null,architectureModalOpen:t.architectureModalOpen,mobileMenuOpen:t.mobileMenuOpen,atmosphereEnabled:t.atmosphereEnabled,serverOnline:t.serverStatus.online,serverLabel:t.serverStatus.label,contactForm:t.contactForm,toastId:((a=t.toast)==null?void 0:a.id)||null})}renderActiveDesktopView(t){switch(t.activeSection){case"skills":return S(t);case"projects":return C(t);case"writing":return z();case"journey":return A();case"contact":return P();case"home":default:return`
          ${j()}
          ${M()}
        `}}render(t){const i=document.getElementById("scroll-progress-bar");i&&(i.style.width=`${t.scrollProgress}%`);const a=this.getRenderSignature(t);if(a===this.lastRenderSignature)return;if(this.lastRenderSignature=a,this.isMobileViewport){this.mountEl.innerHTML=V(t);return}const r=this.lastRenderedView!==t.activeSection;this.lastRenderedView=t.activeSection,this.mountEl.innerHTML=`
      ${$(t)}
      <main class="relative z-10 min-h-[calc(100vh-80px)]" data-viewport="desktop">
        <div
          id="desktop-view-stage"
          data-active-view="${t.activeSection}"
          class="${r?"view-fade-enter":""}"
          style="${r?"animation: simurgViewFadeIn 360ms cubic-bezier(0.22, 1, 0.36, 1) both;":""}"
        >
          ${this.renderActiveDesktopView(t)}
        </div>
      </main>
      ${T(t)}
    `}switchView(t){const a=new Set(m.navigation.map(r=>r.id)).has(t)?t:"home";this.lastRenderedView="",this.lastRenderSignature="",o.setState({activeSection:a,mobileMenuOpen:!1,scrollProgress:0}),window.scrollTo({top:0,behavior:"instant"})}bindEvents(){this.mountEl.addEventListener("click",async t=>{const i=t.target.closest("[data-nav-link]");if(i&&!this.isMobileViewport){t.preventDefault();const n=i.dataset.navLink;this.switchView(n);return}const a=t.target.closest("[data-mobile-nav]");if(a){if(this.isMobileViewport)o.setState({mobileMenuOpen:!1});else{t.preventDefault();const n=a.dataset.mobileNav;this.switchView(n)}return}const r=t.target.closest("[data-skill-filter]");if(r){o.setState({skillCategory:r.dataset.skillFilter});return}const s=t.target.closest("[data-project-filter]");if(s){o.setState({projectCategory:s.dataset.projectFilter});return}const l=t.target.closest("[data-open-project]");if(l){const n=l.dataset.openProject,h=d.projects.items.find(x=>x.id===n);h&&!h.isPlaceholder&&o.setState({selectedProject:h});return}const p=t.target.closest("[data-action]");if(!p)return;const c=p.dataset.action;if(c==="toggle-atmosphere"){const n=!o.getState().atmosphereEnabled;o.setState({atmosphereEnabled:n}),o.showToast(n?"Gotik atmosfer efektleri (sis ve yarasalar) etkinleştirildi.":"Sakin okuma modu: Atmosfer animasyonları duraklatıldı.")}else if(c==="toggle-mobile-menu")o.setState(n=>({mobileMenuOpen:!n.mobileMenuOpen}));else if(c==="open-architecture")o.setState({architectureModalOpen:!0,mobileMenuOpen:!1});else if(c==="close-modal"||c==="backdrop-close")o.setState({selectedProject:null,architectureModalOpen:!1});else if(c==="copy-email")try{await navigator.clipboard.writeText(d.contact.email),o.showToast(`E-posta kopyalandı: ${d.contact.email}`)}catch{o.showToast(`E-posta: ${d.contact.email}`)}}),window.addEventListener("keydown",t=>{if(t.key==="Escape"){const{selectedProject:i,architectureModalOpen:a,mobileMenuOpen:r}=o.getState();(i||a||r)&&o.setState({selectedProject:null,architectureModalOpen:!1,mobileMenuOpen:!1})}})}bindScrollTelemetry(){const t=m.navigation.map(a=>a.id),i=()=>{const a=document.documentElement,r=Math.max(1,a.scrollHeight-window.innerHeight),s=Math.min(100,Math.max(0,window.scrollY/r*100)),l=document.getElementById("moon");l&&(l.style.transform=`translateY(${window.scrollY*m.atmosphere.parallaxFactor}px)`);const p=document.getElementById("scroll-progress-bar");if(p&&(p.style.width=`${s}%`),!this.isMobileViewport){o.state.scrollProgress=s;return}let c=o.getState().activeSection;const n=window.innerHeight*.38;for(const h of t){const x=document.getElementById(h);if(!x)continue;const g=x.getBoundingClientRect();if(g.top<=n&&g.bottom>=n){c=h;break}}c!==o.getState().activeSection?o.setState({activeSection:c,scrollProgress:s}):o.state.scrollProgress=s};window.addEventListener("scroll",i,{passive:!0})}}document.addEventListener("DOMContentLoaded",()=>{const e=document.getElementById("app");e&&new R(e).init()});
