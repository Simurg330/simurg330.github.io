/**
 * @layer Data Layer (Veri Katmanı)
 * Portfolyo içeriğini sunum katmanından bağımsız, yapılandırılmış bir veri modeli olarak sunar.
 */
export const PORTFOLIO_DATA = {
  hero: {
    badge: 'Selçuk Üniversitesi · Bilgisayar Mühendisliği | HSD Selçuk Core Team Member',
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
    avatar: './profil.jpg',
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
      { value: '06+', label: 'Yetkinlik & Odak', detail: 'Mühendislik & İletişim' },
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
        tag: 'Analitik Düşünce'
      },
      {
        id: 'leadership',
        name: 'Liderlik & Organizasyon',
        category: 'core',
        tag: 'HSD Core Team'
      },
      {
        id: 'creative-thinking',
        name: 'Yaratıcı Düşünme',
        category: 'core',
        tag: 'UI / UX & Konsept'
      },
      {
        id: 'teamwork',
        name: 'Takım Çalışması',
        category: 'core',
        tag: 'Uluslararası İşbirliği'
      },
      {
        id: 'arduino-hardware',
        name: 'Arduino & Donanım Temelleri',
        category: 'tech',
        tag: 'Gömülü Sistem Merakı'
      },
      {
        id: 'technical-writing',
        name: 'Teknik Yazarlık & İletişim',
        category: 'tech',
        tag: 'Medium & İngilizce'
      }
    ]
  },

  projects: {
    numeral: 'III',
    title: 'Projeler',
    subtitle: 'Seçilmiş çalışmalar ve ödüllü topluluk projeleri.',
    categories: [],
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
        id: 'upcoming-placeholder',
        numeral: 'II',
        isPlaceholder: true,
        title: 'Gelecek Projeler',
        summary:
          'Şimdilik burada görülecek daha fazla bir şey yok, ama gelecekte niceleri eklenecek. Mutlu yarınlara!'
      }
    ]
  },

  writing: {
    numeral: 'IV',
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
    numeral: 'V',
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
    numeral: 'VI',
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
