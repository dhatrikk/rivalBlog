'use client';

import { useEffect, useState } from 'react';
import { apiFetch } from '@/lib/api';
import { Blog, Comment } from '@/types/blog';
import { useParams } from 'next/navigation';

export default function BlogDetailPage() {
  const params = useParams();
  const slug = params.slug as string;

  const [blog, setBlog] = useState<Blog | null>(null);
  const [comments, setComments] = useState<Comment[]>([]);
  const [newComment, setNewComment] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchBlog();
  }, []);

  async function fetchBlog() {
    try {
      setLoading(true);

      const blogData = await apiFetch<Blog>(
        `/public/blogs/${slug}`
      );

      const commentData = await apiFetch<Comment[]>(
        `/blogs/${blogData.id}/comments`
      );

      setBlog(blogData);
      setComments(commentData);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

async function handleLike() {
  if (!blog) return;

  try {
    await apiFetch(`/blogs/${blog.id}/like`, {
      method: 'POST',
    });
  } catch (err: any) {
    if (err.message === 'You already liked this blog') {
      await apiFetch(`/blogs/${blog.id}/like`, {
        method: 'DELETE',
      });
    } else {
      alert(err.message);
      return;
    }
  }

  fetchBlog();
}

  async function handleComment() {
    if (!blog || !newComment.trim()) return;

    try {
      await apiFetch(`/blogs/${blog.id}/comments`, {
        method: 'POST',
        body: JSON.stringify({ content: newComment }),
      });

      setNewComment('');
      fetchBlog();
    } catch (err) {
      alert('Login required to comment');
    }
  }

  if (loading) {
    return <main className="p-8">Loading...</main>;
  }

  if (error || !blog) {
    return (
      <main className="p-8 text-red-500">
        {error || 'Blog not found'}
      </main>
    );
  }

  return (
    <main className="max-w-3xl mx-auto p-8 space-y-6">
      <h1 className="text-3xl font-bold">{blog.title}</h1>

      <p className="text-sm text-gray-500">
        By {blog.user.email}
      </p>

      <div className="text-gray-700">
        {blog.content}
      </div>

      <div className="flex gap-4 items-center pt-4">
        <button
          onClick={handleLike}
          className="px-4 py-2 border rounded"
        >
          ❤️ {blog._count?.likes ?? 0}
        </button>

        <span>
          💬 {blog._count?.comments ?? 0}
        </span>
      </div>

      <div className="pt-6 space-y-4">
        <h2 className="text-xl font-semibold">
          Comments
        </h2>

        <div className="flex gap-2">
          <input
            value={newComment}
            onChange={(e) =>
              setNewComment(e.target.value)
            }
            placeholder="Write a comment..."
            className="flex-1 border p-2 rounded"
          />
          <button
            onClick={handleComment}
            className="px-4 py-2 bg-black text-white rounded"
          >
            Post
          </button>
        </div>

        {comments.map((comment) => (
          <div
            key={comment.id}
            className="border p-3 rounded"
          >
            <p className="text-sm text-gray-500">
              {comment.user.email}
            </p>
            <p>{comment.content}</p>
          </div>
        ))}
      </div>
    </main>
  );
}