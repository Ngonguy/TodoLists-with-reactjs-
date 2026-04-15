import { useEffect, useState } from "react";
import TodoItem from "./TodoItem";
import { Construction } from "lucide-react";

type Priority = "Urgente" | "Moyenne" | "Basse";

type Todo = {
  id: number;
  text: string;
  priority: Priority;
};

function App() {
  const [input, setInput] = useState<string>("");
  const [priority, setPriority] = useState<Priority>("Moyenne");
  const savedTodos = localStorage.getItem("todos");
  const initialTodos: Todo[] = savedTodos ? JSON.parse(savedTodos) : [];
  const [todos, setTodos] = useState<Todo[]>(initialTodos);
  const [filter, setFilter] = useState<Priority | "All">("All");

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  function addTodo() {
    if (input.trim() === "") return;
    const newTodo: Todo = {
      id: Date.now(),
      text: input.trim(),
      priority: priority,
    };
    const newTabTodos = [...todos, newTodo];
    setTodos(newTabTodos);
    setInput("");
    setPriority("Moyenne");
    console.log(newTabTodos);
  }

  let filteredTodos: Todo[] = [];
  if (filter === "All") {
    filteredTodos = todos;
  } else {
    filteredTodos = todos.filter((todo) => todo.priority === filter);
  }

  const urgenteCount = todos.filter(
    (todo) => todo.priority === "Urgente",
  ).length;
  const moyenneCount = todos.filter(
    (todo) => todo.priority === "Moyenne",
  ).length;
  const basseCount = todos.filter((todo) => todo.priority === "Basse").length;
  const totalCount = todos.length;

  function deleteTodo(id: number) {
    const newTabTodos = todos.filter((todo) => todo.id !== id);
    setTodos(newTabTodos);
  }

  const [selectedTodos, setSelectedTodos] = useState<Set<number>>(new Set());

  function toggleSelect(id: number) {
    const newSelectedTodos = new Set(selectedTodos);
    if (newSelectedTodos.has(id)) {
      newSelectedTodos.delete(id);
    } else {
      newSelectedTodos.add(id);
    }
    setSelectedTodos(newSelectedTodos);
  }

  function finishSelected() {
    const newTabTodos = todos.filter((todo) => !selectedTodos.has(todo.id));
    setTodos(newTabTodos);
    setSelectedTodos(new Set());
  }

  return (
    <div className="flex justify-center">
      <div className="w-2/3 flex flex-col gap-4 bg-base-300 p-5 rounded-2xl my-15">
        <div className="flex gap-4">
          <input
            type="text"
            placeholder="Ajouter une tâche..."
            className="input w-full"
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />
          <select
            className="select w-full"
            value={priority}
            onChange={(e) => setPriority(e.target.value as Priority)}
          >
            <option value="Urgente">Urgente</option>
            <option value="Moyenne">Moyenne</option>
            <option value="Basse">Basse</option>
          </select>
          <button className="btn btn-primary" onClick={addTodo}>
            Ajouter
          </button>
        </div>
        <div className="space-y-2 flex-1 h-fit">
          <div className="flex justify-between items-center">
            <div className="flex flex-wrap gap-4">
              <button
                className={`btn btn-soft ${filter === "All" ? "btn-primary" : ""}`}
                onClick={() => setFilter("All")}
              >
                Toutes ({totalCount})
              </button>
              <button
                className={`btn btn-soft ${filter === "Urgente" ? "btn-primary" : ""}`}
                onClick={() => setFilter("Urgente")}
              >
                Urgente ({urgenteCount})
              </button>
              <button
                className={`btn btn-soft ${filter === "Moyenne" ? "btn-primary" : ""}`}
                onClick={() => setFilter("Moyenne")}
              >
                Moyenne ({moyenneCount})
              </button>
              <button
                className={`btn btn-soft ${filter === "Basse" ? "btn-primary" : ""}`}
                onClick={() => setFilter("Basse")}
              >
                Basse ({basseCount})
              </button>
            </div>
            <button
              className="btn btn-primary"
              disabled={selectedTodos.size === 0}
              onClick={finishSelected}
            >

              Valider la selection ({selectedTodos.size})
            </button>
          </div>
          {filteredTodos.length > 0 ? (
            <ul className="divide-y divide-primary/30">
              {filteredTodos.map((todo) => (
                <li>
                  <TodoItem
                    isSelected={selectedTodos.has(todo.id)}
                    key={todo.id}
                    todo={todo}
                    onDelete={deleteTodo}
                    onToggleSelect={toggleSelect}
                  />
                </li>
              ))}
            </ul>
          ) : (
            <div className="flex justify-center flex-col items-center p-5">
              <Construction
                strokeWidth={1}
                className="w-40 h-40 text-primary"
              />
              <span className="text-sm">Aucune tâche à afficher</span>
            </div>
          )}
          <div></div>
        </div>
      </div>
    </div>
  );
}

export default App;
