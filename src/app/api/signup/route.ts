
import { supabase } from '@/lib/supabase-client';
import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  try {
    const { firstName, lastName, email, password } = await req.json();

    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          first_name: firstName,
          last_name: lastName,
        },
      },
    });

    if (error) {
      return NextResponse.json({ message: error.message }, { status: error.status || 500 });
    }

    // Supabase handles email verification flow, so we just return success here
    // if the user object was created, even if email is not yet verified.
    if (data.user) {
         return NextResponse.json(
            { message: 'User created successfully. Please check your email to verify your account.' },
            { status: 201 }
         );
    }
   
    // Fallback for unexpected cases
    return NextResponse.json({ message: 'An unexpected error occurred.' }, { status: 500 });

  } catch (error: any) {
    return NextResponse.json({ message: error.message }, { status: 500 });
  }
}
