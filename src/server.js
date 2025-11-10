const express = require('express');
const professoresRoutes = require('./routes/professoresRoutes');

const app = express();
const PORT = 3000;

app.use(express.json());

app.get('/', (req, res) => {
  res.json({ mensagem: "API de Gerenciamento de Professores" });
});

app.use('/professores', professoresRoutes);

app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
  console.log(`Acesse: http://localhost:${PORT}`);
});