
export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ erro: 'Método não permitido' });
  }

  try {
    const resposta = await fetch(
      'https://api.baserow.io/api/database/rows/table/1345167/?user_field_names=true',
      {
        method: 'POST',
        headers: {
          'Authorization': `Token ${process.env.BASEROW_TOKEN}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(req.body)
      }
    );

    const resultado = await resposta.text();
    return res.status(resposta.status).send(resultado);
  } catch (erro) {
    console.error(erro);
    return res.status(500).json({ erro: 'Erro de conexão com o Baserow.' });
  }
}
