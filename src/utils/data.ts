import { Property } from '../types';

// ===== بيانات العقارات التجريبية =====
// الصور من موقع picsum.photos (صور عشوائية عالية الجودة)

export const PROPERTIES: Property[] = [
  {
    id: 'prop-001',
    title: 'شقة فاخرة في قلب الرياض',
    price: 1_250_000,
    location: 'حي العليا، شارع التحلية',
    city: 'الرياض',
    type: 'apartment',
    bedrooms: 3,
    bathrooms: 2,
    area: 185,
    description:
      'شقة راقية بتشطيبات عالية الجودة تطل على شارع التحلية الشهير. تتميز بمطبخ أمريكي مفتوح، صالة واسعة، وغرف نوم ذات ضوء طبيعي وافر. المبنى يحتوي على صالة ألعاب رياضية ومسبح.',
    images: [
      'https://picsum.photos/seed/prop001a/800/600',
      'https://picsum.photos/seed/prop001b/800/600',
      'https://picsum.photos/seed/prop001c/800/600',
    ],
    features: ['موقف سيارات', 'مصعد', 'حارس أمن', 'مسبح', 'صالة ألعاب', 'إنترنت فائق السرعة'],
    isNew: true,
    isFeatured: true,
    yearBuilt: 2022,
    floor: 8,
  },
  {
    id: 'prop-002',
    title: 'فيلا مستقلة بحديقة كبيرة',
    price: 4_800_000,
    location: 'حي النرجس',
    city: 'الرياض',
    type: 'villa',
    bedrooms: 6,
    bathrooms: 5,
    area: 650,
    description:
      'فيلا فاخرة مستقلة بتصميم معماري عصري، تحتضن حديقة واسعة مع مسبح خاص. تشمل غرفة سينما خاصة، مجلسًا للرجال ومجلسًا للنساء، ومطبخًا ضخمًا.',
    images: [
      'https://picsum.photos/seed/prop002a/800/600',
      'https://picsum.photos/seed/prop002b/800/600',
      'https://picsum.photos/seed/prop002c/800/600',
    ],
    features: ['حديقة', 'مسبح خاص', 'غرفة سينما', 'موقف 4 سيارات', 'نظام أمان', 'مولد كهربائي'],
    isFeatured: true,
    yearBuilt: 2020,
  },
  {
    id: 'prop-003',
    title: 'شقة استوديو بإطلالة بحرية',
    price: 680_000,
    location: 'كورنيش جدة',
    city: 'جدة',
    type: 'apartment',
    bedrooms: 1,
    bathrooms: 1,
    area: 75,
    description:
      'استوديو أنيق بإطلالة رائعة على البحر الأحمر مباشرةً. مفروش بالكامل بأثاث فاخر، ومناسب للاستثمار أو السكن.',
    images: [
      'https://picsum.photos/seed/prop003a/800/600',
      'https://picsum.photos/seed/prop003b/800/600',
    ],
    features: ['إطلالة بحرية', 'مفروش', 'مصعد', 'كونسيرج', 'أمن 24/7'],
    isNew: true,
    yearBuilt: 2023,
    floor: 15,
  },
  {
    id: 'prop-004',
    title: 'مكتب تجاري في برج أعمال',
    price: 2_100_000,
    location: 'مركز الملك عبدالله المالي',
    city: 'الرياض',
    type: 'office',
    bedrooms: 0,
    bathrooms: 2,
    area: 220,
    description:
      'مكتب احترافي في أحد أبراج الأعمال المرموقة، يتميز بديكور راقٍ وإطلالة بانورامية على المدينة. مناسب للشركات والمكاتب القانونية والمالية.',
    images: [
      'https://picsum.photos/seed/prop004a/800/600',
      'https://picsum.photos/seed/prop004b/800/600',
    ],
    features: ['إطلالة بانورامية', 'قاعة اجتماعات', 'خدمة استقبال', 'موقف سيارات', 'بنية تحتية عالية'],
    yearBuilt: 2021,
    floor: 22,
  },
  {
    id: 'prop-005',
    title: 'شاليه فاخر في الهدا',
    price: 1_900_000,
    location: 'الهدا، الطائف',
    city: 'الطائف',
    type: 'chalet',
    bedrooms: 4,
    bathrooms: 3,
    area: 320,
    description:
      'شاليه فاخر على ارتفاع 1800 متر فوق سطح البحر، يتمتع بأجواء جبلية رائعة وهواء عليل. يضم مسبحًا مدفأًا، ومدفأة، وتراسًا خارجيًا بإطلالة خلابة.',
    images: [
      'https://picsum.photos/seed/prop005a/800/600',
      'https://picsum.photos/seed/prop005b/800/600',
      'https://picsum.photos/seed/prop005c/800/600',
    ],
    features: ['مسبح مدفأ', 'مدفأة', 'تراس خارجي', 'حديقة', 'إطلالة جبلية', 'موقف سيارات'],
    isFeatured: true,
    yearBuilt: 2019,
  },
  {
    id: 'prop-006',
    title: 'أرض سكنية في حي راقٍ',
    price: 3_500_000,
    location: 'حي قرطبة',
    city: 'الرياض',
    type: 'land',
    bedrooms: 0,
    bathrooms: 0,
    area: 900,
    description:
      'قطعة أرض سكنية في حي قرطبة الراقي، بموقع متميز على شارعين. مناسبة لبناء فيلا فاخرة أو مجمع سكني. جميع الخدمات متوفرة.',
    images: [
      'https://picsum.photos/seed/prop006a/800/600',
    ],
    features: ['على شارعين', 'خدمات كاملة', 'موقع متميز', 'صك نظامي', 'إمكانية بناء طابقين'],
  },
  {
    id: 'prop-007',
    title: 'شقة ثلاث غرف في جدة',
    price: 950_000,
    location: 'حي السلامة',
    city: 'جدة',
    type: 'apartment',
    bedrooms: 3,
    bathrooms: 3,
    area: 175,
    description:
      'شقة واسعة بتشطيبات عصرية في حي السلامة الهادئ. قريبة من المدارس والخدمات، وتتميز بتصميم داخلي أنيق.',
    images: [
      'https://picsum.photos/seed/prop007a/800/600',
      'https://picsum.photos/seed/prop007b/800/600',
    ],
    features: ['تشطيبات عصرية', 'مطبخ مجهز', 'موقف سيارتين', 'قريبة من المدارس', 'مصعد'],
    yearBuilt: 2021,
    floor: 3,
  },
  {
    id: 'prop-008',
    title: 'فيلا دبلكس بحمام سباحة',
    price: 6_200_000,
    location: 'حي حطين',
    city: 'الرياض',
    type: 'villa',
    bedrooms: 7,
    bathrooms: 6,
    area: 850,
    description:
      'فيلا دبلكس فارهة في حي حطين المرموق. مدخل رئيسي بثريا كريستالية، غرف نوم الكبار بحمامات خاصة، وملحق خادمات مستقل.',
    images: [
      'https://picsum.photos/seed/prop008a/800/600',
      'https://picsum.photos/seed/prop008b/800/600',
      'https://picsum.photos/seed/prop008c/800/600',
    ],
    features: ['مسبح', 'ملحق مستقل', 'حديقة منسقة', 'نظام تكييف مركزي', 'موقف 5 سيارات', 'غرفة سينما'],
    isNew: true,
    isFeatured: true,
    yearBuilt: 2023,
  },
  {
    id: 'prop-009',
    title: 'شقة اقتصادية للمبتدئين',
    price: 420_000,
    location: 'حي الروضة',
    city: 'الرياض',
    type: 'apartment',
    bedrooms: 2,
    bathrooms: 1,
    area: 110,
    description:
      'شقة مثالية لمن يبحث عن سكن أول بسعر مناسب. موقع ممتاز قريب من الخدمات والمواصلات.',
    images: [
      'https://picsum.photos/seed/prop009a/800/600',
      'https://picsum.photos/seed/prop009b/800/600',
    ],
    features: ['موقف سيارة', 'قريبة من المترو', 'مصعد', 'خزان ماء علوي وسفلي'],
    yearBuilt: 2018,
    floor: 2,
  },
  {
    id: 'prop-010',
    title: 'مكتب صغير في حي التضامن',
    price: 390_000,
    location: 'حي التضامن',
    city: 'الرياض',
    type: 'office',
    bedrooms: 0,
    bathrooms: 1,
    area: 80,
    description:
      'مكتب صغير مناسب للشركات الناشئة والعيادات والمكاتب المهنية. بتشطيبات نظيفة وإضاءة جيدة.',
    images: [
      'https://picsum.photos/seed/prop010a/800/600',
    ],
    features: ['إضاءة جيدة', 'تكييف', 'موقف سيارات', 'حارس أمن'],
    yearBuilt: 2017,
    floor: 1,
  },
];

