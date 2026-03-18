import { api } from './client';

export interface Comment {
  id: number;
  content: string;
  author: { id: number; name: string };
  createdAt: string;
}

export const commentsApi = {
  getByPost: (postId: number) => api.get<Comment[]>(`/comments/post/${postId}`),
  create: (content: string, postId: number) =>
    api.post<Comment>('/comments', { content, postId }),
  update: (id: number, content: string) =>
    api.patch<Comment>(`/comments/${id}`, { content }),
  delete: (id: number) => api.delete<void>(`/comments/${id}`),
};