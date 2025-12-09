import pkg from 'pg'; //npm install pg
const {Pool}=pkg;
const pool=new Pool({
    user: 'postgres',
    host: 'localhost',
    database: 'student',
    password: '1234',
    port: 5432
});
export default pool;