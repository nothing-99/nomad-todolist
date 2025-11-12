import { useForm } from "react-hook-form";
import { useRecoilValue, useSetRecoilState } from "recoil";

import { selectedCategoryState, todoListState } from "../state/todoList";
import type { Form } from "../types";

const CreateTodo = () => {
  const setTodos = useSetRecoilState(todoListState);
  const selectedCategory = useRecoilValue(selectedCategoryState);
  const { register, handleSubmit, setValue } = useForm<Form>();

  const onValid = (data: Form) => {
    const { todo } = data;

    setTodos((prev) => [...prev, { id: Date.now(), text: todo, category: selectedCategory }]);
    setValue("todo", "");
  };

  return (
    <form onSubmit={handleSubmit(onValid)}>
      <input
        {...register("todo", {
          required: {
            value: true,
            message: "Please write todo",
          },
        })}
        placeholder='Write todo'
      />
      <button>ADD</button>
    </form>
  );
};

export default CreateTodo;
