/* Ürün sayfasındaki uzun anlatım: başlıklı bölümler (Product.jsx, açıklamanın altında).
   Yalnızca ürün türüne dair genel bilgi ve kullanım önerisi; sağlık/şifa, "organik", "%100 doğal"
   iddiası yok. Dükkâna özgü ve doğrulanmamış bilgiler [TEYİT] ile işaretli.
   Diller: tr ve en yazıldı; Arapça sayfada en gösterilir (Product.jsx → more()). */

const H = {
  use: { tr: 'Nasıl tüketilir?', en: 'How to enjoy it' },
  keep: { tr: 'Saklama', en: 'Storage' },
  crystal: { tr: 'Şekerlenme', en: 'Crystallisation' },
  note: { tr: 'Bilmeniz gerekenler', en: 'Good to know' },
  what: { tr: 'Nedir?', en: 'What is it?' },
  cook: { tr: 'Nasıl pişirilir?', en: 'How to brew' },
  comb: { tr: 'Petek nasıl yenir?', en: 'How to eat comb' },
  ask: { tr: 'Sorunuz mu var?', en: 'Questions?' },
  features: { tr: 'Ürün özellikleri', en: 'Product features' },
  serve: { tr: 'Tüketim önerisi', en: 'How to enjoy it' },
  warn: { tr: 'Uyarı', en: 'Warning' },
  whyKK: { tr: 'Neden Er Pervari karakovan petek balı?', en: 'Why Er Pervari karakovan comb honey?' },
}

/* Sahibinin 2026-12-12'de verdiği ürün metinleri. Metindeki "%100 doğal" ifadeleri proje
   kuralı gereği alınmadı; geri kalanı sahibinin sözleriyle. Gövde dizi ise madde listesi olur. */
const SUZME_OWNER = [
  [H.use, {
    tr: 'Pervari’nin özgün florasını yansıtan bu bal; dengeli aroması, akışkan kıvamı ve yumuşak içimiyle günlük tüketime uygundur. Kahvaltılarda, içeceklerde, yoğurt ve çeşitli tariflerde kullanılabilir.',
    en: 'Reflecting the flora of Pervari, this honey has a balanced aroma, a runny texture and a smooth taste for everyday use: at breakfast, in drinks, with yoghurt and in all kinds of recipes.',
  }],
  [H.features, {
    tr: ['Siirt Pervari yöresinde üretilir.', 'Standart arı kovanlarında elde edilir.', 'Olgunlaşan peteklerden süzülerek hazırlanır.', 'Dengeli aromaya ve doğal çiçek kokusuna sahiptir.', 'İlave şeker, koruyucu ve katkı maddesi içermez.', 'Doğal yapısı nedeniyle zamanla kristalleşebilir.'],
    en: ['Produced in Pervari, Siirt.', 'Made in standard beehives.', 'Strained from ripened comb.', 'Balanced aroma and a natural floral scent.', 'No added sugar, preservatives or additives.', 'May crystallise over time, as honey naturally does.'],
  }],
  [H.keep, {
    tr: 'Serin, kuru ve doğrudan güneş ışığı almayan bir yerde, kapağı kapalı olarak saklayınız. Yüksek sıcaklıktan, nemden ve yabancı kokulardan koruyunuz. Kristalleşmesi durumunda 45 °C’de ısıtarak çözebilirsiniz.',
    en: 'Keep closed in a cool, dry place out of direct sunlight, away from heat, damp and strong smells. If it crystallises, warm it at 45 °C to make it runny again.',
  }],
]
const KK_OWNER = [
  [H.whyKK, {
    tr: ['Katkısız', 'Doğal petek yapısıyla birlikte tüketilir', 'Pervari yaylalarının zengin florasından elde edilir', 'Koruyucu ve ilave şeker içermez', 'Geleneksel üretim yöntemleriyle hazırlanır'],
    en: ['No additives', 'Eaten together with its natural comb', 'From the rich flora of the Pervari pastures', 'No preservatives or added sugar', 'Made the traditional way'],
  }],
  [H.features, {
    tr: ['Ürün tipi: Fenni karakovan petek balı', 'Menşei: Siirt / Pervari', 'İçindekiler: Petek bal', 'Katkı maddesi: Yok', 'Koruyucu: Yok', 'İlave şeker: Yok', 'Saklama: Serin ve kuru ortam', 'Üretim: Geleneksel karakovan'],
    en: ['Type: Fenni karakovan comb honey', 'Origin: Siirt / Pervari', 'Ingredients: Comb honey', 'Additives: None', 'Preservatives: None', 'Added sugar: None', 'Storage: Cool, dry place', 'Production: Traditional karakovan'],
  }],
  [H.keep, { tr: 'Serin, kuru ve güneş görmeyen bir ortamda muhafaza ediniz.', en: 'Keep in a cool, dry place out of the sun.' }],
]

