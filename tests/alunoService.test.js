import { validarAluno } from "../src/services/alunoService.js";

describe("validar aluno", ()=>{
  it("válido", ()=>{
    const r=validarAluno({nome:"igor alexandre", email:"IGOR@EMAIL.COM"});
    expect(r).toEqual({nome:"igor alexandre", email:"igor@email.com"});
  });

  it("retorna NULL", ()=>{
    expect(validarAluno({nome:""})).toBeNull();
  });
});
