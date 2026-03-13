import { useState, type ChangeEvent, type FormEvent } from "react";
import type { TodoItemResponse } from "../../data/TodoItemResponse";
import type { TodoUpdateRequest } from "../../data/TodoUpdateRequest";

type TodoItemEditProps = {
  item: TodoItemResponse;
  onItemEdit: (updateItem: TodoUpdateRequest) => Promise<TodoItemResponse>;
};

function TodoItemEdit({ onItemEdit, item }: TodoItemEditProps) {
  const [editItem, setEditItem] = useState<TodoUpdateRequest>({
    id: item.todoId,
    title: item.title,
    description: item.description,
    completed: item.completed,
    dueDate: item.dueDate
  });

  const todaysDate = new Date().toISOString().split("T")[0];

  const handleChanges = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setEditItem({
      ...editItem,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    console.log("Submitting payload:", editItem);
    await onItemEdit(editItem);
  };

  return (
    <>
      <div>
        <p className="text-center mt-5 container muted">Edit Todo Item</p>

        <div>
          <form onSubmit={handleSubmit}>
            <label htmlFor="">Title</label>
            <input
              className="form-control"
              onChange={handleChanges}
              value={editItem.title}
              type="text"
              name="title"
              placeholder="Enter title"
            />

        <label htmlFor="">Description</label>
            <textarea
              className="form-control"
              onChange={handleChanges}
              name="description"
              value={editItem.description}
              placeholder="Enter description"
            />


<label htmlFor="">Due date</label>
            <input
              className="form-control"
              onChange={handleChanges}
              name="dueDate"
              type="date"
              value={editItem.dueDate}
              min={todaysDate}
            />

            <button type="submit" className="btn btn-primary">
              submit
            </button>
          </form>
        </div>
      </div>
    </>
  );
}

export default TodoItemEdit;