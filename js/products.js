/**
 * FLORE - Florist & Home Decor
 * Products Database & Helpers
 * 
 * Data katalog 72 produk lengkap dengan 5 kategori utama, sistem variasi dinamis,
 * foto berkualitas tinggi, spesifikasi, dan fungsi pembantu (query, search, filter, kalkulasi harga).
 */

const FLORE_CATEGORIES = [
  { id: "all", name: "All Collections", icon: "ri-apps-line", count: 72 },
  { id: "fresh-flowers", name: "Fresh Flowers", icon: "ri-flower-line", description: "Bunga potong segar pilihan kualitas Grade A dan Premium langsung dari kebun.", count: 24 },
  { id: "leaves-greenery", name: "Leaves & Greenery", icon: "ri-leaf-line", description: "Dedaunan dekoratif dan foliage segar untuk menyempurnakan keindahan rangkaian.", count: 11 },
  { id: "bouquets", name: "Flower Bouquets", icon: "ri-gift-line", description: "Koleksi buket bunga siap pesan untuk hadiah wisuda, ulang tahun, dan perayaan manis.", count: 10 },
  { id: "vases-pots", name: "Vases & Pots", icon: "ri-cup-line", description: "Vas kaca, keramik estetik, dan pot minimalis pelengkap dekorasi interior rumah.", count: 15 },
  { id: "accessories", name: "Flower Care & Accessories", icon: "ri-scissors-cut-line", description: "Nutrisi bunga, gunting florist, pita satin, kertas wrapping, dan aksesoris.", count: 12 }
];

