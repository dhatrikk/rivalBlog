'use client';

import { useEffect, useState } from 'react';
import { apiFetch } from '@/lib/api';
import { Blog } from '@/types/blog';
import Link from 'next/link';

export default function FeedPage() {
  const [blogs, setBlogs] = useState<Blog[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [page, setPage] = useState(1);

  useEffect(() => {
    fetchBlogs();
  }, [page]);

  async function fetchBlogs() {
    try {
      setLoading(true);
      const data = await apiFetch<Blog[]>(
        `/public/feed?page=${page}&limit=5`
      );
      setBlogs(data);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  if (loading) {
    return (
      <main className="p-8 text-center">
        Loading feed...
      </main>
    );
  }

  if (error) {
    return (
      <main className="p-8 text-center text-red-500">
        {error}
      </main>
    );
  }

  if (blogs.length === 0) {
    return (
      <main className="p-8 text-center">
        No blogs yet.
      </main>
    );
  }

  return (
    <main className="p-8 max-w-3xl mx-auto space-y-6">
      <h1 className="text-3xl font-bold">Public Feed</h1>

      {blogs.map((blog) => (
        <div
          key={blog.id}
          className="border p-4 rounded-xl space-y-2"
        >
          <Link
            href={`/blog/${blog.slug}`}
            className="text-xl font-semibold hover:underline"
          >
            {blog.title}
          </Link>

          <p className="text-sm text-gray-500">
            By {blog.user.email}
          </p>

          <div className="text-sm text-gray-600 flex gap-4">
            <span>❤️ {blog._count?.likes ?? 0}</span>
            <span>💬 {blog._count?.comments ?? 0}</span>
          </div>
        </div>
      ))}

      <div className="flex justify-between pt-4">
        <button
          disabled={page === 1}
          onClick={() => setPage((p) => p - 1)}
          className="px-4 py-2 border rounded disabled:opacity-50"
        >
          Previous
        </button>

        <button
          onClick={() => setPage((p) => p + 1)}
          className="px-4 py-2 border rounded"
        >
          Next
        </button>
      </div>
    </main>
  );
}