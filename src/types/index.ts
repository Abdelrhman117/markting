// ===== أنواع البيانات الأساسية للموقع =====

/** نوع العقار */
export type PropertyType = 'apartment' | 'villa' | 'office' | 'land' | 'chalet';

/** العقار */
export interface Property {
  id: string;
  title: string;
  price: number;
  location: string;
  city: string;
  type: PropertyType;
  bedrooms: number;
  bathrooms: number;
  area: number; // بالمتر المربع
  description: string;
  images: string[];
  features: string[];
  isNew?: boolean;
  isFeatured?: boolean;
  yearBuilt?: number;
  floor?: number;
}

/** مهمة TODO داخل الخطة */
export interface Todo {
  id: string;
  title: string;
  dueDate?: string; // YYYY-MM-DD
  completed: boolean;
  createdAt: string; // ISO timestamp
}

/** خطة الشراء / المعاينة */
export interface Plan {
  id: string;
  name: string;
  description: string;
  propertyIds: string[]; // معرفات العقارات المضافة
  todos: Todo[];
  createdAt: string; // ISO timestamp
}

/** نتائج البحث والفلترة */
export interface FilterOptions {
  type?: PropertyType | 'all';
  city?: string;
  minPrice?: number;
  maxPrice?: number;
  minArea?: number;
  bedrooms?: number;
  searchQuery?: string;
}
