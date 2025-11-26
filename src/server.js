import express from "express";
import { PrismaClient } from "@prisma/client";

const app = express();
app.use(express.json());
const prisma = new PrismaClient();

app.post("/alunos", async (req,res)=>{
  const {nome,email}=req.body;
  if(!nome||!email) return res.status(400).json({error:"Nome e email são obrigatórios."});
  const aluno=await prisma.aluno.create({data:{nome,email}});
  res.status(201).json(aluno);
});

app.get("/alunos", async(req,res)=>{
  const alunos=await prisma.aluno.findMany();
  res.json(alunos);
});

app.listen(3000,()=>console.log("Rodando porta 3000"));
