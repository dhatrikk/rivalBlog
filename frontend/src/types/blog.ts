export interface User {
  id: number;
  email: string;
}

export interface Blog {
  id: number;
  title: string;
  slug: string;
  content: string;
  isPublished: boolean;
  createdAt: string;
  user: User;
  _count?: {
    likes: number;
    comments: number;
  };
}

export interface Comment {
  id: number;
  content: string;
  createdAt: string;
  user: User;
}