export type ContentType = {
  id: string;
  title: string;
  description: string;
  type: 'book' | 'podcast' | 'article';
  duration: number;
  imageUrl: string;
  categories: string[];
  progress: number; // 0 to 1
  saved: boolean;
  completed: boolean;
  hasNotes: boolean;
};