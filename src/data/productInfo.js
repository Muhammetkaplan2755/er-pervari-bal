/* Ürün sayfası içeriği: fotoğraflar, uzun açıklama, bilgi satırları.
   images: public/images içindeki fotoğraf adları (ilk fotoğraf ana görsel olur).
   feedPhoto: true ise ilk fotoğraf ürünün kendisini gösteriyor demektir; Google ve Meta
   kataloglarına yalnızca bunlar gönderilir. Dükkan/raf fotoğrafı ürün görseli sayılmaz.
   Yeni ürün fotoğrafı ekleyince: public/images/AD.jpg → WebP üret → src/components/photo.js'e ekle.
   (TEYİT) Menşei ve ambalaj bilgilerini dükkanın gerçek bilgisiyle kontrol edin. */

const KEEP_HONEY = {
  tr: 'Oda sıcaklığında, ağzı kapalı, güneş almayan yerde. Buzdolabına koymayın.',
  en: 'Room temperature, lid closed, out of the sun. Do not refrigerate.',
  ar: 'في درجة حرارة الغرفة، مغلقًا، بعيدًا عن الشمس. لا تضعه في الثلاجة.',
}
const GLASS = { tr: 'Cam kavanoz', en: 'Glass jar', ar: 'برطمان زجاجي' }
const PERVARI = { tr: 'Pervari, Siirt', en: 'Pervari, Siirt', ar: 'بيرواري، سيرت' }

/* Alerjen bilgisi (Türk Gıda Kodeksi Etiketleme Yönetmeliği, uzaktan satışta satın almadan önce
   gösterilmeli). Yalnızca ürünün kendi içeriğinden çıkan, kesin bilgiler yazıldı.
   (TEYİT) Çapraz bulaşma uyarısı ancak üretim ortamı biliniyorsa eklenmeli. */
const SESAME = { tr: 'Susam içerir.', en: 'Contains sesame.', ar: 'يحتوي على السمسم.' }
const PISTACHIO = { tr: 'Sert kabuklu meyve içerir (fıstık).', en: 'Contains tree nuts (pistachio).', ar: 'يحتوي على مكسرات (فستق حلبي).' }
const POLLEN = { tr: 'Arı ürünlerine alerjisi olanlar tüketmeden önce hekime danışmalıdır.', en: 'People allergic to bee products should consult a doctor first.', ar: 'على من لديه حساسية من منتجات النحل استشارة الطبيب أولًا.' }

