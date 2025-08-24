// import express from "express";
// import cors from "cors";
// import fs from "fs";
// import path from "path";

// const app = express();
// const PORT = 5173; // Porta padrão do Vite

// app.use(express.json()); // Para parsear JSON
// app.use(cors());


// app.post("/api/saveForm", (req, res) => {
//   const dataDir = path.join(process.cwd(), "data");
//   const filePath = path.join(dataDir, "submissions.json");

//   if (!fs.existsSync(dataDir)) {
//     fs.mkdirSync(dataDir);
//   }

//   let submissions: any[] = [];
//   if (fs.existsSync(filePath)) {
//     const fileContent = fs.readFileSync(filePath, "utf-8");
//     submissions = JSON.parse(fileContent || "[]");
//   }

//   submissions.push(req.body);

//   fs.writeFileSync(filePath, JSON.stringify(submissions, null, 2), "utf-8");

//   return res.status(200).json({ message: "Dados salvos com sucesso" });
// });

// app.all("*", (req, res) => {
//   res.status(405).json({ message: "Método não permitido" });
// });

// app.listen(PORT, () => {
//   console.log(`Servidor rodando em http://localhost:${PORT}`);
// });

import { Router } from "express";
import fs from "fs";
import path from "path";

const router = Router();

router.post("/submit", (req, res) => {
  const dataDir = path.join(process.cwd(), "data");
  const filePath = path.join(dataDir, "submissions.json");

  if (!fs.existsSync(dataDir)) fs.mkdirSync(dataDir);

  let submissions: any[] = [];
  if (fs.existsSync(filePath)) {
    const fileContent = fs.readFileSync(filePath, "utf-8");
    submissions = JSON.parse(fileContent || "[]");
  }

  submissions.push(req.body);

  fs.writeFileSync(filePath, JSON.stringify(submissions, null, 2), "utf-8");

  res.status(200).json({ message: "Dados salvos com sucesso" });
});

export default router;
