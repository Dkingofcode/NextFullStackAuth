// src/app/dashboard/page.tsx
'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';

interface User {
  id: string;
  email: string;
  username: string;
  firstName?: string;
  lastName?: string;
  role: string;
  isEmailVerified: boolean;
  twoFactorEnabled: boolean;
  createdAt: string;
}

export default function DashboardPage() {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchUser();
  }, []);

  const fetchUser = async () => {
    try {
      const response = await fetch('/api/auth/me');
      const data = await response.json();

      if (!response.ok) {
        throw new Error('Failed to fetch user');
      }

      setUser(data.data.user);
    } catch (error) {
      console.error('Error fetching user:', error);
      router.push('/login');
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    try {
      await fetch('/api/auth/logout', {
        method: 'POST',
      });
      router.push('/login');
    } catch (error) {
      console.error('Logout error:', error);
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString();
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100">
        <div className="text-xl">Loading...</div>
      </div>
    );
  }

  if (!user) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Navbar */}
      <nav className="bg-white shadow-md">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-blue-600">
            User Auth System
          </h1>
          <button
            onClick={handleLogout}
            className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600 transition-colors"
          >
            Logout
          </button>
        </div>
      </nav>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          {/* Welcome Card */}
          <div className="bg-white rounded-lg shadow-md p-6 mb-6">
            <h2 className="text-3xl font-bold mb-2">
              Welcome back, {user.firstName || user.username || 'User'}! 👋
            </h2>
            <p className="text-gray-600">
              You're successfully logged in to your dashboard.
            </p>
          </div>

          {/* Email Verification Banner */}
          {!user.isEmailVerified && (
            <div className="bg-yellow-50 border border-yellow-400 text-yellow-800 rounded-lg p-4 mb-6">
              <p className="font-medium">⚠️ Email not verified</p>
              <p className="text-sm mt-1">
                Please check your email and click the verification link to
                verify your account.
              </p>
            </div>
          )}

          {/* User Info Card */}
          <div className="bg-white rounded-lg shadow-md p-6 mb-6">
            <h3 className="text-xl font-bold mb-4 text-gray-800">
              Your Profile
            </h3>
            <div className="space-y-3">
              <div className="flex border-b pb-2">
                <span className="font-medium text-gray-600 w-32">Email:</span>
                <span className="text-gray-800">{user.email}</span>
              </div>
              <div className="flex border-b pb-2">
                <span className="font-medium text-gray-600 w-32">
                  Username:
                </span>
                <span className="text-gray-800">{user.username}</span>
              </div>
              {user.firstName && (
                <div className="flex border-b pb-2">
                  <span className="font-medium text-gray-600 w-32">
                    First Name:
                  </span>
                  <span className="text-gray-800">{user.firstName}</span>
                </div>
              )}
              {user.lastName && (
                <div className="flex border-b pb-2">
                  <span className="font-medium text-gray-600 w-32">
                    Last Name:
                  </span>
                  <span className="text-gray-800">{user.lastName}</span>
                </div>
              )}
              <div className="flex border-b pb-2">
                <span className="font-medium text-gray-600 w-32">Role:</span>
                <span className="text-gray-800 capitalize">{user.role}</span>
              </div>
              <div className="flex border-b pb-2">
                <span className="font-medium text-gray-600 w-32">
                  Email Verified:
                </span>
                <span
                  className={
                    user.isEmailVerified ? 'text-green-600' : 'text-red-600'
                  }
                >
                  {user.isEmailVerified ? '✓ Verified' : '✗ Not Verified'}
                </span>
              </div>
              <div className="flex pb-2">
                <span className="font-medium text-gray-600 w-32">
                  2FA Enabled:
                </span>
                <span
                  className={
                    user.twoFactorEnabled ? 'text-green-600' : 'text-gray-600'
                  }
                >
                  {user.twoFactorEnabled ? '✓ Enabled' : '✗ Disabled'}
                </span>
              </div>
            </div>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-blue-500 text-white rounded-lg shadow-md p-6">
              <h4 className="text-lg font-semibold mb-2">Account Status</h4>
              <p className="text-3xl font-bold">Active</p>
            </div>

            <div className="bg-green-500 text-white rounded-lg shadow-md p-6">
              <h4 className="text-lg font-semibold mb-2">Security Level</h4>
              <p className="text-3xl font-bold">
                {user.twoFactorEnabled ? 'High' : 'Medium'}
              </p>
            </div>

            <div className="bg-purple-500 text-white rounded-lg shadow-md p-6">
              <h4 className="text-lg font-semibold mb-2">Member Since</h4>
              <p className="text-xl font-bold">
                {user.createdAt ? formatDate(user.createdAt) : 'N/A'}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}