'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { getToken, logout } from '@/lib/auth';
import { useRouter } from 'next/navigation';

export default function Header() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const router = useRouter();

  useEffect(() => {
  function checkAuth() {
    const token = getToken();
    setIsLoggedIn(!!token);
  }

  checkAuth();

  window.addEventListener('auth-change', checkAuth);

  return () => {
    window.removeEventListener('auth-change', checkAuth);
  };
}, []);
  function handleLogout() {
    logout();
    setIsLoggedIn(false);
    router.push('/login');
  }

  return (
    <header className="border-b p-4 flex justify-between items-center">
      <Link href="/feed" className="font-bold text-xl">
        SecureBlog
      </Link>

      <nav className="flex gap-4 items-center">
        <Link href="/feed">Feed</Link>

        {isLoggedIn && (
          <Link href="/dashboard">Dashboard</Link>
        )}

        {!isLoggedIn ? (
          <>
            <Link href="/login">Login</Link>
            <Link href="/register">Register</Link>
          </>
        ) : (
          <button
            onClick={handleLogout}
            className="text-red-500"
          >
            Logout
          </button>
        )}
      </nav>
    </header>
  );
}