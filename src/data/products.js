/* OTOMATİK ÜRETİLDİ — scripts/sync-products.mjs, 2026-12-04T05:30:41.986Z.
   Ürünleri yönetici panelinden değiştirin; bu dosya her build'de yeniden yazılır. */
export const products = [
  {
    "id": "cerceve",
    "category": "bal",
    "stock": "in",
    "name": {
      "ar": "عسل بالشمع",
      "en": "Comb honey",
      "tr": "Petek bal"
    },
    "note": {
      "ar": "شمع مقطّع في علبة مغلقة.",
      "en": "Cut comb in a sealed tray.",
      "tr": "Kesilmiş petek, kapalı kapta."
    },
    "variants": [
      {
        "id": "1kg",
        "label": "1 kg",
        "price": 1100
      },
      {
        "id": "tam",
        "label": {
          "ar": "إطار كامل (~2.5 كغ)",
          "en": "Whole frame (~2.5 kg)",
          "tr": "Tam çerçeve (~2,5 kg)"
        },
        "price": 2600
      }
    ],
    "images": []
  },
  {
    "id": "karakovan",
    "category": "bal",
    "stock": "in",
    "name": {
      "ar": "عسل كاراكوفان",
      "en": "Karakovan honey",
      "tr": "Karakovan balı"
    },
    "note": {
      "ar": "شمع كاراكوفان طبيعي يُباع مقطّعًا.",
      "en": "Natural karakovan comb, sold by the cut.",
      "tr": "Doğal karakovan peteği, kesilerek satılır."
    },
    "variants": [
      {
        "id": "500g",
        "label": "500 g",
        "price": 900
      },
      {
        "id": "1kg",
        "label": "1 kg",
        "price": 1700
      }
    ],
    "images": []
  },
  {
    "id": "sepet-karakovan",
    "category": "bal",
    "stock": "in",
    "name": {
      "ar": "عسل كاراكوفان السلة",
      "en": "Basket karakovan honey",
      "tr": "Sepet karakovan balı"
    },
    "note": {
      "ar": "شمع كاراكوفان السلة.",
      "en": "Basket karakovan comb.",
      "tr": "Sepet karakovan peteği."
    },
    "variants": [
      {
        "id": "tek",
        "label": {
          "ar": "قطعة",
          "en": "Piece",
          "tr": "Adet"
        },
        "price": null
      }
    ],
    "images": []
  },
  {
    "id": "kaya-bali",
    "category": "bal",
    "stock": "in",
    "name": {
      "ar": "عسل الصخور",
      "en": "Rock honey",
      "tr": "Kaya balı"
    },
    "note": {
      "ar": "عسل الصخور بالشمع.",
      "en": "Rock honey in the comb.",
      "tr": "Petekli kaya balı."
    },
    "variants": [
      {
        "id": "tek",
        "label": {
          "ar": "قطعة",
          "en": "Piece",
          "tr": "Adet"
        },
        "price": null
      }
    ],
    "images": []
  },
  {
    "id": "cember-bal",
    "category": "bal",
    "stock": "in",
    "name": {
      "ar": "عسل الشمع الدائري",
      "en": "Round comb honey",
      "tr": "Çember bal"
    },
    "note": {
      "ar": "قرص شمع كامل في إطار دائري.",
      "en": "A whole comb in a round frame.",
      "tr": "Çember içinde bütün petek."
    },
    "variants": [
      {
        "id": "tek",
        "label": {
          "ar": "قطعة",
          "en": "Piece",
          "tr": "Adet"
        },
        "price": null
      }
    ],
    "images": []
  },
  {
    "id": "polenli-pergali-bal",
    "category": "bal",
    "stock": "in",
    "name": {
      "ar": "عسل بالشمع مع حبوب اللقاح وخبز النحل",
      "en": "Comb honey with pollen and bee bread",
      "tr": "Polenli pergalı bal"
    },
    "note": {
      "ar": "عسل بالشمع يحتوي على حبوب اللقاح وخبز النحل.",
      "en": "Comb honey with pollen and bee bread in the cells.",
      "tr": "Polen ve perga içeren petek bal."
    },
    "variants": [
      {
        "id": "tek",
        "label": {
          "ar": "قطعة",
          "en": "Piece",
          "tr": "Adet"
        },
        "price": null
      }
    ],
    "images": []
  },
  {
    "id": "suzme",
    "category": "bal",
    "stock": "in",
    "name": {
      "ar": "عسل أزهار مصفّى",
      "en": "Strained blossom honey",
      "tr": "Süzme çiçek balı"
    },
    "note": {
      "ar": "في برطمان زجاجي يحمل اسم إر بيرواري.",
      "en": "In an Er Pervari labelled glass jar.",
      "tr": "Er Pervari etiketli cam kavanozda."
    },
    "variants": [
      {
        "id": "500g",
        "label": "500 g",
        "price": 450
      },
      {
        "id": "1kg",
        "label": "1 kg",
        "price": 850
      }
    ],
    "images": []
  },
  {
    "id": "suzme-yayla",
    "category": "bal",
    "stock": "in",
    "name": {
      "ar": "عسل المرتفعات المصفّى",
      "en": "Strained highland honey",
      "tr": "Süzme yayla balı"
    },
    "note": {
      "ar": "في برطمان زجاجي مغطّى بالقماش.",
      "en": "In a cloth-topped glass jar.",
      "tr": "Bezli cam kavanozda."
    },
    "variants": [
      {
        "id": "tek",
        "label": {
          "ar": "برطمان",
          "en": "Jar",
          "tr": "Kavanoz"
        },
        "price": null
      }
    ],
    "images": []
  },
  {
    "id": "sepet-karakovan-suzme",
    "category": "bal",
    "stock": "in",
    "name": {
      "ar": "عسل كاراكوفان السلة المصفّى",
      "en": "Strained basket karakovan honey",
      "tr": "Süzme sepet karakovan balı"
    },
    "note": {
      "ar": "في برطمان زجاجي.",
      "en": "In a glass jar.",
      "tr": "Cam kavanozda."
    },
    "variants": [
      {
        "id": "tek",
        "label": {
          "ar": "برطمان",
          "en": "Jar",
          "tr": "Kavanoz"
        },
        "price": null
      }
    ],
    "images": []
  },
  {
    "id": "kaya-bali-suzme",
    "category": "bal",
    "stock": "in",
    "name": {
      "ar": "عسل الصخور المصفّى",
      "en": "Strained rock honey",
      "tr": "Süzme kaya balı"
    },
    "note": {
      "ar": "في برطمان زجاجي.",
      "en": "In a glass jar.",
      "tr": "Cam kavanozda."
    },
    "variants": [
      {
        "id": "tek",
        "label": {
          "ar": "برطمان",
          "en": "Jar",
          "tr": "Kavanoz"
        },
        "price": null
      }
    ],
    "images": []
  },
  {
    "id": "kestane",
    "category": "bal",
    "stock": "in",
    "name": {
      "ar": "عسل الكستناء الخالص المصفّى",
      "en": "Strained pure chestnut honey",
      "tr": "Süzme saf kestane balı"
    },
    "note": {
      "ar": "في برطمان زجاجي مغطّى بالقماش.",
      "en": "In a cloth-topped glass jar.",
      "tr": "Bezli cam kavanozda."
    },
    "variants": [
      {
        "id": "tek",
        "label": {
          "ar": "برطمان",
          "en": "Jar",
          "tr": "Kavanoz"
        },
        "price": null
      }
    ],
    "images": []
  },
  {
    "id": "cam-bali",
    "category": "bal",
    "stock": "in",
    "name": {
      "ar": "عسل الصنوبر الخالص المصفّى",
      "en": "Strained pure pine honey",
      "tr": "Süzme saf çam balı"
    },
    "note": {
      "ar": "في برطمان زجاجي مغطّى بالقماش.",
      "en": "In a cloth-topped glass jar.",
      "tr": "Bezli cam kavanozda."
    },
    "variants": [
      {
        "id": "tek",
        "label": {
          "ar": "برطمان",
          "en": "Jar",
          "tr": "Kavanoz"
        },
        "price": null
      }
    ],
    "images": []
  },
  {
    "id": "krem",
    "category": "bal",
    "stock": "in",
    "name": {
      "ar": "عسل كريمي",
      "en": "Creamed honey",
      "tr": "Krem bal"
    },
    "note": {
      "ar": "في برطمان زجاجي، بقوام يُقطع بالملعقة.",
      "en": "In a glass jar, thick enough to cut with a spoon.",
      "tr": "Cam kavanozda, kaşıkla kesilen kıvamda."
    },
    "variants": [
      {
        "id": "250g",
        "label": "250 g",
        "price": 300
      },
      {
        "id": "500g",
        "label": "500 g",
        "price": 550
      }
    ],
    "images": []
  },
  {
    "id": "ari-sutu",
    "category": "ari",
    "stock": "in",
    "name": {
      "ar": "غذاء ملكات النحل",
      "en": "Royal jelly",
      "tr": "Arı sütü"
    },
    "note": {
      "ar": "في برطمان زجاجي صغير.",
      "en": "In a small glass jar.",
      "tr": "Küçük cam kavanozda."
    },
    "variants": [
      {
        "id": "tek",
        "label": {
          "ar": "برطمان",
          "en": "Jar",
          "tr": "Kavanoz"
        },
        "price": null
      }
    ],
    "images": []
  },
  {
    "id": "ari-urunleri-karisimi",
    "category": "ari",
    "stock": "in",
    "name": {
      "ar": "خليط منتجات النحل",
      "en": "Bee products blend",
      "tr": "Arı ürünleri karışımı"
    },
    "note": {
      "ar": "خليط في برطمان زجاجي.",
      "en": "A blend in a glass jar.",
      "tr": "Cam kavanozda karışım."
    },
    "variants": [
      {
        "id": "tek",
        "label": {
          "ar": "برطمان",
          "en": "Jar",
          "tr": "Kavanoz"
        },
        "price": null
      }
    ],
    "images": []
  },
  {
    "id": "propolis",
    "category": "ari",
    "stock": "in",
    "name": {
      "ar": "البروبوليس",
      "en": "Propolis",
      "tr": "Propolis"
    },
    "note": {
      "ar": "في برطمان زجاجي صغير.",
      "en": "In a small glass jar.",
      "tr": "Küçük cam kavanozda."
    },
    "variants": [
      {
        "id": "tek",
        "label": {
          "ar": "برطمان",
          "en": "Jar",
          "tr": "Kavanoz"
        },
        "price": null
      }
    ],
    "images": []
  },
  {
    "id": "polen",
    "category": "ari",
    "stock": "in",
    "name": {
      "ar": "حبوب اللقاح",
      "en": "Bee pollen",
      "tr": "Polen"
    },
    "note": {
      "ar": "حبوب لقاح مجففة في برطمان زجاجي.",
      "en": "Dried pollen in a glass jar.",
      "tr": "Cam kavanozda kurutulmuş polen."
    },
    "variants": [
      {
        "id": "250g",
        "label": "250 g",
        "price": 350
      }
    ],
    "images": []
  },
  {
    "id": "balmumu",
    "category": "ari",
    "stock": "in",
    "name": {
      "ar": "شمع العسل",
      "en": "Beeswax",
      "tr": "Bal mumu"
    },
    "note": {
      "ar": "قالب مستدير.",
      "en": "Round block.",
      "tr": "Yuvarlak kalıp."
    },
    "variants": [
      {
        "id": "tek",
        "label": {
          "ar": "قطعة",
          "en": "Piece",
          "tr": "Adet"
        },
        "price": null
      }
    ],
    "images": []
  },
  {
    "id": "dibek-kahvesi",
    "category": "kahve",
    "stock": "in",
    "name": {
      "ar": "قهوة الدبك",
      "en": "Dibek coffee",
      "tr": "Dibek kahvesi"
    },
    "note": {
      "ar": "في علبة معدنية.",
      "en": "In a tin.",
      "tr": "Teneke kutuda."
    },
    "variants": [
      {
        "id": "tek",
        "label": {
          "ar": "علبة",
          "en": "Tin",
          "tr": "Kutu"
        },
        "price": null
      }
    ],
    "images": []
  },
  {
    "id": "kurt-kahvesi",
    "category": "kahve",
    "stock": "in",
    "name": {
      "ar": "القهوة الكردية",
      "en": "Kurdish coffee",
      "tr": "Kürt kahvesi"
    },
    "note": {
      "ar": "في علبة معدنية.",
      "en": "In a tin.",
      "tr": "Teneke kutuda."
    },
    "variants": [
      {
        "id": "tek",
        "label": {
          "ar": "كيس",
          "en": "Pack",
          "tr": "Paket"
        },
        "price": null
      }
    ],
    "images": []
  },
  {
    "id": "sivi-menengic",
    "category": "kahve",
    "stock": "in",
    "name": {
      "ar": "معجون قهوة المننجج",
      "en": "Menengiç coffee paste",
      "tr": "Sıvı menengiç kahvesi"
    },
    "note": {
      "ar": "في برطمان زجاجي، بقوام المعجون.",
      "en": "In a glass jar, as a paste.",
      "tr": "Cam kavanozda, macun kıvamında."
    },
    "variants": [
      {
        "id": "tek",
        "label": {
          "ar": "برطمان",
          "en": "Jar",
          "tr": "Kavanoz"
        },
        "price": null
      }
    ],
    "images": []
  },
  {
    "id": "menengic-kahvesi",
    "category": "kahve",
    "stock": "in",
    "name": {
      "ar": "قهوة المننجج المطحونة حديثًا خشنة",
      "en": "Freshly ground coarse menengiç coffee",
      "tr": "Taze çekilmiş iri menengiç kahvesi"
    },
    "note": {
      "ar": "مطحونة حديثًا وبشكل خشن.",
      "en": "Freshly and coarsely ground.",
      "tr": "Taze çekilmiş, iri öğütülmüş."
    },
    "variants": [
      {
        "id": "tek",
        "label": {
          "ar": "كيس",
          "en": "Pack",
          "tr": "Paket"
        },
        "price": null
      }
    ],
    "images": []
  },
  {
    "id": "fistik",
    "category": "kahvalti",
    "stock": "in",
    "name": {
      "ar": "فستق سيرت المتشقق",
      "en": "Siirt pistachios (naturally open)",
      "tr": "Ana çatlak Siirt fıstığı"
    },
    "note": {
      "ar": "بقشره، متشقق طبيعيًا.",
      "en": "In shell, naturally split.",
      "tr": "Kabuklu, ana çatlak."
    },
    "variants": [
      {
        "id": "500g",
        "label": "500 g",
        "price": 650
      },
      {
        "id": "1kg",
        "label": "1 kg",
        "price": 1250
      }
    ],
    "images": []
  },
  {
    "id": "ince-kabuklu-ceviz",
    "category": "kahvalti",
    "stock": "in",
    "name": {
      "ar": "جوز رقيق القشر",
      "en": "Thin-shelled walnuts",
      "tr": "İnce kabuklu ceviz"
    },
    "note": {
      "ar": "بقشره، سهل الكسر.",
      "en": "In shell, easy to crack.",
      "tr": "Kabuklu, kolay kırılır."
    },
    "variants": [
      {
        "id": "tek",
        "label": {
          "ar": "كيس",
          "en": "Pack",
          "tr": "Paket"
        },
        "price": null
      }
    ],
    "images": []
  },
  {
    "id": "ceviz",
    "category": "kahvalti",
    "stock": "in",
    "name": {
      "ar": "جوز محلي",
      "en": "Local walnuts",
      "tr": "Yerli ceviz"
    },
    "note": {
      "ar": "محلي، بقشره.",
      "en": "Local, in shell.",
      "tr": "Kabuklu, yerli."
    },
    "variants": [
      {
        "id": "tek",
        "label": {
          "ar": "كيس",
          "en": "Pack",
          "tr": "Paket"
        },
        "price": null
      }
    ],
    "images": []
  },
  {
    "id": "pekmez",
    "category": "kahvalti",
    "stock": "in",
    "name": {
      "ar": "دبس العنب",
      "en": "Grape molasses",
      "tr": "Üzüm pekmezi"
    },
    "note": {
      "ar": "في برطمان.",
      "en": "In a jar.",
      "tr": "Kavanozda."
    },
    "variants": [
      {
        "id": "700g",
        "label": "700 g",
        "price": 220
      }
    ],
    "images": []
  },
  {
    "id": "bal-pekmezi",
    "category": "kahvalti",
    "stock": "in",
    "name": {
      "ar": "دبس البال",
      "en": "Bal pekmezi (molasses)",
      "tr": "Bal pekmezi"
    },
    "note": {
      "ar": "في برطمان.",
      "en": "In a jar.",
      "tr": "Kavanozda."
    },
    "variants": [
      {
        "id": "tek",
        "label": {
          "ar": "برطمان",
          "en": "Jar",
          "tr": "Kavanoz"
        },
        "price": null
      }
    ],
    "images": []
  },
  {
    "id": "tahin",
    "category": "kahvalti",
    "stock": "in",
    "name": {
      "ar": "طحينة محلية",
      "en": "Local tahini",
      "tr": "Yerli tahin"
    },
    "note": {
      "ar": "في برطمان.",
      "en": "In a jar.",
      "tr": "Kavanozda."
    },
    "variants": [
      {
        "id": "300g",
        "label": "300 g",
        "price": 180
      },
      {
        "id": "600g",
        "label": "600 g",
        "price": 320
      }
    ],
    "images": []
  }
]