// ===== دوال مساعدة =====

/** تنسيق السعر بالريال السعودي */
export const formatPrice = (price: number): string => {
  if (price >= 1_000_000) {
    return `${(price / 1_000_000).toFixed(1)} م.ر`;
  }
  if (price >= 1_000) {
    return `${(price / 1_000).toFixed(0)} ألف ر.س`;
  }
  return `${price.toLocaleString('ar-SA')} ر.س`;
};

/** ترجمة نوع العقار للعربية */
export const translatePropertyType = (type: string): string => {
  const map: Record<string, string> = {
    apartment: 'شقة',
    villa: 'فيلا',
    office: 'مكتب',
    land: 'أرض',
    chalet: 'شاليه',
    all: 'الكل',
  };
  return map[type] ?? type;
};

/** أيقونة نوع العقار */
export const getPropertyTypeColor = (type: string): string => {
  const map: Record<string, string> = {
    apartment: 'bg-blue-100 text-blue-700',
    villa:     'bg-amber-100 text-amber-700',
    office:    'bg-purple-100 text-purple-700',
    land:      'bg-green-100 text-green-700',
    chalet:    'bg-rose-100 text-rose-700',
  };
  return map[type] ?? 'bg-gray-100 text-gray-700';
};

/** الحصول على قائمة المدن المتاحة */
export const getAvailableCities = (): string[] => {
  return [...new Set(PROPERTIES.map(p => p.city))].sort();
};
