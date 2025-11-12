export interface TodoItem {
  id: number;
  text: string;
  category: Categories;
}

export interface Form {
  todo: string;
}

export enum Categories {
  "BEFORE",
  "DOING",
  "DONE",
}