const FLORE_PRODUCTS = [
  // ==========================================
  // A. FRESH FLOWERS (24 Produk)
  // ==========================================
  {
    id: "ff-01",
    name: "Mawar Fresh Grade A",
    category: "fresh-flowers",
    categoryName: "Fresh Flowers",
    basePrice: 15000,
    originalPrice: 18000,
    badge: "Best Seller",
    rating: 4.9,
    reviewsCount: 128,
    image: "assets/images/rosegradea.jpg",
    shortDescription: "Mawar potong lokal kualitas Grade A dengan kelopak tebal, warna cerah, dan aroma lembut menawan.",
    description: "Mawar Fresh Grade A dipanen segar setiap pagi langsung dari petani mitra di dataran tinggi. Memiliki kelopak bunga yang padat, tangkai yang kokoh, dan daya tahan mekar hingga 5-7 hari dalam vas berair bersih. Cocok untuk hadiah romantis, meja ruang tamu, maupun elemen buket kreasi.",
    specifications: {
      origin: "Bandungan & Batu Dataran Tinggi",
      stemLength: "45 - 55 cm",
      vaseLife: "5 - 7 hari",
      fragrance: "Lembut & Alami"
    },
    inStock: true,
    stock: 150,
    variations: [
      {
        id: "color",
        label: "Pilihan Warna",
        options: [
          { id: "merah", name: "Merah Merona (Classic Red)", hex: "#C8102E", priceDelta: 0 },
          { id: "putih", name: "Putih Murni (Pure White)", hex: "#F5F5F5", priceDelta: 0 },
          { id: "soft-pink", name: "Soft Pink Blush", hex: "#F4C2C2", priceDelta: 0 },
          { id: "peach", name: "Warm Peach", hex: "#FFDAB9", priceDelta: 2000 },
          { id: "kuning", name: "Sunny Yellow", hex: "#FFD700", priceDelta: 2000 }
        ]
      },
      {
        id: "quantity",
        label: "Jumlah Tangkai",
        options: [
          { id: "1-stem", name: "1 Tangkai", priceMultiplier: 1, stemCount: 1 },
          { id: "3-stems", name: "3 Tangkai (Bundle Mini)", priceMultiplier: 2.8, stemCount: 3 },
          { id: "6-stems", name: "6 Tangkai (Half Dozen)", priceMultiplier: 5.3, stemCount: 6 },
          { id: "12-stems", name: "12 Tangkai (One Dozen)", priceMultiplier: 10, stemCount: 12 }
        ]
      },
      {
        id: "size",
        label: "Ukuran Kelopak",
        options: [
          { id: "standard", name: "Standard Bloom", priceDelta: 0 },
          { id: "large", name: "Large Bloom (+Rp 5.000)", priceDelta: 5000 }
        ]
      }
    ]
  },
  {
    id: "ff-02",
    name: "Mawar Premium Dutch Variety",
    category: "fresh-flowers",
    categoryName: "Fresh Flowers",
    basePrice: 28000,
    originalPrice: 35000,
    badge: "Signature",
    rating: 5.0,
    reviewsCount: 86,
    image: "assets/images/8319bf5015fcd864a8699a245686a302.jpg",
    shortDescription: "Mawar varietas Belanda berdiameter bunga ekstra besar, helai kelopak berlapis ganda mewah.",
    description: "Koleksi mawar premium varietas impor yang dibudidayakan secara greenhouse presisi. Kelopak berlapis lebih dari 40 lembar dengan durabilitas mekar sangat prima hingga 9-10 hari. Memberikan kesan sangat eksklusif dan mewah untuk momen istimewa.",
    specifications: {
      origin: "Ecuador / Dutch Variety Greenhouse",
      stemLength: "60 - 70 cm",
      vaseLife: "8 - 10 hari",
      fragrance: "Floral Premium"
    },
    inStock: true,
    stock: 90,
    variations: [
      {
        id: "color",
        label: "Warna Bunga",
        options: [
          { id: "velvet-red", name: "Deep Velvet Red", hex: "#800020", priceDelta: 0 },
          { id: "cappuccino", name: "Cappuccino Vintage Latte", hex: "#C3A68F", priceDelta: 5000 },
          { id: "quicksand", name: "Quicksand Cream Nude", hex: "#E8D8C8", priceDelta: 5000 },
          { id: "dusty-pink", name: "Dusty Antique Pink", hex: "#D9A7B5", priceDelta: 3000 }
        ]
      },
      {
        id: "quantity",
        label: "Jumlah Tangkai",
        options: [
          { id: "1-stem", name: "1 Tangkai", priceMultiplier: 1, stemCount: 1 },
          { id: "3-stems", name: "3 Tangkai", priceMultiplier: 2.85, stemCount: 3 },
          { id: "6-stems", name: "6 Tangkai", priceMultiplier: 5.4, stemCount: 6 },
          { id: "10-stems", name: "10 Tangkai (Exclusive Pack)", priceMultiplier: 8.8, stemCount: 10 }
        ]
      }
    ]
  },
  {
    id: "ff-03",
    name: "Lily Oriental Casablanca",
    category: "fresh-flowers",
    categoryName: "Fresh Flowers",
    basePrice: 45000,
    originalPrice: null,
    badge: "Best Seller",
    rating: 4.8,
    reviewsCount: 64,
    image: "assets/images/WhatsApp Image 2026-12-03 at 13.16.17.jpeg",
    shortDescription: "Bunga Lily Oriental beraroma harum semerbak dengan 3-5 kuntum kuncup & mekar per tangkai.",
    description: "Lily Oriental terkenal dengan aromanya yang manis, elegan, dan menenangkan. Setiap tangkai kokoh memiliki 3 hingga 5 kuntum bunga yang akan mekar secara bertahap selama lebih dari satu minggu. Hadirkan nuansa kemewahan sejati di ruangan Anda.",
    specifications: {
      origin: "Cianjur Highland Greenhouse",
      stemLength: "70 - 80 cm",
      vaseLife: "7 - 12 hari",
      fragrance: "Sangat Harum Semerbak"
    },
    inStock: true,
    stock: 45,
    variations: [
      {
        id: "color",
        label: "Pilihan Warna Lily",
        options: [
          { id: "pure-white", name: "Casablanca White", hex: "#FFFFFF", priceDelta: 0 },
          { id: "stargazer-pink", name: "Stargazer Vibrant Pink", hex: "#E75480", priceDelta: 3000 },
          { id: "yellow-bellona", name: "Bright Yellow Bellona", hex: "#FFEA00", priceDelta: 2000 }
        ]
      },
      {
        id: "quantity",
        label: "Jumlah Tangkai",
        options: [
          { id: "1-stem", name: "1 Tangkai (3-5 Kuntum)", priceMultiplier: 1, stemCount: 1 },
          { id: "3-stems", name: "3 Tangkai (Bundle Spesial)", priceMultiplier: 2.9, stemCount: 3 },
          { id: "5-stems", name: "5 Tangkai (Grand Lily)", priceMultiplier: 4.7, stemCount: 5 }
        ]
      }
    ]
  },
  {
    id: "ff-04",
    name: "Lily Asiatic Non-Aromatic",
    category: "fresh-flowers",
    categoryName: "Fresh Flowers",
    basePrice: 32000,
    originalPrice: null,
    badge: null,
    rating: 4.7,
    reviewsCount: 39,
    image: "https://images.unsplash.com/photo-1508610048659-a06b669e3321?auto=format&fit=crop&w=800&q=80",
    shortDescription: "Lily cantik beraneka warna ceria tanpa aroma tajam, ramah bagi yang sensitif aroma.",
    description: "Bagi Anda yang menyukai bentuk megah bunga lily namun sensitif terhadap aroma wangi yang pekat, Asiatic Lily adalah pilihan sempurna. Tersedia dalam spektrum warna hangat dari oranye cerah, kuning, hingga merah marun.",
    specifications: {
      origin: "Jawa Timur Highland",
      stemLength: "60 - 70 cm",
      vaseLife: "7 - 10 hari",
      fragrance: "Unscented (Tanpa Bau)"
    },
    inStock: true,
    stock: 50,
    variations: [
      {
        id: "color",
        label: "Warna Bunga",
        options: [
          { id: "orange", name: "Sunset Orange", hex: "#FF7F00", priceDelta: 0 },
          { id: "yellow", name: "Golden Canary Yellow", hex: "#FFDF00", priceDelta: 0 },
          { id: "deep-red", name: "Royal Scarlet Red", hex: "#B22222", priceDelta: 2000 }
        ]
      },
      {
        id: "quantity",
        label: "Tangkai",
        options: [
          { id: "1-stem", name: "1 Tangkai", priceMultiplier: 1 },
          { id: "3-stems", name: "3 Tangkai", priceMultiplier: 2.85 },
          { id: "5-stems", name: "5 Tangkai", priceMultiplier: 4.6 }
        ]
      }
    ]
  },
  {
    id: "ff-05",
    name: "Tulip Holland Import",
    category: "fresh-flowers",
    categoryName: "Fresh Flowers",
    basePrice: 38000,
    originalPrice: 45000,
    badge: "Sale",
    rating: 4.9,
    reviewsCount: 92,
    image: "https://images.unsplash.com/photo-1520763185298-1b434c919102?auto=format&fit=crop&w=800&q=80",
    shortDescription: "Tulip segar impor Belanda dengan kuncup elegan dan kelopak bertekstur sutra halus.",
    description: "Simbol cinta sempurna dan kesederhanaan modern. Tulip didatangkan langsung dengan rantai pendingin cold-chain terstandar agar kuncup tetap renyah dan segar setibanya di vas Anda.",
    specifications: {
      origin: "Belanda (Holland Import)",
      stemLength: "40 - 50 cm",
      vaseLife: "5 - 7 hari",
      fragrance: "Segar Alami"
    },
    inStock: true,
    stock: 75,
    variations: [
      {
        id: "color",
        label: "Warna Tulip",
        options: [
          { id: "pink", name: "Blush Baby Pink", hex: "#F8B9D4", priceDelta: 0 },
          { id: "white", name: "Snow White", hex: "#FFFFFF", priceDelta: 0 },
          { id: "purple", name: "Lilac Lavender", hex: "#C8A2C8", priceDelta: 2000 },
          { id: "yellow", name: "Sunshine Yellow", hex: "#FFEB3B", priceDelta: 0 },
          { id: "red", name: "Scarlet Love Red", hex: "#E53935", priceDelta: 0 }
        ]
      },
      {
        id: "quantity",
        label: "Jumlah Tangkai",
        options: [
          { id: "1-stem", name: "1 Tangkai", priceMultiplier: 1 },
          { id: "5-stems", name: "5 Tangkai (Bouquet Small)", priceMultiplier: 4.8 },
          { id: "10-stems", name: "10 Tangkai (Full Bunch)", priceMultiplier: 9.2 }
        ]
      }
    ]
  },
  {
    id: "ff-06",
    name: "Gerbera Daisy Fresh",
    category: "fresh-flowers",
    categoryName: "Fresh Flowers",
    basePrice: 12000,
    originalPrice: null,
    badge: null,
    rating: 4.8,
    reviewsCount: 54,
    image: "https://images.unsplash.com/photo-1533616688419-b7a585564566?auto=format&fit=crop&w=800&q=80",
    shortDescription: "Bunga Gerbera dengan piringan mekar penuh warna ceria pembawa senyuman dan keceriaan.",
    description: "Gerbera Daisy memancarkan energi positif, keceriaan, dan kepolosan. Cocok ditaruh di meja kerja atau diberikan sebagai ucapan selamat cepat sembuh (get well soon) dan ulang tahun sahabat.",
    specifications: {
      origin: "Bandungan Flower Farm",
      stemLength: "45 - 55 cm",
      vaseLife: "6 - 9 hari",
      fragrance: "Ringan Bersahaja"
    },
    inStock: true,
    stock: 120,
    variations: [
      {
        id: "color",
        label: "Warna Bunga",
        options: [
          { id: "orange", name: "Tangerine Orange", hex: "#FF8C00", priceDelta: 0 },
          { id: "pink", name: "Candy Pink", hex: "#FF69B4", priceDelta: 0 },
          { id: "yellow", name: "Bright Lemon", hex: "#FFFF00", priceDelta: 0 },
          { id: "red", name: "Crimson Red", hex: "#DC143C", priceDelta: 0 },
          { id: "white", name: "Creamy White", hex: "#FDF5E6", priceDelta: 0 }
        ]
      },
      {
        id: "quantity",
        label: "Paket Tangkai",
        options: [
          { id: "1-stem", name: "1 Tangkai", priceMultiplier: 1 },
          { id: "5-stems", name: "5 Tangkai Bundle", priceMultiplier: 4.7 },
          { id: "10-stems", name: "10 Tangkai Bunch", priceMultiplier: 9.0 }
        ]
      }
    ]
  },
  {
    id: "ff-07",
    name: "Chrysanthemum Spray & Bloom",
    category: "fresh-flowers",
    categoryName: "Fresh Flowers",
    basePrice: 16000,
    originalPrice: null,
    badge: null,
    rating: 4.6,
    reviewsCount: 41,
    image: "https://images.unsplash.com/photo-1508615039623-a25605d2b022?auto=format&fit=crop&w=800&q=80",
    shortDescription: "Krisan cabang rimbun dengan daya tahan vas sangat lama hingga 2 minggu.",
    description: "Bunga krisan dikenal sebagai salah satu bunga potong terkuat dengan ketahanan vas luar biasa. Setiap tangkai memiliki banyak cabang kuntum yang mekar bertahap, menjadikannya pilihan sangat ekonomis dan rimbun.",
    specifications: {
      origin: "Kopeng & Bandungan",
      stemLength: "60 - 70 cm",
      vaseLife: "10 - 14 hari",
      fragrance: "Herbal Segar Alami"
    },
    inStock: true,
    stock: 100,
    variations: [
      {
        id: "color",
        label: "Varian Warna",
        options: [
          { id: "white", name: "White Snow", hex: "#FFFFFF", priceDelta: 0 },
          { id: "yellow", name: "Golden Sunshine", hex: "#FFD700", priceDelta: 0 },
          { id: "purple", name: "Lavender Violet", hex: "#BA55D3", priceDelta: 2000 },
          { id: "green", name: "Kermit Pompon Green", hex: "#7CFC00", priceDelta: 3000 }
        ]
      },
      {
        id: "quantity",
        label: "Jumlah Tangkai",
        options: [
          { id: "1-stem", name: "1 Tangkai Rimbun", priceMultiplier: 1 },
          { id: "3-stems", name: "3 Tangkai", priceMultiplier: 2.8 },
          { id: "6-stems", name: "6 Tangkai Bundle", priceMultiplier: 5.2 }
        ]
      }
    ]
  },
  {
    id: "ff-08",
    name: "Carnation Anyelir Standar",
    category: "fresh-flowers",
    categoryName: "Fresh Flowers",
    basePrice: 14000,
    originalPrice: null,
    badge: null,
    rating: 4.7,
    reviewsCount: 37,
    image: "https://images.unsplash.com/photo-1582794543139-8ac9cb0f7b11?auto=format&fit=crop&w=800&q=80",
    shortDescription: "Anyelir dengan kelopak bergelombang halus simbol kekaguman dan cinta mendalam.",
    description: "Carnation atau Anyelir melambangkan kasih sayang murni, rasa syukur, dan cinta seorang ibu. Memiliki ketahanan mekar yang sangat tangguh serta aroma rempah cengkeh yang lembut memikat.",
    specifications: {
      origin: "Jawa Barat Greenhouse",
      stemLength: "50 - 60 cm",
      vaseLife: "10 - 14 hari",
      fragrance: "Clove-like Spicy Scent"
    },
    inStock: true,
    stock: 95,
    variations: [
      {
        id: "color",
        label: "Pilihan Warna Anyelir",
        options: [
          { id: "peach", name: "Vintage Peach", hex: "#FFE5B4", priceDelta: 0 },
          { id: "soft-pink", name: "Pastel Pink", hex: "#FFB6C1", priceDelta: 0 },
          { id: "red", name: "Classic Crimson", hex: "#990000", priceDelta: 0 },
          { id: "white", name: "Pure White", hex: "#FFFFFF", priceDelta: 0 },
          { id: "bi-color", name: "Bicolor Pink Edge", hex: "#E75480", priceDelta: 2000 }
        ]
      },
      {
        id: "quantity",
        label: "Jumlah Tangkai",
        options: [
          { id: "1-stem", name: "1 Tangkai", priceMultiplier: 1 },
          { id: "5-stems", name: "5 Tangkai Bundle", priceMultiplier: 4.7 },
          { id: "10-stems", name: "10 Tangkai Pack", priceMultiplier: 9.0 }
        ]
      }
    ]
  },
  {
    id: "ff-09",
    name: "Hydrangea Hortensia Jumbo",
    category: "fresh-flowers",
    categoryName: "Fresh Flowers",
    basePrice: 35000,
    originalPrice: 42000,
    badge: "Best Seller",
    rating: 4.9,
    reviewsCount: 78,
    image: "https://images.unsplash.com/photo-1507290439931-a861b5a38200?auto=format&fit=crop&w=800&q=80",
    shortDescription: "Kepala bunga hortensia super rimbun dengan diameter 18-22 cm.",
    description: "Hydrangea memukau setiap pasang mata dengan bonggol bunganya yang raksasa dan lembut bagaikan awan warna pastel. Menjadi pusat perhatian sempurna untuk centerpiece maupun buket premium.",
    specifications: {
      origin: "Highland Dieng & Batu",
      stemLength: "50 - 60 cm",
      vaseLife: "5 - 7 hari",
      fragrance: "Subtle Fresh Floral"
    },
    inStock: true,
    stock: 40,
    variations: [
      {
        id: "color",
        label: "Warna Bunga Hortensia",
        options: [
          { id: "sky-blue", name: "Sky Celestial Blue", hex: "#87CEEB", priceDelta: 0 },
          { id: "antique-pink", name: "Soft Antique Pink", hex: "#E8ADAA", priceDelta: 0 },
          { id: "emerald-white", name: "Crisp Green-White", hex: "#F0FFF0", priceDelta: 0 },
          { id: "deep-purple", name: "Royal Purple Indigo", hex: "#4B0082", priceDelta: 5000 }
        ]
      },
      {
        id: "size",
        label: "Diameter Kepala Bunga",
        options: [
          { id: "medium", name: "Medium (15 - 18 cm)", priceDelta: 0 },
          { id: "jumbo", name: "Jumbo Deluxe (20 - 25 cm)", priceDelta: 10000 }
        ]
      }
    ]
  },
  {
    id: "ff-10",
    name: "Baby's Breath Gypsophila Million Stars",
    category: "fresh-flowers",
    categoryName: "Fresh Flowers",
    basePrice: 25000,
    originalPrice: null,
    badge: "Popular",
    rating: 4.9,
    reviewsCount: 110,
    image: "https://images.unsplash.com/photo-1563245372-f21724e3856d?auto=format&fit=crop&w=800&q=80",
    shortDescription: "Bunga kuncup awan putih yang manis, simbol cinta abadi dan ketulusan hati.",
    description: "Baby's breath varietas Million Stars memiliki ratusan kuntum putih mini seperti taburan bintang. Sangat indah berdiri sendiri dalam vas bening, atau dijadikan pengisi buket dan mudah dikeringkan menjadi dried flower abadi.",
    specifications: {
      origin: "Dataran Tinggi Jawa",
      stemLength: "60 - 70 cm",
      vaseLife: "7 - 10 hari (dapat dikeringkan)",
      fragrance: "Sangat Ringan Alami"
    },
    inStock: true,
    stock: 80,
    variations: [
      {
        id: "treatment",
        label: "Tipe & Warna",
        options: [
          { id: "natural-white", name: "Natural Pure White", hex: "#FFFFFF", priceDelta: 0 },
          { id: "rainbow-pastel", name: "Tinted Pastel Pink", hex: "#FFD1DC", priceDelta: 5000 },
          { id: "tinted-blue", name: "Tinted Baby Blue", hex: "#AEC6CF", priceDelta: 5000 },
          { id: "tinted-purple", name: "Tinted Lavender", hex: "#E6E6FA", priceDelta: 5000 }
        ]
      },
      {
        id: "quantity",
        label: "Pilihan Berat / Bundle",
        options: [
          { id: "small-bundle", name: "Bundle Mini (±100 gr)", priceMultiplier: 1 },
          { id: "medium-bundle", name: "Bundle Sedang (±250 gr)", priceMultiplier: 2.2 },
          { id: "large-bunch", name: "Full Bunch (±500 gr)", priceMultiplier: 4.0 }
        ]
      }
    ]
  },
  {
    id: "ff-11",
    name: "Sunflower Bunga Matahari Vincent",
    category: "fresh-flowers",
    categoryName: "Fresh Flowers",
    basePrice: 20000,
    originalPrice: 25000,
    badge: "Best Seller",
    rating: 4.8,
    reviewsCount: 95,
    image: "https://images.unsplash.com/photo-1597848212624-a19eb35e2651?auto=format&fit=crop&w=800&q=80",
    shortDescription: "Bunga matahari mekar cerah berdiameter 12-16 cm, lambang harapan, loyalitas, dan kehangatan.",
    description: "Bunga Matahari varietas Vincent Choice memiliki piringan tengah hitam kecokelatan yang kontras dengan kelopak kuning emas yang membara. Dipotong pada saat kelopak mulai membuka sempurna untuk masa mekar optimal di meja Anda.",
    specifications: {
      origin: "Boyolali & Magelang Farm",
      stemLength: "60 - 75 cm",
      vaseLife: "6 - 9 hari",
      fragrance: "Fresh Earthy"
    },
    inStock: true,
    stock: 65,
    variations: [
      {
        id: "quantity",
        label: "Jumlah Tangkai",
        options: [
          { id: "1-stem", name: "1 Tangkai Cantik", priceMultiplier: 1 },
          { id: "3-stems", name: "3 Tangkai Bundle", priceMultiplier: 2.85 },
          { id: "5-stems", name: "5 Tangkai Bundle", priceMultiplier: 4.6 }
        ]
      },
      {
        id: "size",
        label: "Ukuran Diameter",
        options: [
          { id: "medium", name: "Medium (10 - 13 cm)", priceDelta: 0 },
          { id: "jumbo", name: "Jumbo Bloom (14 - 18 cm)", priceDelta: 4000 }
        ]
      }
    ]
  },
  {
    id: "ff-12",
    name: "Peony Sarah Bernhardt Import",
    category: "fresh-flowers",
    categoryName: "Fresh Flowers",
    basePrice: 65000,
    originalPrice: 75000,
    badge: "Signature",
    rating: 5.0,
    reviewsCount: 52,
    image: "https://images.unsplash.com/photo-1561181286-d3fee7d55364?auto=format&fit=crop&w=800&q=80",
    shortDescription: "Bunga ratu musim semi dengan kelopak mengembang lembut mewah dan wangi memikat.",
    description: "Peony Sarah Bernhardt adalah primadona bunga dunia. Setiap tangkai membawa kuncup bulat rapat yang akan mekar spektakuler menyerupai gaun balerina berenda. Pilihan paling didambakan untuk kado mewah dan anniversary.",
    specifications: {
      origin: "New Zealand / Dutch Import",
      stemLength: "45 - 55 cm",
      vaseLife: "5 - 7 hari",
      fragrance: "Very Sweet Perfumed"
    },
    inStock: true,
    stock: 30,
    variations: [
      {
        id: "color",
        label: "Warna Peony",
        options: [
          { id: "soft-pink", name: "Sarah Bernhardt Soft Pink", hex: "#FADADD", priceDelta: 0 },
          { id: "pure-white", name: "Duchesse de Nemours White", hex: "#FFFFFF", priceDelta: 5000 },
          { id: "coral-charm", name: "Coral Charm Magic", hex: "#FF7F50", priceDelta: 10000 }
        ]
      },
      {
        id: "quantity",
        label: "Tangkai",
        options: [
          { id: "1-stem", name: "1 Tangkai Eksklusif", priceMultiplier: 1 },
          { id: "3-stems", name: "3 Tangkai Trio", priceMultiplier: 2.9 },
          { id: "5-stems", name: "5 Tangkai Bouquet", priceMultiplier: 4.7 }
        ]
      }
    ]
  },
  {
    id: "ff-13",
    name: "Sedap Malam Tuberose Sukoharjo Heritage",
    category: "fresh-flowers",
    categoryName: "Fresh Flowers",
    basePrice: 18000,
    originalPrice: null,
    badge: "Local Best",
    rating: 4.9,
    reviewsCount: 84,
    image: "https://images.unsplash.com/photo-1509223197845-458d87318791?auto=format&fit=crop&w=800&q=80",
    shortDescription: "Sedap malam lokal pilihan dengan aroma semerbak wangi khas malam hari.",
    description: "Sedap Malam adalah warisan aromaterapi alami tanah Jawa. Dipanen langsung dari sentra perkebunan lokal Solo Raya, bunga ini mengeluarkan keharuman yang sangat intens dan menenangkan pada malam hari.",
    specifications: {
      origin: "Lokal Solo Raya & Sukoharjo",
      stemLength: "75 - 90 cm",
      vaseLife: "6 - 8 hari",
      fragrance: "Harum Semerbak Eksotis"
    },
    inStock: true,
    stock: 70,
    variations: [
      {
        id: "type",
        label: "Karakter Kelopak",
        options: [
          { id: "single", name: "Tunggal (Single Petal - Wangi Lebih Tajam)", priceDelta: 0 },
          { id: "double", name: "Ganda (Double Petal - Kelopak Lebih Padat)", priceDelta: 3000 }
        ]
      },
      {
        id: "quantity",
        label: "Jumlah Tangkai",
        options: [
          { id: "1-bundle", name: "Ikat Mini (3 Tangkai)", priceMultiplier: 1 },
          { id: "5-stems", name: "Ikat Sedang (5 Tangkai)", priceMultiplier: 1.6 },
          { id: "10-stems", name: "Ikat Besar (10 Tangkai)", priceMultiplier: 3.0 }
        ]
      }
    ]
  },
  {
    id: "ff-14",
    name: "Alstroemeria Peruvian Lily",
    category: "fresh-flowers",
    categoryName: "Fresh Flowers",
    basePrice: 16000,
    originalPrice: null,
    badge: null,
    rating: 4.7,
    reviewsCount: 33,
    image: "https://images.unsplash.com/photo-1563245372-f21724e3856d?auto=format&fit=crop&w=800&q=80",
    shortDescription: "Bunga mungil bergradasi corak macan tutul eksotis, perlambang persahabatan abadi.",
    description: "Alstroemeria memiliki banyak kuntum kecil di setiap tangkainya dengan aksen garis-garis eksotis pada bagian dalam kelopak. Sangat tahan lama hingga dua minggu dalam vas air.",
    specifications: {
      origin: "Cipanas Highland",
      stemLength: "55 - 65 cm",
      vaseLife: "10 - 14 hari",
      fragrance: "Tanpa Wangi Tajam"
    },
    inStock: true,
    stock: 85,
    variations: [
      {
        id: "color",
        label: "Pilihan Warna",
        options: [
          { id: "pink", name: "Soft Blush Pink", hex: "#FFC0CB", priceDelta: 0 },
          { id: "purple", name: "Royal Magenta Violet", hex: "#8A2BE2", priceDelta: 0 },
          { id: "white", name: "Ivory White", hex: "#FFFFF0", priceDelta: 0 },
          { id: "orange", name: "Apricot Peach", hex: "#FBCEB1", priceDelta: 2000 }
        ]
      },
      {
        id: "quantity",
        label: "Jumlah Tangkai",
        options: [
          { id: "1-stem", name: "1 Tangkai", priceMultiplier: 1 },
          { id: "3-stems", name: "3 Tangkai", priceMultiplier: 2.8 },
          { id: "6-stems", name: "6 Tangkai Bundle", priceMultiplier: 5.3 }
        ]
      }
    ]
  },
  {
    id: "ff-15",
    name: "Aster Peacock Field Fresh",
    category: "fresh-flowers",
    categoryName: "Fresh Flowers",
    basePrice: 15000,
    originalPrice: null,
    badge: null,
    rating: 4.6,
    reviewsCount: 29,
    image: "https://images.unsplash.com/photo-1508610048659-a06b669e3321?auto=format&fit=crop&w=800&q=80",
    shortDescription: "Bunga aster tangkai rimbun dengan ratusan kuntum ungu dan putih yang asri.",
    description: "Bunga aster peacock sering disebut sebagai bunga padang rumput yang memberikan sentuhan rustic dan natural pada setiap rangkaian buket.",
    specifications: {
      origin: "Bandungan & Wonosobo",
      stemLength: "60 - 70 cm",
      vaseLife: "7 - 10 hari",
      fragrance: "Herbal Segar"
    },
    inStock: true,
    stock: 90,
    variations: [
      {
        id: "color",
        label: "Warna Kuntum",
        options: [
          { id: "purple", name: "Violet Lavender Purple", hex: "#9370DB", priceDelta: 0 },
          { id: "white", name: "Pure Daisy White", hex: "#FFFFFF", priceDelta: 0 },
          { id: "pink", name: "Pastel Magenta", hex: "#DA70D6", priceDelta: 1000 }
        ]
      },
      {
        id: "quantity",
        label: "Jumlah Ikat",
        options: [
          { id: "1-ikat", name: "1 Ikat Rimbun (±150 gr)", priceMultiplier: 1 },
          { id: "3-ikat", name: "3 Ikat Bundle", priceMultiplier: 2.8 }
        ]
      }
    ]
  },
  {
    id: "ff-16",
    name: "Snapdragon Antirrhinum Tall",
    category: "fresh-flowers",
    categoryName: "Fresh Flowers",
    basePrice: 22000,
    originalPrice: null,
    badge: "New Arrival",
    rating: 4.8,
    reviewsCount: 24,
    image: "https://images.unsplash.com/photo-1582794543139-8ac9cb0f7b11?auto=format&fit=crop&w=800&q=80",
    shortDescription: "Tangkai tegak dengan susunan kuntum bertingkat vertikal yang dramatis dan anggun.",
    description: "Snapdragon memberikan aksen vertikal dan kedalaman struktur pada aransemen bunga. Kuntum bunganya yang menyerupai mulut naga mekar berurutan dari pangkal hingga pucuk teratas.",
    specifications: {
      origin: "Cianjur Flower Farm",
      stemLength: "65 - 80 cm",
      vaseLife: "6 - 8 hari",
      fragrance: "Floral Lembut"
    },
    inStock: true,
    stock: 45,
    variations: [
      {
        id: "color",
        label: "Warna Snapdragon",
        options: [
          { id: "white", name: "Alabaster White", hex: "#F2F3F4", priceDelta: 0 },
          { id: "coral", name: "Sunset Coral Peach", hex: "#F88379", priceDelta: 0 },
          { id: "crimson", name: "Deep Royal Crimson", hex: "#DC143C", priceDelta: 2000 },
          { id: "yellow", name: "Lemon Glow", hex: "#FFF700", priceDelta: 0 }
        ]
      },
      {
        id: "quantity",
        label: "Tangkai",
        options: [
          { id: "1-stem", name: "1 Tangkai", priceMultiplier: 1 },
          { id: "3-stems", name: "3 Tangkai Trio", priceMultiplier: 2.85 },
          { id: "5-stems", name: "5 Tangkai Tall", priceMultiplier: 4.6 }
        ]
      }
    ]
  },
  {
    id: "ff-17",
    name: "Lisianthus Eustoma Japanese Variety",
    category: "fresh-flowers",
    categoryName: "Fresh Flowers",
    basePrice: 24000,
    originalPrice: 28000,
    badge: "Sale",
    rating: 4.9,
    reviewsCount: 68,
    image: "https://images.unsplash.com/photo-1526047932273-341f2a7631f9?auto=format&fit=crop&w=800&q=80",
    shortDescription: "Bunga menyerupai mawar tanpa duri dengan keanggunan ala taman Jepang.",
    description: "Lisianthus atau Eustoma sering disebut sebagai 'bunga mawar tanpa duri'. Tekstur bunganya sangat lembut berenda dengan cabang-cabang anggun yang membawa banyak kuncup.",
    specifications: {
      origin: "Lembang & Batu Greenhouse",
      stemLength: "55 - 65 cm",
      vaseLife: "7 - 10 hari",
      fragrance: "Gentle Airy Scent"
    },
    inStock: true,
    stock: 60,
    variations: [
      {
        id: "color",
        label: "Pilihan Warna",
        options: [
          { id: "lavender", name: "Lilac Picotee Rim", hex: "#B57EDC", priceDelta: 0 },
          { id: "champagne", name: "Warm Champagne Nude", hex: "#F7E7CE", priceDelta: 2000 },
          { id: "soft-pink", name: "Blush Fairy Pink", hex: "#FFD1DC", priceDelta: 0 },
          { id: "white", name: "Bridal Silk White", hex: "#FFFFFF", priceDelta: 0 }
        ]
      },
      {
        id: "quantity",
        label: "Jumlah Tangkai",
        options: [
          { id: "1-stem", name: "1 Tangkai Bercabang", priceMultiplier: 1 },
          { id: "3-stems", name: "3 Tangkai Bundle", priceMultiplier: 2.85 },
          { id: "5-stems", name: "5 Tangkai Rimbun", priceMultiplier: 4.6 }
        ]
      }
    ]
  },
  {
    id: "ff-18",
    name: "Calla Lily Elegant Sculpture",
    category: "fresh-flowers",
    categoryName: "Fresh Flowers",
    basePrice: 38000,
    originalPrice: null,
    badge: "Signature",
    rating: 4.9,
    reviewsCount: 47,
    image: "https://images.unsplash.com/photo-1533616688419-b7a585564566?auto=format&fit=crop&w=800&q=80",
    shortDescription: "Bunga terompet modern minimalis bergaris bersih, favorit desainer interior kontemporer.",
    description: "Bentuk terompet Calla Lily yang meliuk elegan menjadikannya mahakarya seni alami. Sangat cocok diletakkan dalam vas silinder kaca minimalis untuk mempercantik hunian modern.",
    specifications: {
      origin: "Highland Greenhouse Import Root",
      stemLength: "50 - 65 cm",
      vaseLife: "8 - 12 hari",
      fragrance: "Unscented / Clean"
    },
    inStock: true,
    stock: 40,
    variations: [
      {
        id: "color",
        label: "Warna Calla Lily",
        options: [
          { id: "pure-white", name: "Architectural White", hex: "#FFFFFF", priceDelta: 0 },
          { id: "black-star", name: "Midnight Black Star", hex: "#1C1C1C", priceDelta: 7000 },
          { id: "yellow-sun", name: "Yellow Gold", hex: "#FFD700", priceDelta: 3000 },
          { id: "dark-burgundy", name: "Deep Burgundy Wine", hex: "#58111A", priceDelta: 5000 }
        ]
      },
      {
        id: "quantity",
        label: "Jumlah Tangkai",
        options: [
          { id: "1-stem", name: "1 Tangkai Statuesque", priceMultiplier: 1 },
          { id: "3-stems", name: "3 Tangkai Trio", priceMultiplier: 2.9 },
          { id: "5-stems", name: "5 Tangkai Signature", priceMultiplier: 4.7 }
        ]
      }
    ]
  },
  {
    id: "ff-19",
    name: "Statice Limonium Everlasting",
    category: "fresh-flowers",
    categoryName: "Fresh Flowers",
    basePrice: 18000,
    originalPrice: null,
    badge: null,
    rating: 4.8,
    reviewsCount: 36,
    image: "https://images.unsplash.com/photo-1508615039623-a25605d2b022?auto=format&fit=crop&w=800&q=80",
    shortDescription: "Bunga kertas abadi bertekstur renyah yang mempertahankan warnanya saat mengering.",
    description: "Statice adalah tanaman berbunga yang memiliki kelopak seperti kertas bertekstur unik. Bunga ini dapat dinikmati segar dalam air, atau dibiarkan tanpa air untuk berubah menjadi dried flower tanpa kehilangan pigmen warnanya.",
    specifications: {
      origin: "Jawa Tengah & Jawa Timur",
      stemLength: "55 - 65 cm",
      vaseLife: "10 hari segar (abadi saat kering)",
      fragrance: "Natural Dry Field"
    },
    inStock: true,
    stock: 75,
    variations: [
      {
        id: "color",
        label: "Warna Statice",
        options: [
          { id: "deep-purple", name: "Deep Royal Violet", hex: "#4B0082", priceDelta: 0 },
          { id: "lavender", name: "Lilac Soft", hex: "#B57EDC", priceDelta: 0 },
          { id: "yellow", name: "Bright Golden", hex: "#FFD700", priceDelta: 0 },
          { id: "white", name: "Crisp Paper White", hex: "#FAFAFA", priceDelta: 0 }
        ]
      },
      {
        id: "quantity",
        label: "Pilihan Berat",
        options: [
          { id: "1-ikat", name: "1 Ikat Rimbun (±150 gr)", priceMultiplier: 1 },
          { id: "3-ikat", name: "3 Ikat Bunch", priceMultiplier: 2.8 }
        ]
      }
    ]
  },
  {
    id: "ff-20",
    name: "Solidago Goldenrod Filler",
    category: "fresh-flowers",
    categoryName: "Fresh Flowers",
    basePrice: 15000,
    originalPrice: null,
    badge: null,
    rating: 4.7,
    reviewsCount: 22,
    image: "https://images.unsplash.com/photo-1597848212624-a19eb35e2651?auto=format&fit=crop&w=800&q=80",
    shortDescription: "Filler bunga bulir kuning cerah pembawa aksen cahaya hangat pada aransemen.",
    description: "Solidago atau goldenrod memiliki bulir-bulir kuning emas mungil yang menyemarakkan buket. Sangat serasi dipadukan bersama bunga matahari, mawar merah, atau dedaunan hijau eucalyptus.",
    specifications: {
      origin: "Bandungan & Kopeng",
      stemLength: "60 - 70 cm",
      vaseLife: "7 - 10 hari",
      fragrance: "Herbal Honey Scent"
    },
    inStock: true,
    stock: 90,
    variations: [
      {
        id: "quantity",
        label: "Pilihan Ikat",
        options: [
          { id: "1-ikat", name: "1 Ikat (5 Tangkai)", priceMultiplier: 1 },
          { id: "2-ikat", name: "2 Ikat (10 Tangkai)", priceMultiplier: 1.9 },
          { id: "3-ikat", name: "3 Ikat (15 Tangkai)", priceMultiplier: 2.7 }
        ]
      }
    ]
  },
  {
    id: "ff-21",
    name: "Ranunculus Buttercup Persian Charm",
    category: "fresh-flowers",
    categoryName: "Fresh Flowers",
    basePrice: 42000,
    originalPrice: 48000,
    badge: "New Arrival",
    rating: 4.9,
    reviewsCount: 44,
    image: "https://images.unsplash.com/photo-1561181286-d3fee7d55364?auto=format&fit=crop&w=800&q=80",
    shortDescription: "Kelopak berlapis-lapis spiral bak origami sutra dengan pesona romantis tak tertandingi.",
    description: "Ranunculus memiliki pola kelopak melingkar yang luar biasa rapi dan rumit. Menjadi favorit pecinta estetika editorial dan pesta pernikahan intim modern.",
    specifications: {
      origin: "Import Cold-Chain Greenhouse",
      stemLength: "40 - 50 cm",
      vaseLife: "7 - 10 hari",
      fragrance: "Lembut Nyaris Tanpa Aroma"
    },
    inStock: true,
    stock: 35,
    variations: [
      {
        id: "color",
        label: "Warna Ranunculus",
        options: [
          { id: "salmon-peach", name: "Pastel Salmon Peach", hex: "#FA8072", priceDelta: 0 },
          { id: "cream-white", name: "Marshmallow Cream", hex: "#FFFDD0", priceDelta: 0 },
          { id: "burgundy", name: "Dark Chocolate Burgundy", hex: "#4A0E17", priceDelta: 3000 },
          { id: "orange", name: "Vibrant Paprika Orange", hex: "#FF4500", priceDelta: 0 }
        ]
      },
      {
        id: "quantity",
        label: "Jumlah Tangkai",
        options: [
          { id: "1-stem", name: "1 Tangkai", priceMultiplier: 1 },
          { id: "3-stems", name: "3 Tangkai Trio", priceMultiplier: 2.9 },
          { id: "5-stems", name: "5 Tangkai Aransemen", priceMultiplier: 4.7 }
        ]
      }
    ]
  },
  {
    id: "ff-22",
    name: "Anthurium Flower Exotic Bloom",
    category: "fresh-flowers",
    categoryName: "Fresh Flowers",
    basePrice: 30000,
    originalPrice: null,
    badge: null,
    rating: 4.8,
    reviewsCount: 31,
    image: "https://images.unsplash.com/photo-1507290439931-a861b5a38200?auto=format&fit=crop&w=800&q=80",
    shortDescription: "Bunga bertekstur lilin berbentuk hati dengan spadix tegak eksotis dan modern.",
    description: "Anthurium adalah lambang keramahtamahan dan kemewahan tropis. Permukaannya yang mengkilap licin bagai porselen memiliki ketahanan vas luar biasa panjang hingga 14-20 hari.",
    specifications: {
      origin: "Jawa Timur Tropical Nursery",
      stemLength: "50 - 65 cm",
      vaseLife: "14 - 21 hari (Sangat Awet)",
      fragrance: "Tanpa Bau"
    },
    inStock: true,
    stock: 50,
    variations: [
      {
        id: "color",
        label: "Pilihan Warna",
        options: [
          { id: "red", name: "Glossy Ruby Red", hex: "#E0115F", priceDelta: 0 },
          { id: "blush-pink", name: "Pastel Princess Pink", hex: "#FFB6C1", priceDelta: 2000 },
          { id: "green-white", name: "Midori White Edge", hex: "#98FB98", priceDelta: 3000 },
          { id: "brown-terra", name: "Terracotta Choco", hex: "#A0522D", priceDelta: 5000 }
        ]
      },
      {
        id: "size",
        label: "Ukuran Kelopak",
        options: [
          { id: "medium", name: "Medium Heart (10 - 13 cm)", priceDelta: 0 },
          { id: "large", name: "Large Jumbo Heart (14 - 18 cm)", priceDelta: 8000 }
        ]
      }
    ]
  },
  {
    id: "ff-23",
    name: "Freesia Fragrant Bell",
    category: "fresh-flowers",
    categoryName: "Fresh Flowers",
    basePrice: 28000,
    originalPrice: null,
    badge: "New Arrival",
    rating: 4.9,
    reviewsCount: 26,
    image: "https://images.unsplash.com/photo-1520763185298-1b434c919102?auto=format&fit=crop&w=800&q=80",
    shortDescription: "Bunga terompet mungil dengan aroma sitrus manis menyegarkan jiwa.",
    description: "Freesia melambangkan kepercayaan, ketenangan, dan persahabatan yang tulus. Aromanya sering dijadikan basis parfum mewah dunia karena keharumannya yang menyegarkan pikiran.",
    specifications: {
      origin: "Ciwidey Highland Greenhouse",
      stemLength: "45 - 55 cm",
      vaseLife: "7 - 10 hari",
      fragrance: "Sweet Fruity Citrus Floral"
    },
    inStock: false,
    stock: 0,
    variations: [
      {
        id: "color",
        label: "Warna Freesia",
        options: [
          { id: "yellow", name: "Golden Freesia", hex: "#FFD700", priceDelta: 0 },
          { id: "white", name: "Pure Bridal White", hex: "#FFFFFF", priceDelta: 0 },
          { id: "purple", name: "Violet Freesia", hex: "#8A2BE2", priceDelta: 2000 }
        ]
      },
      {
        id: "quantity",
        label: "Jumlah Tangkai",
        options: [
          { id: "1-stem", name: "1 Tangkai Kuntum Bertingkat", priceMultiplier: 1 },
          { id: "3-stems", name: "3 Tangkai Trio", priceMultiplier: 2.85 },
          { id: "5-stems", name: "5 Tangkai Bunch", priceMultiplier: 4.6 }
        ]
      }
    ]
  },
  {
    id: "ff-24",
    name: "Delphinium Royal Blue Majestic",
    category: "fresh-flowers",
    categoryName: "Fresh Flowers",
    basePrice: 35000,
    originalPrice: 40000,
    badge: "Signature",
    rating: 4.9,
    reviewsCount: 38,
    image: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=800&q=80",
    shortDescription: "Bunga vertikal tinggi dengan pigmen biru alami langka yang menakjubkan.",
    description: "Biru murni adalah pigmen paling langka di dunia flora. Delphinium menghadirkan birunya samudra dan langit malam dalam wujud bunga berbulir tinggi yang spektakuler.",
    specifications: {
      origin: "Import Alpine Greenhouse",
      stemLength: "75 - 90 cm",
      vaseLife: "6 - 8 hari",
      fragrance: "Mild Wildflower"
    },
    inStock: true,
    stock: 35,
    variations: [
      {
        id: "color",
        label: "Nuansa Biru",
        options: [
          { id: "cobalt-blue", name: "Deep Cobalt Navy", hex: "#0047AB", priceDelta: 0 },
          { id: "sky-blue", name: "Light Azure Sky", hex: "#87CEEB", priceDelta: 0 },
          { id: "lavender", name: "Soft Lilac Blue", hex: "#9370DB", priceDelta: 2000 }
        ]
      },
      {
        id: "quantity",
        label: "Jumlah Tangkai",
        options: [
          { id: "1-stem", name: "1 Tangkai Megah (75-90 cm)", priceMultiplier: 1 },
          { id: "3-stems", name: "3 Tangkai Grandeur", priceMultiplier: 2.9 }
        ]
      }
    ]
  },

  // ==========================================
  // B. LEAVES & GREENERY (11 Produk)
  // ==========================================
  {
    id: "lg-01",
    name: "Eucalyptus Cinerea Silver Dollar",
    category: "leaves-greenery",
    categoryName: "Leaves & Greenery",
    basePrice: 25000,
    originalPrice: null,
    badge: "Best Seller",
    rating: 5.0,
    reviewsCount: 142,
    image: "https://images.unsplash.com/photo-1513836279014-a89f7a76ae86?auto=format&fit=crop&w=800&q=80",
    shortDescription: "Daun bulat berlapis lilin abu-abu keperakan dengan wangi relaksasi menthol khas.",
    description: "Eucalyptus Cinerea atau Silver Dollar adalah dedaunan dekoratif paling dicintai di dunia. Aromanya yang menenangkan membawa kesegaran spa alami ke dalam ruangan Anda. Sangat cantik segar maupun dibiarkan mengering.",
    specifications: {
      origin: "Dataran Tinggi Batu Malang",
      stemLength: "60 - 75 cm",
      vaseLife: "14+ hari (mengering indah abadi)",
      fragrance: "Menthol Herbal Eucalyptus Alami"
    },
    inStock: true,
    stock: 110,
    variations: [
      {
        id: "size",
        label: "Pilihan Berat / Ikat",
        options: [
          { id: "small", name: "Ikat Sedang (±150 gr)", priceDelta: 0 },
          { id: "large", name: "Ikat Besar Rimbun (±350 gr)", priceDelta: 20000 }
        ]
      }
    ]
  },
  {
    id: "lg-02",
    name: "Eucalyptus Baby Blue Spiral",
    category: "leaves-greenery",
    categoryName: "Leaves & Greenery",
    basePrice: 28000,
    originalPrice: null,
    badge: "Recommended",
    rating: 4.9,
    reviewsCount: 88,
    image: "https://images.unsplash.com/photo-1545239351-ef35f43d514b?auto=format&fit=crop&w=800&q=80",
    shortDescription: "Daun eucalyptus spiral rapat dengan wangi aromatik intens dan struktur batang tegak.",
    description: "Varian Baby Blue memiliki susunan daun kecil berpasangan yang melingkari batang dengan rapi. Sangat populer untuk hiasan gantung shower kamar mandi aromaterapi dan buket minimalis.",
    specifications: {
      origin: "Jawa Timur Highland",
      stemLength: "55 - 70 cm",
      vaseLife: "14+ hari (bisa dikeringkan)",
      fragrance: "Intense Aromatherapy Eucalyptus"
    },
    inStock: true,
    stock: 85,
    variations: [
      {
        id: "size",
        label: "Pilihan Porsi",
        options: [
          { id: "standard", name: "1 Ikat Standar (±200 gr)", priceDelta: 0 },
          { id: "jumbo", name: "1 Ikat Jumbo Extra (±450 gr)", priceDelta: 22000 }
        ]
      }
    ]
  },
  {
    id: "lg-03",
    name: "Italian Ruscus Israeli Slender",
    category: "leaves-greenery",
    categoryName: "Leaves & Greenery",
    basePrice: 20000,
    originalPrice: null,
    badge: null,
    rating: 4.8,
    reviewsCount: 57,
    image: "https://images.unsplash.com/photo-1463936575829-25148e1db1b8?auto=format&fit=crop&w=800&q=80",
    shortDescription: "Daun hijau pekat mengkilap yang menjuntai lemas anggun untuk efek trailing flowy.",
    description: "Ruscus adalah foliage andalan florist profesional untuk memberikan siluet anggun menjuntai pada buket meja pengantin dan rangkaian bunga gantung.",
    specifications: {
      origin: "Bandungan Nursery",
      stemLength: "65 - 80 cm",
      vaseLife: "14 - 21 hari (Sangat Tangguh)",
      fragrance: "Segar Alami"
    },
    inStock: true,
    stock: 95,
    variations: [
      {
        id: "quantity",
        label: "Jumlah Tangkai",
        options: [
          { id: "3-stems", name: "3 Tangkai Panjang", priceMultiplier: 1 },
          { id: "6-stems", name: "6 Tangkai Bundle", priceMultiplier: 1.85 },
          { id: "10-stems", name: "10 Tangkai Bunch", priceMultiplier: 2.9 }
        ]
      }
    ]
  },
  {
    id: "lg-04",
    name: "Leather Leaf Fern Pakis Kulit",
    category: "leaves-greenery",
    categoryName: "Leaves & Greenery",
    basePrice: 12000,
    originalPrice: null,
    badge: null,
    rating: 4.7,
    reviewsCount: 46,
    image: "https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?auto=format&fit=crop&w=800&q=80",
    shortDescription: "Daun pakis bertekstur kaku seperti kulit, alas dasar sempurna untuk buket stabil.",
    description: "Leather Leaf Fern memiliki daun segitiga rimbun yang berfungsi sebagai penyangga struktur bunga utama sekaligus memberikan latar hijau alami.",
    specifications: {
      origin: "Cipanas & Lembang",
      stemLength: "45 - 55 cm",
      vaseLife: "10 - 14 hari",
      fragrance: "Green Forest Earthy"
    },
    inStock: true,
    stock: 120,
    variations: [
      {
        id: "quantity",
        label: "Paket Tangkai",
        options: [
          { id: "5-stems", name: "Paket 5 Tangkai", priceMultiplier: 1 },
          { id: "10-stems", name: "Paket 10 Tangkai", priceMultiplier: 1.8 },
          { id: "20-stems", name: "Paket 20 Tangkai (Florist Pack)", priceMultiplier: 3.3 }
        ]
      }
    ]
  },
  {
    id: "lg-05",
    name: "Monstera Deliciosa Cut Leaf",
    category: "leaves-greenery",
    categoryName: "Leaves & Greenery",
    basePrice: 15000,
    originalPrice: null,
    badge: "New Arrival",
    rating: 4.9,
    reviewsCount: 104,
    image: "https://images.unsplash.com/photo-1614594975525-e45190c55d0b?auto=format&fit=crop&w=800&q=80",
    shortDescription: "Daun monstera ikonik berbelah artistik untuk aksen tropis modern interior.",
    description: "Satu lembar daun monstera dalam vas kaca bening dapat langsung mentransformasi sudut ruangan menjadi estetika kafe modern Skandinavia atau tropical chic.",
    specifications: {
      origin: "Solo Raya Tropical Foliage Nursery",
      stemLength: "50 - 70 cm",
      vaseLife: "2 - 4 Minggu dalam Air Bersih",
      fragrance: "Tanpa Bau"
    },
    inStock: true,
    stock: 60,
    variations: [
      {
        id: "size",
        label: "Ukuran Lebar Daun",
        options: [
          { id: "medium", name: "Medium (Lebar 20 - 25 cm)", priceDelta: 0 },
          { id: "large", name: "Large Jumbo (Lebar 30 - 40 cm)", priceDelta: 10000 }
        ]
      },
      {
        id: "quantity",
        label: "Jumlah Daun",
        options: [
          { id: "1-leaf", name: "1 Lembar", priceMultiplier: 1 },
          { id: "3-leaves", name: "3 Lembar Set", priceMultiplier: 2.8 }
        ]
      }
    ]
  },
  {
    id: "lg-06",
    name: "English Ivy Green Trailing Vine",
    category: "leaves-greenery",
    categoryName: "Leaves & Greenery",
    basePrice: 18000,
    originalPrice: null,
    badge: null,
    rating: 4.6,
    reviewsCount: 33,
    image: "https://images.unsplash.com/photo-1463936575829-25148e1db1b8?auto=format&fit=crop&w=800&q=80",
    shortDescription: "Sulur daun ivy merambat klasik gaya kebun Eropa untuk sentuhan vintage alami.",
    description: "Sulur ivy hijau yang fleksibel dapat dibentuk melingkari vas, dirangkai pada busur kawat buket, atau dibiarkan menjuntai lembut dari rak meja.",
    specifications: {
      origin: "Highland Lembang",
      stemLength: "80 - 100 cm (Sulur Menjuntai)",
      vaseLife: "10 - 15 hari",
      fragrance: "Mild Green"
    },
    inStock: true,
    stock: 50,
    variations: [
      {
        id: "quantity",
        label: "Jumlah Sulur",
        options: [
          { id: "2-vines", name: "2 Sulur Panjang", priceMultiplier: 1 },
          { id: "5-vines", name: "5 Sulur Bundle", priceMultiplier: 2.3 }
        ]
      }
    ]
  },
  {
    id: "lg-07",
    name: "Salal Leaf Lemon Leaf Foliage",
    category: "leaves-greenery",
    categoryName: "Leaves & Greenery",
    basePrice: 22000,
    originalPrice: null,
    badge: null,
    rating: 4.7,
    reviewsCount: 28,
    image: "https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?auto=format&fit=crop&w=800&q=80",
    shortDescription: "Daun berbentuk oval bundar dengan permukaan hijau segar lilin yang kokoh.",
    description: "Salal leaf atau lemon leaf adalah foliage internasional favorit floristry modern karena bentuk daunnya yang bersih, rapi, dan memiliki ketahanan luar biasa.",
    specifications: {
      origin: "Imported Nursery Acclimatized",
      stemLength: "50 - 60 cm",
      vaseLife: "14 - 18 hari",
      fragrance: "Fresh Herbal"
    },
    inStock: true,
    stock: 55,
    variations: [
      {
        id: "size",
        label: "Porsi Ikat",
        options: [
          { id: "ikat-sedang", name: "1 Ikat Sedang (±150 gr)", priceDelta: 0 },
          { id: "ikat-besar", name: "1 Ikat Besar (±300 gr)", priceDelta: 16000 }
        ]
      }
    ]
  },
  {
    id: "lg-08",
    name: "Aspidistra Cast Iron Leaf",
    category: "leaves-greenery",
    categoryName: "Leaves & Greenery",
    basePrice: 15000,
    originalPrice: null,
    badge: null,
    rating: 4.8,
    reviewsCount: 21,
    image: "https://images.unsplash.com/photo-1614594975525-e45190c55d0b?auto=format&fit=crop&w=800&q=80",
    shortDescription: "Daun lebar lentur yang mudah dilipat, dipilin, dan dibentuk untuk aransemen artistik.",
    description: "Sering dijuluki 'Cast Iron' karena daya tahannya yang luar biasa kuat. Florist menyukai aspidistra karena mudah dilipat melingkar di dalam vas kaca atau menjadi aksen arsitektural.",
    specifications: {
      origin: "Jawa Barat Greenhouse",
      stemLength: "60 - 75 cm",
      vaseLife: "3 - 4 Minggu",
      fragrance: "Clean Neutral"
    },
    inStock: true,
    stock: 65,
    variations: [
      {
        id: "quantity",
        label: "Jumlah Lembar",
        options: [
          { id: "3-leaves", name: "3 Lembar Daun", priceMultiplier: 1 },
          { id: "6-leaves", name: "6 Lembar Daun", priceMultiplier: 1.85 }
        ]
      }
    ]
  },
  {
    id: "lg-09",
    name: "Palm Fan Leaf Tropical Chic",
    category: "leaves-greenery",
    categoryName: "Leaves & Greenery",
    basePrice: 16000,
    originalPrice: null,
    badge: null,
    rating: 4.7,
    reviewsCount: 39,
    image: "https://images.unsplash.com/photo-1513836279014-a89f7a76ae86?auto=format&fit=crop&w=800&q=80",
    shortDescription: "Daun palem berbentuk kipas tropis yang memberi nuansa bohemian dan rustic eksotis.",
    description: "Daun palem kipas dapat digunakan dalam kondisi segar berwarna hijau pekat, maupun dikeringkan menjadi palem rustic bernuansa beige yang abadi.",
    specifications: {
      origin: "Solo Raya Palem Nursery",
      stemLength: "60 - 80 cm",
      vaseLife: "14 hari segar / Bertahun-tahun kering",
      fragrance: "Alami"
    },
    inStock: true,
    stock: 70,
    variations: [
      {
        id: "condition",
        label: "Kondisi Daun",
        options: [
          { id: "fresh-green", name: "Fresh Green Alami", priceDelta: 0 },
          { id: "sun-dried", name: "Dried Sun Bleached Beige", priceDelta: 4000 }
        ]
      },
      {
        id: "size",
        label: "Ukuran Kipas",
        options: [
          { id: "medium", name: "Medium (30 - 40 cm)", priceDelta: 0 },
          { id: "large", name: "Large Jumbo (45 - 60 cm)", priceDelta: 6000 }
        ]
      }
    ]
  },
  {
    id: "lg-10",
    name: "Philodendron Selloum Cut Leaf",
    category: "leaves-greenery",
    categoryName: "Leaves & Greenery",
    basePrice: 14000,
    originalPrice: null,
    badge: null,
    rating: 4.8,
    reviewsCount: 27,
    image: "https://images.unsplash.com/photo-1545239351-ef35f43d514b?auto=format&fit=crop&w=800&q=80",
    shortDescription: "Daun philodendron dengan jari-jari bergelombang dalam yang memberi tekstur dramatis.",
    description: "Daun Philodendron Selloum menghadirkan kemewahan hutan hujan tropis yang tenang. Urat daunnya yang tegas dan lekukan jarinya yang indah sangat fotogenik untuk dekorasi visual.",
    specifications: {
      origin: "Sukoharjo Nursery",
      stemLength: "50 - 65 cm",
      vaseLife: "2 - 3 Minggu dalam Air",
      fragrance: "Neutral"
    },
    inStock: true,
    stock: 50,
    variations: [
      {
        id: "size",
        label: "Ukuran Daun",
        options: [
          { id: "standard", name: "Standard (25 - 35 cm)", priceDelta: 0 },
          { id: "extra-large", name: "Extra Large (40 - 55 cm)", priceDelta: 8000 }
        ]
      }
    ]
  },
  {
    id: "lg-11",
    name: "Mimosa Acacia Foliage & Bloom",
    category: "leaves-greenery",
    categoryName: "Leaves & Greenery",
    basePrice: 30000,
    originalPrice: 35000,
    badge: "Sale",
    rating: 4.9,
    reviewsCount: 42,
    image: "https://images.unsplash.com/photo-1597848212624-a19eb35e2651?auto=format&fit=crop&w=800&q=80",
    shortDescription: "Dedaunan akasia halus berbulu perak dengan pompon kuning ceria khas Riviera.",
    description: "Mimosa foliage menghadirkan nuansa musim semi Prancis selatan ke rumah Anda. Dedaunannya yang halus bagai bulu dipadukan dengan kuncup kuning cerah yang menebarkan wangi madu lembut.",
    specifications: {
      origin: "Seasonal Highland Import",
      stemLength: "55 - 70 cm",
      vaseLife: "7 - 10 hari",
      fragrance: "Sweet Honey Almond"
    },
    inStock: false,
    stock: 0,
    variations: [
      {
        id: "size",
        label: "Ukuran Ikat",
        options: [
          { id: "bundle-1", name: "Ikat Standar (±150 gr)", priceDelta: 0 },
          { id: "bundle-2", name: "Ikat Rimbun (±300 gr)", priceDelta: 22000 }
        ]
      }
    ]
  },

  // ==========================================
  // C. FLOWER BOUQUETS (10 Produk)
  // ==========================================
  {
    id: "bq-01",
    name: "Classic Red Rose Bouquet",
    category: "bouquets",
    categoryName: "Flower Bouquets",
    basePrice: 150000,
    originalPrice: 175000,
    badge: "Best Seller",
    rating: 5.0,
    reviewsCount: 215,
    image: "https://images.unsplash.com/photo-1582794543139-8ac9cb0f7b11?auto=format&fit=crop&w=800&q=80",
    shortDescription: "Buket mawar merah premium dibalut kertas wrapping elegan, mahakarya cinta abadi.",
    description: "Rangkaian buket mawar merah legendaris FLORE yang tak pernah lekang oleh waktu. Menggunakan mawar merah Grade A mekar sempurna yang dipadukan dengan aksen eucalyptus perak dan pita satin bertekstur mewah. Pilihan utama untuk perayaan anniversary, hari Valentine, dan ungkapan cinta terdalam.",
    specifications: {
      composition: "Mawar Merah Grade A, Daun Eucalyptus Cinerea, Baby's Breath",
      wrapping: "Kertas Wrapping Matte Premium Waterproof Impor Korea",
      ribbon: "Pita Satin Tebal 2.5 cm Bertekstur Lembut",
      card: "Sudah Termasuk Kartu Ucapan Eksklusif FLORE"
    },
    inStock: true,
    stock: 45,
    variations: [
      {
        id: "size",
        label: "Ukuran & Jumlah Mawar",
        options: [
          { id: "medium-10", name: "Medium (10 Mawar Merah)", priceMultiplier: 1 },
          { id: "deluxe-20", name: "Deluxe (20 Mawar Merah)", priceMultiplier: 1.85 },
          { id: "grand-30", name: "Grand Royale (30 Mawar Merah)", priceMultiplier: 2.7 },
          { id: "immortal-50", name: "Immortal 50 Roses Grandeur", priceMultiplier: 4.4 }
        ]
      },
      {
        id: "wrappingColor",
        label: "Warna Wrapping",
        options: [
          { id: "classic-white", name: "Crisp Pure White", hex: "#FFFFFF" },
          { id: "dusty-rose", name: "Dusty Rose Velvet", hex: "#D9A7B5" },
          { id: "midnight-black", name: "Midnight Charcoal Black", hex: "#222222" },
          { id: "kraft-natural", name: "Rustic Earthy Kraft", hex: "#C8AD7F" }
        ]
      },
      {
        id: "greetingCard",
        label: "Pilihan Kartu Ucapan",
        options: [
          { id: "custom", name: "Kartu Ucapan + Cetak Pesan Kustom (Gratis)", priceDelta: 0 },
          { id: "blank", name: "Kartu Kosong (Tulis Tangan Sendiri)", priceDelta: 0 },
          { id: "none", name: "Tanpa Kartu Ucapan", priceDelta: 0 }
        ]
      }
    ]
  },
  {
    id: "bq-02",
    name: "White Lily & Rose Divine Bouquet",
    category: "bouquets",
    categoryName: "Flower Bouquets",
    basePrice: 220000,
    originalPrice: 250000,
    badge: "Signature",
    rating: 4.9,
    reviewsCount: 98,
    image: "https://images.unsplash.com/photo-1526047932273-341f2a7631f9?auto=format&fit=crop&w=800&q=80",
    shortDescription: "Buket lily putih harum semerbak dipadu mawar putih gading, simbol ketulusan suci.",
    description: "Kombinasi agung antara bunga Casablanca Oriental Lily putih beraroma wangi memikat dengan mawar putih sutra dan dedaunan ruscus. Buket bernuansa ethereal dan suci, sangat disukai untuk ucapan selamat pernikahan (wedding gift) atau pelengkap hari wisuda yang sakral.",
    specifications: {
      composition: "Casablanca Lily Putih, Mawar Putih Grade A, Ruscus Hijau, Waxflower",
      wrapping: "Korean Matte Dual-Tone Paper",
      ribbon: "Silk Organza Ribbon",
      card: "Termasuk Kartu Ucapan FLORE Foil Emas"
    },
    inStock: true,
    stock: 30,
    variations: [
      {
        id: "size",
        label: "Pilihan Ukuran",
        options: [
          { id: "standard", name: "Standard (3 Tangkai Lily + 6 Mawar)", priceMultiplier: 1 },
          { id: "deluxe", name: "Deluxe (5 Tangkai Lily + 12 Mawar)", priceMultiplier: 1.75 },
          { id: "grandeur", name: "Grandeur (8 Tangkai Lily + 20 Mawar)", priceMultiplier: 2.6 }
        ]
      },
      {
        id: "wrappingColor",
        label: "Warna Wrapping Paper",
        options: [
          { id: "soft-blush", name: "Soft Blush & Pearl", hex: "#F8EDEF" },
          { id: "sage-green", name: "Sage Green Calming", hex: "#A8B6A0" },
          { id: "pure-white", name: "All White Monochromatic", hex: "#FFFFFF" }
        ]
      }
    ]
  },
  {
    id: "bq-03",
    name: "Pink Tulip Pastel Dream Bouquet",
    category: "bouquets",
    categoryName: "Flower Bouquets",
    basePrice: 240000,
    originalPrice: 275000,
    badge: "Sale",
    rating: 4.9,
    reviewsCount: 84,
    image: "https://images.unsplash.com/photo-1520763185298-1b434c919102?auto=format&fit=crop&w=800&q=80",
    shortDescription: "Buket tulip impor Belanda berpalet pastel feminin yang lembut, modern, dan chic.",
    description: "Buket tulip Belanda asli yang memancarkan pesona minimalis kontemporer. Disusun rapi dalam gaya bundar ala floristry Seoul, dibalut kertas lembut dan pita satin dusty rose.",
    specifications: {
      composition: "10-20 Tangkai Tulip Impor Holland, Daun Salal, Baby's Breath",
      wrapping: "Waterproof Frosted Film & Soft Paper",
      ribbon: "Double Layered Satin Pink",
      card: "Kartu Ucapan Flore Floral"
    },
    inStock: true,
    stock: 25,
    variations: [
      {
        id: "size",
        label: "Jumlah Tangkai Tulip",
        options: [
          { id: "10-tulips", name: "Chic Petite (10 Tulip Belanda)", priceMultiplier: 1 },
          { id: "15-tulips", name: "Lush Medium (15 Tulip Belanda)", priceMultiplier: 1.45 },
          { id: "20-tulips", name: "Grand Luxe (20 Tulip Belanda)", priceMultiplier: 1.85 }
        ]
      },
      {
        id: "wrappingColor",
        label: "Warna Wrapping",
        options: [
          { id: "dusty-rose", name: "Dusty Rose Pastel", hex: "#D9A7B5" },
          { id: "cream-ivory", name: "Warm Cream Ivory", hex: "#FFF8DC" },
          { id: "soft-lilac", name: "Lilac Whisper", hex: "#E6E6FA" }
        ]
      }
    ]
  },
  {
    id: "bq-04",
    name: "Golden Sunflower Sunshine Bouquet",
    category: "bouquets",
    categoryName: "Flower Bouquets",
    basePrice: 135000,
    originalPrice: 160000,
    badge: "Best Seller",
    rating: 4.8,
    reviewsCount: 176,
    image: "https://images.unsplash.com/photo-1597848212624-a19eb35e2651?auto=format&fit=crop&w=800&q=80",
    shortDescription: "Buket bunga matahari cerah penuh energi positif, favorit perayaan kelulusan dan wisuda.",
    description: "Kombinasi bunga matahari segar mekar lebar dengan aksen solidago kuning cerah, mawar putih, dan daun pakis segar. Buket ini membangkitkan senyum ceria dan rasa bangga atas pencapaian sang penerima.",
    specifications: {
      composition: "Bunga Matahari Vincent, Mawar Putih, Solidago, Daun Ruscus",
      wrapping: "Kraft Paper Rustic Minimalis & Pita Kuning/Hitam",
      ribbon: "Twisted Jute / Satin Grosgrain",
      card: "Termasuk Kartu Ucapan Selamat & Sukses"
    },
    inStock: true,
    stock: 40,
    variations: [
      {
        id: "size",
        label: "Pilihan Ukuran Buket",
        options: [
          { id: "3-sunflowers", name: "Bright Trio (3 Bunga Matahari + Bunga Pendamping)", priceMultiplier: 1 },
          { id: "5-sunflowers", name: "Cheerful Five (5 Bunga Matahari + Full Filler)", priceMultiplier: 1.5 },
          { id: "7-sunflowers", name: "Mega Sunshine (7 Bunga Matahari Besar)", priceMultiplier: 2.1 }
        ]
      },
      {
        id: "wrappingColor",
        label: "Warna Kertas Pembungkus",
        options: [
          { id: "kraft", name: "Natural Rustic Brown Kraft", hex: "#D2B48C" },
          { id: "charcoal", name: "Modern Charcoal Black", hex: "#333333" },
          { id: "sage-green", name: "Sage Botanical Green", hex: "#A8B6A0" }
        ]
      }
    ]
  },
  {
    id: "bq-05",
    name: "Gerbera Colorful Rainbow Bouquet",
    category: "bouquets",
    categoryName: "Flower Bouquets",
    basePrice: 120000,
    originalPrice: null,
    badge: "New Arrival",
    rating: 4.7,
    reviewsCount: 65,
    image: "https://images.unsplash.com/photo-1533616688419-b7a585564566?auto=format&fit=crop&w=800&q=80",
    shortDescription: "Buket bunga gerbera beraneka warna ceria memancarkan kehangatan dan semangat hidup.",
    description: "Perpaduan aneka warna gerbera ceria seperti oranye mentari, merah marun, kuning cerah, dan soft pink. Sangat pas untuk kado ulang tahun teman, perayaan sahabat, atau penghibur hati.",
    specifications: {
      composition: "Gerbera Aneka Warna, Aster Putih, Peacock, Leather Fern",
      wrapping: "Kertas Matte Korea Pastel",
      ribbon: "Pita Satin Cerah",
      card: "Kartu Ucapan Ulang Tahun / Ceria"
    },
    inStock: true,
    stock: 35,
    variations: [
      {
        id: "size",
        label: "Ukuran Buket",
        options: [
          { id: "7-stems", name: "Pop Sweet (7 Tangkai Gerbera)", priceMultiplier: 1 },
          { id: "12-stems", name: "Vibrant Full (12 Tangkai Gerbera)", priceMultiplier: 1.6 },
          { id: "18-stems", name: "Rainbow Giant (18 Tangkai Gerbera)", priceMultiplier: 2.3 }
        ]
      },
      {
        id: "wrappingColor",
        label: "Warna Wrapping",
        options: [
          { id: "soft-blush", name: "Soft Blush Pink", hex: "#F8EDEF" },
          { id: "butter-cream", name: "Butter Cream Yellow", hex: "#FFFDD0" },
          { id: "pure-white", name: "Pure White Contrast", hex: "#FFFFFF" }
        ]
      }
    ]
  },
  {
    id: "bq-06",
    name: "Rose and Baby's Breath Cloud Bouquet",
    category: "bouquets",
    categoryName: "Flower Bouquets",
    basePrice: 185000,
    originalPrice: 210000,
    badge: "Sale",
    rating: 4.9,
    reviewsCount: 162,
    image: "https://images.unsplash.com/photo-1563245372-f21724e3856d?auto=format&fit=crop&w=800&q=80",
    shortDescription: "Mawar merah merekah yang dikelilingi awan rimbun baby's breath putih murni bagai di atas kahyangan.",
    description: "Buket romantis paling ikonik di mana kuntum mawar segar bersandar lembut di tengah lautan kuncup putih baby's breath yang mekar rimbun. Efek visualnya seperti buket yang melayang di atas awan sutra.",
    specifications: {
      composition: "Mawar Pilihan, Full Bunch Baby's Breath Million Stars, Daun Ruscus",
      wrapping: "Multi-layered Korean Frosted Paper",
      ribbon: "Satin Ribbon with Gold Trimming",
      card: "Kartu Ucapan FLORE Romantis"
    },
    inStock: true,
    stock: 50,
    variations: [
      {
        id: "roseColor",
        label: "Warna Mawar Utama",
        options: [
          { id: "red", name: "Passion Velvet Red", hex: "#C8102E" },
          { id: "pink", name: "Blush Sweet Pink", hex: "#F4C2C2" },
          { id: "white", name: "Bridal Pure White", hex: "#FFFFFF" },
          { id: "peach", name: "Warm Sunset Peach", hex: "#FFDAB9" }
        ]
      },
      {
        id: "size",
        label: "Ukuran Buket",
        options: [
          { id: "standard-10", name: "Standard (10 Mawar + Awan Baby's Breath)", priceMultiplier: 1 },
          { id: "deluxe-18", name: "Deluxe (18 Mawar + Extra Cloud)", priceMultiplier: 1.65 },
          { id: "grand-30", name: "Grandeur (30 Mawar + Super Dense Cloud)", priceMultiplier: 2.6 }
        ]
      }
    ]
  },
  {
    id: "bq-07",
    name: "Rose and Carnation Vintage Grace Bouquet",
    category: "bouquets",
    categoryName: "Flower Bouquets",
    basePrice: 165000,
    originalPrice: null,
    badge: null,
    rating: 4.8,
    reviewsCount: 71,
    image: "https://images.unsplash.com/photo-1582794543139-8ac9cb0f7b11?auto=format&fit=crop&w=800&q=80",
    shortDescription: "Harmoni lembut mawar pastel dan anyelir berenda, persembahan anggun untuk sosok terkasih.",
    description: "Sentuhan feminin yang sangat anggun dan hangat. Menggabungkan mawar dusty pink dengan anyelir warna persik dan dedaunan eucalyptus silver dollar. Sangat direkomendasikan untuk kado Hari Ibu, ulang tahun bunda, atau ucapan terima kasih mendalam.",
    specifications: {
      composition: "Mawar Pastel, Anyelir (Carnation) Peach/Pink, Eucalyptus Cinerea, Waxflower",
      wrapping: "Dusty Rose Matte Paper",
      ribbon: "Silky Chiffon Ribbon",
      card: "Kartu Ucapan Elegan FLORE"
    },
    inStock: true,
    stock: 35,
    variations: [
      {
        id: "size",
        label: "Ukuran Buket",
        options: [
          { id: "medium", name: "Medium Grace (8 Mawar + 8 Anyelir)", priceMultiplier: 1 },
          { id: "deluxe", name: "Deluxe Heritage (14 Mawar + 14 Anyelir)", priceMultiplier: 1.7 }
        ]
      },
      {
        id: "wrappingColor",
        label: "Warna Wrapping",
        options: [
          { id: "dusty-rose", name: "Dusty Rose Tone", hex: "#D9A7B5" },
          { id: "sage-green", name: "Sage Green Botanical", hex: "#A8B6A0" },
          { id: "soft-blush", name: "Soft Blush Cream", hex: "#F8EDEF" }
        ]
      }
    ]
  },
  {
    id: "bq-08",
    name: "Lily and Rose Romantic Harmony Bouquet",
    category: "bouquets",
    categoryName: "Flower Bouquets",
    basePrice: 235000,
    originalPrice: 260000,
    badge: "Recommended",
    rating: 4.9,
    reviewsCount: 89,
    image: "https://images.unsplash.com/photo-1526047932273-341f2a7631f9?auto=format&fit=crop&w=800&q=80",
    shortDescription: "Perpaduan bunga lily megah wangi dengan mawar merekah, puncak keindahan aransemen buket.",
    description: "Dua bunga paling prestisius dipadukan dalam satu mahakarya aransemen. Kuntum lily oriental yang bermekaran megah dipeluk oleh lingkaran mawar segar pilihan dan eucalyptus beraroma menenangkan.",
    specifications: {
      composition: "Casablanca Lily Pink/Putih, Mawar Pink/Merah, Eucalyptus, Alstroemeria",
      wrapping: "Luxury Dual Texture Paper",
      ribbon: "Satin Ribbon with Metallic Trim",
      card: "Kartu Ucapan Spesial FLORE"
    },
    inStock: true,
    stock: 30,
    variations: [
      {
        id: "theme",
        label: "Nuansa Warna Bunga",
        options: [
          { id: "pink-blush", name: "Blush Romance (Lily Pink + Mawar Pink)" },
          { id: "red-white", name: "Royal Contrast (Lily Putih + Mawar Merah)" },
          { id: "pure-ivory", name: "Angelic Ivory (Lily Putih + Mawar Putih)" }
        ]
      },
      {
        id: "size",
        label: "Ukuran Buket",
        options: [
          { id: "medium", name: "Medium Harmony (3 Lily + 10 Mawar)", priceMultiplier: 1 },
          { id: "deluxe", name: "Deluxe Symphony (5 Lily + 18 Mawar)", priceMultiplier: 1.75 }
        ]
      }
    ]
  },
  {
    id: "bq-09",
    name: "Tulip and Rose Spring Symphony Bouquet",
    category: "bouquets",
    categoryName: "Flower Bouquets",
    basePrice: 260000,
    originalPrice: 290000,
    badge: "Signature",
    rating: 5.0,
    reviewsCount: 62,
    image: "https://images.unsplash.com/photo-1520763185298-1b434c919102?auto=format&fit=crop&w=800&q=80",
    shortDescription: "Keanggunan tulip Belanda berpadu dengan mawar premium gaya editorial majalah mode.",
    description: "Buket berkelas tinggi yang memancarkan estetika kontemporer modern. Tulip impor yang berlekuk halus berpadu harmonis dengan mawar kuncup mekar dan dedaunan halus ruscus serta eucalyptus cinerea.",
    specifications: {
      composition: "Tulip Belanda Pilihan, Mawar Semi-Holland, Daun Ruscus, Waxflower",
      wrapping: "Korean Frosted Paper & Dusty Rose Cardstock",
      ribbon: "Double Loop Satin Organza",
      card: "Kartu Ucapan Mewah FLORE"
    },
    inStock: true,
    stock: 25,
    variations: [
      {
        id: "palette",
        label: "Palet Warna Buket",
        options: [
          { id: "blush-peach", name: "Peach & Blush Whisper" },
          { id: "crimson-velvet", name: "Crimson & Deep Velvet" },
          { id: "lavender-mist", name: "Lilac & Lavender Mist" }
        ]
      },
      {
        id: "size",
        label: "Ukuran Rangkaian",
        options: [
          { id: "chic", name: "Chic (8 Tulip + 10 Mawar)", priceMultiplier: 1 },
          { id: "royale", name: "Royale Grand (14 Tulip + 18 Mawar)", priceMultiplier: 1.8 }
        ]
      }
    ]
  },
  {
    id: "bq-10",
    name: "Mixed Seasonal Florist Choice Bouquet",
    category: "bouquets",
    categoryName: "Flower Bouquets",
    basePrice: 195000,
    originalPrice: 225000,
    badge: "Best Seller",
    rating: 4.9,
    reviewsCount: 144,
    image: "https://images.unsplash.com/photo-1561181286-d3fee7d55364?auto=format&fit=crop&w=800&q=80",
    shortDescription: "Aransemen bunga musiman terbaik hari ini yang dirangkai khusus oleh Master Florist FLORE.",
    description: "Biarkan Master Florist FLORE meracik kombinasi bunga musiman paling segar yang tiba di studio hari ini. Setiap rangkaian bersifat unik, personal, artistik, dan berkarakter dengan harmoni warna yang memanjakan mata.",
    specifications: {
      composition: "Kombinasi 5-7 Varietas Bunga & Foliage Segar Terbaik Hari Ini",
      wrapping: "Signature Paper FLORE (White, Blush & Sage)",
      ribbon: "Signature Satin FLORE Ribbon",
      card: "Kartu Ucapan Tulisan Tangan / Cetak Kustom"
    },
    inStock: true,
    stock: 35,
    variations: [
      {
        id: "paletteTone",
        label: "Pilihan Nuansa Warna",
        options: [
          { id: "pastel-romantic", name: "Pastel Romantic (Blush, Pink, Peach, Cream)" },
          { id: "vibrant-joyful", name: "Vibrant Joyful (Kuning, Oranye, Merah Ceria)" },
          { id: "ethereal-white", name: "Ethereal White & Botanical Sage" },
          { id: "moody-vintage", name: "Moody Antique Vintage (Burgundy, Mauve, Latte)" }
        ]
      },
      {
        id: "size",
        label: "Ukuran Buket",
        options: [
          { id: "medium", name: "Studio Medium (Diameter ±35 cm)", priceMultiplier: 1 },
          { id: "deluxe", name: "Studio Deluxe (Diameter ±45 cm)", priceMultiplier: 1.65 },
          { id: "grandeur", name: "Studio Grandeur (Diameter ±60 cm)", priceMultiplier: 2.5 }
        ]
      }
    ]
  },

  // ==========================================
  // D. VASES & POTS (15 Produk)
  // ==========================================
  {
    id: "vp-01",
    name: "Minimalist Bud Vase Single Stem",
    category: "vases-pots",
    categoryName: "Vases & Pots",
    basePrice: 35000,
    originalPrice: null,
    badge: "Best Seller",
    rating: 4.8,
    reviewsCount: 77,
    image: "https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?auto=format&fit=crop&w=800&q=80",
    shortDescription: "Vas mungil kaca tebal dan keramik untuk menampilkan 1-3 tangkai bunga secara fokus dan puitis.",
    description: "Bud vase diciptakan untuk menikmati keindahan bunga secara minimalis dan personal. Cocok ditaruh di meja samping tempat tidur, meja kerja, atau wastafel kamar mandi.",
    specifications: {
      material: "Borosilicate Glass / Fine Ceramic",
      height: "12 - 14 cm",
      diameter: "Top 2.5 cm, Base 6 cm",
      weight: "220 gram"
    },
    inStock: true,
    stock: 65,
    variations: [
      {
        id: "finish",
        label: "Material & Warna",
        options: [
          { id: "clear-glass", name: "Clear Glass Kristal Bening", priceDelta: 0 },
          { id: "amber-glass", name: "Amber Warm Brown Glass", priceDelta: 5000 },
          { id: "matte-white-ceramic", name: "Ceramic White Matte", priceDelta: 8000 },
          { id: "sage-ceramic", name: "Ceramic Sage Green", priceDelta: 8000 }
        ]
      }
    ]
  },
  {
    id: "vp-02",
    name: "Cylinder Glass Vase Heavy Base",
    category: "vases-pots",
    categoryName: "Vases & Pots",
    basePrice: 55000,
    originalPrice: 65000,
    badge: "Sale",
    rating: 4.9,
    reviewsCount: 130,
    image: "https://images.unsplash.com/photo-1581783342308-f792dbdd27c5?auto=format&fit=crop&w=800&q=80",
    shortDescription: "Vas silinder kaca bening tebal dengan alas solid yang stabil untuk mawar bertangkai panjang.",
    description: "Vas silinder kaca adalah standar emas aransemen bunga modern. Memperlihatkan keindahan tangkai bunga di dalam air jernih dengan stabilitas alas kaca tebal anti tumpah.",
    specifications: {
      material: "High Grade Clear Soda-Lime Glass",
      height: "20 - 30 cm",
      baseThickness: "1.5 cm Solid Glass",
      cleaning: "Dishwasher Safe"
    },
    inStock: true,
    stock: 80,
    variations: [
      {
        id: "size",
        label: "Pilihan Tinggi & Diameter",
        options: [
          { id: "h20-d10", name: "Medium (Tinggi 20 cm x Dia 10 cm)", priceDelta: 0 },
          { id: "h25-d12", name: "Large (Tinggi 25 cm x Dia 12 cm)", priceDelta: 20000 },
          { id: "h30-d15", name: "Tall Giant (Tinggi 30 cm x Dia 15 cm)", priceDelta: 40000 }
        ]
      }
    ]
  },
  {
    id: "vp-03",
    name: "Fluted Trumpet Crystal Vase",
    category: "vases-pots",
    categoryName: "Vases & Pots",
    basePrice: 68000,
    originalPrice: null,
    badge: null,
    rating: 4.8,
    reviewsCount: 52,
    image: "https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?auto=format&fit=crop&w=800&q=80",
    shortDescription: "Vas melebar ke atas berbentuk terompet dengan lekuk anggun penyangga buket mekar.",
    description: "Bentuk mulut terompet yang melebar memungkinkan kuntum bunga mekar menyebar secara alami ke segala arah, menciptakan siluet rangkaian yang rimbun dan mewah.",
    specifications: {
      material: "Embossed Fluted Glass",
      height: "22 cm",
      topDiameter: "14 cm",
      weight: "580 gram"
    },
    inStock: true,
    stock: 45,
    variations: [
      {
        id: "color",
        label: "Pilihan Warna Kaca",
        options: [
          { id: "crystal-clear", name: "Crystal Clear Bening", priceDelta: 0 },
          { id: "smoke-grey", name: "Modern Smoke Grey", priceDelta: 7000 },
          { id: "soft-pink", name: "Rose Tinted Pink", priceDelta: 7000 }
        ]
      }
    ]
  },
  {
    id: "vp-04",
    name: "Hourglass Curvy Glass Vase",
    category: "vases-pots",
    categoryName: "Vases & Pots",
    basePrice: 62000,
    originalPrice: null,
    badge: null,
    rating: 4.7,
    reviewsCount: 41,
    image: "https://images.unsplash.com/photo-1581783342308-f792dbdd27c5?auto=format&fit=crop&w=800&q=80",
    shortDescription: "Vas ramping di bagian pinggang berbentuk jam pasir yang menahan tangkai bunga tetap tegak.",
    description: "Lekukan pinggang pada Hourglass Vase berfungsi mengunci posisi tangkai bunga agar tidak saling bertumpukan atau miring, mempermudah siapapun menata bunga seperti profesional.",
    specifications: {
      material: "Clear Blown Glass",
      height: "21 cm",
      waistDiameter: "6 cm",
      baseDiameter: "11 cm"
    },
    inStock: true,
    stock: 50,
    variations: [
      {
        id: "finish",
        label: "Tekstur & Warna",
        options: [
          { id: "smooth-clear", name: "Smooth Clear Bening", priceDelta: 0 },
          { id: "amber-glow", name: "Amber Glow Honey", priceDelta: 6000 },
          { id: "sage-frost", name: "Frosted Sage Matte", priceDelta: 8000 }
        ]
      }
    ]
  },
  {
    id: "vp-05",
    name: "Cube Glass Solid Vase",
    category: "vases-pots",
    categoryName: "Vases & Pots",
    basePrice: 48000,
    originalPrice: null,
    badge: null,
    rating: 4.6,
    reviewsCount: 38,
    image: "https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?auto=format&fit=crop&w=800&q=80",
    shortDescription: "Vas kotak kaca kubus minimalis bergaris tegas, ideal untuk rangkaian pendek padat.",
    description: "Bentuk kubus geometris memberikan nuansa modern kontemporer yang tegas. Sangat serasi untuk aransemen bunga berbatang pendek seperti mawar potong padat atau hortensia.",
    specifications: {
      material: "Extra Thick Heavy Glass",
      dimension: "10 x 10 x 10 cm / 12 x 12 x 12 cm",
      weight: "650 gram"
    },
    inStock: true,
    stock: 55,
    variations: [
      {
        id: "size",
        label: "Ukuran Dimensi",
        options: [
          { id: "10cm", name: "Compact Cube (10 x 10 x 10 cm)", priceDelta: 0 },
          { id: "12cm", name: "Grand Cube (12 x 12 x 12 cm)", priceDelta: 15000 }
        ]
      }
    ]
  },
  {
    id: "vp-06",
    name: "Compote Footed Pedestal Vase",
    category: "vases-pots",
    categoryName: "Vases & Pots",
    basePrice: 85000,
    originalPrice: 95000,
    badge: "Recommended",
    rating: 4.9,
    reviewsCount: 49,
    image: "https://images.unsplash.com/photo-1612196808214-b8e1d6145a8c?auto=format&fit=crop&w=800&q=80",
    shortDescription: "Mangkuk vas bertumpu kaki ala istana bangsawan untuk aransemen centerpiece meja makan.",
    description: "Compote footed vase adalah wadah favorit penata bunga gaya editorial dan fine art wedding. Bentuk mangkuknya yang melebar memungkinkan bunga merayap dan tumpah secara artistik.",
    specifications: {
      material: "Glazed Earthenware Ceramic",
      height: "15 cm",
      bowlDiameter: "18 cm",
      weight: "720 gram"
    },
    inStock: true,
    stock: 35,
    variations: [
      {
        id: "color",
        label: "Pilihan Warna Keramik",
        options: [
          { id: "stone-white", name: "Antique Stone White", priceDelta: 0 },
          { id: "terracotta", name: "Warm Baked Terracotta", priceDelta: 5000 },
          { id: "antique-gold", name: "Brushed Antique Brass Finish", priceDelta: 15000 }
        ]
      }
    ]
  },
  {
    id: "vp-07",
    name: "Pitcher Ceramic Country Jug Vase",
    category: "vases-pots",
    categoryName: "Vases & Pots",
    basePrice: 75000,
    originalPrice: null,
    badge: null,
    rating: 4.8,
    reviewsCount: 34,
    image: "https://images.unsplash.com/photo-1612196808214-b8e1d6145a8c?auto=format&fit=crop&w=800&q=80",
    shortDescription: "Vas keramik berbentuk teko kendi dengan pegangan bergaya farmhouse pedesaan Eropa.",
    description: "Hadirkan kehangatan rustic cottagecore ke sudut dapur atau meja makan. Pitcher keramik ini sangat cantik disandingkan dengan bunga matahari atau aster liar.",
    specifications: {
      material: "Stoneware Ceramic dengan Lapisan Glaze Halus",
      height: "19 cm",
      capacity: "1.2 Liter",
      features: "Dengan Gagang Ergonomis & Moncong Tuang"
    },
    inStock: true,
    stock: 40,
    variations: [
      {
        id: "finish",
        label: "Motif & Warna",
        options: [
          { id: "creamy-white", name: "Creamy White Matte", priceDelta: 0 },
          { id: "sage-speckled", name: "Sage Green Bintik Mineral", priceDelta: 6000 },
          { id: "terracotta-raw", name: "Raw Terracotta Earth", priceDelta: 6000 }
        ]
      }
    ]
  },
  {
    id: "vp-08",
    name: "Apothecary Bottle Glass Vase",
    category: "vases-pots",
    categoryName: "Vases & Pots",
    basePrice: 38000,
    originalPrice: null,
    badge: null,
    rating: 4.7,
    reviewsCount: 63,
    image: "https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?auto=format&fit=crop&w=800&q=80",
    shortDescription: "Vas botol kaca bernuansa apotek vintage retro untuk tangkai bunga kering atau dedaunan.",
    description: "Terinspirasi dari botol obat kaca apotek abad ke-19. Sangat populer untuk menata ranting eucalyptus kering, pampas grass, atau setangkai mawar segar.",
    specifications: {
      material: "Tinted UV Protection Borosilicate Glass",
      height: "16 cm / 21 cm",
      capacity: "250 ml / 500 ml"
    },
    inStock: true,
    stock: 75,
    variations: [
      {
        id: "color",
        label: "Pilihan Warna Kaca",
        options: [
          { id: "amber", name: "Amber Vintage Brown", priceDelta: 0 },
          { id: "emerald", name: "Emerald Botanical Green", priceDelta: 3000 },
          { id: "clear", name: "Pure Clear White", priceDelta: 0 }
        ]
      },
      {
        id: "size",
        label: "Kapasitas & Ukuran",
        options: [
          { id: "250ml", name: "250 ml (Tinggi 15 cm)", priceDelta: 0 },
          { id: "500ml", name: "500 ml (Tinggi 20 cm)", priceDelta: 12000 }
        ]
      }
    ]
  },
  {
    id: "vp-09",
    name: "Bubble Ball Sphere Glass Vase",
    category: "vases-pots",
    categoryName: "Vases & Pots",
    basePrice: 52000,
    originalPrice: null,
    badge: null,
    rating: 4.8,
    reviewsCount: 55,
    image: "https://images.unsplash.com/photo-1581783342308-f792dbdd27c5?auto=format&fit=crop&w=800&q=80",
    shortDescription: "Vas bola kaca bundar seperti gelembung air transparan, cocok untuk bunga berbatang melingkar.",
    description: "Bentuk akuarium bola atau bubble sphere memberikan ruang visual 360 derajat bagi bunga mawar dan kuncup hortensia untuk merekah indah di atas meja bundar.",
    specifications: {
      material: "Handblown Clear Glass",
      diameter: "15 cm / 18 cm",
      mouthDiameter: "9 cm"
    },
    inStock: true,
    stock: 50,
    variations: [
      {
        id: "size",
        label: "Ukuran Diameter",
        options: [
          { id: "dia-15", name: "Diameter 15 cm (Medium)", priceDelta: 0 },
          { id: "dia-18", name: "Diameter 18 cm (Large)", priceDelta: 18000 }
        ]
      }
    ]
  },
  {
    id: "vp-10",
    name: "Ribbed Fluted Glass Cylinder Vase",
    category: "vases-pots",
    categoryName: "Vases & Pots",
    basePrice: 65000,
    originalPrice: 75000,
    badge: "Best Seller",
    rating: 4.9,
    reviewsCount: 112,
    image: "https://images.unsplash.com/photo-1581783342308-f792dbdd27c5?auto=format&fit=crop&w=800&q=80",
    shortDescription: "Vas silinder dengan tekstur alur garis-garis bergelombang vertikal yang membiaskan cahaya secara mewah.",
    description: "Tekstur ribbed vertical flute menjadi tren dekorasi interior modern yang abadi. Alur kacanya membiaskan cahaya lampu dan warna batang bunga dengan sangat estetik.",
    specifications: {
      material: "Heavy Pressed Fluted Glass",
      height: "22 cm",
      diameter: "9.5 cm",
      finish: "Optic Ribbed Texture"
    },
    inStock: true,
    stock: 70,
    variations: [
      {
        id: "color",
        label: "Pilihan Warna",
        options: [
          { id: "clear", name: "Crystal Clear Glass", priceDelta: 0 },
          { id: "amber", name: "Honey Amber Luster", priceDelta: 7000 },
          { id: "smoke", name: "Charcoal Smoke Tint", priceDelta: 7000 }
        ]
      }
    ]
  },
  {
    id: "vp-11",
    name: "Stoneware Ceramic Flowerpot with Saucer",
    category: "vases-pots",
    categoryName: "Vases & Pots",
    basePrice: 58000,
    originalPrice: null,
    badge: null,
    rating: 4.8,
    reviewsCount: 43,
    image: "https://images.unsplash.com/photo-1612196808214-b8e1d6145a8c?auto=format&fit=crop&w=800&q=80",
    shortDescription: "Pot keramik tanah liat bertekstur dengan piringan tatakan air, ramah tanaman hias indoor.",
    description: "Pot keramik berpori yang memberikan sirkulasi udara optimal bagi perakaran tanaman hias maupun bunga umbi. Dilengkapi lubang drainase dan saucer penampung tetesan air.",
    specifications: {
      material: "High Fired Stoneware",
      diameter: "14 cm",
      height: "13 cm",
      drainage: "Dilengkapi Lubang & Piringan Alas"
    },
    inStock: true,
    stock: 60,
    variations: [
      {
        id: "color",
        label: "Warna Keramik",
        options: [
          { id: "oatmeal", name: "Oatmeal Sandy White", priceDelta: 0 },
          { id: "soft-terracotta", name: "Blush Terracotta", priceDelta: 0 },
          { id: "sage-green", name: "Matte Sage Leaf", priceDelta: 5000 }
        ]
      }
    ]
  },
  {
    id: "vp-12",
    name: "Matte Minimalist Ceramic Cylinder",
    category: "vases-pots",
    categoryName: "Vases & Pots",
    basePrice: 69000,
    originalPrice: 80000,
    badge: "Sale",
    rating: 4.9,
    reviewsCount: 89,
    image: "https://images.unsplash.com/photo-1612196808214-b8e1d6145a8c?auto=format&fit=crop&w=800&q=80",
    shortDescription: "Vas keramik doff lembut tanpa kilap dengan bentuk silinder murni ala galeri seni kontemporer.",
    description: "Finishing matte velvet memberikan sentuhan hangat dan tidak memantulkan silau lampu. Bentuk geometrisnya yang bersih menjadikannya kanvas sempurna bagi keindahan bunga organik.",
    specifications: {
      material: "Matte Glazed Porous Ceramic",
      height: "20 cm",
      diameter: "8.5 cm",
      waterproof: "100% Kedap Air Teruji"
    },
    inStock: true,
    stock: 65,
    variations: [
      {
        id: "color",
        label: "Warna Doff (Matte)",
        options: [
          { id: "chalk-white", name: "Chalk Pure White", priceDelta: 0 },
          { id: "dusty-rose", name: "Dusty Rose Blush", priceDelta: 5000 },
          { id: "charcoal-grey", name: "Charcoal Slate Grey", priceDelta: 5000 },
          { id: "sage-matte", name: "Botanical Sage Matte", priceDelta: 5000 }
        ]
      }
    ]
  },
  {
    id: "vp-13",
    name: "Nordic Donut Ring Ceramic Vase",
    category: "vases-pots",
    categoryName: "Vases & Pots",
    basePrice: 78000,
    originalPrice: 90000,
    badge: "Signature",
    rating: 5.0,
    reviewsCount: 118,
    image: "https://images.unsplash.com/photo-1612196808214-b8e1d6145a8c?auto=format&fit=crop&w=800&q=80",
    shortDescription: "Vas donat berlubang tengah bergaya Skandinavia yang sedang menjadi ikon arsitektur interior.",
    description: "Karya seni pajangan sekaligus vas fungsional. Bentuk donat melingkar dengan rongga di tengah menciptakan ilusi ruang yang menawan, baik saat diisi ranting bunga maupun berdiri sendiri sebagai patung meja.",
    specifications: {
      material: "Rough Sand Textured Ceramic",
      dimension: "19 x 18 x 5.5 cm",
      weight: "580 gram"
    },
    inStock: true,
    stock: 45,
    variations: [
      {
        id: "color",
        label: "Pilihan Warna Tekstur",
        options: [
          { id: "sand-beige", name: "Nordic Sand Beige", priceDelta: 0 },
          { id: "off-white", name: "Textured Off-White", priceDelta: 0 },
          { id: "terracotta-warm", name: "Warm Terracotta", priceDelta: 6000 }
        ]
      }
    ]
  },
  {
    id: "vp-14",
    name: "Sculptural Wavy Arch Modern Vase",
    category: "vases-pots",
    categoryName: "Vases & Pots",
    basePrice: 89000,
    originalPrice: 105000,
    badge: "New Arrival",
    rating: 4.9,
    reviewsCount: 42,
    image: "https://images.unsplash.com/photo-1612196808214-b8e1d6145a8c?auto=format&fit=crop&w=800&q=80",
    shortDescription: "Vas arsitektural berbentuk lengkung ombak ganda yang unik dan artistik.",
    description: "Didesain bagi pecinta seni yang menginginkan objek dekoratif berani namun tetap tenang. Lekukan ombaknya membingkai 2-4 tangkai tulip atau calla lily bagaikan lukisan hidup.",
    specifications: {
      material: "Fine Stoneware Clay",
      dimension: "22 x 15 x 6 cm",
      weight: "680 gram"
    },
    inStock: true,
    stock: 35,
    variations: [
      {
        id: "color",
        label: "Pilihan Warna",
        options: [
          { id: "matte-white", name: "Matte Alabaster White", priceDelta: 0 },
          { id: "soft-peach", name: "Soft Peach Blush", priceDelta: 6000 },
          { id: "sage-green", name: "Sage Earthy Tone", priceDelta: 6000 }
        ]
      }
    ]
  },
  {
    id: "vp-15",
    name: "Vintage Relief Embossed Glass Vase",
    category: "vases-pots",
    categoryName: "Vases & Pots",
    basePrice: 59000,
    originalPrice: null,
    badge: null,
    rating: 4.8,
    reviewsCount: 51,
    image: "https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?auto=format&fit=crop&w=800&q=80",
    shortDescription: "Vas kaca dengan ukiran relief bunga klasik bergaya Paris tempo dulu.",
    description: "Sentuhan romansa klasik Eropa abad pertengahan. Dinding kaca berukir motif daun dan kelopak memberikan kilauan cahaya antik di atas taplak meja renda Anda.",
    specifications: {
      material: "Vintage Pressed Thick Glass",
      height: "18.5 cm",
      diameter: "10 cm",
      weight: "490 gram"
    },
    inStock: false,
    stock: 0,
    variations: [
      {
        id: "color",
        label: "Warna Kaca Ukir",
        options: [
          { id: "vintage-clear", name: "Clear Antique Glass", priceDelta: 0 },
          { id: "rose-pink", name: "Blush Rose Tint", priceDelta: 5000 },
          { id: "amber-gold", name: "Amber Gold Relic", priceDelta: 5000 }
        ]
      }
    ]
  },

  // ==========================================
  // E. FLOWER CARE & ACCESSORIES (12 Produk)
  // ==========================================
  {
    id: "fa-01",
    name: "Flower Food Chrysal Nutrition Sachet",
    category: "accessories",
    categoryName: "Flower Care & Accessories",
    basePrice: 5000,
    originalPrice: null,
    badge: "Best Seller",
    rating: 5.0,
    reviewsCount: 230,
    image: "https://images.unsplash.com/photo-1585336261026-6b7100b411d3?auto=format&fit=crop&w=800&q=80",
    shortDescription: "Nutrisi bubuk pemanjang umur mekar bunga potong dalam vas hingga 60% lebih lama.",
    description: "Formula nutrisi lengkap yang menjaga air vas tetap jernih tanpa bau busuk, memberikan asupan glukosa untuk kuncup mekar sempurna, dan menstabilkan pH air.",
    specifications: {
      brand: "Chrysal Professional Formula",
      dosage: "1 sachet untuk 0.5 - 1 Liter air bersih",
      origin: "Original Impor Belanda"
    },
    inStock: true,
    stock: 300,
    variations: [
      {
        id: "pack",
        label: "Pilihan Paket Hemat",
        options: [
          { id: "1-sachet", name: "1 Sachet (5 gram)", priceDelta: 0 },
          { id: "5-sachets", name: "Paket 5 Sachet (Hemat 10%)", priceDelta: 17500 },
          { id: "10-sachets", name: "Paket 10 Sachet (Hemat 20%)", priceDelta: 32000 }
        ]
      }
    ]
  },
  {
    id: "fa-02",
    name: "Flower Preservative Liquid Botanical (250ml)",
    category: "accessories",
    categoryName: "Flower Care & Accessories",
    basePrice: 38000,
    originalPrice: 45000,
    badge: "Sale",
    rating: 4.9,
    reviewsCount: 76,
    image: "https://images.unsplash.com/photo-1585336261026-6b7100b411d3?auto=format&fit=crop&w=800&q=80",
    shortDescription: "Cairan konsentrat pengawet kesegaran bunga segar praktis tinggal tetes.",
    description: "Cukup tambahkan 1 sendok teh (5ml) ke dalam setiap vas air bunga. Mengandung antibakteri alami untuk mencegah pembusukan batang di bawah air dan menjaga warna kelopak tetap cerah membara.",
    specifications: {
      volume: "250 ml (Cukup untuk 50 kali ganti air)",
      packaging: "Botol Segel dengan Tutup Takar",
      shelfLife: "2 Tahun"
    },
    inStock: true,
    stock: 80,
    variations: [
      {
        id: "volume",
        label: "Ukuran Kemasan",
        options: [
          { id: "250ml", name: "Botol 250 ml", priceDelta: 0 },
          { id: "500ml", name: "Botol Refill 500 ml", priceDelta: 30000 }
        ]
      }
    ]
  },
  {
    id: "fa-03",
    name: "Floral Scissors Stainless Steel Precision",
    category: "accessories",
    categoryName: "Flower Care & Accessories",
    basePrice: 48000,
    originalPrice: 55000,
    badge: "Best Seller",
    rating: 4.9,
    reviewsCount: 165,
    image: "https://images.unsplash.com/photo-1589256469067-ea99122bbdc4?auto=format&fit=crop&w=800&q=80",
    shortDescription: "Gunting florist bilah tajam presisi khusus memotong tangkai bunga miring 45 derajat tanpa meremukkan serat.",
    description: "Memotong batang bunga dengan gunting dapur biasa akan meremukkan pembuluh air batang sehingga bunga cepat layu. Gunting khusus florist ini memiliki bilah baja anti-karat dengan sudut asah ultra-tajam.",
    specifications: {
      blade: "Japan Grade 3Cr13 Stainless Steel",
      handle: "Comfort Rubberized Ergonomic Grip",
      length: "17 cm"
    },
    inStock: true,
    stock: 90,
    variations: [
      {
        id: "color",
        label: "Warna Gagang Gunting",
        options: [
          { id: "sage-green", name: "Sage Green Pastel", priceDelta: 0 },
          { id: "dusty-pink", name: "Dusty Pink Blush", priceDelta: 0 },
          { id: "charcoal-black", name: "Charcoal Matte Black", priceDelta: 0 }
        ]
      }
    ]
  },
  {
    id: "fa-04",
    name: "Heavy Duty Floral Pruning Shears",
    category: "accessories",
    categoryName: "Flower Care & Accessories",
    basePrice: 65000,
    originalPrice: null,
    badge: null,
    rating: 4.8,
    reviewsCount: 58,
    image: "https://images.unsplash.com/photo-1589256469067-ea99122bbdc4?auto=format&fit=crop&w=800&q=80",
    shortDescription: "Gunting dahan berpegas baja kokoh untuk memotong ranting berkayu, mawar berduri tebal, dan foliage.",
    description: "Dilengkapi mekanisme pegas peredam hentakan dan kunci pengaman bilah satu tangan. Memudahkan memotong ranting kayu tebal hingga diameter 15 mm dengan tenaga minimal.",
    specifications: {
      blade: "SK-5 High Carbon Carbonized Steel",
      capacity: "Memotong dahan hingga ketebalan 15 mm",
      safety: "Safety Lock Lockout Switch"
    },
    inStock: true,
    stock: 60,
    variations: [
      {
        id: "grip",
        label: "Tipe Gagang",
        options: [
          { id: "classic-tan", name: "Leather Grip Tan Brown", priceDelta: 5000 },
          { id: "matte-black", name: "Non-slip Rubber Black", priceDelta: 0 }
        ]
      }
    ]
  },
  {
    id: "fa-05",
    name: "Amber Glass Fine Mist Spray Bottle (300ml)",
    category: "accessories",
    categoryName: "Flower Care & Accessories",
    basePrice: 32000,
    originalPrice: null,
    badge: "New Arrival",
    rating: 4.9,
    reviewsCount: 140,
    image: "https://images.unsplash.com/photo-1585336261026-6b7100b411d3?auto=format&fit=crop&w=800&q=80",
    shortDescription: "Semprotan kabut ultra-halus kaca amber untuk menyegarkan kelopak bunga dan daun tropis.",
    description: "Nozzle kabut presisi menghasilkan partikel butiran air selembut awan yang tidak akan merusak kelopak bunga sensitif. Botol kaca amber melindunginya dari cahaya sekaligus terlihat sangat estetik.",
    specifications: {
      material: "Thick Amber Glass & Ultra-fine Mist Nozzle",
      capacity: "300 ml",
      sprayType: "Continuous Micro Fine Mist"
    },
    inStock: true,
    stock: 95,
    variations: [
      {
        id: "color",
        label: "Pilihan Warna Botol",
        options: [
          { id: "amber-brown", name: "Amber Warm Brown", priceDelta: 0 },
          { id: "frosted-clear", name: "Frosted Clear White", priceDelta: 2000 },
          { id: "emerald-green", name: "Emerald Forest Green", priceDelta: 2000 }
        ]
      }
    ]
  },
  {
    id: "fa-06",
    name: "Precision Measuring Glass Cup (100ml)",
    category: "accessories",
    categoryName: "Flower Care & Accessories",
    basePrice: 22000,
    originalPrice: null,
    badge: null,
    rating: 4.7,
    reviewsCount: 39,
    image: "https://images.unsplash.com/photo-1585336261026-6b7100b411d3?auto=format&fit=crop&w=800&q=80",
    shortDescription: "Gelas ukur kaca berskala presisi untuk menakar nutrisi cair dan air vas secara akurat.",
    description: "Gelas ukur borosilicate dengan garis skala mililiter yang jelas dan tahan bahan kimia ringan. Membantu Anda menakar rasio pengawet bunga dan nutrisi secara tepat.",
    specifications: {
      capacity: "100 ml",
      scale: "Skala per 10 ml",
      material: "Heat Resistant Borosilicate Glass"
    },
    inStock: false,
    stock: 0,
    variations: [
      {
        id: "size",
        label: "Kapasitas",
        options: [
          { id: "100ml", name: "100 ml Compact", priceDelta: 0 },
          { id: "250ml", name: "250 ml Standard", priceDelta: 8000 }
        ]
      }
    ]
  },
  {
    id: "fa-07",
    name: "Waterproof Florist Stem Tape (Roll)",
    category: "accessories",
    categoryName: "Flower Care & Accessories",
    basePrice: 12000,
    originalPrice: null,
    badge: null,
    rating: 4.8,
    reviewsCount: 82,
    image: "https://images.unsplash.com/photo-1589256469067-ea99122bbdc4?auto=format&fit=crop&w=800&q=80",
    shortDescription: "Selotip tangkai bunga self-adhesive elastis untuk merangkai korsase, buket, dan boutonnieres.",
    description: "Selotip khusus floristry yang merekat sendiri saat ditarik meregang tanpa meninggalkan bekas lem lengket yang merusak batang bunga.",
    specifications: {
      width: "12 mm",
      length: "30 yard (±27 meter)",
      features: "Waterproof & Self-sealing saat ditarik"
    },
    inStock: true,
    stock: 120,
    variations: [
      {
        id: "color",
        label: "Pilihan Warna Selotip",
        options: [
          { id: "dark-green", name: "Dark Moss Green", priceDelta: 0 },
          { id: "light-green", name: "Light Sage Green", priceDelta: 0 },
          { id: "brown", name: "Bark Brown Rustic", priceDelta: 0 },
          { id: "white", name: "Bridal Corsage White", priceDelta: 0 }
        ]
      }
    ]
  },
  {
    id: "fa-08",
    name: "Floral Stem Wire Pack (50 Pcs)",
    category: "accessories",
    categoryName: "Flower Care & Accessories",
    basePrice: 18000,
    originalPrice: null,
    badge: null,
    rating: 4.7,
    reviewsCount: 64,
    image: "https://images.unsplash.com/photo-1589256469067-ea99122bbdc4?auto=format&fit=crop&w=800&q=80",
    shortDescription: "Kawat hijau lentur untuk menopang leher bunga berat seperti gerbera dan mawar agar tegak sempurna.",
    description: "Kawat bersalut hijau anti-karat yang mudah dibengkokkan namun kuat menopang tangkai bunga yang melengkung lemas. Isi 50 batang per bungkus.",
    specifications: {
      gauge: "22 Gauge (Ideal untuk bunga sedang & berat)",
      length: "36 cm per batang",
      pack: "Isi 50 Batang"
    },
    inStock: true,
    stock: 100,
    variations: [
      {
        id: "gauge",
        label: "Ketebalan Kawat",
        options: [
          { id: "gauge-22", name: "Gauge #22 (Standar Fleksibel)", priceDelta: 0 },
          { id: "gauge-18", name: "Gauge #18 (Tebal Kaku untuk Ranting)", priceDelta: 4000 }
        ]
      }
    ]
  },
  {
    id: "fa-09",
    name: "Premium Korean Wrapping Paper Set (5 Lembar)",
    category: "accessories",
    categoryName: "Flower Care & Accessories",
    basePrice: 28000,
    originalPrice: 35000,
    badge: "Sale",
    rating: 4.9,
    reviewsCount: 135,
    image: "https://images.unsplash.com/photo-1513836279014-a89f7a76ae86?auto=format&fit=crop&w=800&q=80",
    shortDescription: "Kertas wrapping buket matte waterproof kualitas ekspor Korea anti-sobek dan anti-air.",
    description: "Kertas pembungkus bunga kualitas tertinggi dengan tekstur matte beludru yang tahan air 100%. Tidak akan basah atau robek meskipun terkena tetesan air tangkai bunga.",
    specifications: {
      size: "58 x 58 cm per lembar",
      material: "High Density Waterproof BOPP Film",
      pack: "Isi 5 Lembar dengan Warna Senada"
    },
    inStock: true,
    stock: 110,
    variations: [
      {
        id: "colorTheme",
        label: "Paket Palet Warna",
        options: [
          { id: "dusty-rose-set", name: "Dusty Rose & Soft Pink (5 Lembar)", priceDelta: 0 },
          { id: "sage-green-set", name: "Sage Green & Eucalyptus (5 Lembar)", priceDelta: 0 },
          { id: "pure-white-set", name: "Crisp Pure White Matte (5 Lembar)", priceDelta: 0 },
          { id: "charcoal-set", name: "Midnight Charcoal & Grey (5 Lembar)", priceDelta: 0 }
        ]
      }
    ]
  },
  {
    id: "fa-10",
    name: "Silk Satin Ribbon Roll (25mm x 22m)",
    category: "accessories",
    categoryName: "Flower Care & Accessories",
    basePrice: 20000,
    originalPrice: null,
    badge: null,
    rating: 4.9,
    reviewsCount: 99,
    image: "https://images.unsplash.com/photo-1513836279014-a89f7a76ae86?auto=format&fit=crop&w=800&q=80",
    shortDescription: "Pita satin lembut mengkilap dua sisi dengan drape jatuh yang mewah untuk simpul buket.",
    description: "Pita satin premium double-faced (mengkilap di kedua sisi) dengan tepi anyaman rapi yang tidak mudah terburai. Menghasilkan simpul pita yang bervolume dan tampak mahal.",
    specifications: {
      width: "25 mm (1 Inch)",
      length: "22 Meter per Roll",
      material: "100% Polyester Double Face Satin"
    },
    inStock: true,
    stock: 140,
    variations: [
      {
        id: "color",
        label: "Pilihan Warna Pita",
        options: [
          { id: "dusty-rose", name: "Dusty Rose Glam", priceDelta: 0 },
          { id: "sage-green", name: "Sage Green Olive", priceDelta: 0 },
          { id: "champagne", name: "Champagne Gold Pearl", priceDelta: 0 },
          { id: "ivory-white", name: "Ivory Snow White", priceDelta: 0 },
          { id: "burgundy", name: "Royal Wine Burgundy", priceDelta: 0 }
        ]
      }
    ]
  },
  {
    id: "fa-11",
    name: "Soft Organza Chiffon Ribbon Roll (40mm x 20m)",
    category: "accessories",
    categoryName: "Flower Care & Accessories",
    basePrice: 24000,
    originalPrice: null,
    badge: null,
    rating: 4.8,
    reviewsCount: 61,
    image: "https://images.unsplash.com/photo-1513836279014-a89f7a76ae86?auto=format&fit=crop&w=800&q=80",
    shortDescription: "Pita organza transparan tipis bertekstur dreamy untuk aransemen gaya ethereal.",
    description: "Memberikan efek ringan dan melayang bagai sutra tipis peri. Sangat cocok dipadukan dengan buket tulip atau mawar putih.",
    specifications: {
      width: "40 mm (1.5 Inch)",
      length: "20 Meter per Roll",
      material: "High Sheer Sheer Shimmer Organza"
    },
    inStock: true,
    stock: 85,
    variations: [
      {
        id: "color",
        label: "Warna Organza",
        options: [
          { id: "crystal-white", name: "Crystal Shimmer White", priceDelta: 0 },
          { id: "fairy-pink", name: "Pastel Fairy Pink", priceDelta: 0 },
          { id: "sage-mist", name: "Sage Mist Green", priceDelta: 0 },
          { id: "lavender", name: "Soft Lilac Lavender", priceDelta: 0 }
        ]
      }
    ]
  },
  {
    id: "fa-12",
    name: "Luxury Foil Embossed Greeting Card with Wax Seal",
    category: "accessories",
    categoryName: "Flower Care & Accessories",
    basePrice: 15000,
    originalPrice: null,
    badge: "Recommended",
    rating: 5.0,
    reviewsCount: 180,
    image: "https://images.unsplash.com/photo-1582794543139-8ac9cb0f7b11?auto=format&fit=crop&w=800&q=80",
    shortDescription: "Kartu ucapan bertekstur tebal dengan tulisan foil emas timbul dan amplop segel lilin wax seal.",
    description: "Sempurnakan hadiah bunga Anda dengan kartu ucapan super premium bermotif botanical timbul foil emas. Dilengkapi amplop bertekstur kapas dan stempel segel lilin wax seal asli khas FLORE.",
    specifications: {
      paper: "350 GSM Cotton Textured Cardstock",
      finish: "Hot Stamped Gold Foil & Real Wax Seal Stamp",
      dimension: "Lipat 10 x 15 cm (Dengan Amplop Eksklusif)"
    },
    inStock: true,
    stock: 200,
    variations: [
      {
        id: "theme",
        label: "Tema Kartu Ucapan",
        options: [
          { id: "birthday", name: "Happy Birthday Gold Foil", priceDelta: 0 },
          { id: "graduation", name: "Happy Graduation & Success", priceDelta: 0 },
          { id: "anniversary", name: "Happy Anniversary My Love", priceDelta: 0 },
          { id: "congratulations", name: "Congratulations on Your Day", priceDelta: 0 },
          { id: "with-love", name: "With Love & Gratitude (Universal)", priceDelta: 0 }
        ]
      }
    ]
  }
];

