const db = require("../config/db");

db.serialize(() => {

    db.run(`
        CREATE TABLE IF NOT EXISTS usuarios(

            id INTEGER PRIMARY KEY AUTOINCREMENT,

            nombre TEXT NOT NULL,

            correo TEXT UNIQUE NOT NULL,

            password TEXT NOT NULL,

            intentos_fallidos INTEGER DEFAULT 0,

            bloqueado_hasta TEXT,

            creado_en DATETIME DEFAULT CURRENT_TIMESTAMP

        )
    `);

});

console.log("✅ Tabla usuarios verificada.");