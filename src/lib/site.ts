export type PagePath =
  | "/"
  | "/moto-kurye"
  | "/acil-kurye"
  | "/kurumsal-kurye"
  | "/hizmet-bolgeleri"
  | "/iletisim";

export type FaqItem = {
  question: string;
  answer: string;
};

export type NavItem = {
  href: PagePath;
  label: string;
  description: string;
};

export type StatItem = {
  label: string;
  value: string;
};

export type ReviewItem = {
  name: string;
  role: string;
  quote: string;
  rating: number;
};

export type HighlightItem = {
  title: string;
  description: string;
};

export type ServiceLandingContent = {
  href: Exclude<PagePath, "/" | "/hizmet-bolgeleri" | "/iletisim">;
  navLabel: string;
  breadcrumbLabel: string;
  keyword: string;
  seoTitle: string;
  seoDescription: string;
  eyebrow: string;
  h1: string;
  description: string;
  summary: string;
  highlights: HighlightItem[];
  useCases: string[];
  faq: FaqItem[];
  ctaTitle: string;
  ctaDescription: string;
};

export const SITE = {
  baseUrl: "https://avcivipkurye.com",
  name: "Avcıvip Kurye",
  legalName: "Avcıvip Kurye",
  defaultTitle: "Avcıvip Kurye | İstanbul içi hızlı kurye hizmeti",
  description:
    "İstanbul içi hızlı ve güvenilir motorlu kurye hizmeti. 7/24 teslimat, acil kurye ve kurumsal dağıtım desteği.",
  phoneDigits: "905309223424",
  phoneDisplay: "0530 922 34 24",
  telLink: "tel:+905309223424",
  whatsappLink: "https://wa.me/905309223424",
  ogImage: "/lovable-uploads/bd02356a-ac37-42ec-a100-abf8ceef8f33.png",
  serviceAreaLabel: "İstanbul'un 39 ilçesi",
  serviceAreaShort: "39 ilçe servis alanı",
  locationLabel: "İstanbul, Türkiye",
  hoursLabel: "7 gün 24 saat",
  openingHours: "Mo-Su 00:00-23:59",
  analyticsEvents: {
    phone: "click_phone",
    whatsapp: "click_whatsapp",
  },
} as const;

export const primaryNav: NavItem[] = [
  { href: "/", label: "Anasayfa", description: "İstanbul kurye hizmeti genel bakış" },
  { href: "/moto-kurye", label: "Moto Kurye", description: "Şehir içi hızlı moto kurye teslimatları" },
  { href: "/acil-kurye", label: "Acil Kurye", description: "Zaman kritik gönderiler için ekspres teslimat" },
  { href: "/kurumsal-kurye", label: "Kurumsal Kurye", description: "Şirketler için düzenli dağıtım ve operasyon desteği" },
  { href: "/hizmet-bolgeleri", label: "Hizmet Bölgeleri", description: "İstanbul ilçe kapsama ve operasyon yoğunluğu" },
  { href: "/iletisim", label: "İletişim", description: "Telefon, WhatsApp ve çalışma modeli" },
];

export const pagePaths: PagePath[] = primaryNav.map((item) => item.href);

export const serviceStats: StatItem[] = [
  { value: "39", label: "İLÇE KAPSAMA" },
  { value: "148+", label: "AKTİF KURYE" },
  { value: "24/7", label: "KESİNTİSİZ OPERASYON" },
  { value: "7+", label: "YIL TECRÜBE" },
];

export const trustPoints = [
  "Motorlu kurye, evrak, numune ve paket taşımada aynı gün teslimat",
  "WhatsApp üzerinden hızlı sipariş ve canlı operasyon takibi",
  "Kurumsal firmalar için düzenli rota, çoklu teslimat ve toplu dağıtım desteği",
];

export const processSteps = [
  {
    title: "Siparişi alın",
    description: "Telefon veya WhatsApp üzerinden teslimat detaylarını paylaşın, ekibimiz en yakın kuryeyi atar.",
  },
  {
    title: "Kurye yönlendirilsin",
    description: "Operasyon ekibi alım ve teslimat noktalarını doğrular, uygun rotayı hemen planlar.",
  },
  {
    title: "Gönderi taşınsın",
    description: "Paket, evrak veya numune en kısa rota ve doğru taşıma prosedürü ile teslimata çıkar.",
  },
  {
    title: "Teslimat tamamlanır",
    description: "Teslim bilgisi paylaşılır, ihtiyaç varsa tekrar sipariş için aynı hat üzerinden devam edilir.",
  },
];

