/** @jsx createElement */
import { createElement, useState } from "./jsx-runtime";

interface Todo {
  id: number;
  text: string;
  completed: boolean;
  createdAt: number;
}

interface TodoItemProps {
  key?: any;
  todo: Todo;
  onToggle: (id: number) => void;
  onDelete: (id: number) => void;
}

const TodoItem = ({ todo, onToggle, onDelete }: TodoItemProps) => (
  <div className={"item" + (todo.completed ? " completed" : "")}>
    <input
      type="checkbox"
      checked={todo.completed}
      onChange={() => onToggle(todo.id)}
    />
    <span className="text">{todo.text}</span>
    <button onClick={() => onDelete(todo.id)}>Delete</button>
  </div>
);

interface TodoListProps {
  todos: Todo[];
  onToggle: (id: number) => void;
  onDelete: (id: number) => void;
}

const TodoList = ({ todos, onToggle, onDelete }: TodoListProps) => (
  <div>
    {todos.map((t) => (
      <TodoItem key={t.id} todo={t} onToggle={onToggle} onDelete={onDelete} />
    ))}
  </div>
);

interface AddTodoFormProps {
  onAdd: (text: string) => void;
}

const AddTodoForm = ({ onAdd }: AddTodoFormProps) => {
  const [getText, setText] = useState("");

  const submit = (e: any) => {
    e.preventDefault();
    const text = getText().trim();
    if (!text) return;
    onAdd(text);
    setText("");
  };

  return (
    <form onSubmit={submit}>
      <input
        type="text"
        placeholder="Add a todo..."
        value={getText()}
        onInput={(e: any) => setText(e.target.value)}
      />
      <button type="submit">Add</button>
    </form>
  );
};

export const TodoApp = () => {
  const [getTodos, setTodos] = useState<Todo[]>([]);

  const addTodo = (text: string) => {
    const now = Date.now();
    const newTodo: Todo = { id: now, text, completed: false, createdAt: now };
    setTodos([newTodo, ...getTodos()]);
  };

  const toggleTodo = (id: number) =>
    setTodos(
      getTodos().map((t) =>
        t.id === id ? { ...t, completed: !t.completed } : t
      )
    );

  const deleteTodo = (id: number) =>
    setTodos(getTodos().filter((t) => t.id !== id));

  const total = getTodos().length;
  const completed = getTodos().filter((t) => t.completed).length;

  return (
    <section className="todo">
      <header>Todo List</header>
      <AddTodoForm onAdd={addTodo} />
      <TodoList
        todos={getTodos()}
        onToggle={toggleTodo}
        onDelete={deleteTodo}
      />
      <div className="muted">
        Total: {total} | Completed: {completed}
      </div>
    </section>
  );
};
