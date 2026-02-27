
// Lista de frases prontas (sem necessidade de API Key)
const TIPS = [
  "Pequenas ações geram grandes transformações na nossa natureza.",
  "Onde há preservação, a vida floresce em abundância.",
  "Proteger os manguezais é garantir o futuro da vida marinha.",
  "Cada pedaço de lixo recolhido é uma vitória para o oceano.",
  "A natureza não precisa de nós, mas nós precisamos dela.",
  "Seja um guardião das falésias: admire sem destruir.",
  "Sua atitude hoje define a paisagem de amanhã.",
  "Água limpa é direito de todos e dever de cada um.",
  "Preservar a Lagoa do Roteiro é manter viva nossa história.",
  "O Gunga é nosso patrimônio: cuide, ame e preserve."
];

export const getEnvironmentalTip = async (): Promise<string> => {
  // Retorna uma frase aleatória da lista simulando uma promessa
  return new Promise((resolve) => {
    const randomIndex = Math.floor(Math.random() * TIPS.length);
    resolve(TIPS[randomIndex]);
  });
};