export const reviews: ReviewItem[] = [
  {
    name: "Ahmet Y.",
    role: "E-ticaret Sahibi",
    quote: "Gün içi siparişlerde hızlı dönüş ve güvenilir teslimat bizim için kritik. Avcıvip bu konuda istikrarlı çalışıyor.",
    rating: 5,
  },
  {
    name: "Elif K.",
    role: "Eczane Müdürü",
    quote: "İlaç gönderilerinde hız kadar dikkat de önemli. Operasyon ekibi bu dengeyi iyi kuruyor.",
    rating: 5,
  },
  {
    name: "Murat D.",
    role: "Restoran İşletmecisi",
    quote: "Gece saatlerinde bile ulaşabiliyor olmak büyük avantaj. Acil gönderilerde hızlı aksiyon alıyorlar.",
    rating: 5,
  },
  {
    name: "Fatma S.",
    role: "Avukat",
    quote: "Evrak teslimlerinde zamanlama ve güven önemli. Düzenli iletişim ve hızlı teslimat memnuniyet yaratıyor.",
    rating: 5,
  },
];

export const homeFaqs: FaqItem[] = [
  {
    question: "İstanbul içinde hangi bölgelere teslimat yapıyorsunuz?",
    answer:
      "Avcıvip Kurye, İstanbul'un Avrupa ve Anadolu yakasındaki 39 ilçeye hizmet verir. Siparişin niteliğine göre aynı gün, ekspres veya planlı teslimat modeli uygulanır.",
  },
  {
    question: "Moto kurye teslimatı ne kadar sürer?",
    answer:
      "Standart şehir içi moto kurye teslimatları trafik, mesafe ve teslimat yoğunluğuna bağlı olarak çoğunlukla 1 ila 3 saat arasında tamamlanır. Acil gönderilerde daha kısa SLA planlanır.",
  },
  {
    question: "Acil kurye hizmetiniz nasıl çalışıyor?",
    answer:
      "Acil kurye taleplerinde sipariş öncelikli işlenir, en yakın uygun kurye atanır ve teslimat tek gönderi odağında planlanır. Böylece evrak, numune ve kritik paketler daha hızlı ulaştırılır.",
  },
  {
    question: "Kurumsal gönderiler için düzenli çalışma yapıyor musunuz?",
    answer:
      "Evet. Günlük dağıtım, çoklu teslimat, departman evrak akışı, mağaza arası transfer ve planlı toplu gönderiler için kurumsal operasyon modeli sunuyoruz.",
  },
  {
    question: "Gönderimi nasıl takip edebilirim?",
    answer:
      "Sipariş sonrası WhatsApp hattı üzerinden operasyon durumu paylaşılır. Alım, rota ve teslim aşamalarında hızlı durum bilgisi talep edebilirsiniz.",
  },
  {
    question: "Hafta sonu ve gece saatlerinde hizmet veriyor musunuz?",
    answer:
      "Evet. Avcıvip Kurye haftanın 7 günü, günün 24 saati İstanbul içi teslimat taleplerini karşılayacak operasyon yapısına sahiptir.",
  },
];

