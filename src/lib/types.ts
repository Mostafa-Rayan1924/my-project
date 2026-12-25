export type filterBtn = { value: string };
export interface CommentT {
  id: number;
  post_id: number;
  author: string;
  body: string;
  created_at: string;
  comments_count?: number;
}
export type PostT = {
  comments_count: number;
  created_at: string;
  excerpt: string;
  body?: string;
  id: number;
  likes_count: number;
  status: string;
  title: string;
  comments?: CommentT[];
};
export interface PaginationT {
  hasNextPage: boolean;
  hasPrevPage: boolean;
  limit: number;
  page: number;
  total: number;
  totalPages: number;
}

export interface FiltersT {
  search: string | null;
  status: string;
}

export interface ResponseProps {
  data: PostT[];
  pagination: PaginationT;
  filters: FiltersT;
}
