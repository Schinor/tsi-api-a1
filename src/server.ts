import express, {Request, response, Response} from "express";
import { request } from "node:http";

const app = express();
const PORT = 3000;

app.use(express.json());

app.get("/", (req: Request, res: Response) => {
    res.send("Servidor executando com sucesso");
})

app.get("/saudacao/:nome", (req: Request, res: Response) => {
    const name = req.params.name;
    res.send("Olá" + name)
})

app.listen(PORT, () => {
    console.log("Servidor executando em localhost");
})

