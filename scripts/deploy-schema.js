const { Pool } = require('pg');
const fs = require('fs');
const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '.env') });

const connectionString = process.env.DATABASE_URL;

if (!connectionString) {
    console.error('DATABASE_URL is not defined in .env file');
    process.exit(1);
}

const pool = new Pool({
    connectionString,
    ssl: { rejectUnauthorized: false }
});

async function runSchema() {
    try {
        const schemaPath = path.join(__dirname, 'init-db', 'schema.sql');
        const schemaSql = fs.readFileSync(schemaPath, 'utf8');

        console.log('Connecting to Neon DB...');
        const client = await pool.connect();

        console.log('Running Schema...');
        await client.query(schemaSql);

        console.log('Schema executed successfully!');
        client.release();
        process.exit(0);
    } catch (err) {
        console.error('Error running schema:', err);
        process.exit(1);
    }
}

runSchema();
