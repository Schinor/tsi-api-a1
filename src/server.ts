import express, {Request, Response} from "express";
import { Tarefa } from "./Models/tarefa";
import tarefasRoutes from "./routes/tarefa";


const app = express();
const PORT = 3000;

app.use(express.json());

app.use("/tarefas", tarefasRoutes);

app.listen(PORT, () => {
    console.log(`Servidor executando em localhost: ${PORT}`);
});