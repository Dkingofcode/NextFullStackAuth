// src/app/api/auth/verify-email/route.ts

import { NextResponse } from 'next/server';
import { redirect } from 'next/navigation';
import {prisma} from '@/lib/prisma';

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const token = searchParams.get('token');

    if (!token) {
      return NextResponse.json(
        {
          status: 'error',
          message: 'Verification token is required',
        },
        { status: 400 }
      );
    }

    // Find user with this verification token
    const user = await prisma.user.findUnique({
      where: { emailVerificationToken: token },
    });

    if (!user) {
      return NextResponse.json(
        {
          status: 'error',
          message: 'Invalid or expired verification token',
        },
        { status: 400 }
      );
    }

    // Update user - mark email as verified
    await prisma.user.update({
      where: { id: user.id },
      data: {
        isEmailVerified: true,
        emailVerificationToken: null, // Clear the token
      },
    });

    // Redirect to login page with success message
    return NextResponse.redirect(
      new URL('/login?verified=true', request.url)
    );
  } catch (error) {
    console.error('Email verification error:', error);

    return NextResponse.json(
      {
        status: 'error',
        message: 'Email verification failed',
      },
      { status: 500 }
    );
  }
}