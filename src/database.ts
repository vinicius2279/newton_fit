import * as SQLite from 'expo-sqlite';

export async function inicializarBanco() {
  const db = await SQLite.openDatabaseAsync('academia.db');

  await db.execAsync(`
    CREATE TABLE IF NOT EXISTS alunos (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      nome TEXT NOT NULL,
      idade INTEGER NOT NULL,
      cep TEXT NOT NULL,
      logradouro TEXT NOT NULL,
      bairro TEXT NOT NULL,
      cidade TEXT NOT NULL,
      uf TEXT NOT NULL,
      telefone TEXT NOT NULL,
      plano_id TEXT NOT NULL,
      plano_nome TEXT NOT NULL,
      criado_em TEXT DEFAULT CURRENT_TIMESTAMP
    );
  `);

  return db;
}

// create
export async function cadastrarAluno(aluno: {
  nome: string;
  idade: number;
  cep: string;
  logradouro: string;
  bairro: string;
  cidade: string;
  uf: string;
  telefone: string;
  planoId: string;
  planoNome: string;
}) {
  const db = await inicializarBanco();

  const resultado = await db.runAsync(
    `INSERT INTO alunos
      (nome, idade, telefone, cep, logradouro, bairro, cidade, uf, plano_id, plano_nome)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [
      aluno.nome,
      aluno.idade,
      aluno.telefone,
      aluno.cep,
      aluno.logradouro,
      aluno.bairro,
      aluno.cidade,
      aluno.uf,
      aluno.planoId,
      aluno.planoNome,
    ]
  );

  return resultado.lastInsertRowId;
}

// read
export async function listarAlunos() {
  const db = await inicializarBanco();

  return db.getAllAsync<{
    id: number;
    nome: string;
    idade: number;
    cep: string;
    logradouro: string;
     bairro: string;
    cidade: string;
    uf: string;
    telefone: string;
    plano_id: string;
    plano_nome: string;
    criado_em: string;
  }>
  ('SELECT * FROM alunos ORDER BY id DESC');
}

// update
export async function atualizarAluno(
  id: number,
  aluno: {
    nome: string;
    idade: number;
    cep: string;
    telefone: string;
    planoId: string;
    planoNome: string;
  })
   {
  const db = await inicializarBanco();

  return db.runAsync(
    `UPDATE alunos
     SET nome = ?, idade = ?, cep = ?, telefone = ?,
         plano_id = ?, plano_nome = ?
     WHERE id = ?`,
    [
      aluno.nome,
      aluno.idade,
      aluno.cep,
      aluno.telefone,
      aluno.planoId,
      aluno.planoNome,
      id,
    ]
  );
}

// delete
export async function excluirAluno(id: number) {
  const db = await inicializarBanco();

  return db.runAsync(
    'DELETE FROM alunos WHERE id = ?',
    [id]
  );
}
