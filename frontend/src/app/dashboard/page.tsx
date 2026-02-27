'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { getToken } from '@/lib/auth';
import { apiFetch } from '@/lib/api';
import { Blog } from '@/types/blog';
import Link from 'next/link';

export default function DashboardPage() {
  const router = useRouter();
  const [blogs, setBlogs] = useState<Blog[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = getToken();

    if (!token) {
      router.push('/login');
      return;
    }

    fetchMyBlogs();
  }, []);

  async function fetchMyBlogs() {
    try {
      const data = await apiFetch<Blog[]>('/blogs/my');
      setBlogs(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }

  async function handleDelete(id: number) {
    if (!confirm('Are you sure?')) return;

    await apiFetch(`/blogs/${id}`, {
      method: 'DELETE',
    });

    fetchMyBlogs();
  }

  if (loading) {
    return <main className="p-8">Loading...</main>;
  }

  return (
    <main className="max-w-3xl mx-auto p-8 space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold">
          My Blogs
        </h1>

        <Link
          href="/dashboard/create"
          className="px-4 py-2 bg-black text-white rounded"
        >
          Create Blog
        </Link>
      </div>

      {blogs.length === 0 && (
        <p>No blogs yet.</p>
      )}

      {blogs.map((blog) => (
        <div
          key={blog.id}
          className="border p-4 rounded-xl flex justify-between items-center"
        >
          <div>
            <p className="font-semibold">
              {blog.title}
            </p>
            <p className="text-sm text-gray-500">
              {blog.isPublished
                ? 'Published'
                : 'Draft'}
            </p>
          </div>

          <div className="flex gap-2">
            <Link
              href={`/dashboard/edit/${blog.id}`}
              className="px-3 py-1 border rounded"
            >
              Edit
            </Link>

            <button
              onClick={() => handleDelete(blog.id)}
              className="px-3 py-1 border rounded text-red-500"
            >
              Delete
            </button>
          </div>
        </div>
      ))}
    </main>
  );
}