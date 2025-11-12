import { useSetRecoilState } from "recoil";

import { todoListState } from "../state/todoList";

import { Categories, type TodoItem } from "../types";

const Todo = ({ id, text, category }: TodoItem) => {
  const setTodoList = useSetRecoilState(todoListState);

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    const {
      currentTarget: { name },
    } = e;
    setTodoList((todos) => {
      const findIndex = todos.findIndex((todo) => todo.id === id);
      const frontArr = todos.slice(0, findIndex);
      const backArr = todos.slice(findIndex + 1);
      const newTodo = {
        ...todos[findIndex],
        category: parseInt(name),
      };
      return [...frontArr, newTodo, ...backArr] as TodoItem[];
    });
  };

  return (
    <li>
      <span>{text}</span>
      {category !== Categories.BEFORE && (
        <button
          name={Categories.BEFORE + ""}
          onClick={handleClick}
        >
          BEFORE
        </button>
      )}
      {category !== Categories.DOING && (
        <button
          name={Categories.DOING + ""}
          onClick={handleClick}
        >
          DOING
        </button>
      )}
      {category !== Categories.DONE && (
        <button
          name={Categories.DONE + ""}
          onClick={handleClick}
        >
          DONE
        </button>
      )}
    </li>
  );
};

export default Todo;