// ==========================================
// FUNGSI HELPER PRODUK (Modular & Reusable)
// ==========================================

const FLORE_DB = {
  // Mendapatkan semua produk
  getAll: function () {
    return FLORE_PRODUCTS;
  },

  // Mendapatkan produk berdasarkan ID
  getById: function (id) {
    return FLORE_PRODUCTS.find(p => p.id === id) || null;
  },

  // Mendapatkan produk berdasarkan Kategori
  getByCategory: function (category) {
    if (!category || category === "all") return FLORE_PRODUCTS;
    return FLORE_PRODUCTS.filter(p => p.category === category);
  },

  // Mendapatkan produk berdasarkan Badge (Best Seller, New Arrival, etc.)
  getByBadge: function (badge) {
    return FLORE_PRODUCTS.filter(p => p.badge && p.badge.toLowerCase() === badge.toLowerCase());
  },

  // Mendapatkan produk serupa (Related Products)
  getRelated: function (currentProductId, limit = 4) {
    const current = this.getById(currentProductId);
    if (!current) return FLORE_PRODUCTS.slice(0, limit);
    return FLORE_PRODUCTS
      .filter(p => p.id !== currentProductId && p.category === current.category)
      .slice(0, limit);
  },

  // Pencarian produk berdasarkan kata kunci
  search: function (query) {
    if (!query) return FLORE_PRODUCTS;
    const cleanQuery = query.toLowerCase().trim();
    return FLORE_PRODUCTS.filter(p => 
      p.name.toLowerCase().includes(cleanQuery) ||
      p.shortDescription.toLowerCase().includes(cleanQuery) ||
      p.categoryName.toLowerCase().includes(cleanQuery)
    );
  },

  // Filter gabungan (kategori, range harga, badge, ketersediaan, search, sort)
  filterProducts: function ({
    category = "all",
    minPrice = 0,
    maxPrice = Infinity,
    search = "",
    badge = "all",
    availability = "all",
    sortBy = "default"
  } = {}) {
    let result = [...FLORE_PRODUCTS];

    // Filter Kategori
    if (category && category !== "all") {
      result = result.filter(p => p.category === category);
    }

    // Filter Harga
    result = result.filter(p => p.basePrice >= minPrice && p.basePrice <= maxPrice);

    // Filter Label Produk (Best Seller, New Arrival, Sale)
    if (badge && badge !== "all") {
      const targetBadge = badge.toLowerCase();
      if (targetBadge === "sale") {
        result = result.filter(p =>
          (p.badge && p.badge.toLowerCase() === "sale") ||
          (typeof p.originalPrice === "number" && p.originalPrice > p.basePrice)
        );
      } else {
        result = result.filter(p => p.badge && p.badge.toLowerCase() === targetBadge);
      }
    }

    // Filter Ketersediaan (In Stock / Out of Stock)
    if (availability === "in-stock") {
      result = result.filter(p => p.inStock !== false);
    } else if (availability === "out-of-stock") {
      result = result.filter(p => p.inStock === false);
    }

    // Filter Search
    if (search && search.trim() !== "") {
      const q = search.toLowerCase().trim();
      result = result.filter(p =>
        p.name.toLowerCase().includes(q) ||
        p.shortDescription.toLowerCase().includes(q) ||
        p.categoryName.toLowerCase().includes(q)
      );
    }

    // Sorting
    switch (sortBy) {
      case "price-asc":
        result.sort((a, b) => a.basePrice - b.basePrice);
        break;
      case "price-desc":
        result.sort((a, b) => b.basePrice - a.basePrice);
        break;
      case "name-asc":
        result.sort((a, b) => a.name.localeCompare(b.name));
        break;
      case "rating-desc":
        result.sort((a, b) => b.rating - a.rating);
        break;
      case "bestseller":
        result.sort((a, b) => {
          const aBest = a.badge === "Best Seller" ? 1 : 0;
          const bBest = b.badge === "Best Seller" ? 1 : 0;
          if (bBest !== aBest) return bBest - aBest;
          return (b.reviewsCount || 0) - (a.reviewsCount || 0);
        });
        break;
      case "newest":
        result.sort((a, b) => {
          const aNew = a.badge === "New Arrival" ? 1 : 0;
          const bNew = b.badge === "New Arrival" ? 1 : 0;
          if (bNew !== aNew) return bNew - aNew;
          return b.id.localeCompare(a.id);
        });
        break;
      default:
        break;
    }

    return result;
  },

  // Kalkulasi Harga Berdasarkan Variasi yang Dipilih
  calculateVariationPrice: function (product, selectedVariations = {}) {
    if (!product) return 0;
    let finalPrice = product.basePrice;
    let multiplier = 1;

    if (!product.variations || product.variations.length === 0) {
      return finalPrice;
    }

    product.variations.forEach(varGroup => {
      const selectedOptionId = selectedVariations[varGroup.id];
      if (selectedOptionId) {
        const option = varGroup.options.find(opt => opt.id === selectedOptionId);
        if (option) {
          if (typeof option.priceMultiplier === "number") {
            multiplier *= option.priceMultiplier;
          }
          if (typeof option.priceDelta === "number") {
            finalPrice += option.priceDelta;
          }
        }
      }
    });

    finalPrice = Math.round(finalPrice * multiplier);
    return finalPrice;
  }
};

// Global export
if (typeof window !== "undefined") {
  window.FLORE_CATEGORIES = FLORE_CATEGORIES;
  window.FLORE_PRODUCTS = FLORE_PRODUCTS;
  window.FLORE_DB = FLORE_DB;
}
