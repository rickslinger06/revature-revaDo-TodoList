import apiClient from "../api/client";
import type { SubtaskRequest } from "../data/SubtaskRequest";
import type { SubTaskResponse } from "../data/SubTaskRsponse";

export const addSubtaskByTodoId = async (todoId:number, subtask: SubtaskRequest ): Promise<SubTaskResponse> => {
    const res = await apiClient.post(`/user/task/add/${todoId}`,subtask);
    return res.data;
}

export const getSubTaskByTodoId = async (todoId: number): Promise<SubTaskResponse[]> => {
  const res = await apiClient.get(`/user/task/${todoId}/items`);
  return res.data;
};

export const completeSubTask = async (
  subTaskId: number
): Promise<SubTaskResponse> => {
  const res = await apiClient.put(`/user/task/update/${subTaskId}`);
  return res.data;
};

export const editSubTask = async (
  subTaskId: number,
  subTaskReq: SubtaskRequest
): Promise<SubTaskResponse> => {
  const res = await apiClient.patch(`/user/task/edit/${subTaskId}`, subTaskReq);
  return res.data;
};

export const deleteSubtask = async (subtaskId: number): Promise<string> => {
  const res = await apiClient.delete(`/user/task/delete/${subtaskId}`);
  return res.data;
};