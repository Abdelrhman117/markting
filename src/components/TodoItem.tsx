import { Check, Trash2, Calendar } from 'lucide-react';
import { Todo } from '../types';

interface TodoItemProps {
  todo: Todo;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
}

export default function TodoItem({ todo, onToggle, onDelete }: TodoItemProps) {
  const isOverdue =
    !todo.completed &&
    todo.dueDate &&
    new Date(todo.dueDate) < new Date(new Date().toDateString());

  return (
    <div
      className={`group flex items-center gap-3 p-4 rounded-xl border-2 transition-all duration-200
        ${todo.completed
          ? 'bg-green-50 border-green-200'
          : isOverdue
            ? 'bg-red-50 border-red-200'
            : 'bg-white border-gray-100 hover:border-blue-200 hover:shadow-sm'
        }`}
    >
      {/* زر التحديد كمكتمل */}
      <button
        onClick={() => onToggle(todo.id)}
        className={`w-6 h-6 rounded-full border-2 flex-shrink-0 flex items-center justify-center transition-all duration-200
          ${todo.completed
            ? 'bg-green-500 border-green-500'
            : 'border-gray-300 hover:border-blue-500'
          }`}
        aria-label={todo.completed ? 'إلغاء الإكمال' : 'وضع علامة مكتمل'}
      >
        {todo.completed && <Check className="w-3.5 h-3.5 text-white" strokeWidth={3} />}
      </button>

      {/* نص المهمة */}
      <div className="flex-1 min-w-0">
        <p
          className={`text-sm font-medium transition-all duration-200
            ${todo.completed ? 'line-through text-gray-400' : 'text-gray-800'}`}
        >
          {todo.title}
        </p>

        {/* التاريخ */}
        {todo.dueDate && (
          <div
            className={`flex items-center gap-1 mt-1 text-xs font-medium
              ${todo.completed
                ? 'text-gray-400'
                : isOverdue
                  ? 'text-red-500'
                  : 'text-blue-500'
              }`}
          >
            <Calendar className="w-3 h-3" />
            <span>
              {new Date(todo.dueDate).toLocaleDateString('ar-SA', {
                weekday: 'short',
                year: 'numeric',
                month: 'short',
                day: 'numeric',
              })}
              {isOverdue && ' (متأخرة)'}
            </span>
          </div>
        )}
      </div>

      {/* زر الحذف */}
      <button
        onClick={() => onDelete(todo.id)}
        className="opacity-0 group-hover:opacity-100 p-1.5 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all duration-200 flex-shrink-0"
        aria-label="حذف المهمة"
      >
        <Trash2 className="w-4 h-4" />
      </button>
    </div>
  );
}
