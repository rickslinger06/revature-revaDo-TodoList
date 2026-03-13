import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import type { RootState } from "../../app/store";
import type { TodoItemRequest } from "../../data/TodoItemRequest";
import type { TodoItemResponse } from "../../data/TodoItemResponse";
import { deleteSubtask } from "../../services/SubtaskService";
import { addItem, deleteItem, getAllTodoItems, getTodoItemsByUsername } from "../../services/TodoItemService";
import AddItem from "../TodoList/AddItem";
import TodoItem from "../TodoList/TodoItem";


function Dashboard(){

    
    const[todoItems, setTodoItems] = useState<TodoItemResponse[]>([]);
    const[showAddItem, setShowAddItem]= useState(false);
  const userDetails = useSelector((state: RootState) => state.user.userDetails);



    useEffect( () => {
        const fetchItems = async () => {
           
            try {
                let data: TodoItemResponse[];
                if(userDetails?.role === "ADMIN"){
                    data = await getAllTodoItems();
                }else{
                    data = await getTodoItemsByUsername();
                }
    
                setTodoItems(data);
            }
            catch (error) {
                console.error("Failed to fetch todo items", error);
            }
        }
        fetchItems();
    },[userDetails?.role])

 const handleDeleteSubtask = async (id: number) => {
  if (!window.confirm("Delete this subtask?")) return;

  try {
    await deleteSubtask(id);

    setTodoItems(prev =>
      prev.map(item => ({
        ...item,
        subTasks: item.subTasks.filter(sub => sub.subTaskId !== id)
      }))
    );
  } catch (error) {
    console.error("Failed to delete subtask", error);
  }
};

const handleDeleteItem = async (id:number) => {
    if (!window.confirm("Delete this item?")) return;
    
    try {
        await deleteItem(id);
        setTodoItems(prev => prev.filter(item => item.todoId !== id));
    }
    catch (error) {
        console.error("Failed to delete item", error);
    }
}

const handleAddTodoItem = async (
  item: TodoItemRequest
): Promise<TodoItemResponse> => {
  const newItem = await addItem(item);

  setTodoItems(prev => [...prev, newItem]);
    setShowAddItem(false);

  return newItem;
};


    return (
        <>

        <div style={{fontSize:"1rem",color:"blue", cursor:"pointer"}} className="m-5">
        <p onClick={() => setShowAddItem(true)}>+Add Item</p>
        </div>

        {
            showAddItem && 
            <AddItem onAddItem={handleAddTodoItem}></AddItem>
        }

    
           <TodoItem 
           items={todoItems} 
           onDeleteSubtask={handleDeleteSubtask}
           onDeleteItem={handleDeleteItem}
           
           />
        </>
    )
}

export default Dashboard;