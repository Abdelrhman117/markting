import { useState, useEffect } from 'react';

/**
 * هوك مخصص لتخزين البيانات في localStorage
 * يعمل بنفس طريقة useState لكن البيانات تبقى بعد إغلاق المتصفح
 */
export function useLocalStorage<T>(key: string, initialValue: T) {
  // نحاول قراءة القيمة الموجودة في localStorage أولاً
  const [storedValue, setStoredValue] = useState<T>(() => {
    try {
      const item = window.localStorage.getItem(key);
      return item ? (JSON.parse(item) as T) : initialValue;
    } catch (error) {
      console.warn(`خطأ في قراءة localStorage للمفتاح "${key}":`, error);
      return initialValue;
    }
  });

  // كل مرة تتغير القيمة نحفظها في localStorage
  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(storedValue));
    } catch (error) {
      console.warn(`خطأ في الحفظ في localStorage للمفتاح "${key}":`, error);
    }
  }, [key, storedValue]);

  return [storedValue, setStoredValue] as const;
}
