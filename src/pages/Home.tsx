import { Link } from 'react-router-dom';
import { Search, Building2, TrendingUp, Shield, ChevronLeft, MapPin } from 'lucide-react';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { PROPERTIES, formatPrice, translatePropertyType } from '../utils/data';

// العقارات المميزة فقط
const FEATURED = PROPERTIES.filter(p => p.isFeatured);

// إحصائيات الموقع
const STATS = [
  { value: '+500',   label: 'عقار متاح' },
  { value: '+200',   label: 'عميل سعيد' },
  { value: '5',      label: 'مدن رئيسية' },
  { value: '10+',    label: 'سنوات خبرة' },
];

// ميزات الموقع
const FEATURES = [
  {
    icon: Building2,
    title: 'عقارات متنوعة',
    desc: 'شقق، فلل، مكاتب، أراضي وشاليهات في أفضل المواقع.',
    color: 'bg-blue-50 text-blue-600',
  },
  {
    icon: TrendingUp,
    title: 'أفضل الأسعار',
    desc: 'نضمن لك أفضل الأسعار التنافسية في السوق العقاري.',
    color: 'bg-amber-50 text-amber-600',
  },
  {
    icon: Shield,
    title: 'موثوق وآمن',
    desc: 'جميع العقارات موثقة وتحت إشراف متخصصين معتمدين.',
    color: 'bg-green-50 text-green-600',
  },
];

