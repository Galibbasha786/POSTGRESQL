import pool from "./db1.js"; // import database connection

async function init() {
    // create users table if it doesn't exist
    await pool.query(`
        CREATE TABLE IF NOT EXISTS users(
            id SERIAL PRIMARY KEY,
            name VARCHAR(50) NOT NULL,
            email VARCHAR(150) UNIQUE NOT NULL
        )
    `);
    console.log("users table ready");
}

async function createUser(name, email) {
    // insert user into table
    const result = await pool.query(
        `INSERT INTO users(name, email) VALUES ($1, $2) RETURNING *`,
        [name, email]
    );

    console.log("User created:", result.rows[0]);

    // return user id for update & delete
    return result.rows[0].id;
}

async function getUsers() {
    // get all users
    const result = await pool.query(`SELECT * FROM users`);
    console.log("All users:", result.rows);
}

async function updateUser(id, name) {
    // update user name by id
    const result = await pool.query(
        `UPDATE users SET name = $1 WHERE id = $2 RETURNING *`,
        [name, id]
    );
    console.log("User updated:", result.rows[0]);
}

async function deleteUser(id) {
    // delete user by id
    const result = await pool.query(
        `DELETE FROM users WHERE id = $1 RETURNING *`,
        [id]
    );
    console.log("User deleted:", result.rows[0]);
}

async function main() {
    //await init(); // create table

    const userId = await createUser("ABCD", "ABCD@example.com"); // add user

    //await getUsers(); // show users

    await updateUser(userId, "ABC"); // update user

   //await deleteUser(1); // delete user

    pool.end(); // close connection
}

main(); // run program
// 