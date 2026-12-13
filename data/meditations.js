export const meditations = [
  {
    id: 'respiracao',
    title: 'Respiração consciente',
    theme: 'Calma',
    minutes: 10,
    image: require('../imagens/nascente.jpg'),
    description: 'Volte a atenção ao ritmo natural da respiração e crie uma pausa entre as atividades do dia.',
    steps: [
      'Sente-se com as costas apoiadas e relaxe os ombros.',
      'Inspire pelo nariz em um ritmo confortável.',
      'Observe o ar saindo. Retome a atenção quando a mente divagar.',
    ],
  },
  {
    id: 'corpo',
    title: 'Escaneamento corporal',
    theme: 'Relaxamento',
    minutes: 15,
    image: require('../imagens/floresta.jpg'),
    description: 'Perceba as sensações do corpo, dos pés à cabeça, em uma pausa guiada pela atenção.',
    steps: [
      'Deite-se ou encontre uma posição confortável.',
      'Observe os pontos de contato dos pés e das pernas.',
      'Percorra o tronco, os ombros e o rosto lentamente.',
    ],
  },
  {
    id: 'pausa',
    title: 'Pausa ao entardecer',
    theme: 'Atenção',
    minutes: 5,
    image: require('../imagens/serra.jpg'),
    description: 'Reserve alguns minutos para observar o ambiente e encerrar o dia com atenção.',
    steps: [
      'Escolha um lugar tranquilo.',
      'Escute os sons próximos por alguns instantes.',
      'Observe a respiração e volte devagar ao que estava fazendo.',
    ],
  },
];

// A data local escolhe a primeira prática. O cálculo em UTC evita efeitos do horário de verão.
export function dailyOrder(date) {
  const day = Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) / 86400000;
  const start = ((day % meditations.length) + meditations.length) % meditations.length;
  return [...meditations.slice(start), ...meditations.slice(0, start)];
}