export const servicePages: ServiceLandingContent[] = [
  {
    href: "/moto-kurye",
    navLabel: "Moto Kurye",
    breadcrumbLabel: "Moto Kurye",
    keyword: "istanbul moto kurye",
    seoTitle: "İstanbul Moto Kurye | Aynı gün hızlı teslimat | Avcıvip Kurye",
    seoDescription:
      "İstanbul moto kurye hizmeti ile evrak, paket ve numune gönderilerinizi aynı gün teslim edin. 39 ilçede hızlı alım, rota planlama ve güvenli teslimat desteği.",
    eyebrow: "İstanbul Moto Kurye",
    h1: "İstanbul moto kurye hizmeti ile aynı gün hızlı teslimat",
    description:
      "Evrak, küçük paket, numune ve mağaza transferleri için İstanbul içinde hız odaklı moto kurye operasyonu kuruyoruz.",
    summary: "Şehir içi paket, evrak ve numune teslimatlarında hızlı moto kurye çözümü.",
    highlights: [
      {
        title: "Şehir içi hız",
        description: "İstanbul içinde aynı gün alım ve teslimat planı ile operasyonu geciktirmeden ilerletin.",
      },
      {
        title: "Canlı operasyon iletişimi",
        description: "Sipariş, alım ve teslim durumunu tek WhatsApp hattı üzerinden kolayca takip edin.",
      },
      {
        title: "Düzenli kurye partneri",
        description: "E-ticaret, mağaza ve ofis operasyonları için tekrar eden gönderilerde sabit bir çalışma düzeni oluşturun.",
      },
    ],
    useCases: [
      "Ofisler arası evrak ve sözleşme teslimatları",
      "E-ticaret siparişlerinin aynı gün şehir içi ulaştırılması",
      "Mağaza arası stok ve küçük paket transferleri",
      "Sağlık, laboratuvar ve numune taşıma operasyonları",
    ],
    faq: [
      {
        question: "Moto kurye ile hangi gönderileri taşıyabiliyorsunuz?",
        answer:
          "Evrak, küçük paket, numune, mağaza transferleri ve günlük operasyon akışına uygun hafif gönderiler taşınabilir. Gönderi ölçüsü ve hassasiyeti sipariş anında netleştirilir.",
      },
      {
        question: "Moto kurye hizmeti için minimum sipariş şartı var mı?",
        answer:
          "Hayır. Tek seferlik şehir içi gönderiler için de düzenli operasyonlar için de hizmet verebiliyoruz.",
      },
      {
        question: "Moto kurye hizmeti hangi ilçelerde aktif?",
        answer:
          "Avcıvip Kurye İstanbul'un tüm ilçelerinde hizmet verir. Yoğun bölgelerde daha hızlı kurye yönlendirme planı oluşturulabilir.",
      },
    ],
    ctaTitle: "Moto kurye siparişi alın",
    ctaDescription: "İstanbul içi hızlı teslimat için telefonu arayın veya WhatsApp üzerinden rota bilgilerini paylaşın.",
  },
  {
    href: "/acil-kurye",
    navLabel: "Acil Kurye",
    breadcrumbLabel: "Acil Kurye",
    keyword: "istanbul acil kurye",
    seoTitle: "İstanbul Acil Kurye | Ekspres teslimat hizmeti | Avcıvip Kurye",
    seoDescription:
      "İstanbul acil kurye hizmeti ile zaman kritik evrak ve paketlerinizi öncelikli rota ile teslim edin. 7/24 ekspres operasyon ve hızlı kurye yönlendirmesi.",
    eyebrow: "İstanbul Acil Kurye",
    h1: "İstanbul acil kurye ile zaman kritik gönderileri ekspres ulaştırın",
    description:
      "Dakikaların önemli olduğu evrak, ihale dosyası, numune ve kritik paket gönderileri için öncelikli teslimat modeli sunuyoruz.",
    summary: "Zaman kritik gönderiler için öncelikli rota ve ekspres teslimat.",
    highlights: [
      {
        title: "Öncelikli kurye ataması",
        description: "Acil siparişler operasyon akışında öne alınır ve en yakın uygun kurye ile eşleştirilir.",
      },
      {
        title: "Tek gönderi odaklı rota",
        description: "Teslimat, mümkün olan en hızlı rotaya göre planlanır ve ara durak sayısı azaltılır.",
      },
      {
        title: "7/24 talep yönetimi",
        description: "Gece, hafta sonu ve resmi tatillerde de acil teslimat taleplerine cevap verilir.",
      },
    ],
    useCases: [
      "İhale, sözleşme ve imza süreci evrakları",
      "Sağlık sektöründe kritik numune ve belge transferleri",
      "Üretim veya mağaza operasyonunu durduran acil parça gönderileri",
      "Kapanış saati öncesi tamamlanması gereken finansal ve kurumsal teslimatlar",
    ],
    faq: [
      {
        question: "Acil kurye ile standart kurye arasındaki fark nedir?",
        answer:
          "Acil kurye siparişleri önceliklendirilir, rota tek gönderi odağında planlanır ve teslimat daha hızlı tamamlanacak şekilde operasyon ekibi tarafından yönetilir.",
      },
      {
        question: "Acil kurye gece de çalışır mı?",
        answer:
          "Evet. Operasyon yapımız 7 gün 24 saat hizmet verdiği için gece ve hafta sonu gönderileri için de acil kurye talebi alınabilir.",
      },
      {
        question: "Acil teslimat için önceden hesap açmak gerekiyor mu?",
        answer:
          "Hayır. Tek seferlik acil gönderiler için de hızlı şekilde sipariş oluşturabilirsiniz. Kurumsal müşteriler için ayrıca sürekli çalışma modeli kurulabilir.",
      },
    ],
    ctaTitle: "Acil kurye isteyin",
    ctaDescription: "Zaman kritik gönderiler için telefonu arayın ya da WhatsApp hattına alım ve teslimat bilgisini bırakın.",
  },
  {
    href: "/kurumsal-kurye",
    navLabel: "Kurumsal Kurye",
    breadcrumbLabel: "Kurumsal Kurye",
    keyword: "kurumsal kurye istanbul",
    seoTitle: "Kurumsal Kurye İstanbul | Düzenli şirket dağıtımı | Avcıvip Kurye",
    seoDescription:
      "Kurumsal kurye İstanbul hizmeti ile günlük evrak, mağaza transferi ve çoklu teslimat operasyonlarını düzenli yönetin. Şirketler için planlı kurye desteği.",
    eyebrow: "Kurumsal Kurye İstanbul",
    h1: "Kurumsal kurye İstanbul operasyonları için düzenli teslimat partneri",
    description:
      "Şirketlerin günlük evrak, çoklu teslimat ve departman arası gönderi akışını düzenli rota ve operasyon planı ile yönetiyoruz.",
    summary: "Şirketler için planlı, tekrar eden ve çoklu teslimat odaklı kurye operasyonu.",
    highlights: [
      {
        title: "Planlı dağıtım modeli",
        description: "Günlük veya haftalık tekrar eden teslimatları tek bir operasyon akışı içinde düzenleyin.",
      },
      {
        title: "Çoklu teslimat desteği",
        description: "Aynı gün içinde birden fazla adrese giden paket ve evrakları rota bazlı verimli şekilde yönetin.",
      },
      {
        title: "Operasyon görünürlüğü",
        description: "Sürekli çalışan ekipler için hızlı iletişim, kurye ataması ve teslim teyidi aynı hatta toplanır.",
      },
    ],
    useCases: [
      "Departmanlar arası evrak ve belge akışı",
      "Mağaza, depo ve merkez ofis arası günlük transferler",
      "Muhasebe, finans ve hukuk ekiplerinin düzenli teslimat ihtiyaçları",
      "Saha ekibi, bayi veya şube dağıtımlarında planlı kurye operasyonu",
    ],
    faq: [
      {
        question: "Kurumsal kurye için düzenli çalışma modeli oluşturabiliyor musunuz?",
        answer:
          "Evet. Günlük, haftalık veya belirli saat aralıklarında tekrar eden teslimatlar için operasyon planı ve iletişim akışı oluşturabiliyoruz.",
      },
      {
        question: "Çoklu teslimatlarda nasıl çalışıyorsunuz?",
        answer:
          "Teslimat noktaları, öncelik ve zaman aralığı bilgilerine göre rota planlanır. Böylece aynı operasyonda birden fazla adrese verimli dağıtım yapılır.",
      },
      {
        question: "Kurumsal müşteriler için tek iletişim kanalı var mı?",
        answer:
          "Evet. Düzenli çalışan ekipler için telefon ve WhatsApp hattı üzerinden hızlı sipariş, teyit ve durum paylaşımı aynı noktadan yürütülür.",
      },
    ],
    ctaTitle: "Kurumsal operasyon planlayın",
    ctaDescription: "Düzenli teslimat, çoklu rota ve şirket içi dağıtım ihtiyaçlarınız için ekibimizle hemen bağlantı kurun.",
  },
];

