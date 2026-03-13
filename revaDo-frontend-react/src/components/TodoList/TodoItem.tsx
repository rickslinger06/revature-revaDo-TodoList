/* eslint-disable @typescript-eslint/no-explicit-any */

import { useEffect, useState } from "react";
import type { SubtaskRequest } from "../../data/SubtaskRequest";
import type { SubTaskResponse } from "../../data/SubTaskRsponse";
import type { TodoItemResponse } from "../../data/TodoItemResponse";
import type { TodoUpdateRequest } from "../../data/TodoUpdateRequest";
import { addSubtaskByTodoId, completeSubTask, editSubTask } from "../../services/SubtaskService";
import { closeTodoItem, reOpenTodoItem, updateTodoItem } from "../../services/TodoItemService";
import AddSubtask from "../SubTask/AddSubtask";
import EditSubtask from "../SubTask/EditSubtask";
import TodoItemEdit from "../ToDoitemEditModal/TodoItemEdit";
import "./TodoItem.css";

type TodoItemProps = {
  items: TodoItemResponse[];
  onDeleteSubtask: (id: number) => void;
  onDeleteItem: (id: number) => void;
};

function TodoItem({ items, onDeleteSubtask, onDeleteItem }: TodoItemProps) {
  const [todoList, setTodoList] = useState<TodoItemResponse[]>(items);
  const [activeSubTaskTodoid, setActiveSubTaskTodoid] = useState<number | null>(null);
  const [activeTodoItemId, setActiveTodoItemid] = useState<number | null>(null);
  const [activeEditSub, setActiveEditSub] = useState<number | null>(null);


  useEffect(() => {
    setTodoList(items);
  }, [items]);

  function formatDate(date: string) {
  return new Date(date).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

  const todoItems = todoList.filter((item) => !item.completed && !item.closed);
  const completedItems = todoList.filter((item) => item.completed && !item.closed);
  const closedItems = todoList.filter((item) => item.closed);

  const handleAddSubtask = async (
    todoId: number,
    form: SubtaskRequest
  ): Promise<SubTaskResponse> => {
    const newSubtask = await addSubtaskByTodoId(todoId, form);

    setTodoList((prev) =>
      prev.map((item) =>
        item.todoId === todoId
          ? {
              ...item,
              subTasks: [...item.subTasks, newSubtask],
            }
          : item
      )
    );

    setActiveSubTaskTodoid(null);

    return newSubtask;
  };

  const handleEditItem = async (
    item : TodoUpdateRequest,
  ): Promise<TodoItemResponse> => {
      const res = await updateTodoItem(item);
      setTodoList(prev => prev.map(i => i.todoId === res.todoId ? res : i));

      setActiveTodoItemid(null);
      return res;

  }

  const handleEditSubtask = async (
    subId:number, 
    subTask: SubtaskRequest
  ):Promise<SubTaskResponse> => {

    const res = await editSubTask(subId,subTask);
    setTodoList(prev => prev.map(item => ({
      ...item,
      subTasks: item.subTasks.map(sub => sub.subTaskId === subId ? res : sub)
    })))
    setActiveEditSub(null);
    
    return res;

  }

      const handleCompleteSubTask = async (subId:number):Promise<SubTaskResponse> =>{
      const res = await completeSubTask(subId);
      setTodoList(prev => prev.map(item => ({
        ...item,
        subTasks: item.subTasks.map(sub => sub.subTaskId === subId ? res : sub)
      }))) 
      return res;
    }

    const handleCloseTodoItem = async (todoId:number) => {
        const res = await closeTodoItem(todoId);
        setTodoList(prev => prev.map(item => item.todoId === todoId ? res : item));
    }

const handleCompleteTodoItem = async (
  item: TodoItemResponse
): Promise<TodoItemResponse> => {

  const updatedItem: TodoUpdateRequest = {
    id: item.todoId,
    title: item.title,
    description: item.description,
    completed: true,
    dueDate: item.dueDate
  };

  const res = await updateTodoItem(updatedItem);

  setTodoList(prev =>
    prev.map(i => i.todoId === res.todoId ? res : i)
  );

  return res;
};

const handleReopenTodoitem = async (todoId:number): Promise<TodoItemResponse> => {
  const res = await reOpenTodoItem(todoId);
  setTodoList(prev => prev.map(item => item.todoId === todoId ? res : item));
  return res;

}

  const renderCard = (item: TodoItemResponse) => (
    <>
    <div key={item.todoId} className="card shadow-sm border-0 mb-3 todo-card">
      <div className="card-body">
        <p className="mb-1">
          <span className="text-muted">Created by:</span>
          <span className="fw-semibold ms-1"></span>
        </p>

        <h5 className="mb-0">
          <i className="bi bi-list-task me-2 text-primary"></i>
          {item.title}
        </h5>

        {item.completed && (
          <div className="text-end text-muted small">Completed</div>
        )}

        {item.closed && (
          <div className="text-end text-muted small">Closed</div>
        )}

        {!item.completed && !item.closed && (
          <span className="badge bg-warning text-dark">To Do</span>
        )}

        {item.completed && !item.closed && (
          <span className="badge bg-success">Completed</span>
        )}

        {item.closed && (
          <span className="badge bg-secondary">Closed</span>
        )}

        <p className="text-muted small mt-2">{item.description}</p>

        <div className="small text-muted mb-2">
          <i className="bi bi-calendar-event me-1"></i>
          Due: {formatDate(item.dueDate)}
        </div>

        <hr />

        <div id="todo-subTask">
          <p
            onClick={() =>
              setActiveSubTaskTodoid(
                activeSubTaskTodoid === item.todoId ? null : item.todoId
              )
            }
            className="add-item text-primary"
            style={{ cursor: "pointer" }}
          >
            + Add subtask
          </p>

          {activeSubTaskTodoid === item.todoId && (
            <AddSubtask
              onAddSubtask={handleAddSubtask}
              todoId={item.todoId}
            />
          )}

          <div className="fw-semibold small text-uppercase text-muted mb-2">
            Subtasks
          </div>

    

          {item.subTasks.map((sub, subIndex) => (
            <>
            <div>
                   {
                activeEditSub === sub.subTaskId &&
                <EditSubtask subId={sub.subTaskId} currentSub={sub} onEditSubtask={handleEditSubtask}/>
              }
            </div>
            <div
              key={sub.subTaskId ?? subIndex}
              className="d-flex align-items-center justify-content-between py-1"
            >
              <div className="d-flex align-items-center gap-2 subMark">

                {
                  !item.closed &&
                  <>

                   <i
                  data-text="delete"
                  onClick={() => onDeleteSubtask(sub.subTaskId)}
                  className="bi bi-trash sub-icon status-icon delete-icon"
                ></i>

                <i
                  data-text="edit"
                  className="bi bi-pen sub-icon status-icon edit-icon"
                  onClick={() => setActiveEditSub(activeEditSub === sub.subTaskId ? null : sub.subTaskId)}
                ></i>

                <i onClick={() => handleCompleteSubTask(sub.subTaskId)}
                  data-text="complete"
                  className={`sub-icon status-icon ${
                    sub.completed
                      ? "bi-check-circle-fill text-success"
                      : "bi-circle text-secondary complete-icon"
                  }`}
                >

                </i>
                  </>
                }
               

                <span
                  className={
                    sub.completed
                      ? "text-decoration-line-through text-muted"
                      : ""
                  }
                >
                  {sub.description}
                </span>
              </div>

              <small className="text-muted">{formatDate(sub.updatedAt)}</small>
         
            </div>
            </>
            
          ))}

    

          {item.subTasks.length === 0 && (
            <div className="text-muted small">No subtasks yet</div>
          )}
          
        </div>

      

        <div className="d-flex justify-content-between align-items-center mt-3">

          {
            (!item.closed ) && 
               <div className="d-flex">
            <div className="trash-btn mr-5" data-text="delete todo item">
              <i
                className="bi bi-trash"
                onClick={() => onDeleteItem(item.todoId)}
              ></i>
            </div>

            <div>
           
            </div>

            <div className="editBtn mr-5" data-text="edit todo item">
              <i onClick={() => setActiveTodoItemid(activeTodoItemId === item.todoId ? null : item.todoId)} className="bi bi-pencil"></i>
            </div>
          </div>

          }
       
           

          {!item.completed && !item.closed && (
            <button onClick={() => handleCompleteTodoItem(item)} className="btn btn-sm btn-outline-success">
              Complete
            </button>
          )}

           {item.completed && !item.closed && (
            <button onClick={() => handleCloseTodoItem(item.todoId)} className="btn btn-sm btn-outline-warning">
              Close
            </button>
          )}

           {item.closed && (
            <button onClick={() => handleReopenTodoitem(item.todoId)} className="btn btn-sm btn-outline-secondary">
              Reopen
            </button>
          )}
        </div>
          {
                activeTodoItemId === item.todoId &&
                      <TodoItemEdit item={item} onItemEdit={handleEditItem}/>
              }
      </div>
      
    </div>
    </>
  );

  return (
    <div className="container py-1">
      <h2 className="mb-4 fw-bold text-center mt-3">Task Dashboard</h2>

      <div className="row g-4 mt-5">
        <div className="col-md-4">
          <h4 className="fw-bold mb-3 text-primary text-center">To Do</h4>
          {todoItems.length > 0 ? (
            todoItems.map(renderCard)
          ) : (
            <div className="text-muted text-center">No todo items</div>
          )}
        </div>

        <div className="col-md-4">
          <h4 className="fw-bold mb-3 text-success text-center">Completed</h4>
          {completedItems.length > 0 ? (
            completedItems.map(renderCard)
          ) : (
            <div className="text-muted text-center">No completed items</div>
          )}
        </div>

        <div className="col-md-4">
          <h4 className="fw-bold mb-3 text-secondary text-center">Closed</h4>
          {closedItems.length > 0 ? (
            closedItems.map(renderCard)
          ) : (
            <div className="text-muted text-center">No closed items</div>
          )}
        </div>
      </div>
    </div>
  );
}

export default TodoItem;