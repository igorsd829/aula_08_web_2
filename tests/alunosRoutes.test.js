import request from 'supertest';
import express from 'express';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();
const app = express();
app.use(express.json());

app.post('/alunos', async (req, res) => {
  const { nome, email } = req.body;
  if (!nome || !email)
    return res.status(400).json({ error: 'Nome e email obrigatórios.' });
  const aluno = await prisma.aluno.create({ data: { nome, email } });
  res.status(201).json(aluno);
});

describe('Testes da rota /alunos', () => {
  it('deve criar um aluno com sucesso', async () => {
    const r = await request(app)
      .post('/alunos')
      .send({ nome: 'igor', email: 'igor829@teste.com' });
    expect(r.status).toBe(201);
    expect(r.body).toHaveProperty('id');
  });

  it('deve retornar erro se faltar dados', async () => {
    const r = await request(app).post('/alunos').send({ nome: '' });
    expect(r.status).toBe(400);
  });
});
