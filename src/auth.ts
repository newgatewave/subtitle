import NextAuth from 'next-auth';
import Google from 'next-auth/providers/google';
import sql from '@/lib/db';

export const { handlers, signIn, signOut, auth } = NextAuth({
  providers: [
    Google({
      clientId: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    }),
  ],
  callbacks: {
    async signIn({ user, account }) {
      if (account?.provider === 'google' && user.email) {
        try {
          if (process.env.DATABASE_URL) {
            // Ensure table exists
            await sql`
              CREATE TABLE IF NOT EXISTS waitlist (
                id SERIAL PRIMARY KEY,
                email VARCHAR(255) UNIQUE NOT NULL,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
              )
            `;

            // Insert email into waitlist
            await sql`
              INSERT INTO waitlist (email) 
              VALUES (${user.email}) 
              ON CONFLICT (email) DO NOTHING
            `;
          } else {
            console.log('Mock: User successfully authenticated via Google and recorded to Waitlist:', user.email);
          }
        } catch (error) {
          console.error('Failed to add waitlist email via Google signIn:', error);
          // Allow sign in even if waitlist insert fails temporarily
        }
        return true;
      }
      return false;
    },
  },
  pages: {
    signIn: '/', // we handle auth from the landing page
  },
  secret: process.env.AUTH_SECRET,
});
