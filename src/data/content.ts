export interface Asset {
  type: "img" | "video";
  src: string;
  srcMob?: string;
  alt?: string;
  poster?: string;
  posterMob?: string;
}

export interface ContentItem {
  title: string;
  subTitle: string;
  asset: Asset;
  description: string;
}

export interface SectionDetail {
  title: {
    img: string;
    text: string;
  };
  content: ContentItem[];
  cta?: {
    label: string;
    href: string;
  };
}

export interface MenuItem {
  title: string;
  url: string;
  isAnchor: boolean;
  img: string;
}

export interface HypernovaData {
  global: {
    shopNow: Record<string, any>;
  };
  hero: {
    title: string;
    subtitle: string;
    video: {
      src: string;
      srcMob: string;
      poster: string;
      posterMob: string;
    }
  };
  menu: Record<string, MenuItem>;
  canvasBkg: {
    sections: Record<string, string>;
    colorVariant: {
      black: string;
      sand: string;
    };
  };
  details: Record<string, SectionDetail>;
  productSpecs?: Record<string, {
    title: string;
    items: Array<{
      label: string;
      value: string;
      icon: string;
    }>;
  }>;
}

export const HYPERNOVA_DATA: HypernovaData = {
  global: {
    shopNow: {},
  },
  hero: {
    title: "Premium Go'zallik To'plami",
    subtitle: "Yuqori sifat. Mukammal parvarish.",
    video: {
      src: "/main.mp4",
      srcMob: "/main.mp4",
      poster: "https://media.ray-ban.com/2025/MetaDisplay/LP/00_Hero/Hero_XL.jpg",
      posterMob: "https://media.ray-ban.com/2025/MetaDisplay/LP/00_Hero/Hero_S.jpg",
    },
  },
  menu: {
    "section-1": {
      title: "Eksklyuziv Atirlar",
      url: "section-1",
      isAnchor: true,
      img: "https://media.ray-ban.com/2025/MetaDisplay/LP/01_Display/00_Display.jpg?hyperbypass=ok",
    },
    "section-new": {
      title: "Yuz Parvarishi",
      url: "section-new",
      isAnchor: true,
      img: "https://media.ray-ban.com/2025/MetaDisplay/LP/01_Display/00_Display.jpg?hyperbypass=ok",
    },
    "section-new-2": {
      title: "Soch Parvarishi",
      url: "section-new-2",
      isAnchor: true,
      img: "https://media.ray-ban.com/2025/MetaDisplay/LP/01_Display/00_Display.jpg?hyperbypass=ok",
    },
    "section-new-3": {
      title: "Tabiiy Parvarish",
      url: "section-new-3",
      isAnchor: true,
      img: "https://media.ray-ban.com/2025/MetaDisplay/LP/01_Display/00_Display.jpg?hyperbypass=ok",
    },
    prodDetails: {
      title: "Product details",
      url: "prodSelector",
      isAnchor: true,
      img: "https://media.ray-ban.com/2025/MetaDisplay/LP/05_Details/00_Details.jpg?hyperbypass=ok",
    },
  },
  canvasBkg: {
    sections: {
      "section-1": "/image1.jpg",
      "section-new": "/image2.jpg",
      "section-new-2": "/image3.jpg",
      "section-new-3": "/image4.png",
    },
    colorVariant: {
      black: "https://media.ray-ban.com/2025/MetaDisplay/LP/05_Details/Black",
      sand: "https://media.ray-ban.com/2025/MetaDisplay/LP/05_Details/Sand",
    },
  },
  details: {
    "section-1": {
      title: {
        img: "https://media.ray-ban.com/2025/MetaDisplay/LP/01_Display/00_Display.jpg?hyperbypass=ok",
        text: "Eksklyuziv Atirlar",
      },
      content: [
        {
          title: "Betakror ifor",
          subTitle: "Sizning shaxsiyligingiz ramzi",
          asset: {
            type: "img",
            src: "/Parfume1.webp",
            alt: "Eksklyuziv Atirlar 1",
          },
          description: "Bizning eksklyuziv atirlar to'plamimiz bilan o'ziga xosligingizni namoyon eting. Har bir ifor uzoq vaqt saqlanib turadi va sizga ishonch bag'ishlaydi. Tabiiy ingredientlardan tayyorlangan bu atirlar har qanday vaziyat uchun mukammal tanlovdir.",
        },
        {
          title: "Tabiat nafasi",
          subTitle: "Har bir tomchida tabiat",
          asset: {
            type: "img",
            src: "/Parfume2.webp",
            alt: "Eksklyuziv Atirlar 2",
          },
          description: "Tabiatning eng sof ne'matlaridan ilhomlangan holda yaratilgan atirlarimiz sizga kun davomida tetiklik va yengillik baxsh etadi. Gullar va mevalarning uyg'unligi sizni yangi sarguzashtlarga chorlaydi.",
        },
      ],
      cta: {
        label: "Mahsulotlarni ko'rish",
        href: "#"
      }
    },
    "section-new": {
      title: {
        img: "https://media.ray-ban.com/2025/MetaDisplay/LP/01_Display/00_Display.jpg?hyperbypass=ok",
        text: "Yuz Parvarishi",
      },
      content: [
        {
          title: "Sog'lom teri siri",
          subTitle: "Yoshlik va go'zallikni saqlang",
          asset: {
            type: "img",
            src: "/skincare1.webp",
            alt: "Yuz Parvarishi 1",
          },
          description: "Yuz teringizni chuqur oziqlantiruvchi va namlantiruvchi vositalarimiz bilan parvarish qiling. Bizning mahsulotlarimiz teringizni yoshartiradi, ajinlarni kamaytiradi va tabiiy nurni qaytaradi. Har kuni oynada o'z aksingizdan zavqlaning.",
        },
        {
          title: "Mukammal tozalash",
          subTitle: "Toza va tiniq yuz",
          asset: {
            type: "img",
            src: "/skincare2.webp",
            alt: "Yuz Parvarishi 2",
          },
          description: "Teringizni kundalik ifloslanishlardan tozalash uchun bizning yumshoq tozalovchi vositalarimizdan foydalaning. Ular teringizni quritmasdan chuqur tozalaydi, teshiklarni ochadi va terining nafas olishiga yordam beradi.",
        },
      ],
      cta: {
        label: "Mahsulotlarni ko'rish",
        href: "#"
      }
    },
    "section-new-2": {
      title: {
        img: "https://media.ray-ban.com/2025/MetaDisplay/LP/01_Display/00_Display.jpg?hyperbypass=ok",
        text: "Soch Parvarishi",
      },
      content: [
        {
          title: "Kuchli va jilokor sochlar",
          subTitle: "Sochlaringizga yangi hayot bag'ishlang",
          asset: {
            type: "img",
            src: "/haircare1.webp",
            alt: "Soch Parvarishi 1",
          },
          description: "Sochlaringizni ildizdan uchigacha mustahkamlovchi shampun va balzamlarimiz bilan parvarish qiling. Ular sochlaringizga tabiiy jilo beradi, to'kilishini oldini oladi va oson taralishini ta'minlaydi.",
        },
        {
          title: "Professional parvarish",
          subTitle: "Uy sharoitida salon natijasi",
          asset: {
            type: "img",
            src: "/haircare2.webp",
            alt: "Soch Parvarishi 2",
          },
          description: "Sochlaringizni qayta tiklovchi maskalar va yog'larimiz yordamida shikastlangan sochlarni davolang. Bizning formulalarimiz sochlarni ichkaridan oziqlantiradi va ularni sog'lom va chiroyli ko'rinishga keltirada.",
        },
      ],
      cta: {
        label: "Mahsulotlarni ko'rish",
        href: "#"
      }
    },
    "section-new-3": {
      title: {
        img: "https://media.ray-ban.com/2025/MetaDisplay/LP/01_Display/00_Display.jpg?hyperbypass=ok",
        text: "Tabiiy Parvarish",
      },
      content: [
        {
          title: "Tabiat in'omi",
          subTitle: "100% organik mahsulotlar",
          asset: {
            type: "img",
            src: "/makeup1.webp",
            alt: "Tabiiy Parvarish 1",
          },
          description: "Kimyoviy qo'shimchalarsiz, faqat tabiiy ingredientlardan tayyorlangan mahsulotlarimiz bilan tanishing. Ular teringiz va sochlaringiz uchun xavfsiz va samarali parvarishni ta'minlaydi. Tabiat bilan uyg'unlikda go'zallikka erishing.",
        },
        {
          title: "Ekologik toza",
          subTitle: "Sayyoramizni asraymiz",
          asset: {
            type: "img",
            src: "/makeup2.webp",
            alt: "Tabiiy Parvarish 2",
          },
          description: "Bizning mahsulotlarimiz nafaqat siz uchun, balki atrof-muhit uchun ham xavfsizdir. Qayta ishlanadigan qadoqlar va shafqatsiz ishlab chiqarish jarayoni bizning asosiy qadriyatlarimizdir. Go'zallik va mas'uliyat birga.",
        },
      ],
      cta: {
        label: "Mahsulotlarni ko'rish",
        href: "#"
      }
    },
  },
  productSpecs: {
    frame: {
      title: "Parvarish",
      items: [
        { label: "Teri parvarishi", value: "Tabiiy va sog'lom ko'rinish", icon: "01_Material" },
        { label: "Yuz parvarishi", value: "Yoshartiruvchi va tozalovchi", icon: "02_Weight" },
        { label: "Og'iz bo'shlig'i parvarishi", value: "Toza nafas va oqartirish", icon: "03_Size" },
        { label: "Qo‘l terisi parvarishi", value: "Yumshoqlik va himoya", icon: "03_Size" },
        { label: "Soch parvarishi", value: "Mustahkam va jilokor sochlar", icon: "04_Size" },
        { label: "Shaxsiy gigiyena", value: "Kun boyi tozalik hissiyoti", icon: "05_Size" },
        { label: "Tana parvarishi", value: "Silliq va mayin teri", icon: "06_Size" },
      ]
    },
    wristband: {
      title: "Makiyaj",
      items: [
        { label: "Tirnoqlar", value: "Mustahkam va yorqin", icon: "40_Nails" },
        { label: "Paletka", value: "Ranglar xilma-xilligi", icon: "41_Palette" },
        { label: "Sponjlar va cho'tkalar", value: "Mukammal pardoz uchun", icon: "42_Tools" },
        { label: "Terini tozalash uchun", value: "Yumshoq tozalash", icon: "43_Cleanse" },
        { label: "Aksessuarlar", value: "Qulay va zamonaviy", icon: "44_Accessory" },
        { label: "Ko'zlar", value: "Jozibali nigoh", icon: "45_Eyes" },
        { label: "Makiyajni tozalash vositasi", value: "Tez va samarali", icon: "46_Remover" },
      ]
    },
    lens: {
      title: "Parfyumeriya",
      items: [
        { label: "Erkaklar parfyumlari", value: "Kuch va ishonch", icon: "60_MenPerfume" },
        { label: "Aksessuarlar", value: "Qulaylik va uslub", icon: "61_Accessory" },
        { label: "Atomayzerlar", value: "Sayohat uchun qulay", icon: "62_Atomizer" },
        { label: "Uniseks", value: "Barcha uchun mos", icon: "63_Unisex" },
        { label: "Ayollar parfyumlari", value: "Nafislik va joziba", icon: "64_WomenPerfume" },
      ]
    }
  }
};
