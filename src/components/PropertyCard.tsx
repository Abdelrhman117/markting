import { Link } from 'react-router-dom';
import { MapPin, BedDouble, Bath, Maximize2, Plus, Check } from 'lucide-react';
import { Property } from '../types';
import { formatPrice, translatePropertyType, getPropertyTypeColor } from '../utils/data';

interface PropertyCardProps {
  property: Property;
  /** معرفات الخطط التي تحتوي على هذا العقار */
  plansContaining?: string[];
  onAddToPlan?: (propertyId: string) => void;
}

export default function PropertyCard({ property, plansContaining = [], onAddToPlan }: PropertyCardProps) {
  const isInAnyPlan = plansContaining.length > 0;

  return (
    <div className="group bg-white rounded-2xl shadow-card hover:shadow-card-hover transition-all duration-300 overflow-hidden flex flex-col">

      {/* صورة العقار */}
      <div className="relative overflow-hidden h-52">
        <img
          src={property.images[0]}
          alt={property.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />

        {/* شارات */}
        <div className="absolute top-3 right-3 flex flex-col gap-1">
          {property.isNew && (
            <span className="bg-gold-500 text-white text-xs font-bold px-2.5 py-1 rounded-full shadow">
              جديد
            </span>
          )}
          {property.isFeatured && (
            <span className="bg-navy-700 text-white text-xs font-bold px-2.5 py-1 rounded-full shadow">
              مميز
            </span>
          )}
        </div>

        {/* نوع العقار */}
        <div className="absolute bottom-3 right-3">
          <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${getPropertyTypeColor(property.type)}`}>
            {translatePropertyType(property.type)}
          </span>
        </div>
      </div>

      {/* محتوى الكارت */}
      <div className="flex flex-col flex-1 p-5">

        {/* السعر */}
        <p className="text-gold-600 font-extrabold text-xl mb-1">
          {formatPrice(property.price)}
        </p>

        {/* العنوان */}
        <h3 className="text-navy-700 font-bold text-base mb-2 leading-snug line-clamp-2">
          {property.title}
        </h3>

        {/* الموقع */}
        <div className="flex items-center gap-1 text-gray-500 text-sm mb-4">
          <MapPin className="w-4 h-4 flex-shrink-0 text-blue-400" />
          <span className="line-clamp-1">{property.location}</span>
        </div>

        {/* المواصفات */}
        {property.type !== 'land' && (
          <div className="flex items-center gap-4 text-sm text-gray-600 mb-5">
            {property.bedrooms > 0 && (
              <span className="flex items-center gap-1">
                <BedDouble className="w-4 h-4 text-blue-400" />
                {property.bedrooms} غرف
              </span>
            )}
            {property.bathrooms > 0 && (
              <span className="flex items-center gap-1">
                <Bath className="w-4 h-4 text-blue-400" />
                {property.bathrooms}
              </span>
            )}
            <span className="flex items-center gap-1">
              <Maximize2 className="w-4 h-4 text-blue-400" />
              {property.area} م²
            </span>
          </div>
        )}

        {/* أزرار الإجراءات */}
        <div className="mt-auto flex gap-2">
          <Link
            to={`/properties/${property.id}`}
            className="flex-1 text-center py-2.5 rounded-xl border-2 border-navy-700 text-navy-700 text-sm font-semibold hover:bg-navy-700 hover:text-white transition-all duration-200"
          >
            التفاصيل
          </Link>
          <button
            onClick={() => onAddToPlan?.(property.id)}
            className={`flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200
              ${isInAnyPlan
                ? 'bg-green-50 text-green-700 border-2 border-green-200 hover:bg-green-100'
                : 'bg-blue-600 text-white hover:bg-blue-700 shadow-md hover:shadow-lg'
              }`}
          >
            {isInAnyPlan ? (
              <><Check className="w-4 h-4" /> في خطة</>
            ) : (
              <><Plus className="w-4 h-4" /> خطة</>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
