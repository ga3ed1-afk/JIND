import { Product, Category } from './types';

export const APP_NAME = "جوميا جين";

export const PRODUCTS: Product[] = [
  {
    id: 1,
    title: "انفينيكس نوت 30 برو",
    price: 240.00,
    category: Category.PHONES,
    description: "شاشة 6.67 بوصة AMOLED، ذاكرة 256 جيجا، رام 8 جيجا، شحن سريع 68 واط.",
    image: "https://picsum.photos/id/1/400/400",
    rating: 4.5,
    reviews: 120,
    discount: 10
  },
  {
    id: 2,
    title: "سامسونج جالكسي A54",
    price: 350.00,
    category: Category.PHONES,
    description: "هاتف 5G، ذاكرة 128 جيجا، لون ليموني رائع.",
    image: "https://picsum.photos/id/2/400/400",
    rating: 4.8,
    reviews: 85
  },
  {
    id: 3,
    title: "حذاء رياضي كاجوال رجالي",
    price: 45.00,
    category: Category.FASHION,
    description: "حذاء جري شبكي مريح وأنيق.",
    image: "https://picsum.photos/id/3/400/400",
    rating: 4.2,
    reviews: 200,
    discount: 25
  },
  {
    id: 4,
    title: "سوني WH-1000XM5",
    price: 348.00,
    category: Category.COMPUTING,
    description: "سماعات رأس لاسلكية مانعة للضوضاء، بطارية تدوم 30 ساعة.",
    image: "https://picsum.photos/id/4/400/400",
    rating: 4.9,
    reviews: 340
  },
  {
    id: 5,
    title: "ماك بوك آير M2",
    price: 1099.00,
    category: Category.COMPUTING,
    description: "شاشة ريتينو ليكويد 13.6 بوصة، رام 8 جيجا، 256 جيجا SSD.",
    image: "https://picsum.photos/id/6/400/400",
    rating: 4.9,
    reviews: 56
  },
  {
    id: 6,
    title: "كرسي مكتب للألعاب",
    price: 120.00,
    category: Category.HOME,
    description: "كرسي مكتب مريح بظهر عالي ودعم لأسفل الظهر.",
    image: "https://picsum.photos/id/1068/400/400",
    rating: 4.3,
    reviews: 45
  },
  {
    id: 7,
    title: "بلاي ستيشن 5",
    price: 499.00,
    category: Category.GAMING,
    description: "جهاز ألعاب الجيل الجديد مع قرص SSD فائق السرعة.",
    image: "https://picsum.photos/id/96/400/400",
    rating: 5.0,
    reviews: 1200
  },
  {
    id: 8,
    title: "ساعة ذكية السلسلة 8",
    price: 299.00,
    category: Category.PHONES,
    description: "متتبع اللياقة البدنية، تطبيقات الأكسجين في الدم وتخطيط القلب، مقاومة للماء.",
    image: "https://picsum.photos/id/175/400/400",
    rating: 4.6,
    reviews: 90,
    discount: 5
  },
  {
    id: 9,
    title: "حزمة تي شيرت قطنية",
    price: 25.00,
    category: Category.FASHION,
    description: "حزمة من 3 تي شيرتات قطنية فاخرة. أسود، أبيض، رمادي.",
    image: "https://picsum.photos/id/91/400/400",
    rating: 4.1,
    reviews: 320
  },
  {
    id: 10,
    title: "قلاية هوائية 5.5 لتر",
    price: 89.00,
    category: Category.HOME,
    description: "قلاية هوائية رقمية بسلة غير لاصقة، طبخ بدون زيت.",
    image: "https://picsum.photos/id/292/400/400",
    rating: 4.7,
    reviews: 560,
    discount: 15
  },
  {
    id: 11,
    title: "لوحة مفاتيح ميكانيكية",
    price: 65.00,
    category: Category.COMPUTING,
    description: "إضاءة خلفية RGB، مفاتيح حمراء، تصميم مدمج 60%.",
    image: "https://picsum.photos/id/366/400/400",
    rating: 4.5,
    reviews: 88
  },
  {
    id: 12,
    title: "وحدة تحكم لاسلكية",
    price: 55.00,
    category: Category.GAMING,
    description: "اهتزاز مزدوج، اتصال بلوتوث، عمر بطارية طويل.",
    image: "https://picsum.photos/id/450/400/400",
    rating: 4.4,
    reviews: 210
  },
  // LIBRARIES Category
  {
    id: 13,
    title: "مفكرة يومية 2024",
    price: 25.00,
    category: Category.LIBRARIES,
    description: "مفكرة يومية لتنظيم المواعيد والمهام، تصميم أنيق وجلد فاخر.",
    image: "https://picsum.photos/id/1010/400/400",
    rating: 4.8,
    reviews: 15
  },
  {
    id: 14,
    title: "دفتر يوميات الامتنان",
    price: 18.00,
    category: Category.LIBRARIES,
    description: "دفتر خاص لتدوين لحظات الامتنان اليومية، يساعد على الإيجابية.",
    image: "https://picsum.photos/id/1011/400/400",
    rating: 4.9,
    reviews: 42
  },
  {
    id: 15,
    title: "كتاب تلوين ماندالا",
    price: 12.50,
    category: Category.LIBRARIES,
    description: "كتاب تلوين للكبار بتصاميم ماندالا مهدئة للأعصاب.",
    image: "https://picsum.photos/id/1012/400/400",
    rating: 4.7,
    reviews: 30
  },
  // SCHOOL Supplies Category
  {
    id: 16,
    title: "طقم 4 أقلام تحديد ستابيلو بوس",
    price: 15.00,
    category: Category.SCHOOL,
    description: "ألوان باستيل ناعمة، لا تجف بسرعة، مثالية للمذاكرة.",
    image: "https://picsum.photos/id/1013/400/400",
    rating: 4.9,
    reviews: 150
  },
  {
    id: 17,
    title: "ألوان باستيل 12 لون كيرود",
    price: 8.50,
    category: Category.SCHOOL,
    description: "ألوان شمعية عالية الجودة، آمنة للأطفال، سهلة الاستخدام.",
    image: "https://picsum.photos/id/1014/400/400",
    rating: 4.5,
    reviews: 20
  },
  {
    id: 18,
    title: "قلم تصحيح سائل",
    price: 3.00,
    category: Category.SCHOOL,
    description: "قلم تصحيح دقيق، يجف بسرعة، تغطية ممتازة.",
    image: "https://picsum.photos/id/1015/400/400",
    rating: 4.2,
    reviews: 80
  },
  {
    id: 19,
    title: "طقم 6 أقلام تحديد شنايدر",
    price: 18.00,
    category: Category.SCHOOL,
    description: "أقلام تحديد ألمانية الصنع، ألوان زاهية، عمر مديد.",
    image: "https://picsum.photos/id/1016/400/400",
    rating: 4.8,
    reviews: 95
  }
];

export const CATEGORIES = Object.values(Category);