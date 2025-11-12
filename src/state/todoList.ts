import { atom, selector } from "recoil";

import { Categories, TodoItem } from "../types";

const todoListdefaultValue: TodoItem[] = [
  {
    id: 1,
    text: "Buy bitcoin",
    category: Categories.BEFORE,
  },
  {
    id: 2,
    text: "Study react",
    category: Categories.BEFORE,
  },
  {
    id: 3,
    text: "Read operating system",
    category: Categories.BEFORE,
  },
  {
    id: 4,
    text: "Clean the room",
    category: Categories.BEFORE,
  },
];

export const todoListState = atom<TodoItem[]>({
  key: "todoList",
  default: todoListdefaultValue,
});

export const selectedCategoryState = atom<Categories>({
  key: "selected",
  default: Categories.BEFORE,
});

export const categorizedSelector = selector({
  key: "categorized",
  get: ({ get }) => {
    const todos = get(todoListState);
    const selectedCategory = get(selectedCategoryState);

    const beforeTodos = todos.filter((todo) => todo.category === Categories.BEFORE);
    const doingTodos = todos.filter((todo) => todo.category === Categories.DOING);
    const doneTodos = todos.filter((todo) => todo.category === Categories.DONE);

    console.log(beforeTodos);
    console.log(doingTodos);
    console.log(doneTodos);

    let selectedTodos = selectedCategory === Categories.BEFORE ? beforeTodos : selectedCategory === Categories.DOING ? doingTodos : selectedCategory === Categories.DONE ? doneTodos : [];

    return selectedTodos;
  },
});
