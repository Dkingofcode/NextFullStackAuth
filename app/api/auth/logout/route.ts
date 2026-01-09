// src/app/api/auth/logout/route.ts

import { NextResponse } from 'next/server';
import { deleteAuthCookie } from '@/lib/auth';

export async function POST() {
  try {
    // Delete auth cookie
    await deleteAuthCookie();

    return NextResponse.json(
      {
        status: 'success',
        message: 'Logged out successfully',
      },
      { status: 200 }
    );
  } catch (error) {
    console.error('Logout error:', error);

    return NextResponse.json(
      {
        status: 'error',
        message: 'Logout failed',
      },
      { status: 500 }
    );
  }
}