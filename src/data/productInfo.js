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
const honey = (origin) => [...(origin ? [['origin', origin]] : []), ['keep', KEEP_HONEY], ['allergen', POLLEN]]
const comb = (origin) => [...(origin ? [['origin', origin]] : []), ['keep', KEEP_HONEY], ['allergen', POLLEN]]

export const productInfo = {
  cerceve: item('cerceve', t3(
    "Pervari'nin zengin bitki örtüsüne sahip yüksek yaylalarında, doğal koşullarda üretilen Er Pervari petek balı hiçbir katkı maddesi içermez. Arılarımız, bölgenin endemik çiçeklerinden topladıkları nektarı doğal peteklerde olgunlaştırır; ürünümüz en doğal hâliyle sofranıza ulaşır.",
    "Er Pervari comb honey is produced in natural conditions on the high, richly vegetated pastures of Pervari and contains no additives. Our bees ripen the nectar of the region’s endemic flowers in natural comb, and it reaches your table just as it is.",
    "يُنتَج عسل الشمع من إر بيرواري في ظروف طبيعية في مراعي بيرواري المرتفعة ذات الغطاء النباتي الغني، ولا يحتوي على أي إضافات. ينضج نحلنا رحيق الأزهار المستوطنة في شمع طبيعي."), comb(PERVARI)),
  karakovan: item('karakovan', t3(
    "Pervari'nin zengin bitki örtüsüne sahip yüksek yaylalarında, doğal koşullarda üretilen Er Pervari karakovan petek balı hiçbir katkı maddesi içermez. Arılarımız, bölgenin endemik çiçeklerinden topladıkları nektarı doğal peteklerde olgunlaştırır; ürünümüz en doğal hâliyle sofranıza ulaşır.",
    "Er Pervari karakovan comb honey is produced in natural conditions on the high, richly vegetated pastures of Pervari and contains no additives. Our bees ripen the nectar of the region’s endemic flowers in natural comb, and it reaches your table just as it is.",
    "يُنتَج عسل كاراكوفان بالشمع من إر بيرواري في ظروف طبيعية في مراعي بيرواري المرتفعة ذات الغطاء النباتي الغني، ولا يحتوي على أي إضافات. ينضج نحلنا رحيق الأزهار المستوطنة في شمع طبيعي، ويصل إلى مائدتك كما هو."), comb(PERVARI)),
  'sepet-karakovan': item('sepet-karakovan', t3(
    'Örme sepet biçimindeki geleneksel kovandan alınan petek bal; petek, temel levha olmadan arının kendi mumundan.',
    'Comb honey from a traditional woven-basket hive; the bees build the comb from their own wax, without a foundation sheet.',
    'عسل بالشمع من خلية السلة التقليدية؛ يبني النحل الشمع بنفسه دون أساس.'), comb(), 4),
  'kaya-bali': item('kaya-bali', t3(
    'Petekli kaya balı. Bölge ve hasat bilgisi için bize sorun. [TEYİT]',
    'Rock honey in the comb. Ask us about region and harvest. [TEYİT]',
    'عسل الصخور بالشمع. اسألنا عن المنطقة والقطف.'), comb(), 4),
  'cember-bal': item('cember-bal', t3(
    "Pervari'nin zengin bitki örtüsüne sahip yüksek yaylalarında, doğal koşullarda üretilen Er Pervari karakovan petek balı hiçbir katkı maddesi içermez. Arılarımız, bölgenin endemik çiçeklerinden topladıkları nektarı doğal peteklerde olgunlaştırır; ürünümüz en doğal hâliyle sofranıza ulaşır.",
    "Er Pervari karakovan comb honey is produced in natural conditions on the high, richly vegetated pastures of Pervari and contains no additives. Our bees ripen the nectar of the region’s endemic flowers in natural comb, and it reaches your table just as it is.",
    "يُنتَج عسل كاراكوفان بالشمع من إر بيرواري في ظروف طبيعية في مراعي بيرواري المرتفعة ذات الغطاء النباتي الغني، ولا يحتوي على أي إضافات. ينضج نحلنا رحيق الأزهار المستوطنة في شمع طبيعي، ويصل إلى مائدتك كما هو."), comb(PERVARI)),
  'polenli-pergali-bal': item('polenli-pergali-bal', t3(
    "Pervari'nin zengin bitki örtüsüne sahip yüksek yaylalarında, doğal koşullarda üretilen Er Pervari petek balı hiçbir katkı maddesi içermez. Arılarımız, bölgenin endemik çiçeklerinden topladıkları nektarı polen ve pergalı doğal peteklerde olgunlaştırır; ürünümüz en doğal hâliyle sofranıza ulaşır.",
    "Er Pervari comb honey is produced in natural conditions on the high, richly vegetated pastures of Pervari and contains no additives. Our bees ripen the nectar of the region’s endemic flowers in natural comb that also holds pollen and perga (bee bread).",
    "يُنتَج عسل الشمع من إر بيرواري في ظروف طبيعية في مراعي بيرواري المرتفعة، ولا يحتوي على أي إضافات. ينضج نحلنا رحيق الأزهار في شمع طبيعي يحتوي على حبوب اللقاح وخبز النحل."), comb(), 2),
  suzme: item('suzme', t3(
    "Siirt Pervari Herekol Dağı'nın yüksek rakımlı yaylalarında, zengin bitki örtüsü arasında çalışan arıların standart kovanlarda ürettiği çiçek balıdır. Arıların farklı kır çiçekleri ve yöresel bitkilerden topladığı nektar, petek gözlerinde olgunlaştıktan sonra özenle süzülerek kavanozlanır.",
    "Blossom honey made in standard hives by bees working among the rich vegetation of the high pastures of Mount Herekol, Pervari (Siirt). The nectar of wild flowers and local plants ripens in the comb cells, then is carefully strained and jarred.",
    "عسل أزهار ينتجه النحل في خلايا عادية بين الغطاء النباتي الغني في مراعي جبل هيريكول المرتفعة في بيرواري (سيرت). ينضج الرحيق في خلايا الشمع ثم يُصفّى بعناية ويُعبّأ."), honey(PERVARI)),
  'suzme-yayla': item('suzme-yayla', t3(
    "Siirt Pervari Herekol Dağı'nın yüksek rakımlı yaylalarında, zengin bitki örtüsü arasında çalışan arıların standart kovanlarda ürettiği çiçek balıdır. Arıların farklı kır çiçekleri ve yöresel bitkilerden topladığı nektar, petek gözlerinde olgunlaştıktan sonra özenle süzülerek kavanozlanır.",
    "Blossom honey made in standard hives by bees working among the rich vegetation of the high pastures of Mount Herekol, Pervari (Siirt). The nectar of wild flowers and local plants ripens in the comb cells, then is carefully strained and jarred.",
    "عسل أزهار ينتجه النحل في خلايا عادية بين الغطاء النباتي الغني في مراعي جبل هيريكول المرتفعة في بيرواري (سيرت). ينضج الرحيق في خلايا الشمع ثم يُصفّى بعناية ويُعبّأ."), honey(PERVARI)),
  'sepet-karakovan-suzme': item('sepet-karakovan-suzme', t3(
    'Sepet karakovan peteğinden süzülmüş bal; peteksiz, kaşıkla tüketmek için.',
    'Honey strained from basket karakovan comb, to enjoy by the spoon.',
    'عسل مصفّى من شمع كاراكوفان السلة، يؤكل بالملعقة.'), honey()),
  'kaya-bali-suzme': item('kaya-bali-suzme', t3(
    'Kaya balının süzülmüş hâli. [TEYİT: yöre]',
    'Strained rock honey. [TEYİT]',
    'عسل الصخور المصفّى.'), honey()),
  kestane: item('kestane', t3(
    'Kestane balı: koyu renkli, belirgin kokulu, hafif buruk tatlı.',
    'Chestnut honey: dark, strongly aromatic, slightly bitter.',
    'عسل الكستناء: داكن، قوي الرائحة، مائل إلى المرارة قليلًا.'), honey()),
  'cam-bali': item('cam-bali', t3(
    'Çam balı: arıların çam ağaçlarındaki tatlı salgıdan ürettiği salgı balı. Çiçek balına göre daha az tatlı, geç kristalleşir.',
    'Pine honey: a honeydew honey made from the sweet secretion on pine trees. Less sweet than blossom honey and slow to crystallise.',
    'عسل الصنوبر: عسل الندوة من إفرازات أشجار الصنوبر. أقل حلاوة ويتبلور ببطء.'), honey()),
  krem: item('krem', t3(
    'Kontrollü kristalleştirilmiş bal: kaşıkla kesilen, ekmeğe sürülünce damlamayan ipeksi kıvam.',
    'Honey crystallised under control into a silky texture you cut with a spoon and spread without dripping.',
    'عسل متبلور بشكل مضبوط بقوام حريري يُقطع بالملعقة ويُدهن دون أن يسيل.'), honey()),
  'ari-sutu': item('ari-sutu', t3(
    "Er Pervari saf arı sütü, işçi arılar tarafından kovanda üretilen, yoğun kıvamlı ve kendine özgü aromaya sahip bir arı ürünüdür. Özenle toplanarak soğuk zincir koşullarında muhafaza edilir ve tazeliğini koruyacak biçimde ambalajlanır.",
    "Er Pervari pure royal jelly is a thick bee product with a distinctive aroma, made in the hive by worker bees. It is carefully collected, kept in the cold chain and packed to stay fresh.",
    "غذاء ملكات النحل الخالص من إر بيرواري منتج كثيف القوام ذو نكهة مميزة تنتجه الشغالات في الخلية. يُجمع بعناية ويُحفظ ضمن سلسلة التبريد ويُعبّأ ليبقى طازجًا."), [['keep', KEEP_COLD], ['allergen', POLLEN]]),
  'ari-urunleri-karisimi': item('ari-urunleri-karisimi', t3(
    'Arı ürünlerinin bir arada olduğu karışım. İçeriği için bize sorun. [TEYİT: içerik ve oranlar]',
    'A blend of bee products. Ask us about the contents. [TEYİT]',
    'خليط من منتجات النحل. اسألنا عن المكونات.'), [['keep', KEEP_DRY], ['allergen', POLLEN]], 2),
  propolis: item('propolis', t3(
    "Soğuk sıkım zeytinyağı bazlı saf propolis.",
    "Pure propolis in a cold-pressed olive oil base.",
    "بروبوليس خالص بقاعدة زيت زيتون معصور على البارد."), [['keep', KEEP_DRY], ['allergen', POLLEN]]),
  polen: item('polen', t3(
    "Er Pervari saf arı poleni, arıların Pervari Herekol Dağı'nın zengin endemik bitki örtüsündeki çiçeklerden topladığı polenlerin özenle hazırlanıp ambalajlanmasıyla elde edilen bir arı ürünüdür.",
    "Er Pervari pure bee pollen: pollen the bees gather from the flowers of the rich endemic vegetation of Mount Herekol, Pervari, carefully prepared and packed.",
    "حبوب لقاح النحل الخالصة من إر بيرواري: يجمعها النحل من أزهار الغطاء النباتي المستوطن الغني في جبل هيريكول ببيرواري، وتُحضّر وتُعبّأ بعناية."), [['origin', PERVARI], ['keep', KEEP_DRY], ['allergen', POLLEN]]),
  balmumu: item('balmumu', t3(
    'Yuvarlak kalıp bal mumu. Ev yapımı mum, ahşap ve deri bakımı gibi işlerde kullanılır.',
    'A round block of beeswax, for home-made candles and wood or leather care. [TEYİT]',
    'قالب مستدير من شمع العسل، للشموع المنزلية والعناية بالخشب والجلد.'), []),
  'dibek-kahvesi': item('dibek-kahvesi', t3(
    'Dibek kahvesi: taş dibekte dövülerek hazırlanan geleneksel kahve; cezvede pişirilir.',
    'Dibek coffee: a traditional coffee pounded in a stone mortar, brewed in a cezve. [TEYİT]',
    'قهوة الدبك، تُحضّر في الكنكة.'), [['keep', KEEP_DRY]]),
  'kurt-kahvesi': item('kurt-kahvesi', t3(
    'Kürt kahvesi, bölgenin geleneksel kahvelerinden; pişirme önerisi için bize sorun. [TEYİT: içerik]',
    'Kurdish coffee, a traditional coffee of the region. Ask us how to brew it. [TEYİT]',
    'القهوة الكردية. اسألنا عن طريقة التحضير.'), [['keep', KEEP_DRY]]),
  'sivi-menengic': item('sivi-menengic', t3(
    'Sıvı menengiç kahvesi, macun kıvamında. Sıcak süt ya da suyla karıştırılarak hazırlanır. [TEYİT: kullanım oranı]',
    'Menengiç coffee as a paste, stirred into hot milk or water. [TEYİT]',
    'معجون قهوة المننجج، يُخلط مع الحليب أو الماء الساخن.'), [['keep', KEEP_DRY]]),
  'menengic-kahvesi': item('menengic-kahvesi', t3(
    // Sahibin metni (2026-12-13).
    'Menengiç (Pistacia terebinthus), yöreye göre çitlembik, bıttım, çedene, melengiç gibi isimlerle de bilinen, Antep fıstığıyla akraba yabani bir ağaçtır. Özellikle Akdeniz, Ege ve Güneydoğu Anadolu’nun (Gaziantep dahil) kurak, taşlık bölgelerinde doğal olarak yetişir. Küçük, yağlı meyveleri toplanır, kurutulur, kavrulur ve öğütülerek kullanılır.',
    'Menengiç (Pistacia terebinthus), also known locally as çitlembik, bıttım, çedene or melengiç, is a wild tree related to the pistachio. It grows naturally in the dry, stony lands of the Mediterranean, the Aegean and south-eastern Anatolia, Gaziantep included. Its small, oily fruits are picked, dried, roasted and ground.',
    'المننجج (Pistacia terebinthus)، ويُعرف محليًا بأسماء مثل جتلمبيك وبطّم، شجرة برية من أقارب الفستق. تنمو طبيعيًا في الأراضي الجافة الصخرية في البحر المتوسط وبحر إيجه وجنوب شرق الأناضول، ومنها غازي عنتاب. تُقطف ثمارها الصغيرة الزيتية وتُجفف وتُحمّص وتُطحن.'), [['keep', KEEP_DRY]]),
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
    'Bal pekmezi. İçeriği ve kullanımı için bize sorun. [TEYİT]',
    'Bal pekmezi (molasses). Ask us about contents and use. [TEYİT]',
    'دبس البال. اسألنا عن المكونات والاستخدام.'), [['keep', t3('Oda sıcaklığında, ağzı kapalı.', 'Room temperature, lid closed.', 'في درجة حرارة الغرفة، مغلقًا.')]]),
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
