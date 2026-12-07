/* Ürün sayfası içeriği: fotoğraflar, kısa açıklama, bilgi satırları.
   images: public/images içindeki fotoğraf adları (ilk fotoğraf ana görsel olur).
   Fotoğraflar sahibin "balccı" klasöründeki arılık çekimleri (scripts/photos/yeni_fotolar.py).
   feedPhoto: true ise ilk fotoğraf ürünün kendisini gösteriyor demektir; Google ve Meta
   kataloglarına yalnızca bunlar gönderilir.
   Sağlık/şifa, "organik", "%100 doğal" iddiası yazılmaz (Türk Gıda Kodeksi; proje kuralı).
   (TEYİT) Menşei, gramaj ve ambalaj bilgilerini dükkanın gerçek bilgisiyle kontrol edin. */

const KEEP_HONEY = {
  tr: 'Oda sıcaklığında, ağzı kapalı, güneş almayan yerde. Buzdolabına koymayın.',
  en: 'Room temperature, lid closed, out of the sun. Do not refrigerate.',
  ar: 'في درجة حرارة الغرفة، مغلقًا، بعيدًا عن الشمس. لا تضعه في الثلاجة.',
}
const KEEP_DRY = { tr: 'Serin ve kuru yerde, ağzı kapalı.', en: 'Cool, dry place, sealed.', ar: 'في مكان بارد وجاف، مغلقًا.' }
const KEEP_COLD = { tr: 'Buzdolabında, ağzı kapalı.', en: 'In the fridge, lid closed.', ar: 'في الثلاجة، مغلقًا.' }
const GLASS = { tr: 'Cam kavanoz', en: 'Glass jar', ar: 'برطمان زجاجي' }
const PERVARI = { tr: 'Pervari, Siirt', en: 'Pervari, Siirt', ar: 'بيرواري، سيرت' }

/* Alerjen bilgisi (Türk Gıda Kodeksi Etiketleme Yönetmeliği, uzaktan satışta satın almadan önce
   gösterilmeli). Yalnızca ürünün kendi içeriğinden çıkan, kesin bilgiler yazıldı.
   (TEYİT) Çapraz bulaşma uyarısı ancak üretim ortamı biliniyorsa eklenmeli. */
const SESAME = { tr: 'Susam içerir.', en: 'Contains sesame.', ar: 'يحتوي على السمسم.' }
const PISTACHIO = { tr: 'Sert kabuklu meyve içerir (fıstık).', en: 'Contains tree nuts (pistachio).', ar: 'يحتوي على مكسرات (فستق).' }
const WALNUT = { tr: 'Sert kabuklu meyve içerir (ceviz).', en: 'Contains tree nuts (walnut).', ar: 'يحتوي على مكسرات (جوز).' }
const POLLEN = { tr: 'Arı ürünlerine alerjisi olanlar tüketmeden önce hekime danışmalıdır.', en: 'People allergic to bee products should consult a doctor first.', ar: 'على من لديه حساسية من منتجات النحل استشارة الطبيب أولًا.' }

const t3 = (tr, en, ar) => ({ tr, en, ar })
const item = (id, desc, facts, more = 1) => ({
  images: Array.from({ length: more }, (_, i) => `urun/${id}-${i + 1}`),
  feedPhoto: true,
  desc,
  facts,
})
const honey = (origin) => [...(origin ? [['origin', origin]] : []), ['pack', GLASS], ['keep', KEEP_HONEY], ['allergen', POLLEN]]
const comb = (origin) => [...(origin ? [['origin', origin]] : []), ['keep', KEEP_HONEY], ['allergen', POLLEN]]