export const servicePageMap = Object.fromEntries(servicePages.map((page) => [page.href, page])) as Record<
  ServiceLandingContent["href"],
  ServiceLandingContent
>;

export const coverageHighlights: HighlightItem[] = [
  {
    title: "39 ilçe operasyonu",
    description: "Avrupa ve Anadolu yakasındaki tüm ilçelerde sipariş kabul ediyor, yoğunluk ve mesafeye göre rota planlıyoruz.",
  },
  {
    title: "Bölge bazlı yoğunluk yönetimi",
    description: "İş merkezleri, sağlık bölgeleri ve mağaza akslarında daha hızlı kurye yönlendirmek için operasyon yoğunluğu takip ediliyor.",
  },
  {
    title: "Aynı gün teslimat odağı",
    description: "İstanbul içinde hizmet alanı planı aynı gün alım ve teslimat beklentisine uygun kurgulanıyor.",
  },
];

export const districtGroups = {
  avrupa: [
    "Arnavutköy",
    "Avcılar",
    "Bağcılar",
    "Bahçelievler",
    "Bakırköy",
    "Başakşehir",
    "Bayrampaşa",
    "Beşiktaş",
    "Beylikdüzü",
    "Beyoğlu",
    "Büyükçekmece",
    "Çatalca",
    "Esenler",
    "Esenyurt",
    "Eyüpsultan",
    "Fatih",
    "Gaziosmanpaşa",
    "Güngören",
    "Kağıthane",
    "Küçükçekmece",
    "Sarıyer",
    "Silivri",
    "Sultangazi",
    "Şişli",
    "Zeytinburnu",
  ],
  anadolu: [
    "Adalar",
    "Ataşehir",
    "Beykoz",
    "Çekmeköy",
    "Kadıköy",
    "Kartal",
    "Maltepe",
    "Pendik",
    "Sancaktepe",
    "Sultanbeyli",
    "Şile",
    "Tuzla",
    "Ümraniye",
    "Üsküdar",
  ],
} as const;

