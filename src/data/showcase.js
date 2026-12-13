/* Ana sayfa kategori vitrinleri ve dükkân galerisi (src/components/Showcase.jsx).
   Görseller sahibin kendi çekimleri (scripts/photos/urun-fotolari.py). Metinler ürün türüne dair genel
   bilgi; sağlık/şifa, "organik", "%100 doğal" iddiası yok. */

/* Sahibin isteğiyle (2026-12-13) vitrinlerde başlık, anlatım ve ürün etiketleri yok: bal ve arı ürünlerinde
   yalnızca fotoğraf, kahvede menengiç açıklaması, kahvaltılıkta fotoğraftaki ürünün adı. */
export const showcase = [
  { cat: 'bal', img: 'urun/karakovan-1' },
  { cat: 'ari', img: 'urun/polen-1' },
  {
    cat: 'kahve',
    img: 'urun/menengic-kahvesi-1',
    product: 'menengic-kahvesi',
    // Sahibin menengiç metni; ürün sayfasındaki açıklamayla aynı (productInfo.js).
    body: {
      tr: 'Menengiç (Pistacia terebinthus), yöreye göre çitlembik, bıttım, çedene, melengiç gibi isimlerle de bilinen, Antep fıstığıyla akraba yabani bir ağaçtır. Özellikle Akdeniz, Ege ve Güneydoğu Anadolu’nun (Gaziantep dahil) kurak, taşlık bölgelerinde doğal olarak yetişir. Küçük, yağlı meyveleri toplanır, kurutulur, kavrulur ve öğütülerek kullanılır.',
      en: 'Menengiç (Pistacia terebinthus), also known locally as çitlembik, bıttım, çedene or melengiç, is a wild tree related to the pistachio. It grows naturally in the dry, stony lands of the Mediterranean, the Aegean and south-eastern Anatolia, Gaziantep included. Its small, oily fruits are picked, dried, roasted and ground.',
      ar: 'المننجج (Pistacia terebinthus)، ويُعرف محليًا بأسماء مثل جتلمبيك وبطّم، شجرة برية من أقارب الفستق. تنمو طبيعيًا في الأراضي الجافة الصخرية في البحر المتوسط وبحر إيجه وجنوب شرق الأناضول، ومنها غازي عنتاب. تُقطف ثمارها الصغيرة الزيتية وتُجفف وتُحمّص وتُطحن.',
    },
  },
  { cat: 'kahvalti', img: 'urun/fistik-1', product: 'fistik' },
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
