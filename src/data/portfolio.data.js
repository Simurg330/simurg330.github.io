/**
 * @layer Data Layer (Veri Katmanı)
 * Portfolyo içeriğini sunum katmanından bağımsız, yapılandırılmış bir veri modeli olarak sunar.
 */
export const PORTFOLIO_DATA = {
  hero: {
    badge: 'Selçuk Üniversitesi · Bilgisayar Mühendisliği | HSD Core Team',
    subtitle: 'YAZILIM GELİŞTİRİCİ',
    title: 'Simurg',
    tagline: 'Karanlığın içinden temiz, hızlı ve zarif dijital deneyimler çıkarıyorum.',
    primaryCta: { label: 'Projelerimi İncele', href: '#projects' },
    secondaryCta: { label: 'İletişime Geç', href: '#contact' }
  },

  about: {
    numeral: 'I',
    title: 'Hakkımda',
    subtitle: 'Merakla başlayan, mühendislik disipliniyle büyüyen bir yolculuk.',
    avatar: '/profil.jpg',
    avatarAlt: 'Simurg - İrem Naz Aytar',
    paragraphs: [
      'Ben Simurg (İrem Naz Aytar). Çocukluğumdan beri bilgisayar ve kodlamayla ilgileniyorum. Kablolarla ve cıvatalarla oynamaktan Arduino kurslarına, oradan da Bilgisayar Mühendisliği bölümüne uzanan heyecan verici bir serüvenin içindeyim.',
      'Henüz gelişimimin ve kariyerimdeki ilerlemenin başlarındayım; ancak yeni teknolojiler keşfetmeye, topluluklarda sorumluluk almaya ve her gün üzerine koyarak ilerlemeye tutkuyla bağlıyım. Mutlu yarınlara!'
    ],
    highlights: [
      { label: 'Akademik Odak', value: 'Bilgisayar Mühendisliği @ Selçuk Üniversitesi' },
      { label: 'Topluluk Rolü', value: 'Huawei Student Developers — Core Team' },
      { label: 'Tasarım Yaklaşımı', value: 'Gotik Estetik & Modern UI/UX Dengesi' }
    ],
    stats: [
      { value: '01+', label: 'Ödüllü Proje', detail: 'National Quality Label' },
      { value: '04+', label: 'Temel Yetkinlik', detail: 'Analitik & Sosyal Beceriler' },
      { value: '05+', label: 'Katmanlı Mimari', detail: 'Modüler Sistem Tasarımı' },
      { value: '2026', label: 'Aktif Yolculuk', detail: 'Mühendislik & Topluluk' }
    ]
  },

  skills: {
    categories: [
      { id: 'all', label: 'Tümü' },
      { id: 'core', label: 'Temel Yetkinlikler' },
      { id: 'tech', label: 'Teknik Odak & Araçlar' }
    ],
    items: [
      {
        id: 'problem-solving',
        name: 'Problem Çözme',
        category: 'core',
        level: 92,
        tag: 'Analitik Düşünce',
        description: 'Karmaşık problemleri küçük, yönetilebilir katmanlara ayırarak sistematik çözümler üretme.'
      },
      {
        id: 'leadership',
        name: 'Liderlik & Organizasyon',
        category: 'core',
        level: 88,
        tag: 'HSD Core Team',
        description: 'Teknik etkinliklerin planlanması, ekip içi koordinasyon ve topluluk süreçlerinde inisiyatif alma.'
      },
      {
        id: 'creative-thinking',
        name: 'Yaratıcı Düşünme',
        category: 'core',
        level: 95,
        tag: 'UI / UX & Konsept',
        description: 'Özgün estetik dilleri modern kullanıcı deneyimi standartlarıyla buluşturma.'
      },
      {
        id: 'teamwork',
        name: 'Takım Çalışması',
        category: 'core',
        level: 90,
        tag: 'Uluslararası İşbirliği',
        description: 'Disiplinlerarası ve okullar arası projelerde uyumlu, şeffaf ve çözüm odaklı iletişim.'
      },
      {
        id: 'frontend-tailwind',
        name: 'Modern Web & Tailwind CSS',
        category: 'tech',
        level: 85,
        tag: 'Frontend Mimarisi',
        description: 'Duyarlı (responsive), erişilebilir ve bileşen tabanlı kullanıcı arayüzleri geliştirme.'
      },
      {
        id: 'js-nodejs',
        name: 'JavaScript & Node.js',
        category: 'tech',
        level: 80,
        tag: 'Uygulama & API',
        description: 'Katmanlı frontend mimarisi, durum yönetimi ve Node.js tabanlı servis geliştirme.'
      },
      {
        id: 'arduino-hardware',
        name: 'Arduino & Donanım Temelleri',
        category: 'tech',
        level: 78,
        tag: 'Gömülü Sistem Merakı',
        description: 'Sensörler, devre kurulumu ve donanım-yazılım etkileşimiyle başlayan mühendislik temeli.'
      },
      {
        id: 'technical-writing',
        name: 'Teknik Yazarlık & İletişim',
        category: 'tech',
        level: 86,
        tag: 'Medium & İngilizce',
        description: 'Öğrenilen teknolojileri, deneyimleri ve fikirleri akıcı bir dille dokümante etme ve paylaşma.'
      }
    ]
  },

  projects: {
    numeral: 'II',
    title: 'Projeler',
    subtitle: 'Seçilmiş çalışmalar, ödüllü topluluk projeleri ve mimari denemeler.',
    categories: [
      { id: 'all', label: 'Tüm Projeler' },
      { id: 'community', label: 'Eğitim & Topluluk' },
      { id: 'software', label: 'Yazılım & Mimari' },
      { id: 'upcoming', label: 'Gelecek Vizyonu' }
    ],
    items: [
      {
        id: 'online-speaking-cafe',
        numeral: 'I',
        title: 'Online Speaking Cafe',
        category: 'community',
        categoryLabel: 'eTwinning · Uluslararası Proje',
        badge: 'National Quality Label Ödüllü',
        featured: true,
        summary:
          'Öğrencilerin İngilizce konuşma yeteneklerini arttırmayı, dijital araçları öğrenmeyi ve okullar arası işbirliği yapmayı amaçlayan ödüllü bir eTwinning projesi.',
        description:
          'Online Speaking Cafe projesi kapsamında öğrencilerin belirlediği güncel konular üzerine İngilizce münazaralar ve etkileşimli konuşma oturumları düzenlendi. Dijital web araçlarının etkin kullanımı ve projeye sağladığım aktif katkılarla okuluma Avrupa standartlarında National Quality Label (Ulusal Kalite Etiketi) kazandırdım.',
        achievements: [
          'Farklı okullardan öğrencilerle İngilizce münazara ve konuşma oturumları',
          'Modern dijital web araçlarıyla interaktif içerik ve işbirliği üretimi',
          'Aktif katılım ve liderlik ile kazanılan National Quality Label başarısı'
        ],
        tags: ['eTwinning', 'İngilizce', 'Web Araçları', 'Münazara', 'National Quality Label'],
        link: 'https://school-education.ec.europa.eu/en/etwinning/projects/online-speaking-cafe?prefLang=tr',
        linkLabel: 'eTwinning Sayfasını Aç'
      },
      {
        id: 'simurg-layered-portfolio',
        numeral: 'II',
        title: 'Simurg Katmanlı Portfolyo v2',
        category: 'software',
        categoryLabel: 'Web Mimarisi · Node.js & Tailwind CSS',
        badge: 'Canlı Mimari',
        featured: true,
        summary:
          'Gotik gece estetiğini yüksek okunabilirlik ve modern UX prensipleriyle dengeleyen, Node.js ve Tailwind CSS tabanlı çok katmanlı web uygulaması.',
        description:
          'Tek dosyalık statik yapıdan; Konfigürasyon, Veri, Servis, Durum Yönetimi (State), Sunum (UI Bileşenleri) ve Node.js API katmanlarından oluşan modüler bir mimariye dönüştürüldü. Kullanıcı kontrollü atmosfer motoru (sis ve yarasa animasyonları), proje filtreleme ve canlı iletişim servisi içerir.',
        achievements: [
          '5 ayrı katmandan oluşan temiz, sürdürülebilir ve genişletilebilir kod mimarisi',
          'Tailwind CSS ile karanlık temada WCAG kontrast ve tipografik hiyerarşi dengesi',
          'Node.js API katmanı (/api/health, /api/contact) ve Vite HMR geliştirme ortamı'
        ],
        tags: ['Node.js', 'Tailwind CSS', 'Vite', 'Katmanlı Mimari', 'UI/UX', 'Canvas 2D'],
        link: '#about',
        linkLabel: 'Mimariyi İncele'
      },
      {
        id: 'upcoming-projects',
        numeral: 'III',
        title: 'Gelecek Mühendislik Projeleri',
        category: 'upcoming',
        categoryLabel: 'Ar-Ge · Bilgisayar Mühendisliği',
        badge: 'Geliştirme Aşamasında',
        featured: false,
        isUpcoming: true,
        summary:
          'Bilgisayar mühendisliği eğitimim ve topluluk çalışmalarım süresince geliştireceğim yeni yazılım, algoritma ve açık kaynak projeleri burada yer alacak.',
        description:
          'Şimdilik burada görülecek daha fazla bir şey yok, ama gelecekte niceleri eklenecek. Yeni web uygulamaları, sistem araçları ve açık kaynak katkıları için hazırlıklar devam ediyor. Mutlu yarınlara!',
        achievements: [
          'Full-stack web uygulamaları ve açık kaynak araçlar',
          'Algoritma, veri yapıları ve gömülü sistem prototipleri'
        ],
        tags: ['Yakında', 'Açık Kaynak', 'Bilgisayar Mühendisliği'],
        link: 'https://github.com/Simurg330',
        linkLabel: 'GitHub Profilini Takip Et'
      }
    ]
  },

  writing: {
    numeral: 'III',
    title: 'Yazılar & Düşünceler',
    subtitle: 'Teknoloji, yazılım yolculuğum ve öğrendiklerim üzerine Medium notlarım.',
    profileUrl: 'https://medium.com/@iremnaytar5115',
    handle: '@iremnaytar5115',
    featuredCard: {
      badge: 'Medium Yayınlarım',
      title: 'Simurg’un Kaleminden Teknoloji & Gelişim Notları',
      description:
        'Bilgisayar mühendisliği serüvenimde karşılaştığım kavramları, yazılım dünyasına dair gözlemlerimi ve öğrenme sürecimi Medium profilimde paylaşıyorum.',
      topics: ['Yazılım Geliştirme', 'Bilgisayar Mühendisliği', 'Teknoloji Notları', 'Kişisel Gelişim'],
      ctaLabel: 'Medium Profilimde Yazıları Oku'
    }
  },

  journey: {
    numeral: 'IV',
    title: 'Deneyim & Eğitim',
    subtitle: 'Akademik temel ve teknoloji topluluklarındaki aktif sorumluluklarım.',
    experience: [
      {
        id: 'hsd-core-team',
        role: 'Teknik Etkinlik Komite Üyesi',
        organization: 'Huawei Student Developers (HSD)',
        period: '2026 – Günümüz',
        badge: 'Core Team Member',
        description:
          'Geliştirici ekosistemine yönelik teknik etkinliklerin, atölyelerin ve seminerlerin kurgulanması, konuşmacı ve içerik koordinasyonunun sağlanması süreçlerinde aktif Core Team üyesi olarak görev alıyorum.',
        skills: ['Etkinlik Yönetimi', 'Teknik Topluluk', 'Takım Çalışması', 'Liderlik']
      }
    ],
    education: [
      {
        id: 'selcuk-ce',
        degree: 'Bilgisayar Mühendisliği (Lisans)',
        institution: 'Selçuk Üniversitesi',
        period: '2026 – Günümüz',
        badge: 'Mühendislik Fakültesi',
        description:
          'Algoritma ve programlama, bilgisayar bilimleri, yazılım tasarımı ve donanım temelleri üzerine kapsamlı mühendislik eğitimi.',
        skills: ['Algoritmalar', 'Yazılım Mühendisliği', 'Bilgisayar Mimarisi', 'Problem Çözme']
      }
    ]
  },

  contact: {
    numeral: 'V',
    title: 'İletişim',
    subtitle: 'Birlikte üretmek, projeler üzerine konuşmak veya tanışmak için bana ulaşabilirsiniz.',
    email: 'iremnaytar5115@gmail.com',
    availability: 'Projeler, topluluk işbirlikleri ve staj/öğrenci programları için iletişime açık.',
    channels: [
      {
        id: 'email',
        label: 'E-posta',
        value: 'iremnaytar5115@gmail.com',
        href: 'mailto:iremnaytar5115@gmail.com',
        actionLabel: 'E-posta Gönder',
        icon: 'mail'
      },
      {
        id: 'github',
        label: 'GitHub',
        value: 'github.com/Simurg330',
        href: 'https://github.com/Simurg330',
        actionLabel: 'Repoları Gör',
        icon: 'github'
      },
      {
        id: 'linkedin',
        label: 'LinkedIn',
        value: 'İrem Naz Aytar',
        href: 'https://www.linkedin.com/in/irem-naz-aytar-099982439',
        actionLabel: 'Bağlantı Kur',
        icon: 'linkedin'
      },
      {
        id: 'medium',
        label: 'Medium',
        value: '@iremnaytar5115',
        href: 'https://medium.com/@iremnaytar5115',
        actionLabel: 'Yazıları Oku',
        icon: 'book'
      }
    ]
  }
};
