import { useRecoilValue, useSetRecoilState } from "recoil";

import CreateTodo from "./CreateTodo";
import Todo from "./Todo";

import { categoriesState, categorizedSelector, selectedCategoryState } from "../state/todoList";
import CreateCategory from "./CreateCategory";

const TodoList = () => {
  const setSelectedCategory = useSetRecoilState(selectedCategoryState);
  const todos = useRecoilValue(categorizedSelector);
  const categories = useRecoilValue(categoriesState);

  const handleInput = (e: React.FormEvent<HTMLSelectElement>) => {
    setSelectedCategory(e.currentTarget.value as any);
  };

  return (
    <div>
      <h1>Todo</h1>
      <hr />
      <CreateCategory />
      <hr />
      <select onInput={handleInput}>
        {categories.map((cate) => (
          <option
            key={cate}
            value={cate}
          >
            {cate}
          </option>
        ))}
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