const HONEY_USE = [H.use, {
  tr: 'Kahvaltıda ekmek, tereyağı ya da kaymakla; yoğurdun, meyvenin, yulafın üstünde; ılık (kaynar değil) çaya ve süte karıştırarak. Balı yüksek ısıda pişirmek kokusunu ve tadını değiştirir; tatlılara pişirme bittikten sonra eklemek daha iyidir.',
  en: 'At breakfast with bread, butter or clotted cream; over yoghurt, fruit or oats; stirred into warm (not boiling) tea or milk. High heat changes the aroma and taste of honey, so add it to desserts after cooking.',
}]
const HONEY_KEEP = [H.keep, {
  tr: 'Ağzı kapalı, oda sıcaklığında ve güneş almayan bir yerde saklayın. Buzdolabı gerekmez; soğukta daha çabuk kristalleşir. Kavanoza ıslak kaşık sokmayın.',
  en: 'Keep it closed, at room temperature and out of the sun. No fridge needed; cold makes it crystallise faster. Never put a wet spoon in the jar.',
}]
const HONEY_CRYSTAL = [H.crystal, {
  tr: 'Bal zamanla kristalleşir; bu doğal bir süreçtir ve balın bozulduğu anlamına gelmez. Kavanozu 40 °C’yi geçmeyen ılık suya koyup ara ara karıştırarak yeniden akışkan hâle getirebilirsiniz.',
  en: 'Honey may crystallise over time; this is natural and does not mean it has gone off. Stand the jar in warm water (below 40 °C) and stir now and then to make it runny again.',
}]
const BABY = [H.note, {
  tr: 'Bir yaşından küçük bebeklere bal ve petek bal verilmemelidir. Arı ürünlerine alerjisi olanlar tüketmeden önce hekime danışmalıdır.',
  en: 'Do not give honey or comb honey to babies under one year old. People allergic to bee products should consult a doctor first.',
}]
const COMB_EAT = [H.comb, {
  tr: 'Peteği keskin bir bıçakla dilimleyin; balıyla birlikte ağızda çiğnenir. Mum, balı bittikten sonra çiğnenmeye devam edilebilir ya da atılabilir. Kahvaltı tabağında tereyağı ve kaymakla yakışır.',
  en: 'Slice the comb with a sharp knife and chew it together with the honey. Once the honey is gone you can keep chewing the wax or discard it. Lovely on a breakfast plate with butter and clotted cream.',
}]
const COMB_KEEP = [H.keep, {
  tr: 'Kapalı kutusunda, oda sıcaklığında ve güneş almayan yerde saklayın. Buzdolabına koymayın; kesilen yüzeyi kapatarak kurumasını önleyin.',
  en: 'Keep it in its closed box at room temperature, out of the sun. Do not refrigerate; cover the cut face so it does not dry out.',
}]
const ASK = [H.ask, {
  tr: 'Ürün, gramaj ve gönderim hakkında her sorunuzu WhatsApp’tan yazabilir ya da Bakırcılar Çarşısı No: 32A’daki iş yerimize uğrayabilirsiniz.',
  en: 'Message us on WhatsApp with any question about the product, sizes or delivery, or visit our shop at Bakırcılar Çarşısı No: 32A, Gaziantep.',
}]
const COFFEE_KEEP = [H.keep, {
  tr: 'Ağzı sıkıca kapalı, serin, kuru ve ışık almayan bir yerde saklayın. Açtıktan sonra kokusunu korumak için kısa sürede tüketin.',
  en: 'Keep tightly closed in a cool, dry, dark place. Once opened, use it soon to keep the aroma.',
}]
const NUT_KEEP = [H.keep, {
  tr: 'Serin ve kuru yerde, ağzı kapalı saklayın. Sıcak ve nemli ortamda yağlı kuruyemişlerin tadı çabuk bozulur.',
  en: 'Keep sealed in a cool, dry place. Heat and damp spoil oily nuts quickly.',
}]