export const productInfo = {
  cerceve: item('cerceve', t3(
    'Arının ördüğü petek gözlerinde, mumla kapatılmış hâliyle petek bal. Kesilmiş parça hâlinde, kapalı kapta.',
    'Comb honey still sealed in the wax cells the bees built. Cut pieces in a sealed tray.',
    'عسل في خلايا الشمع التي بناها النحل وأغلقها. قطع في علبة مغلقة.'), comb(PERVARI)),
  karakovan: item('karakovan', t3(
    'Hazır temel petek kullanılmadan, arının kendi ördüğü mumla oluşan doğal karakovan peteği. Kalın, düzensiz kesitli; balıyla birlikte mumu da çiğnenir.',
    'Natural karakovan comb built entirely by the bees, without a foundation sheet. Thick and irregular; you chew the wax together with the honey.',
    'شمع كاراكوفان طبيعي يبنيه النحل بالكامل دون أساس جاهز. سميك وغير منتظم؛ يُمضغ الشمع مع العسل.'), comb(PERVARI)),
  'sepet-karakovan': item('sepet-karakovan', t3(
    'Örme sepet biçimindeki geleneksel kovandan alınan petek bal; petek, temel levha olmadan arının kendi mumundan.',
    'Comb honey from a traditional woven-basket hive; the bees build the comb from their own wax, without a foundation sheet.',
    'عسل بالشمع من خلية السلة التقليدية؛ يبني النحل الشمع بنفسه دون أساس.'), comb(), 4),
  'kaya-bali': item('kaya-bali', t3(
    'Petekli kaya balı. Bölge ve hasat bilgisi için bize sorun. [TEYİT]',
    'Rock honey in the comb. Ask us about region and harvest. [TEYİT]',
    'عسل الصخور بالشمع. اسألنا عن المنطقة والقطف.'), comb(), 4),
  'cember-bal': item('cember-bal', t3(
    'Yuvarlak çember içinde örülmüş, bütün hâlinde petek bal. Kesilmeden, olduğu gibi satılır.',
    'A whole comb built inside a round frame, sold uncut as it is.',
    'قرص شمع كامل مبني داخل إطار دائري، يُباع كما هو دون تقطيع.'), comb()),
  'polenli-pergali-bal': item('polenli-pergali-bal', t3(
    'Hücrelerinde bal ile birlikte polen ve perga (arı ekmeği) bulunan petek bal. Renkli gözler polen ve pergadır.',
    'Comb honey with pollen and bee bread (perga) stored in the cells next to the honey. The coloured cells are pollen and perga.',
    'عسل بالشمع تحتوي خلاياه على حبوب اللقاح وخبز النحل إلى جانب العسل.'), comb(), 2),
  suzme: item('suzme', t3(
    'Pervari yaylasının çiçek balı, peteğinden süzülüp Er Pervari etiketli cam kavanoza dolduruluyor. Akışkan ve berrak.',
    'Blossom honey from the Pervari highlands, strained from the comb into an Er Pervari labelled glass jar. Runny and clear.',
    'عسل أزهار من مرتفعات بيرواري، يُصفّى من الشمع في برطمان زجاجي يحمل اسم إر بيرواري.'), honey(PERVARI)),
  'suzme-yayla': item('suzme-yayla', t3(
    'Yayla balı, peteğinden süzülmüş; bezli cam kavanozda. [TEYİT: yöre]',
    'Highland honey strained from the comb, in a cloth-topped glass jar. [TEYİT]',
    'عسل المرتفعات المصفّى في برطمان زجاجي مغطّى بالقماش.'), honey()),
  'sepet-karakovan-suzme': item('sepet-karakovan-suzme', t3(
    'Sepet karakovan peteğinden süzülmüş bal; peteksiz, kaşıkla tüketmek için.',
    'Honey strained from basket karakovan comb, to enjoy by the spoon.',
    'عسل مصفّى من شمع كاراكوفان السلة، يؤكل بالملعقة.'), honey()),
  'kaya-bali-suzme': item('kaya-bali-suzme', t3(
    'Kaya balının süzülmüş hâli, cam kavanozda. [TEYİT: yöre]',
    'Strained rock honey in a glass jar. [TEYİT]',
    'عسل الصخور المصفّى في برطمان زجاجي.'), honey()),
  kestane: item('kestane', t3(
    'Kestane balı: koyu renkli, belirgin kokulu, hafif buruk tatlı. Bezli cam kavanozda.',
    'Chestnut honey: dark, strongly aromatic, slightly bitter. In a cloth-topped glass jar.',
    'عسل الكستناء: داكن، قوي الرائحة، مائل إلى المرارة قليلًا.'), honey()),
  'cam-bali': item('cam-bali', t3(
    'Çam balı: arıların çam ağaçlarındaki tatlı salgıdan ürettiği salgı balı. Çiçek balına göre daha az tatlı, geç şekerlenir.',
    'Pine honey: a honeydew honey made from the sweet secretion on pine trees. Less sweet than blossom honey and slow to crystallise.',
    'عسل الصنوبر: عسل الندوة من إفرازات أشجار الصنوبر. أقل حلاوة ويتبلور ببطء.'), honey()),
  krem: item('krem', t3(
    'Kontrollü kristalleştirilmiş bal: kaşıkla kesilen, ekmeğe sürülünce damlamayan ipeksi kıvam.',
    'Honey crystallised under control into a silky texture you cut with a spoon and spread without dripping.',
    'عسل متبلور بشكل مضبوط بقوام حريري يُقطع بالملعقة ويُدهن دون أن يسيل.'), honey()),
  'ari-sutu': item('ari-sutu', t3(
    'Arı sütü, küçük cam kavanozda. Krem kıvamlı, ekşimsi tatlı bir arı ürünüdür; buzdolabında saklanır.',
    'Royal jelly in a small glass jar: a creamy, sour-tasting bee product kept in the fridge.',
    'غذاء ملكات النحل في برطمان زجاجي صغير، يُحفظ في الثلاجة.'), [['pack', GLASS], ['keep', KEEP_COLD], ['allergen', POLLEN]]),
  'ari-urunleri-karisimi': item('ari-urunleri-karisimi', t3(
    'Arı ürünlerinin bir arada olduğu karışım, cam kavanozda. İçeriği için bize sorun. [TEYİT: içerik ve oranlar]',
    'A blend of bee products in a glass jar. Ask us about the contents. [TEYİT]',
    'خليط من منتجات النحل في برطمان زجاجي. اسألنا عن المكونات.'), [['pack', GLASS], ['keep', KEEP_DRY], ['allergen', POLLEN]], 2),
  propolis: item('propolis', t3(
    'Propolis, küçük cam kavanozda. Arıların bitki reçinelerinden topladığı, keskin kokulu ve yapışkan bir maddedir.',
    'Propolis in a small glass jar: the sharp-smelling, sticky resin bees gather from plants.',
    'بروبوليس في برطمان زجاجي صغير: راتنج يجمعه النحل من النباتات.'), [['pack', GLASS], ['keep', KEEP_DRY], ['allergen', POLLEN]]),
  polen: item('polen', t3(
    'Kurutulmuş arı poleni, cam kavanozda. Yoğurda, kahvaltılık gevreğe ya da bir kaşık balın üstüne serpilir.',
    'Dried bee pollen in a glass jar. Sprinkle over yoghurt, cereal or a spoonful of honey.',
    'حبوب لقاح مجففة في برطمان زجاجي. تُرشّ على اللبن أو العسل.'), [['pack', GLASS], ['keep', KEEP_DRY], ['allergen', POLLEN]]),
  balmumu: item('balmumu', t3(
    'Yuvarlak kalıp bal mumu. Ev yapımı mum, ahşap ve deri bakımı gibi işlerde kullanılır.',
    'A round block of beeswax, for home-made candles and wood or leather care. [TEYİT]',
    'قالب مستدير من شمع العسل، للشموع المنزلية والعناية بالخشب والجلد.'), []),
  'dibek-kahvesi': item('dibek-kahvesi', t3(
    'Dibek kahvesi, teneke kutuda. Taş dibekte dövülerek hazırlanan geleneksel kahve; cezvede pişirilir.',
    'Dibek coffee in a tin: a traditional coffee pounded in a stone mortar, brewed in a cezve. [TEYİT]',
    'قهوة الدبك في علبة معدنية، تُحضّر في الكنكة.'), [['keep', KEEP_DRY]]),
  'kurt-kahvesi': item('kurt-kahvesi', t3(
    'Kürt kahvesi, teneke kutuda. Bölgenin geleneksel kahvelerinden; pişirme önerisi için bize sorun. [TEYİT: içerik]',
    'Kurdish coffee in a tin, a traditional coffee of the region. Ask us how to brew it. [TEYİT]',
    'القهوة الكردية في علبة معدنية. اسألنا عن طريقة التحضير.'), [['keep', KEEP_DRY]]),
  'sivi-menengic': item('sivi-menengic', t3(
    'Sıvı menengiç kahvesi, cam kavanozda macun kıvamında. Sıcak süt ya da suyla karıştırılarak hazırlanır. [TEYİT: kullanım oranı]',
    'Menengiç coffee as a paste in a glass jar, stirred into hot milk or water. [TEYİT]',
    'معجون قهوة المننجج في برطمان زجاجي، يُخلط مع الحليب أو الماء الساخن.'), [['pack', GLASS], ['keep', KEEP_DRY]]),
  'menengic-kahvesi': item('menengic-kahvesi', t3(
    'Taze çekilmiş, iri öğütülmüş menengiç kahvesi. Menengiç (yabani fıstık) tanelerinden; cezvede sütle ya da suyla pişirilir.',
    'Freshly and coarsely ground menengiç (wild pistachio) coffee, brewed in a cezve with milk or water.',
    'قهوة المننجج المطحونة حديثًا بشكل خشن، تُحضّر في الكنكة مع الحليب أو الماء.'), [['keep', KEEP_DRY]]),
  fistik: item('fistik', t3(
    'Ana çatlak Siirt fıstığı: kabuğu kendiliğinden açılmış, iri ve dolgun taneli. Kabuklu.',
    'Naturally split Siirt pistachios: large, plump kernels in shells that opened on their own.',
    'فستق سيرت المتشقق طبيعيًا: حبات كبيرة وممتلئة بقشرها.'), [['origin', t3('Siirt', 'Siirt', 'سيرت')], ['keep', KEEP_DRY], ['allergen', PISTACHIO]]),
  'ince-kabuklu-ceviz': item('ince-kabuklu-ceviz', t3(
    'İnce kabuklu ceviz; elle ya da hafif bir darbeyle kolayca kırılır. [TEYİT: yöre]',
    'Thin-shelled walnuts that crack easily by hand or with a light tap. [TEYİT]',
    'جوز رقيق القشر يُكسر بسهولة.'), [['keep', KEEP_DRY], ['allergen', WALNUT]]),
  ceviz: item('ceviz', t3(
    'Yerli, kabuklu ceviz. Kırıp çerez olarak, kahvaltıda balla ya da tatlılarda. [TEYİT: yöre]',
    'Local walnuts in the shell: as a snack, with honey at breakfast or in desserts. [TEYİT]',
    'جوز محلي بقشره: كوجبة خفيفة أو مع العسل أو في الحلويات.'), [['keep', KEEP_DRY], ['allergen', WALNUT]], 2),
  pekmez: item('pekmez', t3(
    'Üzüm pekmezi. Tek başına ya da tahinle karıştırıp kahvaltıda; kış sofralarının klasiği.',
    'Grape molasses, on its own or mixed with tahini at breakfast; a winter classic.',
    'دبس العنب، وحده أو مع الطحينة في الفطور.'), [['keep', t3('Oda sıcaklığında, ağzı kapalı.', 'Room temperature, lid closed.', 'في درجة حرارة الغرفة، مغلقًا.')]]),
  'bal-pekmezi': item('bal-pekmezi', t3(
    'Bal pekmezi, kavanozda. İçeriği ve kullanımı için bize sorun. [TEYİT]',
    'Bal pekmezi (molasses) in a jar. Ask us about contents and use. [TEYİT]',
    'دبس البال في برطمان. اسألنا عن المكونات والاستخدام.'), [['keep', t3('Oda sıcaklığında, ağzı kapalı.', 'Room temperature, lid closed.', 'في درجة حرارة الغرفة، مغلقًا.')]]),
  'balli-dilme': item('balli-dilme', t3(
    'Ballı dilme, küp küp kesilmiş hâlde kapalı kapta. İçeriği için bize sorun. [TEYİT: içerik]',
    'Ballı dilme, cut into cubes, in a sealed tray. Ask us about the contents. [TEYİT]',
    'باللي ديلمه مقطّع مكعبات في علبة مغلقة. اسألنا عن المكونات.'), [['keep', KEEP_DRY]]),
  tahin: item('tahin', t3(
    'Yerli tahin. Pekmez ya da balla karıştırıp kahvaltıda; humus ve tatlılarda. Üstte toplanan yağ doğaldır, karıştırarak kullanın.',
    'Local tahini: with molasses or honey at breakfast, in hummus and desserts. Oil on top is natural; stir before use.',
    'طحينة محلية: مع الدبس أو العسل في الفطور، وفي الحمص والحلويات.'), [['keep', KEEP_DRY], ['allergen', SESAME]]),
}

/* Google/Meta "availability" values for each stock state. */
export const AVAILABILITY = {
  in: { feed: 'in_stock', schema: 'https://schema.org/InStock' },
  low: { feed: 'in_stock', schema: 'https://schema.org/LimitedAvailability' },
  out: { feed: 'out_of_stock', schema: 'https://schema.org/OutOfStock' },
  preorder: { feed: 'preorder', schema: 'https://schema.org/PreOrder' },
}
