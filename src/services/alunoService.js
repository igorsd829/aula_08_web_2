export function validarAluno(data){
  if(!data.nome || !data.email) return null;
  return {
    nome: data.nome.trim(),
    email: data.email.toLowerCase()
  };
}
