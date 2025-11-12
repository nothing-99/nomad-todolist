import { useRecoilValue, useSetRecoilState } from "recoil";

import CreateTodo from "./CreateTodo";
import Todo from "./Todo";

import { categorizedSelector, selectedCategoryState } from "../state/todoList";
import { Categories } from "../types";

const TodoList = () => {
  const setSelectedCategory = useSetRecoilState(selectedCategoryState);
  const todos = useRecoilValue(categorizedSelector);

  const handleInput = (e: React.FormEvent<HTMLSelectElement>) => {
    setSelectedCategory(parseInt(e.currentTarget.value) as any);
  };

  return (
    <div>
      <h1>Todo</h1>
      <hr />
      <select onInput={handleInput}>
        <option value={Categories.BEFORE}>BEFORE</option>
        <option value={Categories.DOING}>DOING</option>
        <option value={Categories.DONE}>DONE</option>
      </select>
      <CreateTodo />
      <ul>
        {todos.map((todo) => (
          <Todo
            key={todo.id}
            {...todo}
          />
        ))}
      </ul>
    </div>
  );
};

export default TodoList;
