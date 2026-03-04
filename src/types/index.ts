// 用户相关类型
export interface User {
  id: number;
  username: string;
  email: string;
  avatar: string | null;
  bio: string | null;
  is_active: boolean;
  created_at: string;
}

// 文章相关类型
export interface Article {
  id: number;
  title: string;
  content: string;
  summary: string | null;
  cover_image: string | null;
  view_count: number;
  like_count: number;
  status: string;
  author_id: number;
  category_id: number | null;
  created_at: string;
  updated_at: string;
}

export interface ArticleDetail extends Article {
  author: User;
  category: Category | null;
  tags: Tag[];
  comments: CommentTree[];
}

export interface ArticleListResponse {
  items: Article[];
  total: number;
  page: number;
  size: number;
  pages: number;
}

// 分类相关类型
export interface Category {
  id: number;
  name: string;
  slug: string;
  description: string | null;
  created_at: string;
}

// 标签相关类型
export interface Tag {
  id: number;
  name: string;
  slug: string;
  created_at: string;
}

// 评论相关类型
export interface Comment {
  id: number;
  content: string;
  article_id: number;
  user_id: number;
  parent_id: number | null;
  user: User;
  created_at: string;
  updated_at: string;
}

export interface CommentTree extends Comment {
  replies: CommentTree[];
}

// 认证相关类型
export interface LoginRequest {
  email: string;
  password: string;
}

export interface RegisterRequest {
  username: string;
  email: string;
  password: string;
}

export interface AuthResponse {
  access_token: string;
  token_type: string;
  user: User;
}

// 搜索结果类型
export interface SearchResult {
  articles?: Article[];
  users?: User[];
  tags?: Tag[];
}