export const productInfo = {
  suzme: {
    images: ['urun/suzme-1', 'urun/suzme-2', 'urun/suzme-3', 'urun/suzme-4', 'urun/suzme-5'],
    feedPhoto: true,
    desc: {
      tr: 'Pervari yaylasının çiçek balı, peteğinden süzülüp cam kavanoza dolduruluyor. Akışkan ve berrak; çaya, yoğurda, kahvaltıya. Zamanla şekerlenmesi doğaldır, ılık suda yeniden akışkanlaşır.',
      en: 'Blossom honey from the Pervari highlands, strained from the comb into glass jars. Runny and clear: for tea, yoghurt and breakfast. It may crystallise over time, which is natural; warm water makes it runny again.',
      ar: 'عسل أزهار من مرتفعات بيرواري، يُصفّى من الشمع ويُعبّأ في برطمانات زجاجية. سائل وصافٍ: للشاي واللبن والفطور. قد يتبلور مع الوقت وهذا طبيعي، ويعود سائلًا في الماء الدافئ.',
    },
    facts: [['origin', PERVARI], ['pack', GLASS], ['keep', KEEP_HONEY]],
  },
  karakovan: {
    images: ['urun/karakovan-1', 'urun/karakovan-2', 'urun/karakovan-3', 'urun/karakovan-4', 'urun/karakovan-5', 'urun/karakovan-6'],
    feedPhoto: true,
    desc: {
      tr: 'Hazır temel petek kullanılmadan, arının kendi ördüğü mumla oluşan doğal petek. Kalın ve düzensiz kesitli; balıyla birlikte mumu da çiğnenerek yenir. Hasat genellikle yılda bir kez yapılır.',
      en: 'Natural comb built entirely by the bees, without a foundation sheet. Thick and irregular in cross-section; you chew the wax together with the honey. Usually harvested once a year.',
      ar: 'شمع طبيعي يبنيه النحل بالكامل دون أساس جاهز. سميك وغير منتظم المقطع؛ يُمضغ الشمع مع العسل. يُقطف عادة مرة في السنة.',
    },
    facts: [['origin', PERVARI], ['pack', { tr: 'Kesilip kapalı kutuda', en: 'Cut and packed in a sealed box', ar: 'مقطّع في علبة مغلقة' }], ['keep', KEEP_HONEY]],
  },
  cerceve: {
    images: ['urun/cerceve-1', 'urun/cerceve-2', 'urun/cerceve-3', 'urun/cerceve-4', 'urun/cerceve-5', 'urun/cerceve-6'],
    feedPhoto: true,
    desc: {
      tr: 'Tenekede petek bal; kesilmiş parça ya da tam olarak. [TEYİT: ağırlık ve petek türü]',
      en: 'Comb honey in a tin; as cut pieces or whole. [TEYİT]',
      ar: 'عسل بالشمع في علبة معدنية؛ قطع أو كامل.',
    },
    facts: [['origin', PERVARI], ['pack', { tr: 'Teneke', en: 'Tin', ar: 'علبة معدنية' }], ['keep', KEEP_HONEY]],
  },
  polen: {
    images: ['urun/polen-1', 'urun/polen-2', 'urun/polen-3', 'urun/polen-4', 'urun/polen-5', 'urun/polen-6'],
    feedPhoto: true,
    desc: {
      tr: 'Kurutulmuş arı poleni. Yoğurda, kahvaltılık gevreğe ya da bir kaşık balın üstüne serpilir.',
      en: 'Dried bee pollen. Sprinkle over yoghurt, cereal or a spoonful of honey.',
      ar: 'حبوب لقاح مجففة. تُرشّ على اللبن أو حبوب الفطور أو ملعقة عسل.',
    },
    facts: [['pack', GLASS], ['keep', { tr: 'Serin ve kuru yerde, ağzı kapalı.', en: 'Cool, dry place, lid closed.', ar: 'في مكان بارد وجاف، مغلقًا.' }], ['allergen', POLLEN]],
  },
  tahin: {
    images: ['urun/tahin-1', 'urun/tahin-2', 'urun/tahin-3', 'urun/tahin-4'],
    feedPhoto: true,
    desc: {
      tr: 'Susamdan çekilmiş tahin. Pekmez ya da balla karıştırıp kahvaltıda ekmekle.',
      en: 'Sesame tahini. Mix with grape molasses or honey and eat with bread at breakfast.',
      ar: 'طحينة السمسم. تُخلط مع الدبس أو العسل وتؤكل مع الخبز في الفطور.',
    },
    facts: [['pack', GLASS], ['keep', { tr: 'Oda sıcaklığında; yağ ayrışırsa karıştırın.', en: 'Room temperature; stir if the oil separates.', ar: 'في درجة حرارة الغرفة؛ حرّكها إذا انفصل الزيت.' }], ['allergen', SESAME]],
  },
  pekmez: {
    images: ['urun/pekmez-1', 'urun/pekmez-2'],
    feedPhoto: true,
    desc: {
      tr: 'Üzüm pekmezi. Tahinle karıştırıp ya da tek başına, kış kahvaltılarının klasiği.',
      en: 'Grape molasses. On its own or mixed with tahini, a winter breakfast classic.',
      ar: 'دبس العنب. وحده أو مخلوطًا بالطحينة، كلاسيكية فطور الشتاء.',
    },
    facts: [['keep', { tr: 'Oda sıcaklığında, ağzı kapalı.', en: 'Room temperature, lid closed.', ar: 'في درجة حرارة الغرفة، مغلقًا.' }]],
  },
  fistik: {
    images: ['urun/fistik-1', 'urun/fistik-2', 'urun/fistik-3', 'urun/fistik-4'],
    feedPhoto: true,
    desc: {
      tr: 'Siirt fıstığı, kabuklu ve kavrulmuş. Çerez olarak ya da dövülüp tatlıya, içeceğe.',
      en: 'Siirt pistachios, in shell and roasted. As a snack, or crushed into desserts and drinks.',
      ar: 'فستق سيرت، بقشره ومحمّص. كتسالي أو مدقوقًا في الحلويات والمشروبات.',
    },
    facts: [['origin', { tr: 'Siirt', en: 'Siirt', ar: 'سيرت' }], ['keep', { tr: 'Serin ve kuru yerde, ağzı kapalı.', en: 'Cool, dry place, sealed.', ar: 'في مكان بارد وجاف، مغلقًا.' }], ['allergen', PISTACHIO]],
  },
  'sepet-karakovan-suzme': {
    images: ['urun/sepet-karakovan-suzme-1', 'urun/sepet-karakovan-suzme-2'],
    feedPhoto: true,
    desc: {
      tr: 'Sepet karakovandan süzülmüş bal, Er Pervari etiketli cam kavanozda. [TEYİT: gramaj ve açıklama]',
      en: 'Honey strained from basket karakovan, in an Er Pervari labelled glass jar. [TEYİT]',
      ar: 'عسل مصفّى من كاراكوفان السلة، في برطمان زجاجي يحمل اسم إر بيرواري.',
    },
    facts: [['pack', GLASS], ['keep', KEEP_HONEY]],
  },
  kestane: {
    images: ['urun/kestane-1', 'urun/kestane-2', 'urun/kestane-3', 'urun/kestane-4'],
    feedPhoto: true,
    desc: {
      tr: 'Kestane balı, bezli cam kavanozda. [TEYİT: bölge, gramaj ve açıklama]',
      en: 'Chestnut honey in a cloth-topped glass jar. [TEYİT]',
      ar: 'عسل الكستناء في برطمان زجاجي مغطّى بالقماش.',
    },
    facts: [['pack', GLASS], ['keep', KEEP_HONEY]],
  },
  'ari-sutu': {
    images: ['urun/ari-sutu-1', 'urun/ari-sutu-2', 'urun/ari-sutu-3', 'urun/ari-sutu-4', 'urun/ari-sutu-5'],
    feedPhoto: true,
    desc: {
      tr: 'Arı sütü, küçük cam kavanozda. Saklama ve kullanım bilgisi için dükkâna sorun. [TEYİT]',
      en: 'Royal jelly in a small glass jar. Ask the shop how to store and use it. [TEYİT]',
      ar: 'غذاء ملكات النحل في برطمان زجاجي صغير. اسأل المتجر عن الحفظ والاستخدام.',
    },
    facts: [['pack', GLASS], ['allergen', POLLEN]],
  },
  propolis: {
    images: ['urun/propolis-1', 'urun/propolis-2', 'urun/propolis-3', 'urun/propolis-4'],
    feedPhoto: true,
    desc: {
      tr: 'Küçük cam kavanozda propolis. İçerik ve kullanım bilgisi için dükkâna sorun. [TEYİT]',
      en: 'Propolis in a small glass jar. Ask the shop for contents and use. [TEYİT]',
      ar: 'بروبوليس في برطمان زجاجي صغير. اسأل المتجر عن المحتوى وطريقة الاستخدام.',
    },
    facts: [['pack', GLASS], ['allergen', POLLEN]],
  },
  balmumu: {
    images: ['urun/balmumu-1', 'urun/balmumu-2', 'urun/balmumu-3', 'urun/balmumu-4', 'urun/balmumu-5', 'urun/balmumu-6'],
    feedPhoto: true,
    desc: {
      tr: 'Yuvarlak kalıp balmumu ve petek levhası. [TEYİT: kullanım ve ağırlık bilgisi]',
      en: 'Round beeswax block and comb sheet. [TEYİT]',
      ar: 'قالب شمع عسل مستدير ورقائق شمع.',
    },
    facts: [],
  },
  'dibek-kahvesi': {
    images: ['urun/dibek-kahvesi-1', 'urun/dibek-kahvesi-2', 'urun/dibek-kahvesi-3', 'urun/dibek-kahvesi-4', 'urun/dibek-kahvesi-5'],
    feedPhoto: true,
    desc: {
      tr: 'Cudi Nuh dibek kahvesi, teneke kutuda. [TEYİT: gramaj]',
      en: 'Cudi Nuh dibek coffee in a tin. [TEYİT]',
      ar: 'قهوة الدبك جودي نوح في علبة معدنية.',
    },
    facts: [],
  },
  'menengic-kahvesi': {
    images: ['urun/menengic-kahvesi-1', 'urun/menengic-kahvesi-2', 'urun/menengic-kahvesi-3', 'urun/menengic-kahvesi-4', 'urun/menengic-kahvesi-5', 'urun/menengic-kahvesi-6'],
    feedPhoto: true,
    desc: {
      tr: 'Cudi menengiç kahvesi, paket. [TEYİT: gramaj]',
      en: 'Cudi menengiç (terebinth) coffee, in a pack. [TEYİT]',
      ar: 'قهوة المننجج جودي في كيس.',
    },
    facts: [],
  },
}

/* Google/Meta "availability" values for each stock state. */
export const AVAILABILITY = {
  in: { feed: 'in_stock', schema: 'https://schema.org/InStock' },
  low: { feed: 'in_stock', schema: 'https://schema.org/LimitedAvailability' },
  out: { feed: 'out_of_stock', schema: 'https://schema.org/OutOfStock' },
  preorder: { feed: 'preorder', schema: 'https://schema.org/PreOrder' },
}
