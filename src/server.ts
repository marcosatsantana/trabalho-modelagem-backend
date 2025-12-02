import express from 'express';
import cors from 'cors';
import connection from './database/connection';

const app = express();

app.use(cors());
app.use(express.json());

app.get('/medicos', async (request, response) => {
  const medicos = await connection('medicos').select('*');
  return response.json(medicos);
});

app.get('/pacientes', async (request, response) => {
  const pacientes = await connection('pacientes').select('*');
  return response.json(pacientes);
});

app.get('/consultas', async (request, response) => {
  const consultas = await connection('consultas')
    .join('medicos', 'consultas.medicoId', '=', 'medicos.id')
    .join('pacientes', 'consultas.pacienteId', '=', 'pacientes.id')
    .select(
      'consultas.*',
      'medicos.nome as medicoNome',
      'pacientes.nome as pacienteNome'
    );
  return response.json(consultas);
});



// Medicos
app.post('/medicos', async (request, response) => {
  const { nome, especialidade, telefone, email } = request.body;

  await connection('medicos').insert({
    nome,
    especialidade,
    telefone,
    email
  });

  return response.status(201).send();
});

// Medicos
app.put('/medicos/:id', async (request, response) => {
  const { id } = request.params;
  const { nome, especialidade, telefone, email } = request.body;

  await connection('medicos').where('id', id).update({
    nome,
    especialidade,
    telefone,
    email
  });

  return response.status(204).send();
});

app.delete('/medicos/:id', async (request, response) => {
  const { id } = request.params;
  await connection('medicos').where('id', id).delete();
  return response.status(204).send();
});

// Pacientes
app.post('/pacientes', async (request, response) => {
  const { nome, cpf, dataNascimento, telefone, email } = request.body;

  await connection('pacientes').insert({
    nome,
    cpf,
    dataNascimento,
    telefone,
    email
  });

  return response.status(201).send();
});

// Pacientes
app.put('/pacientes/:id', async (request, response) => {
  const { id } = request.params;
  const { nome, cpf, dataNascimento, telefone, email } = request.body;

  await connection('pacientes').where('id', id).update({
    nome,
    cpf,
    dataNascimento,
    telefone,
    email
  });

  return response.status(204).send();
});

app.delete('/pacientes/:id', async (request, response) => {
  const { id } = request.params;
  await connection('pacientes').where('id', id).delete();
  return response.status(204).send();
});

// Consultas
app.post('/consultas', async (request, response) => {
  const { medicoId, pacienteId, dataHora, status, observacoes } = request.body;

  await connection('consultas').insert({
    medicoId,
    pacienteId,
    dataHora,
    status,
    observacoes
  });

  return response.status(201).send();
});

// Consultas
app.put('/consultas/:id', async (request, response) => {
  const { id } = request.params;
  const { medicoId, pacienteId, dataHora, status, observacoes } = request.body;

  await connection('consultas').where('id', id).update({
    medicoId,
    pacienteId,
    dataHora,
    status,
    observacoes
  });

  return response.status(204).send();
});

app.delete('/consultas/:id', async (request, response) => {
  const { id } = request.params;
  await connection('consultas').where('id', id).delete();
  return response.status(204).send();
});

app.listen(3333, () => {
  console.log('Server started on port 3333!');
});
