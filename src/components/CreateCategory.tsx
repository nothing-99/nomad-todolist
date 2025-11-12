import { useForm } from "react-hook-form";
import { useSetRecoilState } from "recoil";
import { categoriesState } from "../state/todoList";

const CreateCategory = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
  } = useForm<{ category: string }>();
  const setCategories = useSetRecoilState(categoriesState);

  const onValid = (data: { category: string }) => {
    const { category: newCategory } = data;

    setCategories((prev) => {
      if (prev.includes(newCategory.toUpperCase())) return prev;
      return [...prev, newCategory.toUpperCase()];
    });

    setValue("category", "");
  };

  return (
    <form onSubmit={handleSubmit(onValid)}>
      <input
        {...register("category", {
          required: {
            value: true,
            message: "Required!!",
          },
          pattern: {
            value: /^[a-zA-Z-]+$/,
            message: "Only englisth & -",
          },
          minLength: {
            value: 3,
            message: "MinLength 3",
          },
        })}
        placeholder='Write New Category'
      />
      <span>{errors?.category?.message}</span>
      <button>ADD</button>
    </form>
  );
};

export default CreateCategory;
