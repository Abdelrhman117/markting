import { useState, useMemo, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { SlidersHorizontal, X, Search } from 'lucide-react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { Plan, PropertyType } from '../types';
import { PROPERTIES, translatePropertyType, getAvailableCities } from '../utils/data';
import PropertyCard from '../components/PropertyCard';
import Modal from '../components/Modal';

const PROPERTY_TYPES: (PropertyType | 'all')[] = ['all', 'apartment', 'villa', 'office', 'land', 'chalet'];

export default function Properties() {
  const [searchParams] = useSearchParams();
  const [plans, setPlans] = useLocalStorage<Plan[]>('re_plans', []);

  // حالة الفلاتر
  const [searchQuery, setSearchQuery] = useState(searchParams.get('q') ?? '');
  const [selectedType, setSelectedType] = useState<PropertyType | 'all'>('all');
  const [selectedCity, setSelectedCity] = useState('all');
  const [showFilters, setShowFilters] = useState(false);

  // نافذة إضافة لخطة
  const [addingPropertyId, setAddingPropertyId] = useState<string | null>(null);
  const [selectedPlanId, setSelectedPlanId]   = useState('');

  // تحديث البحث من url params
  useEffect(() => {
    const q = searchParams.get('q');
    if (q) setSearchQuery(q);
  }, [searchParams]);

  // تصفية العقارات
  const filteredProperties = useMemo(() => {
    return PROPERTIES.filter(p => {
      const q = searchQuery.toLowerCase();
      const matchesSearch =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.location.toLowerCase().includes(q) ||
        p.city.toLowerCase().includes(q) ||
        translatePropertyType(p.type).includes(q);
      const matchesType = selectedType === 'all' || p.type === selectedType;
      const matchesCity = selectedCity === 'all' || p.city === selectedCity;
      return matchesSearch && matchesType && matchesCity;
    });
  }, [searchQuery, selectedType, selectedCity]);

  // الخطط التي تحتوي على عقار معين
  const getPlansForProperty = (propertyId: string) =>
    plans.filter(plan => plan.propertyIds.includes(propertyId)).map(p => p.id);

  // إضافة العقار للخطة المختارة
  const handleConfirmAdd = () => {
    if (!selectedPlanId || !addingPropertyId) return;
    setPlans(prev =>
      prev.map(plan =>
        plan.id === selectedPlanId && !plan.propertyIds.includes(addingPropertyId)
          ? { ...plan, propertyIds: [...plan.propertyIds, addingPropertyId] }
          : plan
      )
    );
    setAddingPropertyId(null);
    setSelectedPlanId('');
  };

  const cities = getAvailableCities();

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* رأس الصفحة */}
        <div className="mb-8">
          <h1 className="text-3xl font-extrabold text-navy-700">استعرض العقارات</h1>
          <p className="text-gray-500 mt-1">{filteredProperties.length} عقار متاح</p>
        </div>

        {/* شريط البحث والفلاتر */}
        <div className="bg-white rounded-2xl shadow-card p-4 mb-8 flex flex-wrap gap-3 items-center">
          {/* بحث */}
          <div className="flex-1 min-w-48 flex items-center gap-2 bg-gray-50 border border-gray-200 rounded-xl px-3 py-2.5">
            <Search className="w-4 h-4 text-gray-400 flex-shrink-0" />
            <input
              type="text"
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              placeholder="ابحث عن حي أو مدينة..."
              className="flex-1 bg-transparent text-sm outline-none text-gray-700 placeholder-gray-400"
            />
            {searchQuery && (
              <button onClick={() => setSearchQuery('')} className="text-gray-400 hover:text-gray-600">
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* نوع العقار */}
          <div className="flex gap-1.5 flex-wrap">
            {PROPERTY_TYPES.map(type => (
              <button
                key={type}
                onClick={() => setSelectedType(type)}
                className={`px-3 py-2 rounded-xl text-xs font-semibold transition-all ${
                  selectedType === type
                    ? 'bg-blue-600 text-white shadow-md'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                {translatePropertyType(type)}
              </button>
            ))}
          </div>

          {/* فلتر المدينة */}
          <button
            onClick={() => setShowFilters(!showFilters)}
            className={`flex items-center gap-2 px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${
              showFilters || selectedCity !== 'all'
                ? 'bg-blue-600 text-white'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            <SlidersHorizontal className="w-4 h-4" />
            مدينة
          </button>
        </div>

        {/* فلتر المدينة المنسدل */}
        {showFilters && (
          <div className="bg-white rounded-2xl shadow-card p-4 mb-6 flex flex-wrap gap-2">
            {['all', ...cities].map(city => (
              <button
                key={city}
                onClick={() => setSelectedCity(city)}
                className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                  selectedCity === city
                    ? 'bg-navy-700 text-white'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                {city === 'all' ? 'جميع المدن' : city}
              </button>
            ))}
          </div>
        )}

        {/* شبكة العقارات */}
        {filteredProperties.length === 0 ? (
          <div className="text-center py-24 bg-white rounded-2xl shadow-card">
            <Search className="w-12 h-12 text-gray-300 mx-auto mb-4" />
            <h3 className="text-gray-500 font-semibold text-lg">لا توجد نتائج</h3>
            <p className="text-gray-400 text-sm mt-1">جرب كلمات بحث مختلفة أو أزل الفلاتر</p>
            <button
              onClick={() => { setSearchQuery(''); setSelectedType('all'); setSelectedCity('all'); }}
              className="mt-4 text-blue-600 font-medium text-sm hover:underline"
            >
              مسح الفلاتر
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProperties.map(property => (
              <PropertyCard
                key={property.id}
                property={property}
                plansContaining={getPlansForProperty(property.id)}
                onAddToPlan={(id) => {
                  setAddingPropertyId(id);
                  setSelectedPlanId(plans[0]?.id ?? '');
                }}
              />
            ))}
          </div>
        )}
      </div>

      {/* نافذة اختيار الخطة */}
      <Modal
        isOpen={!!addingPropertyId}
        onClose={() => setAddingPropertyId(null)}
        title="أضف إلى خطة"
      >
        {plans.length === 0 ? (
          <div className="text-center py-6">
            <p className="text-gray-500 mb-4">ليس لديك خطط حتى الآن. أنشئ خطة أولاً!</p>
            <a href="/plans" className="text-blue-600 font-semibold hover:underline">
              إنشاء خطة جديدة
            </a>
          </div>
        ) : (
          <div className="space-y-4">
            <p className="text-gray-600 text-sm">اختر الخطة التي تريد إضافة العقار إليها:</p>
            <div className="space-y-2 max-h-64 overflow-y-auto">
              {plans.map(plan => (
                <label
                  key={plan.id}
                  className={`flex items-center gap-3 p-3 rounded-xl border-2 cursor-pointer transition-all ${
                    selectedPlanId === plan.id
                      ? 'border-blue-500 bg-blue-50'
                      : 'border-gray-200 hover:border-blue-300'
                  }`}
                >
                  <input
                    type="radio"
                    name="plan"
                    value={plan.id}
                    checked={selectedPlanId === plan.id}
                    onChange={() => setSelectedPlanId(plan.id)}
                    className="text-blue-600"
                  />
                  <div>
                    <p className="font-semibold text-navy-700 text-sm">{plan.name}</p>
                    <p className="text-gray-400 text-xs">{plan.propertyIds.length} عقار</p>
                  </div>
                </label>
              ))}
            </div>
            <div className="flex gap-3 pt-2">
              <button
                onClick={() => setAddingPropertyId(null)}
                className="flex-1 py-2.5 rounded-xl border-2 border-gray-200 text-gray-600 font-medium text-sm hover:bg-gray-50 transition-colors"
              >
                إلغاء
              </button>
              <button
                onClick={handleConfirmAdd}
                disabled={!selectedPlanId}
                className="flex-1 py-2.5 rounded-xl bg-blue-600 text-white font-semibold text-sm hover:bg-blue-700 transition-colors disabled:opacity-40"
              >
                إضافة
              </button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
