import { neon } from '@neondatabase/serverless';

// Ensure DATABASE_URL is defined in .env.local
// e.g., DATABASE_URL=postgres://user:password@ep-cool-db-123456.us-east-2.aws.neon.tech/neondb
const sql = neon(process.env.DATABASE_URL || 'postgres://dummy:dummy@localhost/dummy');

export default sql;
