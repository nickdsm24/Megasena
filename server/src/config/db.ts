// server/src/configs/db.ts
import dotenv from "dotenv";
import { Pool } from "pg";

// Garante que as variáveis do .env sejam carregadas
dotenv.config();

// A porta é opcional se for 5432. 
// String() e Number() são usados para garantir que o tipo esteja correto.
export const pool = new Pool({
    host: process.env.PGHOST,
    user: process.env.PGUSER,
    password: String(process.env.PGPASSWORD),
    database: process.env.PGDATABASE, // CORREÇÃO: Usando PGDATABASE
    port: Number(process.env.PGPORT),
});
