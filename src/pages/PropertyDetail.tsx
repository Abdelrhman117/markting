import { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import {
  MapPin, BedDouble, Bath, Maximize2, Calendar, ChevronLeft,
  Check, Plus, Star, ArrowRight, ArrowLeft,
} from 'lucide-react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { Plan } from '../types';
import { PROPERTIES, formatPrice, translatePropertyType, getPropertyTypeColor } from '../utils/data';
import Modal from '../components/Modal';

export default function PropertyDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const property = PROPERTIES.find(p => p.id === id);

  const [plans, setPlans] = useLocalStorage<Plan[]>('re_plans', []);
  const [currentImg, setCurrentImg] = useState(0);
  const [showPlanModal, setShowPlanModal] = useState(false);
  const [selectedPlanId, setSelectedPlanId] = useState('');
  const [addSuccess, setAddSuccess] = useState(false);

  if (!property) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-4">
        <p className="text-gray-500 text-lg">العقار غير موجود</p>
        <Link to="/properties" className="text-blue-600 font-semibold hover:underline">
          العودة للعقارات
        </Link>
      </div>
    );
  }

  const plansContaining = plans.filter(p => p.propertyIds.includes(property.id));

  const handleConfirmAdd = () => {
    if (!selectedPlanId) return;
    setPlans(prev =>
      prev.map(plan =>
        plan.id === selectedPlanId && !plan.propertyIds.includes(property.id)
          ? { ...plan, propertyIds: [...plan.propertyIds, property.id] }
          : plan
      )
    );
    setShowPlanModal(false);
    setAddSuccess(true);
    setTimeout(() => setAddSuccess(false), 3000);
  };

  const prevImg = () => setCurrentImg(i => (i - 1 + property.images.length) % property.images.length);
  const nextImg = () => setCurrentImg(i => (i + 1) % property.images.length);

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">

        {/* مسار التنقل */}
        <div className="flex items-center gap-2 text-sm text-gray-400 mb-6">
          <Link to="/" className="hover:text-blue-600 transition-colors">الرئيسية</Link>
          <ChevronLeft className="w-4 h-4" />
          <Link to="/properties" className="hover:text-blue-600 transition-colors">العقارات</Link>
          <ChevronLeft className="w-4 h-4" />
          <span className="text-gray-600 font-medium line-clamp-1">{property.title}</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

          {/* العمود الرئيسي */}
          <div className="lg:col-span-2 space-y-6">

            {/* معرض الصور */}
            <div className="bg-white rounded-2xl overflow-hidden shadow-card">
              <div className="relative h-80 sm:h-96">
                <img
                  src={property.images[currentImg]}
                  alt={property.title}
                  className="w-full h-full object-cover"
                />

                {/* أزرار التنقل بين الصور */}
                {property.images.length > 1 && (
                  <>
                    <button
                      onClick={prevImg}
                      className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 bg-black/40 hover:bg-black/60 text-white rounded-full flex items-center justify-center transition-colors"
                    >
                      <ArrowRight className="w-5 h-5" />
                    </button>
                    <button
                      onClick={nextImg}
                      className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 bg-black/40 hover:bg-black/60 text-white rounded-full flex items-center justify-center transition-colors"
                    >
                      <ArrowLeft className="w-5 h-5" />
                    </button>
                    {/* مؤشر الصور */}
                    <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5">
                      {property.images.map((_, i) => (
                        <button
                          key={i}
                          onClick={() => setCurrentImg(i)}
                          className={`w-2 h-2 rounded-full transition-all ${i === currentImg ? 'bg-white w-5' : 'bg-white/50'}`}
                        />
                      ))}
                    </div>
                  </>
                )}

                {/* شارات */}
                <div className="absolute top-3 right-3 flex gap-2">
                  {property.isNew && (
                    <span className="bg-gold-500 text-white text-xs font-bold px-3 py-1 rounded-full">جديد</span>
                  )}
                  <span className={`text-xs font-semibold px-3 py-1 rounded-full ${getPropertyTypeColor(property.type)}`}>
                    {translatePropertyType(property.type)}
                  </span>
                </div>
              </div>

              {/* صور مصغرة */}
              {property.images.length > 1 && (
                <div className="p-3 flex gap-2 overflow-x-auto">
                  {property.images.map((img, i) => (
                    <button
                      key={i}
                      onClick={() => setCurrentImg(i)}
                      className={`flex-shrink-0 w-20 h-14 rounded-lg overflow-hidden border-2 transition-all ${
                        i === currentImg ? 'border-blue-500' : 'border-transparent hover:border-gray-300'
                      }`}
                    >
                      <img src={img} alt="" className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* معلومات العقار */}
            <div className="bg-white rounded-2xl shadow-card p-6">
              <h1 className="text-2xl font-extrabold text-navy-700 mb-2">{property.title}</h1>
              <div className="flex items-center gap-1.5 text-gray-500 mb-4">
                <MapPin className="w-4 h-4 text-blue-400" />
                <span>{property.location}، {property.city}</span>
              </div>

              {/* المواصفات */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
                {property.bedrooms > 0 && (
                  <div className="bg-blue-50 rounded-xl p-3 text-center">
                    <BedDouble className="w-5 h-5 text-blue-500 mx-auto mb-1" />
                    <p className="text-xl font-bold text-navy-700">{property.bedrooms}</p>
                    <p className="text-xs text-gray-500">غرف نوم</p>
                  </div>
                )}
                {property.bathrooms > 0 && (
                  <div className="bg-blue-50 rounded-xl p-3 text-center">
                    <Bath className="w-5 h-5 text-blue-500 mx-auto mb-1" />
                    <p className="text-xl font-bold text-navy-700">{property.bathrooms}</p>
                    <p className="text-xs text-gray-500">دورات مياه</p>
                  </div>
                )}
                <div className="bg-blue-50 rounded-xl p-3 text-center">
                  <Maximize2 className="w-5 h-5 text-blue-500 mx-auto mb-1" />
                  <p className="text-xl font-bold text-navy-700">{property.area}</p>
                  <p className="text-xs text-gray-500">م² مساحة</p>
                </div>
                {property.yearBuilt && (
                  <div className="bg-blue-50 rounded-xl p-3 text-center">
                    <Calendar className="w-5 h-5 text-blue-500 mx-auto mb-1" />
                    <p className="text-xl font-bold text-navy-700">{property.yearBuilt}</p>
                    <p className="text-xs text-gray-500">سنة البناء</p>
                  </div>
                )}
              </div>

              {/* الوصف */}
              <div className="mb-6">
                <h2 className="font-bold text-navy-700 text-lg mb-2">عن العقار</h2>
                <p className="text-gray-600 leading-relaxed text-sm">{property.description}</p>
              </div>

              {/* المميزات */}
              <div>
                <h2 className="font-bold text-navy-700 text-lg mb-3">المميزات والخدمات</h2>
                <div className="flex flex-wrap gap-2">
                  {property.features.map(feat => (
                    <span
                      key={feat}
                      className="flex items-center gap-1.5 bg-green-50 text-green-700 text-sm px-3 py-1.5 rounded-full font-medium"
                    >
                      <Check className="w-3.5 h-3.5" />
                      {feat}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* العمود الجانبي */}
          <div className="space-y-4">

            {/* بطاقة السعر */}
            <div className="bg-white rounded-2xl shadow-card p-6 sticky top-24">
              <div className="flex items-center gap-2 mb-1">
                <Star className="w-5 h-5 text-gold-500 fill-gold-500" />
                <span className="text-sm text-gray-500 font-medium">السعر الإجمالي</span>
              </div>
              <p className="text-3xl font-extrabold text-navy-700 mb-1">
                {formatPrice(property.price)}
              </p>
              <p className="text-gray-400 text-sm mb-6">
                {(property.price / property.area).toLocaleString('ar-SA', { maximumFractionDigits: 0 })} ر.س/م²
              </p>

              {/* رسالة النجاح */}
              {addSuccess && (
                <div className="flex items-center gap-2 bg-green-50 border border-green-200 text-green-700 text-sm px-3 py-2.5 rounded-xl mb-3">
                  <Check className="w-4 h-4 flex-shrink-0" />
                  تمت الإضافة إلى الخطة بنجاح
                </div>
              )}

              {/* إضافة لخطة */}
              {plansContaining.length > 0 ? (
                <div className="space-y-2 mb-4">
                  <p className="text-sm text-green-700 font-medium flex items-center gap-1.5">
                    <Check className="w-4 h-4" /> موجود في {plansContaining.length} خطة
                  </p>
                  {plansContaining.map(plan => (
                    <Link
                      key={plan.id}
                      to={`/plans/${plan.id}`}
                      className="block text-sm text-blue-600 hover:underline"
                    >
                      ← {plan.name}
                    </Link>
                  ))}
                </div>
              ) : null}

              <button
                onClick={() => {
                  setSelectedPlanId(plans[0]?.id ?? '');
                  setShowPlanModal(true);
                }}
                className={`w-full flex items-center justify-center gap-2 py-3 rounded-xl font-semibold text-sm transition-all shadow-md hover:shadow-lg mb-3
                  ${plansContaining.length > 0
                    ? 'bg-blue-50 text-blue-700 border-2 border-blue-200 hover:bg-blue-100'
                    : 'bg-gradient-to-r from-blue-600 to-navy-700 text-white hover:from-blue-700 hover:to-navy-800'
                  }`}
              >
                <Plus className="w-4 h-4" />
                {plansContaining.length > 0 ? 'إضافة لخطة أخرى' : 'أضف إلى خطة'}
              </button>

              <button
                onClick={() => navigate('/plans')}
                className="w-full py-3 rounded-xl border-2 border-gray-200 text-gray-600 font-medium text-sm hover:bg-gray-50 transition-colors"
              >
                عرض خططي
              </button>

              {/* معلومات إضافية */}
              {property.floor && (
                <div className="mt-5 pt-5 border-t border-gray-100">
                  <p className="text-xs text-gray-400">الطابق: {property.floor}</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* نافذة اختيار الخطة */}
      <Modal
        isOpen={showPlanModal}
        onClose={() => setShowPlanModal(false)}
        title="أضف إلى خطة"
      >
        {plans.length === 0 ? (
          <div className="text-center py-6">
            <p className="text-gray-500 mb-4">ليس لديك خطط. أنشئ خطة أولاً!</p>
            <Link to="/plans" className="text-blue-600 font-semibold hover:underline">
              إنشاء خطة جديدة
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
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
            <div className="flex gap-3">
              <button
                onClick={() => setShowPlanModal(false)}
                className="flex-1 py-2.5 rounded-xl border-2 border-gray-200 text-gray-600 font-medium text-sm hover:bg-gray-50"
              >
                إلغاء
              </button>
              <button
                onClick={handleConfirmAdd}
                disabled={!selectedPlanId}
                className="flex-1 py-2.5 rounded-xl bg-blue-600 text-white font-semibold text-sm hover:bg-blue-700 disabled:opacity-40"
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