export const coverageFaqs: FaqItem[] = [
  {
    question: "Hizmet bölgeleri sayfasındaki tüm ilçelere aktif kurye çıkıyor mu?",
    answer:
      "Evet. Avcıvip Kurye İstanbul'un 39 ilçesine hizmet verir. Teslimat süresi, yoğunluk ve mesafeye göre sipariş anında netleştirilir.",
  },
  {
    question: "Avrupa ve Anadolu yakası arasında teslimat alıyor musunuz?",
    answer:
      "Evet. Yaka geçişli siparişler için de kurye yönlendiriyoruz. Trafik, köprü ve teslim zamanına göre en uygun rota planlanır.",
  },
  {
    question: "İlçe bazlı sabit teslim süresi veriyor musunuz?",
    answer:
      "Sabit tek süre yerine mesafe, trafik ve öncelik seviyesine göre teslimat tahmini sunuyoruz. Bu sayede daha gerçekçi bir operasyon planı kurabiliyoruz.",
  },
];

export const contactHighlights: HighlightItem[] = [
  {
    title: "Tek hat üzerinden sipariş",
    description: "Telefon ve WhatsApp hattı aynı operasyon ekibine bağlıdır. Sipariş, teyit ve durum takibi tek noktadan ilerler.",
  },
  {
    title: "Servis alanı işletmesi",
    description: "Avcıvip Kurye, İstanbul içi operasyon yapan bir servis alanı kurye işletmesidir; müşteri karşılama odaklı bir mağaza modeli üzerinden çalışmaz.",
  },
  {
    title: "7/24 operasyon",
    description: "Günlük teslimat akışı, gece siparişleri ve hafta sonu gönderileri için kesintisiz hizmet sunulur.",
  },
];

export const contactFaqs: FaqItem[] = [
  {
    question: "Sipariş verirken hangi bilgileri paylaşmalıyım?",
    answer:
      "Alım noktası, teslimat adresi, gönderi türü, aciliyet seviyesi ve iletişim telefonu siparişin hızlı açılması için yeterlidir.",
  },
  {
    question: "Yalnızca WhatsApp ile sipariş verebilir miyim?",
    answer:
      "Evet. WhatsApp üzerinden sipariş verebilir, görsel veya konum paylaşabilir ve operasyon ekibiyle hızlıca iletişim kurabilirsiniz.",
  },
  {
    question: "Kurumsal çalışma için ayrıca görüşme yapabiliyor musunuz?",
    answer:
      "Evet. Düzenli teslimat ihtiyacı olan ekipler için telefon ve WhatsApp üzerinden operasyon yapısı, teslim tipi ve çalışma sıklığı birlikte planlanabilir.",
  },
];