export default function Home() {
  const navigate = useNavigate();
  const [search, setSearch] = useState('');

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (search.trim()) {
      navigate(`/properties?q=${encodeURIComponent(search.trim())}`);
    } else {
      navigate('/properties');
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">

      {/* ===== قسم الهيرو ===== */}
      <section className="relative bg-gradient-to-br from-navy-900 via-navy-700 to-blue-700 text-white overflow-hidden">
        {/* زخارف خلفية */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 right-10 w-72 h-72 bg-white rounded-full blur-3xl" />
          <div className="absolute bottom-10 left-10 w-96 h-96 bg-gold-400 rounded-full blur-3xl" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 text-center">
          <span className="inline-flex items-center gap-2 bg-gold-500/20 border border-gold-400/30 text-gold-400 text-sm font-medium px-4 py-1.5 rounded-full mb-6">
            ✨ منصة العقارات الأكثر ثقة
          </span>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold mb-6 leading-tight">
            ابحث عن عقارك
            <span className="block text-gold-400">المثالي</span>
          </h1>

          <p className="text-blue-100 text-lg sm:text-xl max-w-2xl mx-auto mb-10">
            اكتشف مئات العقارات المميزة في أفضل مواقع المملكة. خطط لعمليات الشراء وتابع مهامك بذكاء.
          </p>

          {/* شريط البحث */}
          <form onSubmit={handleSearch} className="max-w-2xl mx-auto">
            <div className="flex gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-2">
              <div className="flex-1 flex items-center gap-3 px-3">
                <Search className="w-5 h-5 text-blue-200 flex-shrink-0" />
                <input
                  type="text"
                  value={search}
                  onChange={e => setSearch(e.target.value)}
                  placeholder="ابحث عن حي، مدينة، أو نوع عقار..."
                  className="flex-1 bg-transparent text-white placeholder-blue-200 outline-none text-sm"
                />
              </div>
              <button
                type="submit"
                className="bg-gold-500 hover:bg-gold-600 text-white px-6 py-3 rounded-xl font-semibold transition-colors shadow-lg text-sm"
              >
                بحث
              </button>
            </div>
          </form>

          {/* روابط سريعة */}
          <div className="flex flex-wrap items-center justify-center gap-3 mt-6">
            {['شقق', 'فلل', 'مكاتب', 'الرياض', 'جدة'].map(tag => (
              <Link
                key={tag}
                to={`/properties?q=${tag}`}
                className="text-blue-200 text-sm hover:text-white border border-white/20 hover:border-white/40 px-3 py-1 rounded-full transition-all"
              >
                {tag}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ===== إحصائيات ===== */}
      <section className="bg-white py-10 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {STATS.map(stat => (
              <div key={stat.label}>
                <p className="text-3xl font-extrabold text-navy-700">{stat.value}</p>
                <p className="text-gray-500 text-sm mt-1">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== العقارات المميزة ===== */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl font-extrabold text-navy-700">العقارات المميزة</h2>
            <p className="text-gray-500 text-sm mt-1">أفضل العقارات المختارة بعناية</p>
          </div>
          <Link
            to="/properties"
            className="flex items-center gap-1 text-blue-600 font-semibold text-sm hover:text-blue-800 transition-colors"
          >
            عرض الكل <ChevronLeft className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {FEATURED.map(property => (
            <Link
              key={property.id}
              to={`/properties/${property.id}`}
              className="group bg-white rounded-2xl shadow-card hover:shadow-card-hover transition-all duration-300 overflow-hidden"
            >
              <div className="relative h-52 overflow-hidden">
                <img
                  src={property.images[0]}
                  alt={property.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                <div className="absolute bottom-3 right-3">
                  <span className="bg-gold-500 text-white text-sm font-bold px-3 py-1 rounded-full">
                    {formatPrice(property.price)}
                  </span>
                </div>
                {property.isNew && (
                  <div className="absolute top-3 right-3">
                    <span className="bg-white text-navy-700 text-xs font-bold px-2.5 py-1 rounded-full">
                      جديد
                    </span>
                  </div>
                )}
              </div>
              <div className="p-4">
                <h3 className="font-bold text-navy-700 mb-1 line-clamp-1">{property.title}</h3>
                <div className="flex items-center gap-1 text-gray-500 text-sm">
                  <MapPin className="w-3.5 h-3.5 text-blue-400" />
                  <span>{property.location}</span>
                </div>
                <div className="flex items-center gap-2 mt-3">
                  <span className="text-xs bg-blue-50 text-blue-700 px-2 py-0.5 rounded-full font-medium">
                    {translatePropertyType(property.type)}
                  </span>
                  <span className="text-xs text-gray-400">{property.area} م²</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* ===== لماذا تختارنا ===== */}
      <section className="bg-gradient-to-br from-slate-50 to-blue-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-2xl font-extrabold text-navy-700">لماذا تختار عقاراتي؟</h2>
            <p className="text-gray-500 mt-2">نقدم لك تجربة عقارية متكاملة وذكية</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {FEATURES.map(feat => (
              <div key={feat.title} className="bg-white rounded-2xl p-6 shadow-card text-center hover:shadow-card-hover transition-all">
                <div className={`w-14 h-14 ${feat.color} rounded-2xl flex items-center justify-center mx-auto mb-4`}>
                  <feat.icon className="w-7 h-7" />
                </div>
                <h3 className="font-bold text-navy-700 text-lg mb-2">{feat.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{feat.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== CTA – خطط الشراء ===== */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="bg-gradient-to-r from-navy-700 to-blue-600 rounded-3xl p-10 text-center text-white shadow-xl">
          <h2 className="text-2xl sm:text-3xl font-extrabold mb-3">ابدأ خطتك العقارية الآن</h2>
          <p className="text-blue-100 text-base mb-8 max-w-xl mx-auto">
            احفظ عقاراتك المفضلة، أنشئ خططًا مرنة، وتابع مهامك حتى تصل لقرار الشراء المثالي.
          </p>
          <Link
            to="/plans"
            className="inline-flex items-center gap-2 bg-gold-500 hover:bg-gold-600 text-white px-8 py-3.5 rounded-xl font-bold text-base transition-all shadow-lg hover:shadow-xl"
          >
            إنشاء خطة جديدة
            <ChevronLeft className="w-5 h-5" />
          </Link>
        </div>
      </section>
    </div>
  );
}
