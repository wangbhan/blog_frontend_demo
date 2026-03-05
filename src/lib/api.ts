import axios from 'axios';
import type {
  User,
  Article,
  ArticleDetail,
  ArticleListResponse,
  Category,
  Tag,
  Comment,
  CommentTree,
  LoginRequest,
  RegisterRequest,
  AuthResponse,
  SearchResult,
} from '@/types';

const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

// 请求拦截器 - 添加token
api.interceptors.request.use((config) => {
  if (typeof window !== 'undefined') {
    // 直接从 localStorage 读取 zustand persist 存储的数据
    const stored = localStorage.getItem('user-storage');
    console.log('[API Interceptor] user-storage raw:', stored);
    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        console.log('[API Interceptor] Parsed storage:', parsed);
        const { state } = parsed;
        console.log('[API Interceptor] State:', state);
        console.log('[API Interceptor] Token:', state?.token);
        if (state?.token) {
          config.headers.Authorization = `Bearer ${state.token}`;
          console.log('[API Interceptor] Authorization header set');
        } else {
          console.warn('[API Interceptor] No token found in state');
        }
      } catch (e) {
        console.error('[API Interceptor] Failed to parse user storage:', e);
      }
    } else {
      console.warn('[API Interceptor] No user-storage found in localStorage');
    }
  }
  return config;
});

// 响应拦截器 - 处理错误
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      if (typeof window !== 'undefined') {
        // 清除 zustand persist 存储
        localStorage.removeItem('user-storage');
        window.location.href = '/login';
      }
    }
    return Promise.reject(error);
  }
);

// ==================== 认证相关 ====================
export const authApi = {
  login: (data: LoginRequest) =>
    api.post<AuthResponse>('/auth/login', data).then((r) => r.data),

  register: (data: RegisterRequest) =>
    api.post<AuthResponse>('/auth/register', data).then((r) => r.data),

  getMe: () =>
    api.get<User>('/auth/me').then((r) => r.data),

  updateMe: (data: Partial<User>) =>
    api.put<User>('/auth/me', data).then((r) => r.data),
};

// ==================== 文章相关 ====================
export const articleApi = {
  getList: (params: {
    page?: number;
    size?: number;
    category_id?: number;
    tag_id?: number;
    keyword?: string;
  }) =>
    api.get<ArticleListResponse>('/articles', { params }).then((r) => r.data),

  getDetail: (id: number) =>
    api.get<ArticleDetail>(`/articles/${id}`).then((r) => r.data),

  create: (data: {
    title: string;
    content: string;
    summary?: string;
    cover_image?: string;
    category_id?: number;
    tag_ids?: number[];
    status?: string;
  }) =>
    api.post<Article>('/articles', data).then((r) => r.data),

  update: (id: number, data: Partial<{
    title: string;
    content: string;
    summary: string;
    cover_image: string;
    category_id: number;
    tag_ids: number[];
    status: string;
  }>) =>
    api.put<Article>(`/articles/${id}`, data).then((r) => r.data),

  delete: (id: number) =>
    api.delete(`/articles/${id}`),

  like: (id: number) =>
    api.post<Article>(`/articles/${id}/like`).then((r) => r.data),
};

// ==================== 分类相关 ====================
export const categoryApi = {
  getList: () =>
    api.get<Category[]>('/categories').then((r) => {
      if (Array.isArray(r.data)) {
        return r.data;
      }
      console.error('categories API 返回了非数组数据:', r.data);
      return [];
    }),

  create: (data: { name: string; description?: string }) =>
    api.post<Category>('/categories', data).then((r) => r.data),

  update: (id: number, data: Partial<{ name: string; description: string }>) =>
    api.put<Category>(`/categories/${id}`, data).then((r) => r.data),

  delete: (id: number) =>
    api.delete(`/categories/${id}`),
};

// ==================== 标签相关 ====================
export const tagApi = {
  getList: () =>
    api.get<Tag[]>('/tags').then((r) => {
      if (Array.isArray(r.data)) {
        return r.data;
      }
      console.error('tags API 返回了非数组数据:', r.data);
      return [];
    }),

  create: (data: { name: string }) =>
    api.post<Tag>('/tags', data).then((r) => r.data),

  delete: (id: number) =>
    api.delete(`/tags/${id}`),
};

// ==================== 评论相关 ====================
export const commentApi = {
  getByArticle: (articleId: number) =>
    api.get<Comment[]>(`/comments/article/${articleId}`).then((r) => r.data),

  create: (data: { content: string; article_id: number; parent_id?: number }) =>
    api.post<Comment>('/comments', data).then((r) => r.data),

  delete: (id: number) =>
    api.delete(`/comments/${id}`),
};

// ==================== 用户相关 ====================
export const userApi = {
  getById: (id: number) =>
    api.get<User>(`/users/${id}`).then((r) => r.data),

  getArticles: (userId: number, params?: { page?: number; size?: number }) =>
    api.get<ArticleListResponse>(`/users/${userId}/articles`, { params }).then((r) => r.data),
};

// ==================== 搜索相关 ====================
export const searchApi = {
  search: (params: { q: string; type?: string; page?: number; size?: number }) =>
    api.get<SearchResult>('/search', { params }).then((r) => r.data),
};

// ==================== 上传相关 ====================
export const uploadApi = {
  uploadImage: (file: File) => {
    const formData = new FormData();
    formData.append('file', file);
    return api.post<{ url: string; filename: string }>('/upload/image', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    }).then((r) => r.data);
  },
};

export default api;
