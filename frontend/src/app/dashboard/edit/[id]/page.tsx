'use client';

import { useEffect, useState } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { getToken } from '@/lib/auth';
import { apiFetch } from '@/lib/api';
import { Blog } from '@/types/blog';

export default function EditBlogPage() {
  const router = useRouter();
  const params = useParams();
  const id = params.id as string;

  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [isPublished, setIsPublished] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = getToken();
    if (!token) {
      router.push('/login');
      return;
    }

    fetchBlog();
  }, []);

  async function fetchBlog() {
    try {
      const blog = await apiFetch<Blog>(`/blogs/my`);
      const current = blog.find((b: any) => b.id === Number(id));

      if (!current) {
        router.push('/dashboard');
        return;
      }

      setTitle(current.title);
      setContent(current.content);
      setIsPublished(current.isPublished);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    await apiFetch(`/blogs/${id}`, {
      method: 'PATCH',
      body: JSON.stringify({
        title,
        content,
        isPublished,
      }),
    });

    router.push('/dashboard');
  }

  if (loading) {
    return <main className="p-8">Loading...</main>;
  }

  return (
    <main className="max-w-2xl mx-auto p-8">
      <h1 className="text-3xl font-bold mb-6">
        Edit Blog
      </h1>

      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="text"
          className="w-full border p-2 rounded"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />

        <textarea
          className="w-full border p-2 rounded h-40"
          value={content}
          onChange={(e) => setContent(e.target.value)}
          required
        />

        <label className="flex items-center gap-2">
          <input
            type="checkbox"
            checked={isPublished}
            onChange={(e) =>
              setIsPublished(e.target.checked)
            }
          />
          Publish
        </label>

        <button
          type="submit"
          className="px-4 py-2 bg-black text-white rounded"
        >
          Update
        </button>
      </form>
    </main>
  );
}