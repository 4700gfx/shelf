import 'dotenv/config'; // reads your .env file so process.env has your values
import pg from 'pg'; // the library that lets Node talk to Postgres

//Referencing to the Database through a storing it in a variable
const pool = new pg.Pool({ connectionString: process.env.DATABASE_URL });

//Anon Function to pass the query and the parameters to the ppol
export function query(text, params) {
	return pool.query(text, params);
}

export default pool;
