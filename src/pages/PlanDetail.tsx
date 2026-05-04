import { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import {
  Plus, ChevronLeft, MapPin, Trash2, CheckSquare,
  ClipboardList, Building2, Calendar,
} from 'lucide-react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { Plan, Todo } from '../types';
import { PROPERTIES, formatPrice, translatePropertyType } from '../utils/data';
import TodoItem from '../components/TodoItem';
import Modal from '../components/Modal';

export default function PlanDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [plans, setPlans] = useLocalStorage<Plan[]>('re_plans', []);

  const plan = plans.find(p => p.id === id);

  // حالة إضافة مهمة
  const [showTodoModal, setShowTodoModal] = useState(false);
  const [todoTitle, setTodoTitle]         = useState('');
  const [todoDueDate, setTodoDueDate]     = useState('');
  const [todoError, setTodoError]         = useState('');

  // حالة حذف عقار
  const [removingPropertyId, setRemovingPropertyId] = useState<string | null>(null);

  // فلتر المهام
  const [filter, setFilter] = useState<'all' | 'pending' | 'completed'>('all');

  if (!plan) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-4">
        <p className="text-gray-500 text-lg">الخطة غير موجودة</p>
        <Link to="/plans" className="text-blue-600 font-semibold hover:underline">
          العودة لخططي
        </Link>
      </div>
    );
  }

  // تحديث الخطة
  const updatePlan = (updater: (plan: Plan) => Plan) => {
    setPlans(prev => prev.map(p => p.id === id ? updater(p) : p));
  };

  // إضافة مهمة
  const handleAddTodo = () => {
    if (!todoTitle.trim()) {
      setTodoError('الرجاء إدخال عنوان المهمة');
      return;
    }
    const newTodo: Todo = {
      id:        `todo-${Date.now()}`,
      title:     todoTitle.trim(),
      dueDate:   todoDueDate || undefined,
      completed: false,
      createdAt: new Date().toISOString(),
    };
    updatePlan(p => ({ ...p, todos: [...p.todos, newTodo] }));
    setTodoTitle('');
    setTodoDueDate('');
    setTodoError('');
    setShowTodoModal(false);
  };

  // تبديل حالة المهمة
  const toggleTodo = (todoId: string) => {
    updatePlan(p => ({
      ...p,
      todos: p.todos.map(t =>
        t.id === todoId ? { ...t, completed: !t.completed } : t
      ),
    }));
  };

  // حذف مهمة
  const deleteTodo = (todoId: string) => {
    updatePlan(p => ({ ...p, todos: p.todos.filter(t => t.id !== todoId) }));
  };

  // إزالة عقار من الخطة
  const handleRemoveProperty = () => {
    if (!removingPropertyId) return;
    updatePlan(p => ({
      ...p,
      propertyIds: p.propertyIds.filter(pid => pid !== removingPropertyId),
    }));
    setRemovingPropertyId(null);
  };

  // العقارات المضافة للخطة
  const planProperties = plan.propertyIds
    .map(pid => PROPERTIES.find(p => p.id === pid))
    .filter(Boolean) as typeof PROPERTIES;

  // المهام المفلترة
  const filteredTodos = plan.todos.filter(t => {
    if (filter === 'pending')   return !t.completed;
    if (filter === 'completed') return t.completed;
    return true;
  });

  const completedCount = plan.todos.filter(t => t.completed).length;
  const progress = plan.todos.length > 0 ? (completedCount / plan.todos.length) * 100 : 0;

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* مسار التنقل */}
        <div className="flex items-center gap-2 text-sm text-gray-400 mb-6">
          <Link to="/plans" className="hover:text-blue-600 transition-colors flex items-center gap-1">
            <ChevronLeft className="w-4 h-4" />
            خططي
          </Link>
          <ChevronLeft className="w-4 h-4" />
          <span className="text-gray-700 font-medium">{plan.name}</span>
        </div>

        {/* رأس الخطة */}
        <div className="bg-gradient-to-r from-navy-700 to-blue-600 rounded-2xl p-6 text-white mb-8 shadow-lg">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h1 className="text-2xl font-extrabold mb-1">{plan.name}</h1>
              {plan.description && (
                <p className="text-blue-100 text-sm">{plan.description}</p>
              )}
              <div className="flex items-center gap-1 mt-2 text-blue-200 text-xs">
                <Calendar className="w-3.5 h-3.5" />
                {new Date(plan.createdAt).toLocaleDateString('ar-SA', {
                  year: 'numeric', month: 'long', day: 'numeric',
                })}
              </div>
            </div>
            <div className="flex gap-3 text-center">
              <div className="bg-white/20 rounded-xl px-4 py-2">
                <p className="text-xl font-bold">{planProperties.length}</p>
                <p className="text-xs text-blue-100">عقار</p>
              </div>
              <div className="bg-white/20 rounded-xl px-4 py-2">
                <p className="text-xl font-bold">{plan.todos.length}</p>
                <p className="text-xs text-blue-100">مهمة</p>
              </div>
            </div>
          </div>

          {/* شريط التقدم */}
          {plan.todos.length > 0 && (
            <div className="mt-5">
              <div className="flex justify-between text-xs text-blue-100 mb-1.5">
                <span>{completedCount} من {plan.todos.length} مهمة مكتملة</span>
                <span>{Math.round(progress)}%</span>
              </div>
              <div className="w-full bg-white/20 rounded-full h-2">
                <div
                  className="bg-gold-400 h-2 rounded-full transition-all duration-500"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

          {/* ===== قسم العقارات ===== */}
          <div>
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-bold text-navy-700 text-xl flex items-center gap-2">
                <Building2 className="w-5 h-5 text-blue-500" />
                العقارات ({planProperties.length})
              </h2>
              <Link
                to="/properties"
                className="text-sm text-blue-600 font-medium hover:underline flex items-center gap-1"
              >
                <Plus className="w-4 h-4" /> إضافة عقار
              </Link>
            </div>

            {planProperties.length === 0 ? (
              <div className="bg-white rounded-2xl shadow-card p-8 text-center">
                <Building2 className="w-10 h-10 text-gray-200 mx-auto mb-3" />
                <p className="text-gray-400 text-sm">لا توجد عقارات في هذه الخطة بعد</p>
                <Link
                  to="/properties"
                  className="mt-3 inline-flex items-center gap-1 text-blue-600 font-medium text-sm hover:underline"
                >
                  <Plus className="w-4 h-4" /> تصفح العقارات
                </Link>
              </div>
            ) : (
              <div className="space-y-3">
                {planProperties.map(property => (
                  <div
                    key={property.id}
                    className="bg-white rounded-2xl shadow-card hover:shadow-card-hover transition-all duration-200 overflow-hidden flex"
                  >
                    {/* صورة مصغرة */}
                    <Link to={`/properties/${property.id}`} className="flex-shrink-0">
                      <img
                        src={property.images[0]}
                        alt={property.title}
                        className="w-28 h-full object-cover min-h-24"
                        loading="lazy"
                      />
                    </Link>

                    {/* معلومات */}
                    <div className="flex-1 p-4 flex flex-col justify-between">
                      <div>
                        <Link to={`/properties/${property.id}`}>
                          <h3 className="font-bold text-navy-700 text-sm hover:text-blue-600 transition-colors line-clamp-1">
                            {property.title}
                          </h3>
                        </Link>
                        <div className="flex items-center gap-1 text-gray-400 text-xs mt-0.5">
                          <MapPin className="w-3 h-3 text-blue-400" />
                          <span className="line-clamp-1">{property.location}</span>
                        </div>
                      </div>
                      <div className="flex items-center justify-between mt-2">
                        <div>
                          <p className="text-gold-600 font-bold text-sm">{formatPrice(property.price)}</p>
                          <span className="text-xs text-gray-400">{translatePropertyType(property.type)}</span>
                        </div>
                        <button
                          onClick={() => setRemovingPropertyId(property.id)}
                          className="p-1.5 text-gray-300 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                          aria-label="إزالة"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* ===== قسم المهام ===== */}
          <div>
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-bold text-navy-700 text-xl flex items-center gap-2">
                <ClipboardList className="w-5 h-5 text-blue-500" />
                المهام ({plan.todos.length})
              </h2>
              <button
                onClick={() => setShowTodoModal(true)}
                className="flex items-center gap-1.5 bg-blue-600 text-white px-3 py-2 rounded-xl font-medium text-sm hover:bg-blue-700 transition-colors shadow-sm"
              >
                <Plus className="w-4 h-4" /> إضافة مهمة
              </button>
            </div>

            {/* فلتر المهام */}
            {plan.todos.length > 0 && (
              <div className="flex gap-1.5 mb-4">
                {(['all', 'pending', 'completed'] as const).map(f => (
                  <button
                    key={f}
                    onClick={() => setFilter(f)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                      filter === f
                        ? 'bg-navy-700 text-white'
                        : 'bg-gray-100 text-gray-500 hover:bg-gray-200'
                    }`}
                  >
                    {f === 'all' ? 'الكل' : f === 'pending' ? 'قيد الانتظار' : 'مكتملة'}
                  </button>
                ))}
              </div>
            )}

            {plan.todos.length === 0 ? (
              <div className="bg-white rounded-2xl shadow-card p-8 text-center">
                <CheckSquare className="w-10 h-10 text-gray-200 mx-auto mb-3" />
                <p className="text-gray-400 text-sm">لا توجد مهام بعد</p>
                <button
                  onClick={() => setShowTodoModal(true)}
                  className="mt-3 inline-flex items-center gap-1 text-blue-600 font-medium text-sm hover:underline"
                >
                  <Plus className="w-4 h-4" /> أضف أول مهمة
                </button>
              </div>
            ) : filteredTodos.length === 0 ? (
              <div className="bg-white rounded-2xl shadow-card p-6 text-center">
                <p className="text-gray-400 text-sm">لا توجد مهام في هذا التصنيف</p>
              </div>
            ) : (
              <div className="space-y-2">
                {filteredTodos.map(todo => (
                  <TodoItem
                    key={todo.id}
                    todo={todo}
                    onToggle={toggleTodo}
                    onDelete={deleteTodo}
                  />
                ))}
              </div>
            )}
          </div>
        </div>

        {/* زر الرجوع */}
        <div className="mt-8">
          <button
            onClick={() => navigate('/plans')}
            className="flex items-center gap-2 text-gray-500 hover:text-navy-700 font-medium text-sm transition-colors"
          >
            <ChevronLeft className="w-4 h-4" />
            العودة لجميع الخطط
          </button>
        </div>
      </div>

      {/* نافذة إضافة مهمة */}
      <Modal
        isOpen={showTodoModal}
        onClose={() => { setShowTodoModal(false); setTodoError(''); }}
        title="إضافة مهمة جديدة"
      >
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1.5">
              عنوان المهمة <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              value={todoTitle}
              onChange={e => { setTodoTitle(e.target.value); setTodoError(''); }}
              placeholder="مثال: معاينة العقار يوم الجمعة"
              className={`w-full px-4 py-2.5 rounded-xl border-2 text-sm outline-none transition-colors
                ${todoError ? 'border-red-400 bg-red-50' : 'border-gray-200 focus:border-blue-400'}`}
              onKeyDown={e => e.key === 'Enter' && handleAddTodo()}
              autoFocus
            />
            {todoError && <p className="text-red-500 text-xs mt-1">{todoError}</p>}
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1.5">
              التاريخ <span className="text-gray-400 font-normal">(اختياري)</span>
            </label>
            <input
              type="date"
              value={todoDueDate}
              onChange={e => setTodoDueDate(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl border-2 border-gray-200 focus:border-blue-400 text-sm outline-none transition-colors"
            />
          </div>

          <div className="flex gap-3 pt-1">
            <button
              onClick={() => { setShowTodoModal(false); setTodoError(''); }}
              className="flex-1 py-2.5 rounded-xl border-2 border-gray-200 text-gray-600 font-medium text-sm hover:bg-gray-50"
            >
              إلغاء
            </button>
            <button
              onClick={handleAddTodo}
              className="flex-1 py-2.5 rounded-xl bg-blue-600 text-white font-semibold text-sm hover:bg-blue-700"
            >
              إضافة المهمة
            </button>
          </div>
        </div>
      </Modal>

      {/* نافذة تأكيد إزالة العقار */}
      <Modal
        isOpen={!!removingPropertyId}
        onClose={() => setRemovingPropertyId(null)}
        title="إزالة العقار"
        maxWidth="sm"
      >
        <div className="space-y-5">
          <p className="text-gray-600 text-sm">
            هل تريد إزالة هذا العقار من الخطة؟ لن يتم حذف العقار من القائمة الرئيسية.
          </p>
          <div className="flex gap-3">
            <button
              onClick={() => setRemovingPropertyId(null)}
              className="flex-1 py-2.5 rounded-xl border-2 border-gray-200 text-gray-600 font-medium text-sm"
            >
              إلغاء
            </button>
            <button
              onClick={handleRemoveProperty}
              className="flex-1 py-2.5 rounded-xl bg-red-600 text-white font-semibold text-sm hover:bg-red-700"
            >
              إزالة
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
