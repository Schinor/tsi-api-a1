import express, {Request, response, Response} from "express";
import { request } from "node:http";

const app = express();
const PORT = 3000;

app.use(express.json());

app.get("/", (req: Request, res: Response) => {
    res.send("Servidor executando com sucesso");
});

app.get("/saudacao/:nome", (req: Request, res: Response) => {
    const nome = req.params.nome;
    // res.send("Olá" + name);
    res.json({
        mensagem: `Olá ${nome}!`
    });
});

app.listen(PORT, () => {
    console.log("Servidor executando em localhost");
});

app.post("/saudacao", (req: Request, res: Response) => {
    const {nome} = req.body;

    res.json({
        mensagem: `Olá ${nome}!`
    })
})