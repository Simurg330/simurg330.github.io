(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))e(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&e(o)}).observe(document,{childList:!0,subtree:!0});function a(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function e(r){if(r.ep)return;r.ep=!0;const s=a(r);fetch(r.href,s)}})();const x="simurg_ux_",b={get(i,t=null){try{const a=window.localStorage.getItem(x+i);return a!==null?JSON.parse(a):t}catch{return t}},set(i,t){try{window.localStorage.setItem(x+i,JSON.stringify(t))}catch{}}},p={brand:{name:"Simurg"},navigation:[{id:"home",label:"Başlangıç",numeral:"0"},{id:"about",label:"Hakkımda",numeral:"I"},{id:"projects",label:"Projeler",numeral:"II"},{id:"writing",label:"Yazılar",numeral:"III"},{id:"journey",label:"Deneyim & Eğitim",numeral:"IV"},{id:"contact",label:"İletişim",numeral:"V"}],atmosphere:{defaultEnabled:!0,batCount:11,fogPuffCount:8,parallaxFactor:.22},architectureLayers:[{id:"presentation",name:"Sunum & UI Katmanı",tech:"Tailwind CSS + Modüler Bileşenler",path:"src/components/*"},{id:"state",name:"Durum (State) Katmanı",tech:"Reactive Pub/Sub Store",path:"src/state/store.js"},{id:"service",name:"Servis & İş Mantığı Katmanı",tech:"API, Storage & Canvas Atmosfer Motoru",path:"src/services/*"},{id:"data",name:"Veri & Konfigürasyon Katmanı",tech:"Yapılandırılmış Veri Modeli",path:"src/data/* & src/config/*"},{id:"server",name:"Sunucu & API Katmanı",tech:"Node.js HTTP / Vite Middleware",path:"server/api.js & server/index.js"}]};class v{constructor(){this.state={activeSection:"home",scrollProgress:0,projectCategory:"all",skillCategory:"all",selectedProject:null,architectureModalOpen:!1,mobileMenuOpen:!1,atmosphereEnabled:b.get("atmosphere_enabled",p.atmosphere.defaultEnabled),serverStatus:{online:!1,checking:!0,label:"Node.js Katmanı Kontrol Ediliyor..."},contactForm:{submitting:!1,status:null,message:""},toast:null},this.listeners=new Set}getState(){return this.state}setState(t){const a=typeof t=="function"?t(this.state):t;this.state={...this.state,...a},"atmosphereEnabled"in a&&b.set("atmosphere_enabled",this.state.atmosphereEnabled),this.notify()}subscribe(t){return this.listeners.add(t),()=>this.listeners.delete(t)}notify(){for(const t of this.listeners)t(this.state)}showToast(t,a="info"){this.setState({toast:{id:Date.now(),message:t,type:a}}),this._toastTimer&&clearTimeout(this._toastTimer),this._toastTimer=setTimeout(()=>{this.setState({toast:null})},3600)}}const l=new v;class k{constructor(){this.fogCanvas=null,this.batCanvas=null,this.fx=null,this.bx=null,this.width=0,this.height=0,this.running=!1,this.rafId=null,this.puffs=[],this.bats=[],this.handleResize=this.resize.bind(this)}init(t,a,e=!0){if(this.fogCanvas=t,this.batCanvas=a,!this.fogCanvas||!this.batCanvas)return;this.fx=this.fogCanvas.getContext("2d"),this.bx=this.batCanvas.getContext("2d"),this.resize(),window.addEventListener("resize",this.handleResize,{passive:!0});const{fogPuffCount:r,batCount:s}=p.atmosphere;this.puffs=Array.from({length:r},()=>({x:Math.random(),y:.55+Math.random()*.45,r:220+Math.random()*260,s:7e-5+Math.random()*14e-5})),this.bats=Array.from({length:s},()=>({x:Math.random()*this.width,y:Math.random()*this.height*.85,s:.35+Math.random()*.75,v:.55+Math.random()*1.15,a:Math.random()*Math.PI*2,f:Math.random()*6})),this.setEnabled(e)}resize(){!this.fogCanvas||!this.batCanvas||(this.width=window.innerWidth,this.height=window.innerHeight,this.fogCanvas.width=this.width,this.fogCanvas.height=this.height,this.batCanvas.width=this.width,this.batCanvas.height=this.height)}setEnabled(t){t&&!this.running?(this.running=!0,this.rafId=requestAnimationFrame(a=>this.loop(a))):!t&&this.running?(this.running=!1,this.rafId&&cancelAnimationFrame(this.rafId),this.clear()):t||this.clear()}clear(){this.fx&&this.fx.clearRect(0,0,this.width,this.height),this.bx&&this.bx.clearRect(0,0,this.width,this.height)}drawBat(t,a){const e=this.bx,r=Math.sin(a*.012*t.v+t.f);e.save(),e.translate(t.x,t.y),e.rotate(Math.sin(t.a)*.28),e.scale(t.s,t.s),e.fillStyle="#0d0914",e.strokeStyle="rgba(157, 134, 194, 0.55)",e.lineWidth=1;for(const s of[1,-1])e.save(),e.scale(s,1),e.beginPath(),e.moveTo(0,0),e.quadraticCurveTo(15,-24*r-5,44,-14*r),e.quadraticCurveTo(37,-2,31,6*r+4),e.quadraticCurveTo(23,0,17,10),e.quadraticCurveTo(10,2,0,12),e.fill(),e.stroke(),e.restore();e.beginPath(),e.ellipse(0,3,5.5,10.5,0,0,Math.PI*2),e.fill(),e.stroke(),e.beginPath(),e.moveTo(-4.5,-6),e.lineTo(-3.5,-13),e.lineTo(0,-8),e.lineTo(3.5,-13),e.lineTo(4.5,-6),e.fill(),e.stroke(),e.fillStyle="#c4b3e0",e.fillRect(-2.8,-3,1.8,1.8),e.fillRect(1,-3,1.8,1.8),e.restore()}loop(t){if(this.running){this.clear();for(const a of this.puffs){a.x=(a.x+a.s)%1.3;const e=(a.x-.15)*this.width,r=a.y*this.height,s=this.fx.createRadialGradient(e,r,0,e,r,a.r);s.addColorStop(0,"rgba(120, 96, 168, 0.13)"),s.addColorStop(1,"transparent"),this.fx.fillStyle=s,this.fx.fillRect(e-a.r,r-a.r,a.r*2,a.r*2)}for(const a of this.bats)a.a+=.009,a.x+=Math.cos(a.a)*a.v*1.4+a.v*.55,a.y+=Math.sin(a.a*1.7)*a.v*.85,a.x>this.width+60&&(a.x=-60),a.y<-60&&(a.y=this.height+50),a.y>this.height+60&&(a.y=-50),this.drawBat(a,t);this.rafId=requestAnimationFrame(a=>this.loop(a))}}}const y=new k,f={async checkHealth(){try{const i=await fetch("/api/health",{headers:{Accept:"application/json"}});if(!i.ok)throw new Error("API yanıt vermedi");return{online:!0,checking:!1,label:"Node.js API Aktif",details:await i.json()}}catch{return{online:!1,checking:!1,label:"Statik Mod (Yerel Veri Katmanı)"}}},async sendContactMessage(i){const t=await fetch("/api/contact",{method:"POST",headers:{"Content-Type":"application/json",Accept:"application/json"},body:JSON.stringify(i)}),a=await t.json();if(!t.ok||!a.success)throw new Error(a.error||"Mesaj gönderilirken bir hata oluştu.");return a}},m={hero:{badge:"Selçuk Üniversitesi · Bilgisayar Mühendisliği | HSD Core Team",subtitle:"YAZILIM GELİŞTİRİCİ",title:"Simurg",tagline:"Karanlığın içinden temiz, hızlı ve zarif dijital deneyimler çıkarıyorum.",primaryCta:{label:"Projelerimi İncele",href:"#projects"},secondaryCta:{label:"İletişime Geç",href:"#contact"}},about:{numeral:"I",title:"Hakkımda",subtitle:"Merakla başlayan, mühendislik disipliniyle büyüyen bir yolculuk.",avatar:"./profil.jpg",avatarAlt:"Simurg - İrem Naz Aytar",paragraphs:["Ben Simurg (İrem Naz Aytar). Çocukluğumdan beri bilgisayar ve kodlamayla ilgileniyorum. Kablolarla ve cıvatalarla oynamaktan Arduino kurslarına, oradan da Bilgisayar Mühendisliği bölümüne uzanan heyecan verici bir serüvenin içindeyim.","Henüz gelişimimin ve kariyerimdeki ilerlemenin başlarındayım; ancak yeni teknolojiler keşfetmeye, topluluklarda sorumluluk almaya ve her gün üzerine koyarak ilerlemeye tutkuyla bağlıyım. Mutlu yarınlara!"],highlights:[{label:"Akademik Odak",value:"Bilgisayar Mühendisliği @ Selçuk Üniversitesi"},{label:"Topluluk Rolü",value:"Huawei Student Developers — Core Team"},{label:"Tasarım Yaklaşımı",value:"Gotik Estetik & Modern UI/UX Dengesi"}],stats:[{value:"01+",label:"Ödüllü Proje",detail:"National Quality Label"},{value:"04+",label:"Temel Yetkinlik",detail:"Analitik & Sosyal Beceriler"},{value:"05+",label:"Katmanlı Mimari",detail:"Modüler Sistem Tasarımı"},{value:"2026",label:"Aktif Yolculuk",detail:"Mühendislik & Topluluk"}]},skills:{categories:[{id:"all",label:"Tümü"},{id:"core",label:"Temel Yetkinlikler"},{id:"tech",label:"Teknik Odak & Araçlar"}],items:[{id:"problem-solving",name:"Problem Çözme",category:"core",level:92,tag:"Analitik Düşünce",description:"Karmaşık problemleri küçük, yönetilebilir katmanlara ayırarak sistematik çözümler üretme."},{id:"leadership",name:"Liderlik & Organizasyon",category:"core",level:88,tag:"HSD Core Team",description:"Teknik etkinliklerin planlanması, ekip içi koordinasyon ve topluluk süreçlerinde inisiyatif alma."},{id:"creative-thinking",name:"Yaratıcı Düşünme",category:"core",level:95,tag:"UI / UX & Konsept",description:"Özgün estetik dilleri modern kullanıcı deneyimi standartlarıyla buluşturma."},{id:"teamwork",name:"Takım Çalışması",category:"core",level:90,tag:"Uluslararası İşbirliği",description:"Disiplinlerarası ve okullar arası projelerde uyumlu, şeffaf ve çözüm odaklı iletişim."},{id:"frontend-tailwind",name:"Modern Web & Tailwind CSS",category:"tech",level:85,tag:"Frontend Mimarisi",description:"Duyarlı (responsive), erişilebilir ve bileşen tabanlı kullanıcı arayüzleri geliştirme."},{id:"js-nodejs",name:"JavaScript & Node.js",category:"tech",level:80,tag:"Uygulama & API",description:"Katmanlı frontend mimarisi, durum yönetimi ve Node.js tabanlı servis geliştirme."},{id:"arduino-hardware",name:"Arduino & Donanım Temelleri",category:"tech",level:78,tag:"Gömülü Sistem Merakı",description:"Sensörler, devre kurulumu ve donanım-yazılım etkileşimiyle başlayan mühendislik temeli."},{id:"technical-writing",name:"Teknik Yazarlık & İletişim",category:"tech",level:86,tag:"Medium & İngilizce",description:"Öğrenilen teknolojileri, deneyimleri ve fikirleri akıcı bir dille dokümante etme ve paylaşma."}]},projects:{numeral:"II",title:"Projeler",subtitle:"Seçilmiş çalışmalar ve ödüllü topluluk projeleri.",categories:[],items:[{id:"online-speaking-cafe",numeral:"I",title:"Online Speaking Cafe",category:"community",categoryLabel:"eTwinning · Uluslararası Proje",badge:"National Quality Label Ödüllü",featured:!0,summary:"Öğrencilerin İngilizce konuşma yeteneklerini arttırmayı, dijital araçları öğrenmeyi ve okullar arası işbirliği yapmayı amaçlayan ödüllü bir eTwinning projesi.",description:"Online Speaking Cafe projesi kapsamında öğrencilerin belirlediği güncel konular üzerine İngilizce münazaralar ve etkileşimli konuşma oturumları düzenlendi. Dijital web araçlarının etkin kullanımı ve projeye sağladığım aktif katkılarla okuluma Avrupa standartlarında National Quality Label (Ulusal Kalite Etiketi) kazandırdım.",achievements:["Farklı okullardan öğrencilerle İngilizce münazara ve konuşma oturumları","Modern dijital web araçlarıyla interaktif içerik ve işbirliği üretimi","Aktif katılım ve liderlik ile kazanılan National Quality Label başarısı"],tags:["eTwinning","İngilizce","Web Araçları","Münazara","National Quality Label"],link:"https://school-education.ec.europa.eu/en/etwinning/projects/online-speaking-cafe?prefLang=tr",linkLabel:"eTwinning Sayfasını Aç"},{id:"upcoming-placeholder",numeral:"II",isPlaceholder:!0,title:"Gelecek Projeler",summary:"Şimdilik burada görülecek daha fazla bir şey yok, ama gelecekte niceleri eklenecek. Mutlu yarınlara!"}]},writing:{numeral:"III",title:"Yazılar & Düşünceler",subtitle:"Teknoloji, yazılım yolculuğum ve öğrendiklerim üzerine Medium notlarım.",profileUrl:"https://medium.com/@iremnaytar5115",handle:"@iremnaytar5115",featuredCard:{badge:"Medium Yayınlarım",title:"Simurg’un Kaleminden Teknoloji & Gelişim Notları",description:"Bilgisayar mühendisliği serüvenimde karşılaştığım kavramları, yazılım dünyasına dair gözlemlerimi ve öğrenme sürecimi Medium profilimde paylaşıyorum.",topics:["Yazılım Geliştirme","Bilgisayar Mühendisliği","Teknoloji Notları","Kişisel Gelişim"],ctaLabel:"Medium Profilimde Yazıları Oku"}},journey:{numeral:"IV",title:"Deneyim & Eğitim",subtitle:"Akademik temel ve teknoloji topluluklarındaki aktif sorumluluklarım.",experience:[{id:"hsd-core-team",role:"Teknik Etkinlik Komite Üyesi",organization:"Huawei Student Developers (HSD)",period:"2026 – Günümüz",badge:"Core Team Member",description:"Geliştirici ekosistemine yönelik teknik etkinliklerin, atölyelerin ve seminerlerin kurgulanması, konuşmacı ve içerik koordinasyonunun sağlanması süreçlerinde aktif Core Team üyesi olarak görev alıyorum.",skills:["Etkinlik Yönetimi","Teknik Topluluk","Takım Çalışması","Liderlik"]}],education:[{id:"selcuk-ce",degree:"Bilgisayar Mühendisliği (Lisans)",institution:"Selçuk Üniversitesi",period:"2026 – Günümüz",badge:"Mühendislik Fakültesi",description:"Algoritma ve programlama, bilgisayar bilimleri, yazılım tasarımı ve donanım temelleri üzerine kapsamlı mühendislik eğitimi.",skills:["Algoritmalar","Yazılım Mühendisliği","Bilgisayar Mimarisi","Problem Çözme"]}]},contact:{numeral:"V",title:"İletişim",subtitle:"Birlikte üretmek, projeler üzerine konuşmak veya tanışmak için bana ulaşabilirsiniz.",email:"iremnaytar5115@gmail.com",availability:"Projeler, topluluk işbirlikleri ve staj/öğrenci programları için iletişime açık.",channels:[{id:"email",label:"E-posta",value:"iremnaytar5115@gmail.com",href:"mailto:iremnaytar5115@gmail.com",actionLabel:"E-posta Gönder",icon:"mail"},{id:"github",label:"GitHub",value:"github.com/Simurg330",href:"https://github.com/Simurg330",actionLabel:"Repoları Gör",icon:"github"},{id:"linkedin",label:"LinkedIn",value:"İrem Naz Aytar",href:"https://www.linkedin.com/in/irem-naz-aytar-099982439",actionLabel:"Bağlantı Kur",icon:"linkedin"},{id:"medium",label:"Medium",value:"@iremnaytar5115",href:"https://medium.com/@iremnaytar5115",actionLabel:"Yazıları Oku",icon:"book"}]}};function w(i){const t=p.navigation.map(e=>{const r=i.activeSection===e.id;return`
        <a
          href="#${e.id}"
          data-nav-link="${e.id}"
          class="relative py-1.5 font-display text-[11px] tracking-[0.2em] uppercase transition-colors duration-300 ${r?"text-amethyst-bright":"text-parchment/75 hover:text-amethyst-light"}"
        >
          <span class="text-amethyst/70 mr-1 text-[10px]">${e.numeral}.</span>${e.label}
          <span class="absolute left-0 -bottom-0.5 h-[1.5px] bg-amethyst transition-all duration-300 ${r?"w-full opacity-100":"w-0 opacity-0"}"></span>
        </a>
      `}).join(""),a=p.navigation.map(e=>{const r=i.activeSection===e.id;return`
        <a
          href="#${e.id}"
          data-mobile-nav="${e.id}"
          class="flex items-center justify-between px-4 py-3 rounded border transition-all ${r?"bg-amethyst/20 border-amethyst/60 text-amethyst-bright":"bg-nocturne/60 border-amethyst/15 text-parchment/80 hover:border-amethyst/40"}"
        >
          <span class="font-display text-xs tracking-[0.2em] uppercase">${e.label}</span>
          <span class="font-gothic text-lg text-amethyst">${e.numeral}</span>
        </a>
      `}).join("");return`
    <!-- Okuma İlerleme Çubuğu -->
    <div class="fixed top-0 left-0 right-0 h-[2.5px] bg-obsidian/50 z-50">
      <div
        id="scroll-progress-bar"
        class="h-full bg-gradient-to-r from-amethyst-dark via-amethyst to-amethyst-light shadow-glow transition-[width] duration-75"
        style="width: ${i.scrollProgress}%"
      ></div>
    </div>

    <!-- Üst Navigasyon -->
    <header class="fixed top-0 inset-x-0 z-40 bg-obsidian/85 backdrop-blur-md border-b border-amethyst/20">
      <div class="max-w-7xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-4">
        <!-- Marka & Katman Durumu -->
        <div class="flex items-center gap-3">
          <a href="#home" class="group flex items-center gap-2.5 focus:outline-none">
            <span class="font-gothic text-3xl text-amethyst-light group-hover:text-amethyst-bright transition-colors">
              ${p.brand.name}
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
            <span class="w-2 h-2 rounded-full ${i.serverStatus.online?"bg-emerald-400 animate-pulse":"bg-amethyst"}"></span>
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
            aria-pressed="${i.atmosphereEnabled}"
            title="Sis ve Yarasa Atmosfer Efektlerini Aç/Kapat (Odak Modu)"
            class="inline-flex items-center gap-2 px-3 py-1.5 rounded border text-xs transition-all duration-300 ${i.atmosphereEnabled?"bg-amethyst/15 border-amethyst/50 text-amethyst-bright":"bg-nocturne border-amethyst/20 text-amethyst-muted hover:text-parchment"}"
          >
            <span class="text-sm">${i.atmosphereEnabled?"✦":"◇"}</span>
            <span class="hidden sm:inline font-display text-[10px] tracking-[0.16em] uppercase">
              Atmosfer: ${i.atmosphereEnabled?"Açık":"Sakin"}
            </span>
          </button>

          <!-- Mobil Menü Butonu -->
          <button
            type="button"
            data-action="toggle-mobile-menu"
            aria-label="Menüyü Aç/Kapat"
            class="lg:hidden inline-flex items-center justify-center w-9 h-9 rounded border border-amethyst/30 bg-nocturne text-amethyst-light hover:border-amethyst"
          >
            ${i.mobileMenuOpen?'<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M6 18L18 6M6 6l12 12"/></svg>':'<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M4 7h16M4 12h16M4 17h16"/></svg>'}
          </button>
        </div>
      </div>

      <!-- Mobil Çekmece Menü -->
      ${i.mobileMenuOpen?`
        <div class="lg:hidden bg-obsidian/95 backdrop-blur-xl border-b border-amethyst/30 px-5 pt-3 pb-6 space-y-3">
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            ${a}
          </div>
          <div class="pt-2 flex items-center justify-between border-t border-amethyst/15 text-xs text-amethyst-muted">
            <span>${i.serverStatus.label}</span>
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
  `}function $(){const{hero:i}=m;return`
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
          <span class="text-xs font-sans text-parchment/90 tracking-wide">${i.badge}</span>
        </div>

        <!-- Üst Başlık -->
        <p class="font-display text-xs sm:text-sm text-amethyst tracking-[0.45em] uppercase mb-2">
          ${i.subtitle}
        </p>

        <!-- Ana Gotik Başlık -->
        <h1
          class="font-gothic text-7xl sm:text-8xl md:text-9xl text-amethyst-bright leading-none my-2 select-none"
          style="text-shadow: 0 3px 0 #4a3a68, 0 0 45px rgba(157, 134, 194, 0.35);"
        >
          ${i.title}
        </h1>

        <!-- Gotik Süsleme -->
        <div class="flex items-center justify-center gap-4 text-amethyst my-5" aria-hidden="true">
          <span class="w-20 sm:w-28 h-[1px] bg-gradient-to-r from-transparent to-amethyst"></span>
          <span class="text-sm tracking-[0.4em]">✦ ❖ ✦</span>
          <span class="w-20 sm:w-28 h-[1px] bg-gradient-to-l from-transparent to-amethyst"></span>
        </div>

        <!-- Slogan -->
        <p class="font-serif italic text-xl sm:text-2xl text-parchment/90 max-w-xl leading-relaxed">
          “${i.tagline}”
        </p>

        <!-- Aksiyon Butonları -->
        <div class="mt-9 flex flex-wrap items-center justify-center gap-4">
          <a href="${i.primaryCta.href}" class="gothic-btn-primary">
            <span>${i.primaryCta.label}</span>
            <span aria-hidden="true">→</span>
          </a>
          <a href="${i.secondaryCta.href}" class="gothic-btn-secondary">
            <span>${i.secondaryCta.label}</span>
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
  `}function j(i){const{about:t,skills:a}=m,e=i.skillCategory==="all"?a.items:a.items.filter(n=>n.category===i.skillCategory),r=t.paragraphs.map(n=>`
      <p class="text-parchment/90 font-sans text-base sm:text-[17px] leading-relaxed">
        ${n}
      </p>
    `).join(""),s=t.highlights.map(n=>`
      <div class="p-3.5 rounded bg-sanctum/70 border border-amethyst/20 flex flex-col justify-between">
        <span class="font-display text-[10px] tracking-[0.18em] uppercase text-amethyst">${n.label}</span>
        <span class="mt-1 font-sans text-xs sm:text-sm font-medium text-amethyst-bright">${n.value}</span>
      </div>
    `).join(""),o=t.stats.map(n=>`
      <div class="gothic-card p-5 text-center">
        <b class="block font-display text-2xl sm:text-3xl text-amethyst-light">${n.value}</b>
        <span class="mt-1 block font-display text-[11px] tracking-[0.16em] uppercase text-amethyst-bright">
          ${n.label}
        </span>
        <span class="mt-1 block font-sans text-xs text-amethyst-muted">${n.detail}</span>
      </div>
    `).join(""),d=a.categories.map(n=>{const h=i.skillCategory===n.id;return`
        <button
          type="button"
          data-skill-filter="${n.id}"
          class="filter-pill ${h?"filter-pill-active":"filter-pill-idle"}"
        >
          ${n.label}
        </button>
      `}).join(""),c=e.map(n=>`
      <div class="gothic-card p-5 flex flex-col justify-between">
        <div>
          <div class="flex items-center justify-between gap-2 mb-2">
            <h4 class="font-display text-sm tracking-[0.1em] uppercase text-amethyst-bright flex items-center gap-2">
              <span class="text-amethyst text-xs">◆</span>
              ${n.name}
            </h4>
            <span class="px-2.5 py-0.5 text-[11px] font-sans rounded bg-amethyst/15 border border-amethyst/30 text-amethyst-light">
              ${n.tag}
            </span>
          </div>
          <p class="font-sans text-xs sm:text-sm text-parchment/75 leading-relaxed mb-4">
            ${n.description}
          </p>
        </div>
        <div>
          <div class="flex items-center justify-between text-[11px] font-sans text-amethyst-muted mb-1.5">
            <span>Yetkinlik Odağı</span>
            <span class="text-amethyst-light font-medium">%${n.level}</span>
          </div>
          <div class="h-1.5 w-full bg-sanctum rounded-full overflow-hidden border border-amethyst/15">
            <div
              class="h-full bg-gradient-to-r from-amethyst-dark via-amethyst to-amethyst-light rounded-full transition-all duration-1000"
              style="width: ${n.level}%"
            ></div>
          </div>
        </div>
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
            ${o}
          </div>
        </div>
      </div>

      <!-- Yetkinlikler & Beceriler Matrisi -->
      <div class="mt-16 pt-10 border-t border-amethyst/15">
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div>
            <h3 class="font-display text-lg tracking-[0.15em] uppercase text-amethyst-bright">
              Yetkinlik & Teknoloji Matrisi
            </h3>
            <p class="font-sans text-xs sm:text-sm text-amethyst-muted mt-1">
              Sosyal liderlik becerileri ile yazılım mühendisliği araçlarının dengeli birleşimi.
            </p>
          </div>
          <div class="flex flex-wrap gap-2">
            ${d}
          </div>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-5">
          ${c}
        </div>
      </div>
    </section>
  `}function S(i){const{projects:t}=m,a=!i.projectCategory||i.projectCategory==="all"?t.items:t.items.filter(s=>s.category===i.projectCategory),e=(t.categories||[]).map(s=>{const o=i.projectCategory===s.id;return`
        <button
          type="button"
          data-project-filter="${s.id}"
          class="filter-pill ${o?"filter-pill-active":"filter-pill-idle"}"
        >
          ${s.label}
        </button>
      `}).join(""),r=a.map(s=>{if(s.isPlaceholder)return`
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
        `;const o=(s.tags||[]).map(c=>`
          <span class="px-2.5 py-1 text-[11px] font-display tracking-wider border border-amethyst/30 bg-sanctum/70 text-amethyst-light">
            ${c}
          </span>
        `).join(""),d=(s.achievements||[]).map(c=>`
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
              ${d}
            </ul>
          </div>

          <div>
            <!-- Etiketler -->
            <div class="flex flex-wrap gap-2 mb-6">
              ${o}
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

        ${e?`
          <!-- Kategori Sekmeleri -->
          <div class="flex flex-wrap gap-2">
            ${e}
          </div>
        `:""}
      </div>

      <!-- Proje Kartları Grid (2 Kart Ortalı & Simetrik Düzen) -->
      <div class="grid grid-cols-1 md:grid-cols-2 gap-7 items-stretch max-w-5xl mx-auto">
        ${r}
      </div>
    </section>
  `}function M(){const{writing:i,journey:t}=m,a=i.featuredCard.topics.map(s=>`
      <span class="px-3 py-1 text-xs font-display tracking-wider border border-amethyst/30 bg-obsidian/60 text-amethyst-light">
        ◆ ${s}
      </span>
    `).join(""),e=t.experience.map(s=>`
      <div class="relative pl-8 pb-4">
        <!-- Gotik Elmas Düğüm -->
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
            ${s.skills.map(o=>`<span class="px-2.5 py-0.5 text-[11px] font-sans bg-sanctum border border-amethyst/25 text-amethyst-muted">${o}</span>`).join("")}
          </div>
        </div>
      </div>
    `).join(""),r=t.education.map(s=>`
      <div class="relative pl-8 pb-4">
        <!-- Gotik Elmas Düğüm -->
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
            ${s.skills.map(o=>`<span class="px-2.5 py-0.5 text-[11px] font-sans bg-sanctum border border-amethyst/25 text-amethyst-muted">${o}</span>`).join("")}
          </div>
        </div>
      </div>
    `).join("");return`
    <!-- III. YAZILAR BÖLÜMÜ -->
    <section id="writing" class="py-20 px-5 sm:px-8 max-w-6xl mx-auto">
      <div class="mb-10">
        <div class="flex items-center gap-4">
          <span class="font-display text-sm text-amethyst tracking-[0.25em] px-3 py-1 border border-amethyst/35 bg-sanctum/80">
            ${i.numeral}
          </span>
          <h2 class="font-gothic text-4xl sm:text-5xl text-amethyst-bright font-normal">
            ${i.title}
          </h2>
          <div class="flex-1 h-[1px] bg-gradient-to-r from-amethyst-dark to-transparent"></div>
        </div>
        <p class="mt-3 font-serif italic text-lg sm:text-xl text-amethyst-muted">
          ${i.subtitle}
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
              <span>✎ ${i.featuredCard.badge}</span>
              <span class="text-amethyst-muted">|</span>
              <span class="font-sans normal-case">${i.handle}</span>
            </div>

            <h3 class="font-display text-2xl sm:text-3xl text-amethyst-bright">
              ${i.featuredCard.title}
            </h3>

            <p class="font-sans text-sm sm:text-base text-parchment/85 leading-relaxed max-w-2xl">
              ${i.featuredCard.description}
            </p>

            <div class="pt-2 flex flex-wrap gap-2">
              ${a}
            </div>
          </div>

          <div class="lg:col-span-4 flex lg:justify-end">
            <a
              href="${i.profileUrl}"
              target="_blank"
              rel="noopener noreferrer"
              class="gothic-btn-primary w-full sm:w-auto text-center"
            >
              <span>${i.featuredCard.ctaLabel}</span>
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
            ${r}
          </div>
        </div>
      </div>
    </section>
  `}function z(i){switch(i){case"mail":return'<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.6" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>';case"github":return'<svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path fill-rule="evenodd" clip-rule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/></svg>';case"linkedin":return'<svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M19 3a2 2 0 012 2v14a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h14m-.5 15.5v-5.3a3.26 3.26 0 00-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 011.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 001.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 00-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z"/></svg>';default:return'<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.6" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"/></svg>'}}function C(i){const{contact:t}=m,a=t.channels.map(e=>`
      <a
        href="${e.href}"
        ${e.href.startsWith("http")?'target="_blank" rel="noopener noreferrer"':""}
        class="gothic-card p-5 flex items-center justify-between gap-4 group"
      >
        <div class="flex items-center gap-3.5 min-w-0">
          <div class="w-10 h-10 rounded bg-sanctum border border-amethyst/30 flex items-center justify-center text-amethyst-light group-hover:text-amethyst-bright group-hover:border-amethyst transition-colors shrink-0">
            ${z(e.icon)}
          </div>
          <div class="min-w-0">
            <span class="block font-display text-xs tracking-[0.16em] uppercase text-amethyst-muted">
              ${e.label}
            </span>
            <span class="block font-sans text-sm text-amethyst-bright truncate">
              ${e.value}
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

      <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <!-- Sol Sütun: Doğrudan İletişim Kanalları -->
        <div class="lg:col-span-5 space-y-4">
          <div class="p-4 rounded bg-sanctum/80 border border-amethyst/25 flex items-start gap-3">
            <span class="w-2.5 h-2.5 rounded-full bg-emerald-400 mt-1.5 shrink-0"></span>
            <div>
              <p class="font-sans text-xs sm:text-sm text-parchment/90 leading-relaxed">
                ${t.availability}
              </p>
              <button
                type="button"
                data-action="copy-email"
                class="mt-2 inline-flex items-center gap-1.5 font-display text-[11px] tracking-[0.16em] uppercase text-amethyst-light hover:text-amethyst-bright"
              >
                <span>📋 E-posta Adresini Kopyala</span>
              </button>
            </div>
          </div>

          <div class="grid grid-cols-1 gap-3.5">
            ${a}
          </div>
        </div>

        <!-- Sağ Sütun: Node.js Destekli Etkileşimli İletişim Formu -->
        <div class="lg:col-span-7">
          <form id="contact-form" class="gothic-card p-6 sm:p-8 space-y-5">
            <div class="flex items-center justify-between border-b border-amethyst/15 pb-4">
              <div>
                <h3 class="font-display text-base sm:text-lg tracking-[0.15em] uppercase text-amethyst-bright">
                  Hızlı Mesaj Gönder
                </h3>
                <p class="font-sans text-xs text-amethyst-muted mt-0.5">
                  Node.js API katmanı (<code class="text-amethyst-light">POST /api/contact</code>) üzerinden doğrudan iletilir.
                </p>
              </div>
              <span class="font-gothic text-2xl text-amethyst/50">✦</span>
            </div>

            <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label for="contact-name" class="block font-display text-[11px] tracking-[0.16em] uppercase text-amethyst-light mb-1.5">
                  Adınız Soyadınız *
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  required
                  placeholder="Örn: İrem Naz Aytar"
                  class="w-full px-3.5 py-2.5 rounded bg-obsidian/90 border border-amethyst/30 focus:border-amethyst text-sm font-sans text-amethyst-bright placeholder-amethyst-muted/50 focus:outline-none focus:ring-1 focus:ring-amethyst"
                />
              </div>
              <div>
                <label for="contact-email" class="block font-display text-[11px] tracking-[0.16em] uppercase text-amethyst-light mb-1.5">
                  E-posta Adresiniz *
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  required
                  placeholder="ornek@eposta.com"
                  class="w-full px-3.5 py-2.5 rounded bg-obsidian/90 border border-amethyst/30 focus:border-amethyst text-sm font-sans text-amethyst-bright placeholder-amethyst-muted/50 focus:outline-none focus:ring-1 focus:ring-amethyst"
                />
              </div>
            </div>

            <div>
              <label for="contact-subject" class="block font-display text-[11px] tracking-[0.16em] uppercase text-amethyst-light mb-1.5">
                Konu
              </label>
              <select
                id="contact-subject"
                name="subject"
                class="w-full px-3.5 py-2.5 rounded bg-obsidian/90 border border-amethyst/30 focus:border-amethyst text-sm font-sans text-amethyst-bright focus:outline-none focus:ring-1 focus:ring-amethyst"
              >
                <option value="Proje & Yazılım İşbirliği">Proje & Yazılım İşbirliği</option>
                <option value="Topluluk & Teknik Etkinlik (HSD)">Topluluk & Teknik Etkinlik (HSD)</option>
                <option value="Tanışma & Genel İletişim">Tanışma & Genel İletişim</option>
              </select>
            </div>

            <div>
              <label for="contact-message" class="block font-display text-[11px] tracking-[0.16em] uppercase text-amethyst-light mb-1.5">
                Mesajınız *
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows="4"
                required
                placeholder="Merhaba Simurg, birlikte bir proje veya etkinlik üzerine konuşmak isterim..."
                class="w-full px-3.5 py-2.5 rounded bg-obsidian/90 border border-amethyst/30 focus:border-amethyst text-sm font-sans text-amethyst-bright placeholder-amethyst-muted/50 focus:outline-none focus:ring-1 focus:ring-amethyst resize-y"
              ></textarea>
            </div>

            ${i.contactForm.status?`
              <div class="p-3.5 rounded border text-xs font-sans ${i.contactForm.status==="success"?"bg-emerald-950/50 border-emerald-500/40 text-emerald-200":"bg-rose-950/50 border-rose-500/40 text-rose-200"}">
                ${i.contactForm.message}
              </div>
            `:""}

            <div class="flex flex-wrap items-center justify-between gap-4 pt-2">
              <span class="font-sans text-xs text-amethyst-muted">
                * işaretli alanlar zorunludur.
              </span>
              <button
                type="submit"
                ${i.contactForm.submitting?"disabled":""}
                class="gothic-btn-primary disabled:opacity-50"
              >
                <span>${i.contactForm.submitting?"Gönderiliyor...":"Mesajı İlet"}</span>
                <span>✦</span>
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  `}function E(i){const t=i.selectedProject,a=t?`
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
          ${t.tags.map(s=>`<span class="px-3 py-1 text-xs font-display border border-amethyst/30 bg-sanctum text-amethyst-light">${s}</span>`).join("")}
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
  `:"",e=i.architectureModalOpen?`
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
          ${p.architectureLayers.map((s,o)=>`
            <div class="p-3.5 rounded bg-sanctum/80 border border-amethyst/25 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div class="flex items-center gap-3">
                <span class="w-7 h-7 rounded bg-amethyst/20 border border-amethyst/40 font-display text-xs text-amethyst-bright flex items-center justify-center">
                  0${o+1}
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
            <span class="w-2.5 h-2.5 rounded-full ${i.serverStatus.online?"bg-emerald-400":"bg-amethyst"}"></span>
            <span class="text-parchment">Çalışma Zamanı Durumu: <b>${i.serverStatus.label}</b></span>
          </div>
          <code class="text-amethyst-light">npm run dev</code>
        </div>
      </div>
    </div>
  `:"",r=i.toast?`
    <div class="fixed bottom-6 right-6 z-50 gothic-card px-5 py-3.5 border-amethyst shadow-glow-lg flex items-center gap-3 max-w-sm">
      <span class="text-amethyst-light text-lg">✦</span>
      <p class="font-sans text-xs sm:text-sm text-amethyst-bright">${i.toast.message}</p>
    </div>
  `:"";return`
    ${a}
    ${e}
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
  `}class T{constructor(t){this.mountEl=t,this.lastRenderSignature=""}async init(){const t=document.getElementById("fog"),a=document.getElementById("bats");y.init(t,a,l.getState().atmosphereEnabled),l.subscribe(r=>{y.setEnabled(r.atmosphereEnabled),this.render(r)}),this.render(l.getState()),this.bindEvents(),this.bindScrollTelemetry();const e=await f.checkHealth();l.setState({serverStatus:e})}getRenderSignature(t){var a,e;return JSON.stringify({activeSection:t.activeSection,projectCategory:t.projectCategory,skillCategory:t.skillCategory,selectedProject:((a=t.selectedProject)==null?void 0:a.id)||null,architectureModalOpen:t.architectureModalOpen,mobileMenuOpen:t.mobileMenuOpen,atmosphereEnabled:t.atmosphereEnabled,serverOnline:t.serverStatus.online,serverLabel:t.serverStatus.label,contactForm:t.contactForm,toastId:((e=t.toast)==null?void 0:e.id)||null})}render(t){const a=document.getElementById("scroll-progress-bar");a&&(a.style.width=`${t.scrollProgress}%`);const e=this.getRenderSignature(t);e!==this.lastRenderSignature&&(this.lastRenderSignature=e,this.mountEl.innerHTML=`
      ${w(t)}
      <main class="relative z-10">
        ${$()}
        ${j(t)}
        ${S(t)}
        ${M()}
        ${C(t)}
      </main>
      ${E(t)}
    `)}bindEvents(){this.mountEl.addEventListener("click",async t=>{const a=t.target.closest("[data-skill-filter]");if(a){l.setState({skillCategory:a.dataset.skillFilter});return}const e=t.target.closest("[data-project-filter]");if(e){l.setState({projectCategory:e.dataset.projectFilter});return}const r=t.target.closest("[data-open-project]");if(r){const c=r.dataset.openProject,n=m.projects.items.find(h=>h.id===c);n&&!n.isPlaceholder&&l.setState({selectedProject:n});return}if(t.target.closest("[data-mobile-nav]")){l.setState({mobileMenuOpen:!1});return}const o=t.target.closest("[data-action]");if(!o)return;const d=o.dataset.action;if(d==="toggle-atmosphere"){const c=!l.getState().atmosphereEnabled;l.setState({atmosphereEnabled:c}),l.showToast(c?"Gotik atmosfer efektleri (sis ve yarasalar) etkinleştirildi.":"Sakin okuma modu: Atmosfer animasyonları duraklatıldı.")}else if(d==="toggle-mobile-menu")l.setState(c=>({mobileMenuOpen:!c.mobileMenuOpen}));else if(d==="open-architecture")l.setState({architectureModalOpen:!0,mobileMenuOpen:!1});else if(d==="close-modal"||d==="backdrop-close")l.setState({selectedProject:null,architectureModalOpen:!1});else if(d==="copy-email")try{await navigator.clipboard.writeText(m.contact.email),l.showToast(`E-posta kopyalandı: ${m.contact.email}`)}catch{l.showToast(`E-posta: ${m.contact.email}`)}}),window.addEventListener("keydown",t=>{if(t.key==="Escape"){const{selectedProject:a,architectureModalOpen:e,mobileMenuOpen:r}=l.getState();(a||e||r)&&l.setState({selectedProject:null,architectureModalOpen:!1,mobileMenuOpen:!1})}}),this.mountEl.addEventListener("submit",async t=>{if(t.target.id!=="contact-form")return;t.preventDefault();const a=t.target,e=new FormData(a),r={name:e.get("name"),email:e.get("email"),subject:e.get("subject"),message:e.get("message")};l.setState({contactForm:{submitting:!0,status:null,message:""}});try{const s=await f.sendContactMessage(r);a.reset(),l.setState({contactForm:{submitting:!1,status:"success",message:s.message||"Mesajınız başarıyla iletildi!"}}),l.showToast("Mesajınız Node.js servisine kaydedildi!")}catch(s){l.setState({contactForm:{submitting:!1,status:"error",message:s.message||"Gönderim sırasında hata oluştu."}})}})}bindScrollTelemetry(){const t=p.navigation.map(e=>e.id),a=()=>{const e=document.documentElement,r=Math.max(1,e.scrollHeight-window.innerHeight),s=Math.min(100,Math.max(0,window.scrollY/r*100)),o=document.getElementById("moon");o&&(o.style.transform=`translateY(${window.scrollY*p.atmosphere.parallaxFactor}px)`);let d=l.getState().activeSection;const c=window.innerHeight*.38;for(const h of t){const u=document.getElementById(h);if(!u)continue;const g=u.getBoundingClientRect();if(g.top<=c&&g.bottom>=c){d=h;break}}const n=document.getElementById("scroll-progress-bar");n&&(n.style.width=`${s}%`),d!==l.getState().activeSection?l.setState({activeSection:d,scrollProgress:s}):l.state.scrollProgress=s};window.addEventListener("scroll",a,{passive:!0})}}document.addEventListener("DOMContentLoaded",()=>{const i=document.getElementById("app");i&&new T(i).init()});
