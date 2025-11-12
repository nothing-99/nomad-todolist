import { useRecoilValue, useSetRecoilState } from "recoil";

import { categoriesState, todoListState } from "../state/todoList";

import { type TodoItem } from "../types";

const Todo = ({ id, text, category }: TodoItem) => {
  const setTodoList = useSetRecoilState(todoListState);
  const categories = useRecoilValue(categoriesState);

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
        category: name,
      };

      localStorage.setItem("nomad-todolist", JSON.stringify([...frontArr, newTodo, ...backArr]));
      return [...frontArr, newTodo, ...backArr] as TodoItem[];
    });
  };

  return (
    <li>
      <span>{text}</span>
      {categories.map((cate) => {
        if (cate !== category) {
          return (
            <button
              name={cate}
              onClick={handleClick}
            >
              {cate}
            </button>
          );
        }
        return null;
      })}
    </li>
  );
};

export default Todo;
