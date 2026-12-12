/* Ana sayfa kategori vitrinleri ve dükkân galerisi (src/components/Showcase.jsx).
   Görseller sahibin kendi çekimleri (scripts/photos/urun-fotolari.py). Metinler ürün türüne dair genel
   bilgi; sağlık/şifa, "organik", "%100 doğal" iddiası yok. */

export const showcase = [
  {
    cat: 'bal',
    img: 'urun/karakovan-1',
    title: { tr: 'Karakovan, petek ve süzme bal', en: 'Karakovan, comb and strained honey', ar: 'عسل كاراكوفان والشمع والمصفّى' },
    body: {
      tr: 'Arının kendi ördüğü karakovan peteğinden tenekede petek bala, kestaneden çama, kaya balından sepet karakovan süzmesine. Peteği kaşıkla kesip çiğnemek isteyene de kavanozdan akıtmak isteyene de tezgâhta bir bal var.',
      en: 'From karakovan comb built entirely by the bees to comb honey in a tin, chestnut, pine, rock honey and strained basket karakovan. Whether you like to cut and chew the comb or pour from the jar, there is a honey on the counter for you.',
      ar: 'من شمع كاراكوفان الذي يبنيه النحل بالكامل إلى عسل الشمع في العلب، والكستناء والصنوبر وعسل الصخور وعسل كاراكوفان السلة المصفّى. لكل ذوق عسل على البسطة.',
    },
  },
  {
    cat: 'ari',
    img: 'urun/polen-1',
    title: { tr: 'Arı ürünleri', en: 'Bee products', ar: 'منتجات النحل' },
    body: {
      tr: 'Kovanın baldan başka verdikleri: kurutulmuş polen, arı sütü, propolis, bal mumu ve arı ürünleri karışımı. Her birinin nasıl saklanacağını ve tüketileceğini ürün sayfasında anlattık; sorunuz olursa WhatsApp’tan yazın.',
      en: 'What the hive gives besides honey: dried pollen, royal jelly, propolis and beeswax. Each product page explains how to store and use it; message us on WhatsApp with any question.',
      ar: 'ما تعطيه الخلية غير العسل: حبوب اللقاح المجففة وغذاء ملكات النحل والبروبوليس وشمع العسل. شرحنا طريقة الحفظ والاستخدام في صفحة كل منتج.',
    },
  },
  {
    cat: 'kahve',
    img: 'urun/menengic-kahvesi-1',
    title: { tr: 'Menengiç, dibek ve Kürt kahvesi', en: 'Menengiç, dibek and Kurdish coffee', ar: 'قهوة المننجج والدبك والقهوة الكردية' },
    body: {
      tr: 'Güneydoğu’nun geleneksel kahveleri: taze çekilmiş iri menengiç ve sıvı menengiç, taş dibekte dövülen dibek kahvesi ve Kürt kahvesi. Cezvede, sütle ya da suyla.',
      en: 'Traditional coffees of the southeast: menengiç made from wild pistachio, dibek coffee pounded in a stone mortar, and Kurdish coffee. Brewed in a cezve with milk or water.',
      ar: 'قهوات الجنوب الشرقي التقليدية: المننجج من الفستق البري، وقهوة الدبك المدقوقة في الهاون الحجري، والقهوة الكردية.',
    },
  },
  {
    cat: 'kahvalti',
    img: 'urun/fistik-1',
    title: { tr: 'Kahvaltılıklar ve kuruyemiş', en: 'Breakfast and nuts', ar: 'الفطور والمكسرات' },
    body: {
      tr: 'Balın yanına yakışanlar: ana çatlak Siirt fıstığı, yerli ve ince kabuklu ceviz, üzüm pekmezi, bal pekmezi ve yerli tahin. Tahini pekmezle karıştırıp ekmeğe sürmek bu tezgâhın klasiği.',
      en: 'What goes well with honey: naturally split Siirt pistachios, local and thin-shelled walnuts, grape molasses, bal pekmezi and local tahini. Tahini stirred into molasses on bread is a classic here.',
      ar: 'ما يليق بجانب العسل: فستق سيرت، الجوز المحلي، دبس العنب، الطحينة وغيرها.',
    },
  },
]

export const gallery = {
  title: { tr: 'İş yerimizden kareler', en: 'From the shop', ar: 'من المتجر' },
  lede: {
    tr: 'Bakırcılar Çarşısı No: 32A. Altıgen raflar, petek dolapları, kavanoz kavanoz bal.',
    en: 'Bakırcılar Çarşısı No: 32A. Hexagon shelves, comb cabinets and jar after jar of honey.',
    ar: 'سوق النحاسين رقم 32A. رفوف سداسية وخزائن الشمع وبرطمانات العسل.',
  },
  alt: { tr: 'Er Pervari Bal iş yerinden bir kare', en: 'A view of the Er Pervari Bal shop', ar: 'لقطة من متجر إر بيرواري للعسل' },
  photos: Array.from({ length: 10 }, (_, i) => `galeri/dukkan-${i + 1}`),
}
