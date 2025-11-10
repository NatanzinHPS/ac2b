const professores = require('../data/professores');

const listarTodos = (req, res) => {
  res.json(professores);
};

const buscarPorId = (req, res) => {
  const { id } = req.params;
  const professor = professores.find(p => p.id === id);
  
  if (!professor) {
    return res.status(404).json({ mensagem: "Professor não encontrado" });
  }
  
  res.json(professor);
};

const listarTurmas = (req, res) => {
  const { id } = req.params;
  const professor = professores.find(p => p.id === id);
  
  if (!professor) {
    return res.status(404).json({ mensagem: "Professor não encontrado" });
  }
  
  res.json(professor.turmas);
};

const atualizar = (req, res) => {
  const { id } = req.params;
  const index = professores.findIndex(p => p.id === id);
  
  if (index === -1) {
    return res.status(404).json({ mensagem: "Id não existente" });
  }
  
  const { nome, idade, departamento } = req.body;
  
  if (nome) professores[index].nome = nome;
  if (idade) professores[index].idade = idade;
  if (departamento) professores[index].departamento = departamento;
  
  res.json(professores[index]);
};

const adicionarTurma = (req, res) => {
  const { id } = req.params;
  const professor = professores.find(p => p.id === id);
  
  if (!professor) {
    return res.status(404).json({ mensagem: "Professor não encontrado" });
  }
  
  const { codigo, disciplina, alunos } = req.body;
  
  if (!codigo || !disciplina || !alunos) {
    return res.status(400).json({ 
      mensagem: "Dados incompletos. Necessário: codigo, disciplina e alunos" 
    });
  }
  
  const novaTurma = { codigo, disciplina, alunos };
  professor.turmas.push(novaTurma);
  
  res.status(201).json(novaTurma);
};

const listarPorDepartamento = (req, res) => {
  const { departamento } = req.params;
  const professoresDept = professores.filter(
    p => p.departamento.toLowerCase() === departamento.toLowerCase()
  );
  
  res.json(professoresDept);
};

const remover = (req, res) => {
  const { id } = req.params;
  const index = professores.findIndex(p => p.id === id);
  
  if (index === -1) {
    return res.status(404).json({ mensagem: "Id não existente" });
  }
  
  const professorRemovido = professores.splice(index, 1);
  res.json({ 
    mensagem: "Professor removido com sucesso", 
    professor: professorRemovido[0] 
  });
};

module.exports = {
  listarTodos,
  buscarPorId,
  listarTurmas,
  atualizar,
  adicionarTurma,
  listarPorDepartamento,
  remover
};