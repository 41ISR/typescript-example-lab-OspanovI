import { Todo } from '../App';
import { ChangeEvent } from 'react';

interface TodoItemProps {
  todo: Todo;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
}

function TodoItem({ todo, onToggle, onDelete }: TodoItemProps) {
  const handleToggle = (e: ChangeEvent<HTMLInputElement>) => {
    onToggle(todo.id);
  };

  return (
    <li className="todo-item">
      <input
        type="checkbox"
        className="todo-checkbox"
        checked={todo.completed}
        onChange={handleToggle}
      />
      <span className={`todo-text ${todo.completed ? 'completed' : ''}`}>
        {todo.text}
      </span>
      <button className="btn btn-delete" onClick={() => onDelete(todo.id)}>
        Удалить
      </button>
    </li>
  );
}

export default TodoItem;
