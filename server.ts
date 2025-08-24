import express from "express";
import cors from "cors";
import saveFormRouter from "./api/saveForm";

const app = express();
const PORT = 5173;

// Middleware
app.use(cors()); // permite requests do frontend
app.use(express.json()); // interpreta JSON

// Rotas
app.use("/api", saveFormRouter);

// Inicia servidor
app.listen(PORT, () => {
  console.log(`Express rodando na porta ${PORT}`);
});
