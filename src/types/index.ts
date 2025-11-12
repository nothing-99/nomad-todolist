export interface TodoItem {
  id: number;
  text: string;
  category: Category;
}

export interface Form {
  todo: string;
}

export type Category = Categories | string;
export enum Categories {
  BEFORE = "BEFORE",
  DOING = "DOING",
  DONE = "DONE",
}
