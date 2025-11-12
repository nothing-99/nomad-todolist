import { atom, selector } from "recoil";

import { Categories, Category, TodoItem } from "../types";

const loadCategoryFromStorage = (): Category[] => {
  const saved = localStorage.getItem("nomad-category");
  return saved ? JSON.parse(saved) : [Categories.BEFORE, Categories.DOING, Categories.DONE];
};

const loadTodoListFromStorage = (): TodoItem[] => {
  const saved = localStorage.getItem("nomad-todolist");
  return saved ? JSON.parse(saved) : [];
};

export const categoriesState = atom<Category[]>({
  key: "categories",
  default: loadCategoryFromStorage(),
  effects: [
    ({ onSet }) => {
      // state가 변경될 때마다 localStorage에 자동 저장
      onSet((newValue) => {
        localStorage.setItem("nomad-category", JSON.stringify(newValue));
      });
    },
  ],
});

export const todoListState = atom<TodoItem[]>({
  key: "todoList",
  default: loadTodoListFromStorage(),
  effects: [
    ({ onSet }) => {
      // state가 변경될 때마다 localStorage에 자동 저장
      onSet((newValue) => {
        localStorage.setItem("nomad-todolist", JSON.stringify(newValue));
      });
    },
  ],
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

    const selectedTodos = todos.filter((todo) => todo.category === selectedCategory);

    return selectedTodos || [];
  },
});
