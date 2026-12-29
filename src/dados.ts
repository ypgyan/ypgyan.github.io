export const LINKEDIN = 'https://www.linkedin.com/in/ypgoncalves';
export const GITHUB = 'https://github.com/ypgyan';

export const ABERTURA = {
  titulo: 'Cuido do que roda por trás dos apps e do time que escreve esse código.',
  texto: 'Sou Tech Lead na Inbazz e construo software há mais de 12 anos. Aqui eu conto como cheguei até aqui, mostro o que criei e escrevo sobre o que aprendo no caminho.',
};

export const ORIGEM =
  'Aprendi a programar bem jovem, com um amigo. A ideia era construir o site da igreja. O site nunca saiu, mas naquelas aulas escrevi meu primeiro hello world e aprendi os primeiros conceitos.';

export const HISTORIA = [
  { ano: '2014', titulo: 'O começo', texto: 'Comecei na Criare Studios. Trabalhei num marketplace com área de associados e cupons e num sistema de gestão para uma empresa do setor offshore.' },
  { ano: '2018', titulo: 'Estágio e novas empresas', texto: 'Estagiei no Tribunal de Justiça do Espírito Santo. Depois integrei um sistema de inventário de telecomunicações na Loga e trabalhei num gerador de provas para concursos na Impacta.' },
  { ano: '2020', titulo: 'Shipp e Americanas', texto: 'Entrei na Shipp para cuidar das APIs dos apps de entregador e de cliente. A Americanas comprou a empresa no ano seguinte e eu segui lá até 2026. Migrei parte do sistema antigo e deixei as APIs mais rápidas.' },
  { ano: '2025', titulo: 'Inbazz', texto: 'Cheguei como engenheiro sênior. Dez meses depois, assumi a liderança técnica do time.' },
];

export const dataCurta = (d: Date) =>
  new Intl.DateTimeFormat('pt-BR', { day: '2-digit', month: '2-digit', year: 'numeric', timeZone: 'UTC' }).format(d);
