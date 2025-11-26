const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const dbPath = path.join(__dirname, '../data/ambulance_data.db');
const db = new sqlite3.Database(dbPath);

const tableName = process.argv[2];

if (!tableName) {
    console.log("Tables:");
    db.all("SELECT name FROM sqlite_master WHERE type='table'", [], (err, rows) => {
        console.log(rows);
        db.close();
    });
} else {
    console.log(`\nColumns in table: ${tableName}`);
    db.all(`PRAGMA table_info(${tableName})`, [], (err, rows) => {
        if (err) console.error(err);
        console.log(rows);

        console.log(`\nFirst 10 rows from ${tableName}:`);
        db.all(`SELECT * FROM ${tableName} LIMIT 10`, [], (err2, rows2) => {
            if (err2) console.error(err2);
            console.log(rows2);
            db.close();
        });
    });
}
