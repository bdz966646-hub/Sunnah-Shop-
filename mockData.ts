import { Product, Category, Coupon, Banner, Review, Order } from '../types';

export const CATEGORIES: Category[] = [
  {
    id: 'panjabi',
    name: 'Panjabi',
    banglaName: 'পাঞ্জাবী',
    image: 'https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?q=80&w=800&auto=format&fit=crop',
    itemCount: 42,
    description: 'Traditional & premium embroidered Panjabi crafted with finest silk & cotton',
    iconName: 'Shirt'
  },
  {
    id: 'jubba',
    name: 'Jubba',
    banglaName: 'জুব্বা',
    image: 'https://images.unsplash.com/photo-1567401893414-76b7b1e5a7a5?q=80&w=800&auto=format&fit=crop',
    itemCount: 28,
    description: 'Emirati, Omani & Moroccan regal Jubbas for daily & special occasions',
    iconName: 'UserCheck'
  },
  {
    id: 't-shirts',
    name: 'T-Shirts',
    banglaName: 'টি-শার্ট',
    image: 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?q=80&w=800&auto=format&fit=crop',
    itemCount: 35,
    description: 'Islamic calligraphy & minimalist graphic cotton t-shirts',
    iconName: 'Shirt'
  },
  {
    id: 'shirts',
    name: 'Shirts',
    banglaName: 'শার্ট',
    image: 'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?q=80&w=800&auto=format&fit=crop',
    itemCount: 19,
    description: 'Executive casual & formal linen cotton shirts',
    iconName: 'FileText'
  },
  {
    id: 'pants',
    name: 'Pants',
    banglaName: 'প্যান্ট',
    image: 'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?q=80&w=800&auto=format&fit=crop',
    itemCount: 15,
    description: 'Flexi-waist Sunnah style chinos and comfortable trousers',
    iconName: 'Scissors'
  },
  {
    id: 'hoodies',
    name: 'Hoodies',
    banglaName: 'হুডি',
    image: 'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?q=80&w=800&auto=format&fit=crop',
    itemCount: 12,
    description: 'Cozy winter fleece hoodies with Arabic embroidery',
    iconName: 'Smile'
  },
  {
    id: 'hijab',
    name: 'Hijab',
    banglaName: 'হিজাব',
    image: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?q=80&w=800&auto=format&fit=crop',
    itemCount: 54,
    description: 'Chiffon, Georgette, Silk Satin and Jersey Instant Hijabs',
    iconName: 'Heart'
  },
  {
    id: 'niqab',
    name: 'Niqab',
    banglaName: 'নিকাব',
    image: 'https://images.unsplash.com/photo-1609357605129-26f69add5d6e?q=80&w=800&auto=format&fit=crop',
    itemCount: 18,
    description: 'Breathable 3-layer, eye-flap Saudi & Yemeni Niqabs',
    iconName: 'Shield'
  },
  {
    id: 'caps',
    name: 'Caps & Kufi',
    banglaName: 'টুপি',
    image: 'https://images.unsplash.com/photo-1588850561407-ed78c282e89b?q=80&w=800&auto=format&fit=crop',
    itemCount: 30,
    description: 'Handcrafted velvet Kufi caps, Omani embroidered & Turkish topis',
    iconName: 'Crown'
  },
  {
    id: 'attar',
    name: 'Attar & Oud',
    banglaName: 'আতর ও ওউদ',
    image: 'https://images.unsplash.com/photo-1615397349754-cfa2066a298e?q=80&w=800&auto=format&fit=crop',
    itemCount: 48,
    description: '100% Non-Alcoholic Pure Perfume Oils, Royal Musk & Cambodian Oud',
    iconName: 'Sparkles'
  },
  {
    id: 'prayer-mats',
    name: 'Prayer Mats',
    banglaName: 'জায়নামাজ',
    image: 'https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?q=80&w=800&auto=format&fit=crop',
    itemCount: 26,
    description: 'Memory foam plush velvet Sajadah, Turkish padded prayer rugs',
    iconName: 'Maximize2'
  },
  {
    id: 'tasbih',
    name: 'Tasbih',
    banglaName: 'তাসবিহ',
    image: 'https://images.unsplash.com/photo-1590076215667-873553591e5c?q=80&w=800&auto=format&fit=crop',
    itemCount: 32,
    description: 'Natural Sandalwood, Oud Wood, Amber gemstone & Digital Tasbihs',
    iconName: 'CircleDot'
  },
  {
    id: 'islamic-books',
    name: 'Islamic Books',
    banglaName: 'ইসলামিক বই',
    image: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?q=80&w=800&auto=format&fit=crop',
    itemCount: 65,
    description: 'Sealed Nectar, Hisnul Muslim, Quran translations & Tafsir sets',
    iconName: 'BookOpen'
  },
  {
    id: 'dates',
    name: 'Madinah Dates',
    banglaName: 'মদিনার খেজুর',
    image: 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?q=80&w=800&auto=format&fit=crop',
    itemCount: 16,
    description: 'Organic Ajwa from Madinah Munawwarah, Medjool, Ambera & Mabroom',
    iconName: 'Sun'
  },
  {
    id: 'accessories',
    name: 'Sunnah Accessories',
    banglaName: 'অন্যান্য এক্সেসরিজ',
    image: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?q=80&w=800&auto=format&fit=crop',
    itemCount: 22,
    description: 'Natural Miswak with holders, Beard Oil, Car Calligraphy Ornaments',
    iconName: 'Gift'
  }
];

