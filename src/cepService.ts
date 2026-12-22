export async function consultarCEP(cep: string) {
  const cepLimpo = cep.replace(/\D/g, '');

  if (cepLimpo.length !== 8) {
    throw new Error('Informe um CEP com 8 dígitos.');
  }

  const resposta = await fetch(
    `https://viacep.com.br/ws/${cepLimpo}/json/`
  );

  if (!resposta.ok) {
    throw new Error('Erro ao consultar o CEP.');
  }

  const dados = await resposta.json();

  if (dados.erro) {
    throw new Error('CEP não encontrado.');
  }

  return dados;
}
