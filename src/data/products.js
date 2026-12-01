/* OTOMATİK ÜRETİLDİ — scripts/sync-products.mjs, 2026-12-01T06:44:15.319Z.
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
      "ar": "شمع في علبة معدنية؛ مقطّع أو كامل.",
      "en": "Comb in a tin; cut or whole.",
      "tr": "Tenekede petek; kesilmiş ya da tam."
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
      "ar": "شمع طبيعي بلا أساس جاهز، يُقطع ويُعبّأ.",
      "en": "Natural comb built without foundation. Cut and boxed.",
      "tr": "Hazır temelsiz, doğal petek. Kesilip kutulanır."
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
    "note": {},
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
    "note": {},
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
      "tr": "Süzme çiçek bal"
    },
    "note": {
      "ar": "عسل أزهار مرتفعات بيرواري في برطمان زجاجي.",
      "en": "Pervari highland blossom honey, in a glass jar.",
      "tr": "Pervari yayla çiçek balı, cam kavanozda."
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
    "id": "sepet-karakovan-suzme",
    "category": "bal",
    "stock": "in",
    "name": {
      "ar": "عسل كاراكوفان السلة المصفّى",
      "en": "Strained basket karakovan honey",
      "tr": "Sepet karakovan süzmesi"
    },
    "note": {},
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
      "tr": "Kaya balı süzmesi"
    },
    "note": {},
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
      "ar": "عسل الكستناء الخالص",
      "en": "Pure chestnut honey",
      "tr": "Saf kestane balı"
    },
    "note": {},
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
      "ar": "عسل الصنوبر الخالص",
      "en": "Pure pine honey",
      "tr": "Saf çam balı"
    },
    "note": {},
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
    "id": "ari-sutu",
    "category": "ari",
    "stock": "in",
    "name": {
      "ar": "غذاء ملكات النحل",
      "en": "Royal jelly",
      "tr": "Arı sütü"
    },
    "note": {},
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
      "ar": "حبوب لقاح مجففة.",
      "en": "Dried bee pollen.",
      "tr": "Kurutulmuş arı poleni."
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
      "ar": "قالب شمع مستدير ورقائق شمع.",
      "en": "Round beeswax block and comb sheet.",
      "tr": "Yuvarlak kalıp balmumu ve petek levhası."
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
    "id": "menengic-kahvesi",
    "category": "kahve",
    "stock": "in",
    "name": {
      "ar": "قهوة المننجج",
      "en": "Menengiç coffee",
      "tr": "Menengiç kahvesi"
    },
    "note": {
      "ar": "قهوة المننجج جودي، في كيس.",
      "en": "Cudi menengiç (terebinth) coffee, in a pack.",
      "tr": "Cudi menengiç kahvesi, paket."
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
    "id": "dibek-kahvesi",
    "category": "kahve",
    "stock": "in",
    "name": {
      "ar": "قهوة الدبك",
      "en": "Dibek coffee",
      "tr": "Dibek kahvesi"
    },
    "note": {
      "ar": "قهوة الدبك جودي نوح، في علبة معدنية.",
      "en": "Cudi Nuh dibek coffee, in a tin.",
      "tr": "Cudi Nuh dibek kahvesi, teneke kutuda."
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
    "note": {},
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
      "ar": "فستق سيرت",
      "en": "Siirt pistachios",
      "tr": "Siirt fıstığı"
    },
    "note": {
      "ar": "بقشره، محمّص.",
      "en": "In shell, roasted.",
      "tr": "Kabuklu, kavrulmuş."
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
    "id": "ceviz",
    "category": "kahvalti",
    "stock": "in",
    "name": {
      "ar": "جوز محلي بقشره",
      "en": "Local walnuts in shell",
      "tr": "Yerli kabuklu ceviz"
    },
    "note": {},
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
    "note": {},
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
    "id": "balli-dilme",
    "category": "kahvalti",
    "stock": "in",
    "name": {
      "ar": "باللي ديلمه",
      "en": "Ballı dilme",
      "tr": "Ballı dilme"
    },
    "note": {},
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
    "id": "tahin",
    "category": "kahvalti",
    "stock": "in",
    "name": {
      "ar": "طحينة",
      "en": "Tahini",
      "tr": "Tahin"
    },
    "note": {
      "ar": "تُخلط مع العسل أو الدبس للفطور.",
      "en": "Mix with honey or molasses for breakfast.",
      "tr": "Balla ya da pekmezle karıştırıp kahvaltıda."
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