export const productMore = {
  cerceve: [
    [H.what, { tr: 'Petek bal, arının ördüğü petek gözlerinde, kapağı mumla kapatılmış hâliyle satılan baldır. Kesilmiş parça hâlinde, kapalı kapta.', en: 'Comb honey is honey sold inside the wax cells the bees built and capped. Cut pieces in a sealed tray. [TEYİT]' }],
    COMB_EAT, COMB_KEEP, BABY, ASK,
  ],
  karakovan: [
    [H.what, { tr: 'Karakovanda arıya hazır temel petek verilmez; peteğin tamamını arı kendi mumundan örer. Bu yüzden petek kalın, düzensiz ve yumuşaktır, kovan başına çıkan bal da çerçeve kovana göre azdır.', en: 'In a karakovan the bees get no foundation sheet; they build the whole comb from their own wax. The comb is thick, irregular and soft, and each hive yields less honey than a frame hive.' }],
    ...KK_OWNER, COMB_EAT, BABY, ASK,
  ],
  'sepet-karakovan': [
    [H.what, { tr: 'Sepet karakovan, örme sepet biçimindeki geleneksel kovanlardır; arı peteğini temel levha olmadan kendi örer. Petek, sepetin biçimini alır. [TEYİT: bölge ve satış şekli]', en: 'A basket karakovan is a traditional woven-basket hive; the bees build their comb without a foundation sheet, and it takes the shape of the basket. [TEYİT]' }],
    COMB_EAT, COMB_KEEP, BABY, ASK,
  ],
  'kaya-bali': [
    [H.what, { tr: 'Kaya balı, dağlık bölgelerde kaya oyuklarına ve yarıklarına yerleşen arı kolonilerinden alınan bal olarak bilinir. Bölge, hasat ve satış şekli için bize sorun. [TEYİT]', en: 'Rock honey is known as honey taken from bee colonies living in rock hollows and crevices in mountain areas. Ask us about region, harvest and how it is sold. [TEYİT]' }],
    HONEY_USE, HONEY_KEEP, BABY, ASK,
  ],
  suzme: [...SUZME_OWNER, BABY, ASK],
  'sepet-karakovan-suzme': [
    [H.what, { tr: 'Sepet karakovan peteğinden süzülmüş bal. Peteği istemeyen, karakovan balını kaşıkla tüketmek isteyenler için.', en: 'Honey strained from basket karakovan comb, for those who want karakovan honey by the spoon rather than in the comb. [TEYİT]' }],
    HONEY_USE, HONEY_KEEP, HONEY_CRYSTAL, BABY, ASK,
  ],
  'kaya-bali-suzme': [
    [H.what, { tr: 'Kaya balının süzülmüş hâli; peteksiz, kaşıkla tüketmek için. [TEYİT: ambalaj ve gramaj]', en: 'Strained rock honey, without the comb, to enjoy by the spoon. [TEYİT]' }],
    HONEY_USE, HONEY_KEEP, HONEY_CRYSTAL, BABY, ASK,
  ],
  kestane: [
    [H.what, { tr: 'Kestane balı, kestane ağaçlarının çiçeklerinden toplanan baldır. Koyu rengi, belirgin kokusu ve hafif buruk tadıyla bilinir; tatlıyı sevmeyenlerin de tercih ettiği bir baldır.', en: 'Chestnut honey comes from the blossom of chestnut trees. It is known for its dark colour, strong aroma and slightly bitter taste, a favourite of people who find other honeys too sweet.' }],
    HONEY_USE, HONEY_KEEP, HONEY_CRYSTAL, BABY, ASK,
  ],
  'cam-bali': [
    [H.what, { tr: 'Çam balı bir salgı balıdır: arılar çiçek nektarı yerine çam ağaçlarının üzerindeki tatlı salgıyı toplar. Çiçek balına göre daha koyu, daha az tatlıdır ve geç kristalleşir. [TEYİT: bölge]', en: 'Pine honey is a honeydew honey: instead of nectar, the bees collect the sweet secretion found on pine trees. It is darker and less sweet than blossom honey and crystallises slowly. [TEYİT]' }],
    HONEY_USE, HONEY_KEEP, BABY, ASK,
  ],
  'ari-sutu': [
    [H.what, { tr: 'Arı sütü, genç işçi arıların salgıladığı, krem kıvamlı bir arı ürünüdür; kovanda larvalar ve kraliçe arı bununla beslenir. Tadı ekşimsi ve keskindir.', en: 'Royal jelly is a creamy bee product secreted by young worker bees; it feeds the larvae and the queen. It tastes sour and sharp.' }],
    [H.features, {
      tr: ['Saf arı sütüdür.', 'İlave şeker, koruyucu ve katkı maddesi içermez.', 'Kendine özgü yoğun kıvam ve aromaya sahiptir.', 'Soğuk zincir koşullarında muhafaza edilir.', 'Küçük porsiyonlar hâlinde tüketime uygundur.'],
      en: ['Pure royal jelly.', 'No added sugar, preservatives or additives.', 'A distinctive thick texture and aroma.', 'Kept in the cold chain.', 'Best taken in small portions.'],
    }],
    [H.serve, {
      tr: 'Keskin ve karakteristik tadı nedeniyle ürünle birlikte verilen ölçü kaşığıyla küçük miktarlarda doğrudan tüketilebilir ya da bal ile karıştırılabilir. Kullanım miktarı için ürün ambalajındaki önerilere uyunuz.',
      en: 'Because of its sharp, characteristic taste, take it in small amounts with the measuring spoon provided, or mix it with honey. Follow the amounts on the pack.',
    }],
    [H.keep, {
      tr: 'Buzdolabında, 0–4 °C arasında ve kapağı sıkıca kapalı olarak saklayınız. Doğrudan güneş ışığına ve yüksek sıcaklığa maruz bırakmayınız. Soğuk zincirin korunmasına dikkat ediniz.',
      en: 'Keep tightly closed in the fridge at 0–4 °C, away from direct sunlight and heat. Keep the cold chain unbroken.',
    }],
    BABY, ASK,
  ],
  propolis: [
    [H.what, { tr: 'Propolis, arıların bitkilerin reçinelerinden toplayıp kovanın çatlaklarını kapatmak ve içini kaplamak için kullandığı reçinemsi maddedir. Kokusu keskin, kıvamı yapışkandır.', en: 'Propolis is the resinous material bees gather from plants to seal cracks and line the inside of the hive. It smells sharp and is sticky.' }],
    [H.keep, { tr: 'Ağzı kapalı, serin ve ışık almayan yerde saklayın.', en: 'Keep closed in a cool, dark place.' }],
    BABY, ASK,
  ],
  polen: [
    [H.what, { tr: 'Polen, arıların çiçeklerden toplayıp bacaklarında küçük topaklar hâlinde kovana taşıdığı çiçek tozudur; kovan girişinde toplanıp kurutulur. Renkleri, toplandığı çiçeğe göre sarıdan turuncuya, kahveye değişir.', en: 'Bee pollen is the flower dust bees carry back to the hive as small pellets on their legs; it is collected at the hive entrance and dried. Its colour, from yellow to orange and brown, depends on the flowers.' }],
    [H.use, {
      tr: 'Kendine özgü aroması, renk çeşitliliği ve granüllü yapısıyla doğrudan tüketilebilir; yoğurt, süt, kefir, smoothie ve kahvaltılık karışımlara eklenebilir. Polen tanelerinin renk ve boyutlarının farklılık göstermesi, toplandıkları çiçeklerin doğal çeşitliliğinden kaynaklanır.',
      en: 'With its own aroma, range of colours and granular texture it can be eaten as it is, or added to yoghurt, milk, kefir, smoothies and breakfast mixes. The grains differ in colour and size because they come from many different flowers.',
    }],
    [H.features, {
      tr: ['Siirt Pervari yöresinden elde edilir.', 'Saf arı polenidir.', 'İlave şeker, koruyucu ve katkı maddesi içermez.', 'Farklı çiçek kaynaklarından gelen doğal renk çeşitliliğine sahiptir.', 'Günlük tüketime uygun, granüllü yapıdadır.'],
      en: ['From Pervari, Siirt.', 'Pure bee pollen.', 'No added sugar, preservatives or additives.', 'Naturally varied colours from many flower sources.', 'Granular, suitable for everyday use.'],
    }],
    [H.keep, {
      tr: 'Serin, kuru ve doğrudan güneş ışığı almayan bir yerde, kapağı sıkıca kapalı olarak saklayınız. Nemden, yüksek sıcaklıktan ve yabancı kokulardan koruyunuz.',
      en: 'Keep tightly closed in a cool, dry place out of direct sunlight, away from damp, heat and strong smells.',
    }],
    [H.warn, {
      tr: 'Arı ve arı ürünlerine alerjisi olan kişiler tüketmemelidir. Hamileler, emzirenler, çocuklar ve düzenli ilaç kullanan kişiler tüketmeden önce sağlık uzmanına danışmalıdır. 1 yaşından küçük çocuklara verilmemelidir.',
      en: 'Not for people allergic to bees or bee products. Pregnant or breastfeeding women, children and people on regular medication should consult a health professional first. Do not give to children under one year old.',
    }],
    ASK,
  ],
  balmumu: [
    [H.what, { tr: 'Bal mumu, arıların petek örmek için salgıladığı mumdur. Yuvarlak kalıp hâlinde ve petek temel levhası olarak satılır.', en: 'Beeswax is the wax bees secrete to build comb. Sold as a round block and as comb foundation sheet.' }],
    [H.use, { tr: 'Kalıp mum; ev yapımı mum, ahşap ve deri bakımı gibi işlerde kullanılır. Temel levha, arıcıların çerçeveye taktığı, arının üzerine petek ördüğü levhadır.', en: 'The block is used for home-made candles and for wood and leather care. Foundation sheet is what beekeepers fit in frames for the bees to build on. [TEYİT]' }],
    ASK,
  ],
  'menengic-kahvesi': [
    [H.what, { tr: 'Menengiç kahvesi, menengiç (yabani fıstık) tanelerinin kavrulup ezilmesiyle hazırlanır. Güneydoğu’nun geleneksel içeceğidir; kokusu fıstığı andırır.', en: 'Menengiç coffee is made by roasting and grinding the seeds of the terebinth (wild pistachio). A traditional drink of southeastern Türkiye, with a nutty, pistachio-like aroma.' }],
    [H.cook, { tr: 'Bir fincan süt ya da suya 1–2 tatlı kaşığı menengiç kahvesi koyun; cezvede kısık ateşte, sürekli karıştırarak köpürene kadar pişirin. İsteğe göre şeker ekleyin. [TEYİT: paketteki öneri]', en: 'Add 1–2 teaspoons to a cup of milk or water in a cezve; heat gently, stirring all the time, until it foams. Sweeten to taste. [TEYİT]' }],
    COFFEE_KEEP, ASK,
  ],
  'dibek-kahvesi': [
    [H.what, { tr: 'Dibek kahvesi, kavrulmuş kahvenin taş dibekte dövülerek hazırlandığı geleneksel bir kahvedir; Türk kahvesine göre daha yumuşak içimli olarak bilinir.', en: 'Dibek coffee is a traditional coffee pounded in a stone mortar (dibek); it is known for being milder than Turkish coffee.' }],
    [H.cook, { tr: 'Türk kahvesi gibi pişirilir: bir fincan su ya da süte 1–2 tatlı kaşığı kahve koyup cezvede kısık ateşte köpürene kadar pişirin. [TEYİT: paketteki öneri]', en: 'Brew it like Turkish coffee: 1–2 teaspoons to a cup of water or milk in a cezve, on low heat until it foams. [TEYİT]' }],
    COFFEE_KEEP, ASK,
  ],
  'kurt-kahvesi': [
    [H.what, { tr: 'Kürt kahvesi, bölgenin geleneksel kahvelerindendir. İçeriği ve pişirme önerisi için bize sorun. [TEYİT]', en: 'Kurdish coffee is one of the traditional coffees of the region. Ask us about the blend and how to brew it. [TEYİT]' }],
    COFFEE_KEEP, ASK,
  ],
  fistik: [
    [H.what, { tr: 'Siirt fıstığı, iri ve dolgun taneli, kabuğu çoğunlukla açık bir fıstık çeşidi olarak bilinir. Kabuklu ve kavrulmuş satılır.', en: 'Siirt pistachios are known for their large, plump kernels and mostly open shells. Sold roasted in the shell.' }],
    [H.use, { tr: 'Çerez olarak; dövülüp baklava, künefe, dondurma ve içeceklerde; kahvaltıda balın yanında.', en: 'As a snack; crushed over baklava, künefe, ice cream and drinks; next to honey at breakfast.' }],
    NUT_KEEP, ASK,
  ],
  ceviz: [
    [H.what, { tr: 'Yerli, kabuklu ceviz. Kırıp çerez olarak, kahvaltıda balla ya da tatlılarda kullanılır. [TEYİT: yöre]', en: 'Local walnuts in the shell. Crack them for a snack, with honey at breakfast or in desserts. [TEYİT]' }],
    NUT_KEEP,
    [H.note, { tr: 'Sert kabuklu meyve (ceviz) içerir.', en: 'Contains tree nuts (walnut).' }],
    ASK,
  ],
  pekmez: [
    [H.use, { tr: 'Kahvaltıda tek başına ya da tahinle karıştırarak (yaklaşık iki ölçü pekmeze bir ölçü tahin); kışın sıcak ekmekle. Tatlılarda şeker yerine de kullanılabilir.', en: 'At breakfast on its own or mixed with tahini (about two parts molasses to one part tahini); with warm bread in winter. Can replace sugar in some desserts.' }],
    [H.keep, { tr: 'Ağzı kapalı, oda sıcaklığında saklayın. Dibe çöken tortu doğaldır; karıştırarak kullanın.', en: 'Keep closed at room temperature. Sediment at the bottom is natural; stir before use.' }],
    ASK,
  ],
  'bal-pekmezi': [
    [H.what, { tr: 'Bal pekmezi hakkında içerik ve kullanım bilgisi için bize sorun. [TEYİT]', en: 'Ask us about the contents and use of bal pekmezi. [TEYİT]' }],
    ASK,
  ],
  'cember-bal': [
    [H.what, { tr: 'Çember bal, arının yuvarlak bir çemberin içine ördüğü bütün petektir; kesilmeden, petek gözleri kapalı hâliyle satılır. Sofrada bütün olarak sunulup dilimlenebilir.', en: 'Round comb honey is a whole comb the bees build inside a round frame, sold uncut with its cells still capped. Serve it whole and slice at the table.' }],
    ...KK_OWNER, COMB_EAT, BABY, ASK,
  ],
  'polenli-pergali-bal': [
    [H.what, { tr: 'Perga (arı ekmeği), arıların poleni petek gözlerine doldurup bal ve kendi salgılarıyla sıkıştırarak sakladığı besindir. Bu petekte bal gözlerinin yanında renkli polen ve perga gözleri de vardır; tadı balın tatlılığına ekşimsi, hafif buruk bir not ekler.', en: 'Perga (bee bread) is pollen the bees pack into the cells and preserve with honey and their own secretions. This comb holds coloured pollen and perga cells next to the honey; they add a sour, slightly tangy note to the sweetness.' }],
    COMB_EAT, COMB_KEEP, BABY, ASK,
  ],
  'suzme-yayla': [...SUZME_OWNER, BABY, ASK],
  krem: [
    [H.what, { tr: 'Krem bal, balın kontrollü şekilde ince kristallerle şekerlendirilmesiyle elde edilir. Kristaller ince ve düzenli olduğu için ağızda kumlu değil ipeksi hissedilir; kaşıkla kesilir, ekmeğe sürülünce damlamaz.', en: 'Creamed honey is honey crystallised under control into very fine crystals, so it feels silky rather than grainy. You cut it with a spoon and it spreads on bread without dripping.' }],
    [H.keep, { tr: 'Oda sıcaklığında, ağzı kapalı. Sıcakta yumuşar; serin yerde kıvamını korur.', en: 'Room temperature, lid closed. It softens in heat and keeps its texture in a cool place.' }],
    BABY, ASK,
  ],
  'ari-urunleri-karisimi': [
    [H.what, { tr: 'Arı ürünlerinin bir arada olduğu karışım. İçeriği ve oranları için bize sorun. [TEYİT: içerik]', en: 'A blend of bee products. Ask us about the exact contents. [TEYİT]' }],
    [H.use, { tr: 'Kahvaltıda bir kaşık, yoğurdun ya da ekmeğin üstünde.', en: 'A spoonful at breakfast, over yoghurt or bread.' }],
    BABY, ASK,
  ],
  'sivi-menengic': [
    [H.what, { tr: 'Sıvı menengiç kahvesi, menengiç tanelerinin macun kıvamına getirilmiş hâlidir; pişirmeden, sıcak süte ya da suya karıştırılarak hazırlanır. [TEYİT: içerik]', en: 'Menengiç coffee paste: ground terebinth seeds made into a paste, stirred into hot milk or water without brewing. [TEYİT]' }],
    [H.cook, { tr: 'Bir fincan sıcak süte ya da suya 1–2 tatlı kaşığı ekleyip iyice karıştırın; isteğe göre şeker ekleyin. [TEYİT: önerilen oran]', en: 'Stir 1–2 teaspoons into a cup of hot milk or water; sweeten to taste. [TEYİT]' }],
    COFFEE_KEEP, ASK,
  ],
  'ince-kabuklu-ceviz': [
    [H.what, { tr: 'İnce kabuklu ceviz; kabuğu ince olduğu için elle ya da hafif bir darbeyle kolayca kırılır, içi bütün çıkar. [TEYİT: yöre]', en: 'Thin-shelled walnuts crack easily by hand or with a light tap, and the kernels come out whole. [TEYİT]' }],
    NUT_KEEP,
    [H.note, { tr: 'Sert kabuklu meyve (ceviz) içerir.', en: 'Contains tree nuts (walnut).' }],
    ASK,
  ],
  tahin: [
    [H.use, { tr: 'Pekmez ya da balla karıştırıp kahvaltıda ekmeğe; humus, salata sosu ve tahinli tatlılarda. Kavanozun üstünde toplanan yağ doğaldır; kullanmadan önce karıştırın.', en: 'Mixed with molasses or honey on bread at breakfast; in hummus, dressings and tahini desserts. Oil on top is natural; stir before use.' }],
    [H.keep, { tr: 'Ağzı kapalı, oda sıcaklığında ve güneş almayan yerde saklayın.', en: 'Keep closed at room temperature, out of the sun.' }],
    [H.note, { tr: 'Susam içerir.', en: 'Contains sesame.' }],
    ASK,
  ],
}
