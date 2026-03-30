import {useMutation, useQuery, useQueryClient} from '@tanstack/react-query';
import axiosInstance from '../axiosInstance';
import type {Todo} from '../../types/todo';

const TODOS_KEY = ['todos'] as const;

export function useTodos() {
  return useQuery({
    queryKey: TODOS_KEY,
    queryFn: async () => {
      const res = await axiosInstance.get<{todos: Todo[]}>('/api/todo/list');
      return res.data.todos;
    },
  });
}

export function useTodo(id: string | undefined) {
  return useQuery({
    queryKey: ['todo', id],
    queryFn: async () => {
      const res = await axiosInstance.get(`/api/todo/${id}`);
      return res.data.todo ?? res.data;
    },
    enabled: !!id,
  });
}

export function useToggleTodo() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({id, completed}: {id: string; completed: boolean}) => {
      const endpoint = completed ? `/api/todo/${id}/incomplete` : `/api/todo/${id}/complete`;
      await axiosInstance.post(endpoint);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({queryKey: TODOS_KEY});
    },
  });
}

export function useDeleteTodo() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (id: string) => {
      await axiosInstance.delete(`/api/todo/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({queryKey: TODOS_KEY});
    },
  });
}

export function useCreateTodo() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: {title: string; description?: string}) => {
      await axiosInstance.post('/api/todo', data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({queryKey: TODOS_KEY});
    },
  });
}

export function useUpdateTodo() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({id, ...data}: {id: string; title: string; description?: string}) => {
      await axiosInstance.put(`/api/todo/${id}`, data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({queryKey: TODOS_KEY});
    },
  });
}
