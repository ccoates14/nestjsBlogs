import { api } from './client';

export interface Post {
  id: number;
  title: string;
  content: string;
  published: boolean;
  author: { id: number; name: string; email: string };
  createdAt: string;
  updatedAt: string;
}

export const postsApi = {
  getAll: () => api.get<Post[]>('/posts'),
  getOne: (id: number) => api.get<Post>(`/posts/${id}`),
  getMine: () => api.get<Post[]>('/posts/my'),
  create: (data: { title: string; content: string; published?: boolean }) =>
    api.post<Post>('/posts', data),
  update: (id: number, data: Partial<{ title: string; content: string; published: boolean }>) =>
    api.patch<Post>(`/posts/${id}`, data),
  delete: (id: number) => api.delete<void>(`/posts/${id}`),
};