export const PRODUCTS: Product[] = [
  {
    id: 'prod-1',
    name: 'Royal Emerald Silk Embroidered Panjabi',
    slug: 'royal-emerald-silk-panjabi',
    categoryId: 'panjabi',
    categoryName: 'Panjabi',
    price: 3850,
    discountPrice: 2990,
    rating: 4.9,
    reviewCount: 128,
    stock: 24,
    isFlashSale: true,
    isFeatured: true,
    isBestSeller: true,
    isNewArrival: false,
    isTrending: true,
    images: [
      'https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1567401893414-76b7b1e5a7a5?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?q=80&w=1000&auto=format&fit=crop'
    ],
    description: 'Immerse in elegance with our signature Royal Emerald Silk Panjabi. Featuring hand-crafted gold thread embroidery along the placket and collar. Made from 100% pure organic viscose silk blend for supreme breathability during Eid and weddings.',
    highlights: [
      'Premium Viscose Silk Blend Fabric',
      'Intricate Gold Zari Thread Embroidery',
      'Custom Engraved Gold Plated Metal Buttons',
      'Breathable, Wrinkle-Resistant Finish',
      'Tailored Modern Slim Fit'
    ],
    sizes: ['M (38)', 'L (40)', 'XL (42)', 'XXL (44)'],
    colors: [
      { name: 'Emerald Green', hex: '#0F8B4C' },
      { name: 'Midnight Black', hex: '#111827' },
      { name: 'Pearl White', hex: '#F9FAFB' }
    ],
    sku: 'PAN-ROYAL-EMERALD-001',
    tags: ['Panjabi', 'Eid Collection', 'Royal Silk', 'Emerald']
  },
  {
    id: 'prod-2',
    name: 'Oud Royale Pure Non-Alcoholic Attar (12ml)',
    slug: 'oud-royale-attar-12ml',
    categoryId: 'attar',
    categoryName: 'Attar & Oud',
    price: 2400,
    discountPrice: 1850,
    rating: 5.0,
    reviewCount: 215,
    stock: 45,
    isFlashSale: true,
    isFeatured: true,
    isBestSeller: true,
    isNewArrival: false,
    isTrending: true,
    images: [
      'https://images.unsplash.com/photo-1615397349754-cfa2066a298e?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?q=80&w=1000&auto=format&fit=crop'
    ],
    description: 'A masterpiece of oriental perfumery. Aged Cambodian Oud combined with Taif Rose and Royal Amber. 100% free from alcohol, providing a luxurious sillage that lasts up to 24 hours on clothes.',
    highlights: [
      '100% Pure Concentrated Perfume Oil',
      'Zero Alcohol & Skin Friendly',
      'Long Lasting Projection (24+ Hours)',
      'Housed in Gold Crystal Octagonal Flacon',
      'Includes Velvet Gift Box'
    ],
    sizes: ['6ml Roll-on', '12ml Crystal Bottle'],
    sku: 'ATTAR-OUD-ROYALE-12ML',
    tags: ['Attar', 'Oud', 'Perfume Oil', 'Sunnah Fragrance']
  },
  {
    id: 'prod-3',
    name: 'Memory Foam Orthopedic Turkish Sajadah',
    slug: 'memory-foam-turkish-sajadah',
    categoryId: 'prayer-mats',
    categoryName: 'Prayer Mats',
    price: 3200,
    discountPrice: 2450,
    rating: 4.9,
    reviewCount: 94,
    stock: 18,
    isFlashSale: true,
    isFeatured: true,
    isBestSeller: true,
    isNewArrival: true,
    isTrending: false,
    images: [
      'https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1584551246679-0daf3d275d0f?q=80&w=1000&auto=format&fit=crop'
    ],
    description: 'Designed specifically to relieve pressure on knees and joints during Sujood. Crafted in Bursa, Turkey with high-density slow-rebound memory foam wrapped in ultra-soft plush velvet.',
    highlights: [
      '2.5cm Thick High-Density Memory Foam Inner',
      'Non-slip Rubberized Bottom Base',
      'Ultra Soft Microfiber Plush Velvet Top',
      'Ornate Ottoman Geometric Arch Design',
      'Includes Carrying Shoulder Strap'
    ],
    sizes: ['Standard (120cm x 80cm)'],
    colors: [
      { name: 'Emerald Green', hex: '#0F8B4C' },
      { name: 'Royal Navy Blue', hex: '#1E3A8A' },
      { name: 'Burgundy Wine', hex: '#881337' }
    ],
    sku: 'MAT-MEM-TURK-003',
    tags: ['Prayer Mat', 'Sajadah', 'Memory Foam', 'Turkish']
  },
  {
    id: 'prod-4',
    name: 'Emirati Collarless Designer White Jubba',
    slug: 'emirati-collarless-designer-jubba',
    categoryId: 'jubba',
    categoryName: 'Jubba',
    price: 4500,
    discountPrice: 3600,
    rating: 4.8,
    reviewCount: 67,
    stock: 15,
    isFlashSale: false,
    isFeatured: true,
    isBestSeller: false,
    isNewArrival: true,
    isTrending: true,
    images: [
      'https://images.unsplash.com/photo-1567401893414-76b7b1e5a7a5?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?q=80&w=1000&auto=format&fit=crop'
    ],
    description: 'Authentic Emirati Jubba with detachable braided tassel (Tarboosh). Cut from high-grade Japanese Polyester Spun fabric for crisp drape, wrinkle resistance, and summer cooling.',
    highlights: [
      'Japanese Poly-Cotton Cool Fabric',
      'Handmade Detachable Tarboosh Tassel',
      'Hidden Side Pockets with Phone Slot',
      'Classic Collarless Round Neck',
      'Tailored Straight Fall Silhouette'
    ],
    sizes: ['52/22 (S)', '54/24 (M)', '56/24 (L)', '58/26 (XL)', '60/26 (XXL)'],
    colors: [
      { name: 'Snow White', hex: '#FFFFFF' },
      { name: 'Off White Cream', hex: '#FEF3C7' },
      { name: 'Sand Beige', hex: '#D97706' }
    ],
    sku: 'JUB-EMIRATI-WHT-004',
    tags: ['Jubba', 'Emirati Thobe', 'Dubai Style', 'White Jubba']
  },
  {
    id: 'prod-5',
    name: 'Madinah Ajwa Organic Dates (1kg Luxury Gold Box)',
    slug: 'madinah-ajwa-dates-1kg',
    categoryId: 'dates',
    categoryName: 'Madinah Dates',
    price: 2200,
    discountPrice: 1750,
    rating: 5.0,
    reviewCount: 310,
    stock: 60,
    isFlashSale: true,
    isFeatured: true,
    isBestSeller: true,
    isNewArrival: false,
    isTrending: true,
    images: [
      'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1543352634-a1c51d9f1fa7?q=80&w=1000&auto=format&fit=crop'
    ],
    description: 'Directly imported from verified orchards in Al-Madinah Al-Munawwarah. Soft, dark, delightfully chewy Ajwa dates packed in a air-tight metallic gold gift box preserving freshness.',
    highlights: [
      '100% Authentic Madinah Harvest',
      'Naturally Dried & Zero Added Sugar',
      'Rich in Iron, Potassium & Fiber',
      'Vacuum Sealed Inner Foil Pouch',
      'Luxury Gift Packaging'
    ],
    sizes: ['500g Box', '1kg Luxury Box'],
    sku: 'DATES-AJWA-MADINAH-1KG',
    tags: ['Dates', 'Ajwa', 'Madinah', 'Organic', 'Sunnah Food']
  },
  {
    id: 'prod-6',
    name: 'Sealed Nectar (Ar-Raheeq Al-Makhtum) Leather Bound',
    slug: 'sealed-nectar-leather-bound',
    categoryId: 'islamic-books',
    categoryName: 'Islamic Books',
    price: 1250,
    discountPrice: 990,
    rating: 4.9,
    reviewCount: 180,
    stock: 30,
    isFlashSale: false,
    isFeatured: true,
    isBestSeller: true,
    isNewArrival: false,
    isTrending: false,
    images: [
      'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1512820790803-83ca734da794?q=80&w=1000&auto=format&fit=crop'
    ],
    description: 'Award-winning biography of Prophet Muhammad (ﷺ) by Sheikh Safiur-Rahman Mubarakpuri. Deluxe hardbound leatherette edition with gold foil embossing and thick art paper pages.',
    highlights: [
      'Grand First Prize Winner World Seerah Competition',
      'Deluxe Leather Gold Foil Embossed Cover',
      'High-grade Premium Cream Art Paper',
      'Includes Historical Maps & Lineage Charts',
      'Clear English & Bengali Dual Reference Index'
    ],
    sizes: ['Hardcover Deluxe'],
    sku: 'BOOK-SEALED-NECTAR-006',
    tags: ['Islamic Books', 'Seerah', 'Biography', 'Sealed Nectar']
  },
  {
    id: 'prod-7',
    name: 'Natural Black Sandalwood 100-Bead Handcrafted Tasbih',
    slug: 'black-sandalwood-tasbih-100',
    categoryId: 'tasbih',
    categoryName: 'Tasbih',
    price: 950,
    discountPrice: 720,
    rating: 4.8,
    reviewCount: 88,
    stock: 50,
    isFlashSale: false,
    isFeatured: false,
    isBestSeller: true,
    isNewArrival: false,
    isTrending: true,
    images: [
      'https://images.unsplash.com/photo-1590076215667-873553591e5c?q=80&w=1000&auto=format&fit=crop'
    ],
    description: 'Carved from aged natural fragrant black sandalwood. Features 100 polished 8mm beads, handcrafted imama (head bead), brass dividers, and a braided silk tassel.',
    highlights: [
      '100% Genuine Fragrant Black Sandalwood',
      'Smooth 8mm Polished Spherical Beads',
      'Subtle Natural Sandalwood Aroma',
      'Durable Braided Nylon Threading',
      'Divider Markers at 33 & 66 Beads'
    ],
    sizes: ['8mm Beads (100 Count)'],
    sku: 'TASBIH-WOOD-BLACK-100',
    tags: ['Tasbih', 'Sandalwood', 'Dhikr', 'Prayer Beads']
  },
  {
    id: 'prod-8',
    name: 'Hand-Carved Velvet Moroccan Kufi Prayer Cap',
    slug: 'moroccan-velvet-kufi-cap',
    categoryId: 'caps',
    categoryName: 'Caps & Kufi',
    price: 650,
    discountPrice: 480,
    rating: 4.7,
    reviewCount: 72,
    stock: 40,
    isFlashSale: true,
    isFeatured: false,
    isBestSeller: false,
    isNewArrival: true,
    isTrending: false,
    images: [
      'https://images.unsplash.com/photo-1588850561407-ed78c282e89b?q=80&w=1000&auto=format&fit=crop'
    ],
    description: 'Traditional stiffened Moroccan velvet prayer cap adorned with intricate gold geometric thread embroidery. Comfortable interior cotton lining suitable for long prayer sessions.',
    highlights: [
      'Premium Soft Royal Velvet',
      'Gold Thread Geometric Embroidery',
      'Absorbent Sweat-Proof Inner Cotton Band',
      'Maintains Firm Form Without Deformation',
      'Authentic Fez Moroccan Craftsmanship'
    ],
    sizes: ['Size 21 (S)', 'Size 22 (M)', 'Size 23 (L)', 'Size 24 (XL)'],
    colors: [
      { name: 'Emerald Green', hex: '#0F8B4C' },
      { name: 'Deep Burgundy', hex: '#881337' },
      { name: 'Royal Gold Navy', hex: '#1E3A8A' }
    ],
    sku: 'CAP-VELVET-MOR-008',
    tags: ['Topi', 'Kufi Cap', 'Moroccan Velvet', 'Prayer Cap']
  },
  {
    id: 'prod-9',
    name: 'Premium Chiffon Georgette Luxury Hijab Set',
    slug: 'chiffon-georgette-luxury-hijab-set',
    categoryId: 'hijab',
    categoryName: 'Hijab',
    price: 1100,
    discountPrice: 850,
    rating: 4.9,
    reviewCount: 142,
    stock: 35,
    isFlashSale: false,
    isFeatured: true,
    isBestSeller: true,
    isNewArrival: false,
    isTrending: true,
    images: [
      'https://images.unsplash.com/photo-1584917865442-de89df76afd3?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1609357605129-26f69add5d6e?q=80&w=1000&auto=format&fit=crop'
    ],
    description: 'Set of 3 non-slip premium Chiffon Georgette Hijabs. Light-as-air texture with subtle sheen, elegant opacity when folded, and effortless drape for formal or daily modesty.',
    highlights: [
      'Heavyweight Non-Slip Chiffon Georgette',
      'Generous Size (180cm x 80cm)',
      'Clean Stitched Hem Finish',
      'Includes Matching Cotton Undercap',
      'Breathable All-Season Fabric'
    ],
    sizes: ['180cm x 80cm Maxi'],
    colors: [
      { name: 'Dusty Rose & Sage', hex: '#E11D48' },
      { name: 'Emerald & Nude', hex: '#0F8B4C' },
      { name: 'Mocha & Cream', hex: '#D97706' }
    ],
    sku: 'HIJAB-CHIFFON-SET-3P',
    tags: ['Hijab', 'Chiffon', 'Georgette', 'Modest Fashion']
  },
  {
    id: 'prod-10',
    name: 'Breathable 3-Layer Saudi Flap Niqab',
    slug: 'saudi-3-layer-flap-niqab',
    categoryId: 'niqab',
    categoryName: 'Niqab',
    price: 850,
    discountPrice: 650,
    rating: 4.9,
    reviewCount: 98,
    stock: 25,
    isFlashSale: false,
    isFeatured: false,
    isBestSeller: true,
    isNewArrival: false,
    isTrending: false,
    images: [
      'https://images.unsplash.com/photo-1609357605129-26f69add5d6e?q=80&w=1000&auto=format&fit=crop'
    ],
    description: 'Ultra-lightweight 3-layer veil Niqab imported from Jeddah. Made from ultra-breathable Saudi crepe chiffon with an adjustable eye-opening flap for maximum eye comfort.',
    highlights: [
      'Ultra Soft Breathable Crepe Chiffon',
      'Adjustable Eye Opening Flap',
      '3-Layer Back Flap Coverage',
      'Durable Elastic Tie Back Straps',
      'Zero Distortion Eye Cutouts'
    ],
    sizes: ['Long (16 Inch)'],
    colors: [
      { name: 'Jet Black', hex: '#000000' }
    ],
    sku: 'NIQAB-SAUDI-3L-010',
    tags: ['Niqab', 'Saudi Niqab', 'Modest', 'Crepe Chiffon']
  },
  {
    id: 'prod-11',
    name: 'Arabic Calligraphy "Sabr & Shukr" Cotton Tee',
    slug: 'sabr-shukr-calligraphy-tee',
    categoryId: 't-shirts',
    categoryName: 'T-Shirts',
    price: 890,
    discountPrice: 690,
    rating: 4.8,
    reviewCount: 112,
    stock: 40,
    isFlashSale: true,
    isFeatured: false,
    isBestSeller: true,
    isNewArrival: true,
    isTrending: true,
    images: [
      'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?q=80&w=1000&auto=format&fit=crop'
    ],
    description: '100% Organic Combed Cotton t-shirt featuring high-density gold screen-printed Thuluth Arabic calligraphy of "Sabr" (Patience) and "Shukr" (Gratitude).',
    highlights: [
      '200 GSM 100% Organic Combed Cotton',
      'High-Density Metallic Gold Print',
      'Pre-shrunk Anti-Pilling Fabric',
      'Ribbed Crew Neck Collar',
      'Relaxed Sunnah Fit'
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: [
      { name: 'Emerald Green', hex: '#0F8B4C' },
      { name: 'Onyx Black', hex: '#111827' }
    ],
    sku: 'TEE-SABR-GOLD-011',
    tags: ['T-Shirt', 'Calligraphy', 'Sabr Shukr', 'Cotton Tee']
  },
  {
    id: 'prod-12',
    name: 'Natural Organic Miswak Toothbrush Set with Silver Holder',
    slug: 'miswak-set-silver-holder',
    categoryId: 'accessories',
    categoryName: 'Sunnah Accessories',
    price: 550,
    discountPrice: 390,
    rating: 4.9,
    reviewCount: 165,
    stock: 75,
    isFlashSale: false,
    isFeatured: true,
    isBestSeller: true,
    isNewArrival: false,
    isTrending: false,
    images: [
      'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?q=80&w=1000&auto=format&fit=crop'
    ],
    description: 'Pack of 3 vacuum sealed fresh Salvadora Persica (Sewak) sticks paired with an elegant engraved brass silver-plated pocket travel pen holder.',
    highlights: [
      '100% Fresh Organic Salvadora Roots',
      'Hermetically Vacuum Sealed for Juice Retention',
      'Engraved Pocket Brass Travel Case',
      'Natural Fluoride & Plaque Cleaner',
      'Sunnah Dental Care'
    ],
    sizes: ['Pack of 3 + Travel Case'],
    sku: 'ACC-MISWAK-SILVER-012',
    tags: ['Miswak', 'Sewak', 'Sunnah', 'Dental Care']
  },
  {
    id: 'prod-13',
    name: 'Minimalist White Linen Sunnah Kabli Set',
    slug: 'minimalist-white-linen-kabli-set',
    categoryId: 'panjabi',
    categoryName: 'Panjabi',
    price: 3200,
    discountPrice: 2590,
    rating: 4.9,
    reviewCount: 84,
    stock: 20,
    isFlashSale: false,
    isFeatured: true,
    isBestSeller: false,
    isNewArrival: true,
    isTrending: true,
    images: [
      'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?q=80&w=1000&auto=format&fit=crop'
    ],
    description: 'Complete 2-piece Kabli suit (Panjabi + Pajama). Woven from natural flax linen for maximum ventilation during Jumuah prayers and summer afternoons.',
    highlights: [
      '100% Pure Organic Linen',
      'Includes Matching White Salwar Pajama',
      'Minimalist Concealed Button Placket',
      'Double Stitched Reinforced Seams',
      'Soft Pre-washed Handfeel'
    ],
    sizes: ['M (38)', 'L (40)', 'XL (42)', 'XXL (44)'],
    sku: 'PAN-KABLI-WHITE-013',
    tags: ['Kabli', 'Linen', 'White Panjabi', 'Jumuah Special']
  },
  {
    id: 'prod-14',
    name: 'Royal Musk & White Amber Concentrated Attar (6ml)',
    slug: 'royal-musk-white-amber-attar-6ml',
    categoryId: 'attar',
    categoryName: 'Attar & Oud',
    price: 1350,
    discountPrice: 990,
    rating: 4.8,
    reviewCount: 156,
    stock: 38,
    isFlashSale: true,
    isFeatured: false,
    isBestSeller: true,
    isNewArrival: false,
    isTrending: true,
    images: [
      'https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?q=80&w=1000&auto=format&fit=crop'
    ],
    description: 'Clean, powdery, heavenly sweet scent composed of pure Musk Al-Tahara and White Amber. A gentle daily Sunnah fragrance that elevates mind and spirit.',
    highlights: [
      'Clean & Soothing Powdery Fragrance',
      'Zero Alcohol Formulated',
      'High Sillage Non-staining Formula',
      'Easy Pocket Roll-on Bottle',
      'Ideal for Men & Women'
    ],
    sizes: ['6ml Roll-on'],
    sku: 'ATTAR-MUSK-WHITE-6ML',
    tags: ['Musk Tahara', 'White Amber', 'Attar', 'Sunnah Perfume']
  },
  {
    id: 'prod-15',
    name: 'Executive Oxford Cotton Smart Casual Shirt',
    slug: 'executive-oxford-cotton-shirt',
    categoryId: 'shirts',
    categoryName: 'Shirts',
    price: 1850,
    discountPrice: 1450,
    rating: 4.7,
    reviewCount: 45,
    stock: 22,
    isFlashSale: false,
    isFeatured: false,
    isBestSeller: false,
    isNewArrival: true,
    isTrending: false,
    images: [
      'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?q=80&w=1000&auto=format&fit=crop'
    ],
    description: 'Crafted from 100% long-staple Oxford cotton. Button-down collar, tailored waist, and breathable weave perfect for office and formal wear.',
    highlights: [
      '100% Long-Staple Oxford Cotton',
      'Button-down Rolled Collar',
      'Curved Sunnah Length Hem',
      'Wrinkle-resistant Easy Iron Fabric',
      'Single Chest Pocket with Monogram'
    ],
    sizes: ['M', 'L', 'XL', 'XXL'],
    colors: [
      { name: 'Sky Blue', hex: '#38BDF8' },
      { name: 'Crisp White', hex: '#FFFFFF' }
    ],
    sku: 'SHIRT-OXFORD-BLU-015',
    tags: ['Shirt', 'Oxford Cotton', 'Formal', 'Smart Casual']
  },
  {
    id: 'prod-16',
    name: 'Flexi-Waist Sunnah Cotton Chino Pants',
    slug: 'flexi-waist-sunnah-chino-pants',
    categoryId: 'pants',
    categoryName: 'Pants',
    price: 1650,
    discountPrice: 1290,
    rating: 4.8,
    reviewCount: 52,
    stock: 28,
    isFlashSale: false,
    isFeatured: false,
    isBestSeller: true,
    isNewArrival: false,
    isTrending: false,
    images: [
      'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?q=80&w=1000&auto=format&fit=crop'
    ],
    description: 'Designed above the ankles (Nisf As-Saq / Sunnah Cut) with a flexible elastic back waistband and stretch cotton twill for comfortable prayer movements.',
    highlights: [
      '98% Cotton / 2% Elastane Stretch Twill',
      'Sunnah Ankle Length Cut',
      'Hidden Elastic Back Waistband',
      'Deep Zippered Pocket for Wallet & Phone',
      'Durable YKK Auto-lock Zipper'
    ],
    sizes: ['30', '32', '34', '36', '38'],
    colors: [
      { name: 'Khaki Gold', hex: '#D97706' },
      { name: 'Charcoal Grey', hex: '#374151' },
      { name: 'Black', hex: '#111827' }
    ],
    sku: 'PANT-CHINO-SUNNAH-016',
    tags: ['Chino Pants', 'Sunnah Ankle Cut', 'Stretch Cotton']
  }
];

export const BANNERS: Banner[] = [
  {
    id: 'banner-1',
    title: 'The Royal Sunnah Collection 2026',
    subtitle: 'Experience Unmatched Elegance with Premium Hand-Embroidered Panjabis & Luxury Attar',
    tag: 'EID & SPECIALS',
    image: '/src/assets/images/hero_banner_sunnah_1785235369834.jpg',
    ctaText: 'Explore Collection',
    link: '/shop?category=panjabi',
    accentColor: '#0F8B4C'
  },
  {
    id: 'banner-2',
    title: 'Madinah Ajwa & Royal Oud Flash Sale',
    subtitle: 'Up to 35% OFF on Organic Dates, Turkish Sajadah & Concentrated Perfume Oils',
    tag: 'LIMITED TIME DEAL',
    image: '/src/assets/images/flash_sale_banner_1785235386679.jpg',
    ctaText: 'Shop Flash Sale',
    link: '/shop?flashSale=true',
    accentColor: '#D4AF37'
  },
  {
    id: 'banner-3',
    title: 'Modest Elegance for Sisters',
    subtitle: 'Premium Chiffon Hijabs, Breathable Saudi Niqabs & Elegant Abayas',
    tag: 'NEW ARRIVALS',
    image: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?q=80&w=1600&auto=format&fit=crop',
    ctaText: 'View Hijab Range',
    link: '/shop?category=hijab',
    accentColor: '#0F8B4C'
  }
];

export const COUPONS: Coupon[] = [
  {
    code: 'SUNNAH10',
    discountPercentage: 10,
    maxDiscount: 500,
    minSpend: 1000,
    validUntil: '2026-12-31',
    description: 'Get 10% OFF on orders over ৳1,000 (Max discount ৳500)',
    isActive: true
  },
  {
    code: 'EID2026',
    discountPercentage: 15,
    maxDiscount: 1000,
    minSpend: 2500,
    validUntil: '2026-08-31',
    description: 'Special Eid Discount! 15% OFF on purchase above ৳2,500',
    isActive: true
  },
  {
    code: 'RAMADAN500',
    discountPercentage: 20,
    maxDiscount: 1500,
    minSpend: 4000,
    validUntil: '2026-09-30',
    description: 'Grand Ramadan Deal: 20% OFF on minimum ৳4,000 spend',
    isActive: true
  }
];

export const CUSTOMER_REVIEWS: Review[] = [
  {
    id: 'rev-1',
    productId: 'prod-1',
    userName: 'Md. Tanvir Hasan',
    userAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=200&auto=format&fit=crop',
    rating: 5,
    comment: 'SubhanAllah, the fabric quality of this Royal Emerald Panjabi exceeded my expectations! The gold zari embroidery is so refined and elegant. Fits perfectly!',
    date: '2026-07-20',
    verifiedPurchase: true
  },
  {
    id: 'rev-2',
    productId: 'prod-2',
    userName: 'Shaikh Tariq Rahman',
    userAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop',
    rating: 5,
    comment: 'The Oud Royale attar is 100% authentic and non-alcoholic. Applied it on my Jumuah clothes and the fragrance lasted until the next day! Highly recommended.',
    date: '2026-07-18',
    verifiedPurchase: true
  },
  {
    id: 'rev-3',
    productId: 'prod-3',
    userName: 'Nusrat Jahan',
    userAvatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=200&auto=format&fit=crop',
    rating: 5,
    comment: 'Gifted the memory foam Turkish Sajadah to my mother. She says her knees feel so much better during Sujood now. Delivery in Dhaka was within 24 hours!',
    date: '2026-07-15',
    verifiedPurchase: true
  }
];

export const FAQS = [
  {
    question: 'Are all your Attars 100% non-alcoholic and skin-safe?',
    answer: 'Yes! Every single attar and fragrance sold at Sunnah Shop is 100% concentrated, alcohol-free, and dermatologically tested for skin safety.',
    category: 'Products & Quality'
  },
  {
    question: 'How long does delivery take across Bangladesh?',
    answer: 'Inside Dhaka city, delivery takes 24 to 48 hours. Outside Dhaka (district towns & rural areas), delivery takes 2 to 4 business days via Stedfast / RedX courier.',
    category: 'Shipping & Delivery'
  },
  {
    question: 'What payment methods do you accept?',
    answer: 'We accept Cash On Delivery (COD) all over Bangladesh, as well as bKash, Nagad, Rocket, SSLCommerz (Credit/Debit Card) and Stripe for international orders.',
    category: 'Payments'
  },
  {
    question: 'What is your Return & Exchange Policy?',
    answer: 'We offer a hassle-free 7-day return and exchange policy. If there is any size mismatch or defect, simply notify us with your order number and we will arrange a replacement.',
    category: 'Returns'
  },
  {
    question: 'Are the Madinah Dates genuine and fresh?',
    answer: 'Alhamdulillah, our Ajwa, Ambera, and Medjool dates are imported directly in temperature-controlled shipments from Madinah Munawwarah and packed under strict hygiene standards.',
    category: 'Products & Quality'
  }
];

export const INITIAL_ORDERS: Order[] = [
  {
    id: 'ord-9081',
    orderNumber: 'SNS-2026-9081',
    userId: 'user-c1',
    items: [
      {
        productId: 'prod-1',
        productName: 'Royal Emerald Silk Embroidered Panjabi',
        image: 'https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?q=80&w=400&auto=format&fit=crop',
        price: 2990,
        quantity: 1,
        selectedSize: 'L (40)',
        selectedColor: 'Emerald Green'
      },
      {
        productId: 'prod-2',
        productName: 'Oud Royale Pure Non-Alcoholic Attar (12ml)',
        image: 'https://images.unsplash.com/photo-1615397349754-cfa2066a298e?q=80&w=400&auto=format&fit=crop',
        price: 1850,
        quantity: 1,
        selectedSize: '12ml Crystal Bottle'
      }
    ],
    shippingAddress: {
      id: 'addr-1',
      fullName: 'Md. Tanvir Hasan',
      phone: '+8801712345678',
      email: 'tanvir@example.com',
      addressLine: 'House 42, Road 11, Block D, Banani',
      city: 'Dhaka',
      district: 'Dhaka',
      postalCode: '1213',
      isDefault: true,
      type: 'home'
    },
    paymentMethod: 'bkash',
    paymentStatus: 'paid',
    transactionId: 'BK90218X812',
    subtotal: 4840,
    shippingFee: 60,
    discountAmount: 484,
    couponCode: 'SUNNAH10',
    total: 4416,
    status: 'shipped',
    createdAt: '2026-07-26T10:30:00Z',
    updatedAt: '2026-07-27T14:20:00Z',
    estimatedDelivery: '2026-07-29',
    trackingSteps: [
      { status: 'pending', title: 'Order Placed', description: 'Your order was received and confirmed.', completed: true, date: 'Jul 26, 10:30 AM' },
      { status: 'processing', title: 'Quality Check & Packing', description: 'Item verified and packed in luxury Sunnah Shop box.', completed: true, date: 'Jul 26, 04:15 PM' },
      { status: 'shipped', title: 'Dispatched with Courier', description: 'Handed over to Stedfast Courier (Tracking: ST-90812).', completed: true, date: 'Jul 27, 02:20 PM' },
      { status: 'delivered', title: 'Out for Delivery', description: 'Rider is en route to your delivery address.', completed: false }
    ]
  }
];
