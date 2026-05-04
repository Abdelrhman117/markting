import { Link } from 'react-router-dom';
import { Building2, CheckSquare, Calendar, ChevronLeft, Trash2 } from 'lucide-react';
import { Plan } from '../types';

interface PlanCardProps {
  plan: Plan;
  onDelete?: (planId: string) => void;
}

export default function PlanCard({ plan, onDelete }: PlanCardProps) {
  const completedTodos = plan.todos.filter(t => t.completed).length;
  const totalTodos = plan.todos.length;
  const progress = totalTodos > 0 ? (completedTodos / totalTodos) * 100 : 0;

  const createdDate = new Date(plan.createdAt).toLocaleDateString('ar-SA', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  return (
    <div className="bg-white rounded-2xl shadow-card hover:shadow-card-hover transition-all duration-300 p-6 flex flex-col gap-4">

      {/* رأس الكارت */}
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 bg-gradient-to-br from-blue-500 to-navy-700 rounded-xl flex items-center justify-center flex-shrink-0 shadow-md">
            <Building2 className="w-5 h-5 text-white" />
          </div>
          <div>
            <h3 className="text-navy-700 font-bold text-lg leading-tight">{plan.name}</h3>
            {plan.description && (
              <p className="text-gray-500 text-sm mt-0.5 line-clamp-1">{plan.description}</p>
            )}
          </div>
        </div>
        {onDelete && (
          <button
            onClick={(e) => {
              e.preventDefault();
              onDelete(plan.id);
            }}
            className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors flex-shrink-0"
            aria-label="حذف الخطة"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* إحصائيات */}
      <div className="grid grid-cols-2 gap-3">
        <div className="bg-blue-50 rounded-xl p-3 text-center">
          <p className="text-2xl font-extrabold text-blue-700">{plan.propertyIds.length}</p>
          <p className="text-xs text-blue-500 font-medium mt-0.5">عقار محفوظ</p>
        </div>
        <div className="bg-amber-50 rounded-xl p-3 text-center">
          <p className="text-2xl font-extrabold text-amber-700">{totalTodos}</p>
          <p className="text-xs text-amber-500 font-medium mt-0.5">مهمة مضافة</p>
        </div>
      </div>

      {/* شريط التقدم للمهام */}
      {totalTodos > 0 && (
        <div>
          <div className="flex items-center justify-between text-xs text-gray-500 mb-1.5">
            <span className="flex items-center gap-1">
              <CheckSquare className="w-3.5 h-3.5 text-green-500" />
              {completedTodos} من {totalTodos} مهمة مكتملة
            </span>
            <span className="font-semibold text-green-600">{Math.round(progress)}%</span>
          </div>
          <div className="w-full bg-gray-100 rounded-full h-2">
            <div
              className="bg-gradient-to-r from-green-400 to-green-600 h-2 rounded-full transition-all duration-500"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      )}

      {/* تاريخ الإنشاء */}
      <div className="flex items-center gap-1.5 text-xs text-gray-400">
        <Calendar className="w-3.5 h-3.5" />
        <span>أُنشئت في {createdDate}</span>
      </div>

      {/* زر عرض الخطة */}
      <Link
        to={`/plans/${plan.id}`}
        className="flex items-center justify-center gap-2 w-full py-2.5 bg-gradient-to-r from-blue-600 to-navy-700 text-white rounded-xl font-semibold text-sm hover:from-blue-700 hover:to-navy-800 transition-all duration-200 shadow-md hover:shadow-lg"
      >
        عرض الخطة
        <ChevronLeft className="w-4 h-4" />
      </Link>
    </div>
  );
}
