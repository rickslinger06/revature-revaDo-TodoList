/* eslint-disable @typescript-eslint/no-explicit-any */
import { useState } from "react"
import type { TodoItemRequest } from "../../data/TodoItemRequest"
import type { TodoItemResponse } from "../../data/TodoItemResponse"

type AddItemProps ={
        onAddItem: (newItem: TodoItemRequest) => Promise<TodoItemResponse>
    }

function AddItem({onAddItem}:AddItemProps){

    const[item, setNewItem] = useState<TodoItemRequest>({
        todoId:"",
        title: "",
        description:"",
        dueDate: ""
    });

    const todaysDate = new Date().toISOString().split("T")[0];

  const handleChanges = (e:any) =>{
    setNewItem({
        ...item,
        [e.target.name]:e.target.value
    });
  }

  const handleSubmit = async (e:any) =>{
    e.preventDefault();
    await onAddItem(item);

    

  }

    return(
        <>
        <h3 className="text-center mt-5 container">Add New Todo Item</h3>

<div style={{ maxWidth: "40%", margin: "0 auto" }}>
  <div >
        <form onSubmit={handleSubmit}>
            <label className="form-label">Title</label>
            <input

            className="form-control"
            type="text"
            name="title"
            value={item.title}
            onChange={handleChanges}
            placeholder="Enter title"
            />

            <label className="form-label">Description</label>
            <textarea
            className="form-control"
            name="description"
            value={item.description}
            onChange={handleChanges}
            placeholder="Enter description"
            />
            
            <label className="form-label">Due Date</label>
            <input
            className="form-control"
            type="date"
            name="dueDate"
            value={item.dueDate}
            onChange={handleChanges}
            min={todaysDate}
            />
            
            <button className="btn btn-primary mt-3" type="submit">Add Item</button>
            
            
        </form>
        </div>

   </div>

        </>
    )
}

export default AddItem