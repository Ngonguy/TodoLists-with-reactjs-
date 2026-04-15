import { Trash } from "lucide-react";

type Priority = "Urgente" | "Moyenne" | "Basse";

type Todo = {
  id: number;
  text: string;
  priority: Priority;
};

type TodoItemProps = {
  todo: Todo;
  onDelete: (id: number) => void;
  isSelected: boolean;
  onToggleSelect: (id: number) => void;
};
const TodoItem = ({ todo, onDelete, isSelected, onToggleSelect }: TodoItemProps) => {
  return (
    <li className="p-3">
      <div className="flex justify-between items-center">
        <div className="flex items-center gap-2">
          <input
            type="checkbox"
            className="checkbox checkbox-primary checkbox-sm"
            checked={isSelected}
            onChange={() => onToggleSelect(todo.id)}
          />
          <span className="text-md font-bold">{todo.text}</span>
          <span
            className={`badge badge-sm badge-soft ${todo.priority === "Urgente" ? 
                "badge-error" : todo.priority === "Moyenne" ? 
                "badge-warning" : "badge-success"}`}
          >
            {todo.priority}
          </span>
        </div>
        <button className="btn btn-error btn-soft btn-sm" onClick={() => onDelete(todo.id)}>
          <Trash className="w-4 h-4" />    
        </button>
      </div>
    </li>
  );
};

export default TodoItem;
