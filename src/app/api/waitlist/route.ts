import { NextRequest, NextResponse } from 'next/server';
import sql from '@/lib/db';

export async function POST(req: NextRequest) {
  try {
    const { email } = await req.json();

    if (!email || !email.includes('@')) {
      return NextResponse.json({ error: 'Invalid email address' }, { status: 400 });
    }

    // Insert into DB. The table should exist in Neon DB:
    // CREATE TABLE IF NOT EXISTS waitlist (id SERIAL PRIMARY KEY, email VARCHAR(255) UNIQUE NOT NULL, created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP);
    
    // For development, if DATABASE_URL is not set, just mock success.
    if (!process.env.DATABASE_URL) {
      console.log('Skipping DB insert because DATABASE_URL is not provided. Mocking success for email:', email);
      return NextResponse.json({ success: true, message: 'Joined waitlist! (Mock)' }, { status: 201 });
    }

    // Need to create table if it doesn't exist to ensure the app works on first run
    await sql`
      CREATE TABLE IF NOT EXISTS waitlist (
        id SERIAL PRIMARY KEY,
        email VARCHAR(255) UNIQUE NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `;

    // Insert record, ignore error if email already exists (or handle it)
    await sql`
      INSERT INTO waitlist (email) 
      VALUES (${email}) 
      ON CONFLICT (email) DO NOTHING
    `;

    return NextResponse.json({ success: true, message: 'Successfully joined the waitlist!' }, { status: 201 });
  } catch (error) {
    console.error('Error in waitlist route:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
