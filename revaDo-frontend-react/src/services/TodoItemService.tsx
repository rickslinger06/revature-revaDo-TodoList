import apiClient from "../api/client";
import type { TodoItemRequest } from "../data/TodoItemRequest";
import type { TodoItemResponse } from "../data/TodoItemResponse";
import type { TodoUpdateRequest } from "../data/TodoUpdateRequest";

export const getAllTodoItems = async () : Promise<TodoItemResponse[]> => {
    const res = await apiClient.get<TodoItemResponse[]>("/admin/items/all");
    return res.data;

}

export const getTodoItemsByUsername = async () : Promise<TodoItemResponse[]> => {
    const res = await apiClient.get<TodoItemResponse[]>("/user/items");
    return res.data;

}

export const addItem = async (item: TodoItemRequest): Promise<TodoItemResponse> => {
    const res = await apiClient.post<TodoItemResponse>("/user/add-item", item);

    return res.data;
}

export const deleteItem = async (todoId:number): Promise<number> => {
    const res = await apiClient.delete(`/user/item/delete/${todoId}`);
    return res.data;
}

export const updateTodoItem = async(todoUpdate: TodoUpdateRequest):Promise<TodoItemResponse> =>{
    const res = await apiClient.put(`/user/item/update`,todoUpdate);
    return res.data;
}

export const closeTodoItem = async(todoId:number): Promise<TodoItemResponse> => {
    const res = await apiClient.patch(`/user/item/${todoId}/close`);
    return res.data;
}

export const reOpenTodoItem = async(todoId:number): Promise<TodoItemResponse> => {
    const res = await apiClient.patch(`/user/item/${todoId}/reopen`);
    return res.data;
}

