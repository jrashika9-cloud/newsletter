export type Story = {
  id: string;
  title: string;
  summary: string;
  content: string | null;
  image_url: string | null;
  source_url: string;
  source_name: string | null;
  category: string | null;
  published_at: string | null;
  created_at: string;
  is_featured: boolean;
  slug: string;
};
