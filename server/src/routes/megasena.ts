//src/routes/megasena.ts
import { Router } from "express";
import { pool } from "../config/db.ts"; 


const router = Router();

// Rota do teste
router.get("/", (req, res) => {
  res.status(200).json({ status: "API Mega-Sena rodando", time: new Date() });
});
// Fim do teste

// Rota: concurso mais recente
router.get("/latest", async (req, res) => {
  try {
    const result = await pool.query(
      "SELECT * FROM megasena ORDER BY concurso DESC LIMIT 1"
    );
    
    if(result.rows.length === 0){
      return res.status(404).json({mensagem: "Nenhum concurso encontrado na base de dados."});
    }

    res.json(result.rows[0]);
  } catch (error) {
    console.error("Erro ao acessar DB (/latest):", error);
    res.status(500).json({ mensagem: "Erro interno ao buscar último concurso" });
  }
});

// Rota: buscar concurso pelo número
router.get("/:concurso", async (req, res) => {
  try {
    const { concurso } = req.params;
    const result = await pool.query(
      "SELECT * FROM megasena WHERE concurso = $1",
      [concurso]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ mensagem: "Concurso não encontrado" });
    }

    res.json(result.rows[0]);
  } catch (error) {
    console.error(error);
    res.status(500).json({ mensagem: "Erro ao buscar concurso" });
  }
});

export default router;
