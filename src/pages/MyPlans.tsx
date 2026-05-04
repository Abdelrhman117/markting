import { useState } from 'react';
import { Plus, BookOpen, Sparkles } from 'lucide-react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { Plan } from '../types';
import PlanCard from '../components/PlanCard';
import Modal from '../components/Modal';

export default function MyPlans() {
  const [plans, setPlans] = useLocalStorage<Plan[]>('re_plans', []);

  // نافذة إنشاء خطة جديدة
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [newName, setNewName]           = useState('');
  const [newDesc, setNewDesc]           = useState('');
  const [nameError, setNameError]       = useState('');

  // نافذة تأكيد الحذف
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const handleCreate = () => {
    if (!newName.trim()) {
      setNameError('الرجاء إدخال اسم الخطة');
      return;
    }
    const plan: Plan = {
      id:          `plan-${Date.now()}`,
      name:        newName.trim(),
      description: newDesc.trim(),
      propertyIds: [],
      todos:       [],
      createdAt:   new Date().toISOString(),
    };
    setPlans(prev => [plan, ...prev]);
    setNewName('');
    setNewDesc('');
    setNameError('');
    setShowCreateModal(false);
  };

  const handleDelete = () => {
    if (!deletingId) return;
    setPlans(prev => prev.filter(p => p.id !== deletingId));
    setDeletingId(null);
  };

  const totalProperties = plans.reduce((acc, p) => acc + p.propertyIds.length, 0);
  const totalTodos      = plans.reduce((acc, p) => acc + p.todos.length, 0);
  const completedTodos  = plans.reduce((acc, p) => acc + p.todos.filter(t => t.completed).length, 0);

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* رأس الصفحة */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-extrabold text-navy-700">خططي العقارية</h1>
            <p className="text-gray-500 mt-1">{plans.length} خطة نشطة</p>
          </div>
          <button
            onClick={() => setShowCreateModal(true)}
            className="flex items-center gap-2 bg-gradient-to-r from-blue-600 to-navy-700 text-white px-5 py-2.5 rounded-xl font-semibold text-sm hover:from-blue-700 hover:to-navy-800 transition-all shadow-md hover:shadow-lg"
          >
            <Plus className="w-4 h-4" />
            خطة جديدة
          </button>
        </div>

        {/* ملخص الإحصائيات */}
        {plans.length > 0 && (
          <div className="grid grid-cols-3 gap-4 mb-8">
            <div className="bg-white rounded-2xl shadow-card p-5 text-center">
              <p className="text-3xl font-extrabold text-blue-600">{totalProperties}</p>
              <p className="text-gray-500 text-sm mt-1">عقار محفوظ</p>
            </div>
            <div className="bg-white rounded-2xl shadow-card p-5 text-center">
              <p className="text-3xl font-extrabold text-amber-600">{totalTodos}</p>
              <p className="text-gray-500 text-sm mt-1">مهمة كلية</p>
            </div>
            <div className="bg-white rounded-2xl shadow-card p-5 text-center">
              <p className="text-3xl font-extrabold text-green-600">{completedTodos}</p>
              <p className="text-gray-500 text-sm mt-1">مهمة مكتملة</p>
            </div>
          </div>
        )}

        {/* قائمة الخطط */}
        {plans.length === 0 ? (
          <div className="text-center py-24 bg-white rounded-2xl shadow-card">
            <div className="w-20 h-20 bg-blue-50 rounded-full flex items-center justify-center mx-auto mb-5">
              <BookOpen className="w-10 h-10 text-blue-300" />
            </div>
            <h3 className="text-navy-700 font-bold text-xl mb-2">لا توجد خطط بعد</h3>
            <p className="text-gray-400 text-sm mb-6 max-w-sm mx-auto">
              أنشئ خطتك الأولى لتبدأ في حفظ العقارات وتتبع مهامك نحو قرار الشراء المثالي.
            </p>
            <button
              onClick={() => setShowCreateModal(true)}
              className="inline-flex items-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-xl font-semibold hover:bg-blue-700 transition-colors shadow-md"
            >
              <Sparkles className="w-4 h-4" />
              أنشئ خطتك الأولى
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {plans.map(plan => (
              <PlanCard
                key={plan.id}
                plan={plan}
                onDelete={id => setDeletingId(id)}
              />
            ))}
          </div>
        )}
      </div>

      {/* نافذة إنشاء خطة */}
      <Modal
        isOpen={showCreateModal}
        onClose={() => { setShowCreateModal(false); setNameError(''); }}
        title="إنشاء خطة جديدة"
      >
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1.5">
              اسم الخطة <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              value={newName}
              onChange={e => { setNewName(e.target.value); setNameError(''); }}
              placeholder="مثال: شراء شقة للسكن، جولة المعاينات..."
              className={`w-full px-4 py-2.5 rounded-xl border-2 text-sm outline-none transition-colors
                ${nameError ? 'border-red-400 bg-red-50' : 'border-gray-200 focus:border-blue-400'}`}
              onKeyDown={e => e.key === 'Enter' && handleCreate()}
              autoFocus
            />
            {nameError && <p className="text-red-500 text-xs mt-1">{nameError}</p>}
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1.5">
              وصف الخطة <span className="text-gray-400 font-normal">(اختياري)</span>
            </label>
            <textarea
              value={newDesc}
              onChange={e => setNewDesc(e.target.value)}
              placeholder="اكتب ملاحظات أو هدف الخطة..."
              rows={3}
              className="w-full px-4 py-2.5 rounded-xl border-2 border-gray-200 focus:border-blue-400 text-sm outline-none transition-colors resize-none"
            />
          </div>

          <div className="flex gap-3 pt-1">
            <button
              onClick={() => { setShowCreateModal(false); setNameError(''); }}
              className="flex-1 py-2.5 rounded-xl border-2 border-gray-200 text-gray-600 font-medium text-sm hover:bg-gray-50 transition-colors"
            >
              إلغاء
            </button>
            <button
              onClick={handleCreate}
              className="flex-1 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-navy-700 text-white font-semibold text-sm hover:from-blue-700 hover:to-navy-800 transition-all shadow-md"
            >
              إنشاء الخطة
            </button>
          </div>
        </div>
      </Modal>

      {/* نافذة تأكيد الحذف */}
      <Modal
        isOpen={!!deletingId}
        onClose={() => setDeletingId(null)}
        title="حذف الخطة"
        maxWidth="sm"
      >
        <div className="space-y-5">
          <p className="text-gray-600 text-sm">
            هل أنت متأكد من حذف هذه الخطة؟ سيتم حذف جميع العقارات والمهام المرتبطة بها.
          </p>
          <div className="flex gap-3">
            <button
              onClick={() => setDeletingId(null)}
              className="flex-1 py-2.5 rounded-xl border-2 border-gray-200 text-gray-600 font-medium text-sm hover:bg-gray-50"
            >
              إلغاء
            </button>
            <button
              onClick={handleDelete}
              className="flex-1 py-2.5 rounded-xl bg-red-600 text-white font-semibold text-sm hover:bg-red-700"
            >
              حذف
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
