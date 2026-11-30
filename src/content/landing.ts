// Texto da página inicial (redesenho para o Centelha AL), na ordem do guia
// .context/landing-redesign/guide.md. Imagens reais do runtime em public/assets/decks/.

/** Onde as apresentações publicadas e o formulário de contato vivem. */
export const RUNTIME_URL: string =
  (import.meta.env.VITE_RUNTIME_URL as string | undefined) ?? 'https://apresenta-deck.eliezirneto.workers.dev'

export const deckUrl = (deck: string) => `${RUNTIME_URL}/?deck=${deck}`

export interface Shot {
  src: string
  alt: string
}

export const hero = {
  eyebrow: 'Ao vivo · feito com IA',
  title: 'A plateia já está no celular.',
  titleLead: 'Faça ela',
  titleMarked: 'participar',
  lead: 'O Apresenta.ai transforma o seu conteúdo em apresentações interativas. Quem assiste entra pelo QR code, responde, pergunta e acompanha do próprio lugar.',
  a11y: 'Inclusive quem é cego ou tem baixa visão.',
  primary: { label: 'Entrar numa apresentação de exemplo', href: deckUrl('apresenta') },
  secondary: { label: 'Dar feedback', href: '#contato' },
  projector: {
    src: 'assets/decks/proj-quiz.jpg',
    alt: 'Projetor com o quiz "Qual processo forma as nuvens?" da aula O ciclo da água.',
  } as Shot,
  phones: [
    { src: 'assets/decks/phone-quiz.jpg', alt: 'Celular de um aluno com as quatro opções do mesmo quiz.' },
    { src: 'assets/decks/phone-reader.jpg', alt: 'Celular de um aluno no modo leitor de tela: o mesmo quiz como texto e lista de opções.' },
  ] as Shot[],
  joinChip: 'QR code ou código de 6 dígitos',
}

export const proof = {
  label: 'Usado em aulas e eventos de',
  names: ['IFAL', 'UNICEF', 'NEES/UFAL', 'Digital Learning Week Rio 2026'],
}

export const problem = {
  eyebrow: 'O problema',
  titleLead: 'Slides foram feitos para alguém só',
  titleMarked: 'falar',
  items: [
    {
      title: 'A plateia assiste calada.',
      body: 'Quem tem dúvida não pergunta e quem se perdeu não avisa. Quem apresenta só descobre no fim, se descobrir.',
    },
    {
      title: 'Interagir dá trabalho demais.',
      body: 'Quiz num app, enquete em outro, QR code num terceiro. Cada um pede conta, e a apresentação para.',
    },
    {
      title: 'Acessibilidade fica para depois.',
      body: 'Um slide projetado não chega a quem é cego ou tem baixa visão, e refazer o material raramente cabe no tempo.',
    },
  ],
}

export const how = {
  eyebrow: 'Como funciona',
  title: 'Do seu conteúdo a uma apresentação viva',
  steps: [
    {
      title: 'Você escreve',
      body: 'Texto corrido, roteiro ou o material que você já tem. Sem se preocupar com formato.',
      kind: 'text' as const,
    },
    {
      title: 'A IA organiza',
      body: 'Divide em slides, propõe atividades e escreve as descrições acessíveis. Você revisa e aprova cada uma.',
      kind: 'image' as const,
      image: {
        src: 'assets/decks/describe.jpg',
        alt: 'Página de revisão das descrições acessíveis: rascunho escrito pela IA para o slide O ciclo da água, em português e inglês, esperando aprovação.',
      },
    },
    {
      title: 'Os recursos já vêm prontos',
      body: 'Quiz, enquete, mural, perguntas e modo acessível funcionam igual em qualquer apresentação.',
      kind: 'image' as const,
      image: { src: 'assets/decks/proj-poll.jpg', alt: 'Enquete "Você já escreveu HTML alguma vez?" no projetor, na aula HTML do zero.' },
    },
    {
      title: 'A plateia entra',
      body: 'QR code ou código de 6 dígitos. Sem conta e sem instalar nada.',
      kind: 'phone' as const,
      image: { src: 'assets/decks/join.jpg', alt: 'Tela de entrada no celular: código da aula, nome e a escolha entre padrão, leitor de tela e baixa visão.' },
    },
  ],
  sample: {
    title: 'O ciclo da água',
    lines: [
      'A mesma água circula pelo planeta há bilhões de anos.',
      'Ela evapora do mar, condensa em nuvens, cai como chuva e volta aos rios.',
      'Pergunta para a turma: qual processo forma as nuvens?',
    ],
  },
  note: 'A IA escreve o conteúdo. O comportamento vem de um runtime fixo e testado, então nada quebra na hora de apresentar.',
}

export const bento = {
  eyebrow: 'Recursos',
  title: 'Três telas, uma apresentação',
  lead: 'Cada pessoa vê o que precisa, e ninguém fica exposto na tela grande.',
}

export interface Example {
  deck: string
  title: string
  context: string
  body: string
  tags: string[]
  image: string
  imageAlt: string
}

export const examples: { eyebrow: string; title: string; description: string; items: Example[] } = {
  eyebrow: 'Exemplos reais',
  title: 'Apresentações que já foram para a frente de uma plateia',
  description: 'Abra qualquer uma: é a apresentação de verdade, com as atividades funcionando.',
  items: [
    {
      deck: 'dlw-rio',
      title: 'Digital Learning Week Rio 2026',
      context: 'Palestra · NEES/UFAL e IFAL',
      body: 'Painel 8B com Breno Duarte: materiais didáticos digitais, acessíveis e com IA.',
      tags: ['Palestra', '2 idiomas'],
      image: 'assets/decks/dlw-capa.jpg',
      imageAlt: 'Capa "Materiais didáticos e recursos educacionais digitais", Digital Learning Week Rio 2026.',
    },
    {
      deck: 'oficina-adt',
      title: 'Oficina ADT Studio',
      context: 'Formação docente · IFAL, UNICEF e NEES/UFAL',
      body: 'Quatro horas sobre materiais acessíveis, com escuta da turma do começo ao fim.',
      tags: ['87 slides', 'Enquetes e murais'],
      image: 'assets/decks/oficina-capa.jpg',
      imageAlt: 'Capa da Oficina ADT Studio desenhada como um quadro de sala de aula.',
    },
    {
      deck: 'pmbok-completo',
      title: 'PMBOK 7',
      context: 'Aula · Governança de TI, IFAL',
      body: 'Aula do Prof. Augusto César com uma atividade depois de cada conteúdo.',
      tags: ['38 slides', '13 atividades'],
      image: 'assets/decks/pmbok-capa.jpg',
      imageAlt: 'Capa "PMBOK 7: entrega de valor que começa na governança".',
    },
    {
      deck: 'electron',
      title: 'Electron',
      context: 'Seminário · IFAL Maceió',
      body: 'Cinco apresentadores, um tema de desktop e enquetes de múltipla escolha.',
      tags: ['39 slides', '5 apresentadores'],
      image: 'assets/decks/electron-capa.jpg',
      imageAlt: 'Capa do seminário de Electron imitando uma área de trabalho de computador.',
    },
    {
      deck: 'html-basico',
      title: 'HTML do zero',
      context: 'Aula · Informática',
      body: 'Os alunos escrevem o primeiro código no celular e veem o resultado na hora.',
      tags: ['Código ao vivo', 'Lacunas'],
      image: 'assets/decks/html-codigo.jpg',
      imageAlt: 'Atividade "Escreva seu primeiro título e parágrafo" com editor de código e resultado.',
    },
    {
      deck: 'ciclo-da-agua',
      title: 'O ciclo da água',
      context: 'Aula · Ciências, ensino fundamental',
      body: 'Mural, quizzes e desenho, com tradução para o inglês.',
      tags: ['Mural', 'Quizzes'],
      image: 'assets/decks/ciclo-capa.jpg',
      imageAlt: 'Capa "O ciclo da água" com o diagrama de evaporação, condensação, precipitação e coleta.',
    },
  ],
}

export const numbers = {
  title: 'Testado antes de subir ao palco',
  items: [
    { value: '3.000', unit: '', label: 'celulares numa mesma sala' },
    { value: '~80', unit: 'ms', label: 'para a troca de slide chegar a todos' },
    { value: '~2,3', unit: 's', label: 'para abrir no celular em 3G lento' },
    { value: '0', unit: '', label: 'contas e instalações para quem assiste' },
  ],
  caption: 'Testes de carga do runtime, novembro de 2026.',
}

export const faq = [
  {
    q: 'Quem assiste precisa instalar algo?',
    a: 'Não. Basta ler o QR code ou digitar o código de 6 dígitos no navegador do celular. Não precisa de conta.',
  },
  {
    q: 'Funciona com internet ruim?',
    a: 'A página de quem assiste abre em cerca de 2,3 s numa conexão 3G lenta e volta sozinha se a conexão cair.',
  },
  {
    q: 'É acessível para quem é cego ou tem baixa visão?',
    a: 'Sim. Com leitor de tela, a apresentação vira texto organizado por títulos (VoiceOver, TalkBack, NVDA). Em baixa visão, o slide amplia até 250%, com mais contraste e leitura em voz alta.',
  },
  {
    q: 'Já posso usar?',
    a: 'O Apresenta.ai está em testes com professores e palestrantes pelo Programa Centelha Alagoas. Deixe seu contato no formulário e a equipe fala com você.',
  },
]

export const contact = {
  eyebrow: 'Programa Centelha Alagoas',
  titleLead: 'Estamos construindo isso com quem',
  titleMarked: 'apresenta',
  lead: 'Conte como você usaria e fale com a equipe. Leva um minuto.',
  roles: [
    { id: 'professor', label: 'Professor(a)' },
    { id: 'palestrante', label: 'Palestrante' },
    { id: 'empresa', label: 'Empresa ou treinamento' },
    { id: 'estudante', label: 'Estudante' },
    { id: 'outro', label: 'Outro' },
  ],
  wouldUse: [
    { id: 'sim', label: 'Com certeza' },
    { id: 'talvez', label: 'Talvez' },
    { id: 'nao', label: 'Não agora' },
  ],
  consent: 'Autorizo a equipe do Apresenta.ai a usar este contato só para falar sobre o projeto (LGPD).',
  submit: 'Enviar feedback',
  success: 'Obrigado! Se deixou contato, a equipe fala com você em breve.',
  // Contato direto (e-mail ou WhatsApp) mostrado ao lado do formulário. Vazio até a equipe definir.
  direct: null as null | { label: string; href: string; text: string },
}

export interface FeatureStory {
  id: string
  eyebrow: string
  title: string
  body: string
  points: string[]
  fill: string
  shots: Shot[]
}

/** Recursos de quem assiste: um por linha, com telas reais. */
export const audienceFeatures: { eyebrow: string; title: string; lead: string; items: FeatureStory[] } = {
  eyebrow: 'Para quem assiste',
  title: 'Cada pessoa participa do jeito que consegue',
  lead: 'Quem tem vergonha, quem tem TEA, quem não enxerga o projetor: todo mundo tem um caminho pelo próprio celular.',
  items: [
    {
      id: 'perguntas',
      eyebrow: 'Perguntas',
      title: 'Perguntar sem se expor',
      body: 'A pessoa escolhe quem vê a pergunta antes de enviar. Por padrão, só quem apresenta. Para o aluno tímido, ansioso ou com TEA, levantar a mão deixa de ser uma barreira.',
      points: [
        'Só o professor: pergunta e nome vão só para o celular de quem apresenta',
        'Ninguém sabe que fui eu: chega sem nome, nem o professor vê',
        'A turma, com ou sem o meu nome, quando a pessoa quiser compartilhar',
      ],
      fill: 'bg-fill-lilac',
      shots: [
        { src: 'assets/decks/phone-ask.jpg', alt: 'Bandeja "Perguntas e comentários" no celular: campo da pergunta e a escolha "Só o professor", "A turma, sem o meu nome" ou "A turma, com o meu nome".' },
        { src: 'assets/decks/remote-perguntas.jpg', alt: 'Celular de quem apresenta, aba Perguntas: uma pergunta nova marcada "Só o professor", com os botões Responder e Respondida.' },
      ],
    },
    {
      id: 'sinais',
      eyebrow: 'Sinais de um toque',
      title: 'Avisar que se perdeu, sem interromper',
      body: '"Não entendi", "Explicar mais devagar" e "Preciso de ajuda" chegam ao celular de quem apresenta, que vibra. O projetor mostra no máximo um número, nunca quem pediu.',
      points: [
        'Rodada de perguntas: cada um responde "Tenho dúvida" ou "Tudo certo"',
        'Contagem sem nomes, dos últimos 3 minutos',
        '"Tudo certo" encerra o pedido quando a dúvida passa',
      ],
      fill: 'bg-fill-cyan',
      shots: [
        { src: 'assets/decks/phone-quiz.jpg', alt: 'Celular de um aluno no quiz, com os botões Perguntar e Explicar mais devagar sempre na base da tela.' },
        { src: 'assets/decks/remote-assist.jpg', alt: 'Celular de quem apresenta com o aviso "Pergunta nova" no topo, o slide atual e as ferramentas de caneta e laser.' },
      ],
    },
    {
      id: 'ajustes',
      eyebrow: 'Ajustes para todos',
      title: 'A aula se ajusta a cada um, só no aparelho dele',
      body: 'Os ajustes ficam no celular de quem escolheu. Ninguém mais vê, e quem apresenta não precisa preparar nada a mais.',
      points: [
        'Leitura facilitada: mais espaço entre letras e linhas, para quem tem dislexia',
        'Modo calmo: nada se mexe sozinho, sem vibração e sem contadores, para quem tem TEA ou sensibilidade a estímulos',
        'Fundo creme, texto maior e mais contraste',
        'Aviso de atividade e roteiro da aula, para saber o que vem a seguir',
      ],
      fill: 'bg-fill-peach',
      shots: [
        { src: 'assets/decks/phone-ajustes2.jpg', alt: 'Painel de acessibilidade no celular com Tamanho do texto, Mais contraste, Leitura facilitada, Fundo creme, Modo calmo e Roteiro da aula.' },
        { src: 'assets/decks/phone-calm.jpg', alt: 'Mural da turma no celular com fundo creme e leitura facilitada, e o aviso "Agora: atividade (Mural). Responda aqui no celular."' },
      ],
    },
    {
      id: 'acessivel',
      eyebrow: 'Cegos e baixa visão',
      title: 'Na mesma aula, ao mesmo tempo',
      body: 'Com leitor de tela, a apresentação vira texto organizado por títulos e o quiz vira uma lista de opções. Em baixa visão, o slide amplia até 250%, com a descrição em letra grande e leitura em voz alta.',
      points: [
        'Funciona com VoiceOver, TalkBack e NVDA',
        'A IA escreve um rascunho da descrição de cada slide; quem apresenta revisa e aprova',
        'A descrição nunca entrega a resposta de uma atividade',
      ],
      fill: 'bg-fill-pink',
      shots: [
        { src: 'assets/decks/phone-reader.jpg', alt: 'Modo leitor de tela: "Slide 7 de 10: Qual processo forma as nuvens?" em texto, com as opções do quiz em lista.' },
        { src: 'assets/decks/phone-lowvision.jpg', alt: 'Modo baixa visão: a descrição do slide em letra grande, com Repetir a descrição e Ler em voz alta.' },
      ],
    },
  ],
}

export interface PresenterFeature {
  icon: string
  title: string
  body: string
  source?: string
}

/** Recursos de quem apresenta, em cartões. */
export const presenterFeatures: { eyebrow: string; title: string; lead: string; image: Shot; items: PresenterFeature[] } = {
  eyebrow: 'Para quem apresenta',
  title: 'Um assistente no seu bolso',
  lead: 'O seu celular passa os slides, mostra as notas, desenha no projetor e recebe tudo o que a plateia envia.',
  image: {
    src: 'assets/decks/remote-turma.jpg',
    alt: 'Celular de quem apresenta, aba Turma: 8 conectados, cada aluno com o slide em que está e quantas atividades respondeu.',
  },
  items: [
    {
      icon: 'notes',
      title: 'Notas que viram roteiro de fala',
      body: 'Cada trecho das notas se liga a um passo do slide e acende na hora certa, no modo apresentador e no celular.',
      source: 'Usado nos 142 trechos do seminário de Electron',
    },
    {
      icon: 'modes',
      title: 'Quatro jeitos de usar o celular',
      body: 'Assistente, Passador (só voltar e avançar), Notas em letra grande ou o Slide deitado para desenhar.',
    },
    {
      icon: 'pen',
      title: 'Caneta e laser no projetor',
      body: 'O que você desenha aparece no projetor e no celular de quem acompanha de longe.',
    },
    {
      icon: 'shield',
      title: 'O projetor não expõe ninguém',
      body: 'A tela grande mostra só totais. Quem respondeu o quê fica no seu celular, então dá para gravar a apresentação.',
    },
    {
      icon: 'mic',
      title: 'Modo palestra',
      body: 'Perguntas moderadas, abertas só nos momentos que você escolhe, e entrada sem nome para plateias grandes.',
    },
    {
      icon: 'globe',
      title: 'Dois idiomas, claro e escuro',
      body: 'Português e inglês na mesma apresentação; cada pessoa escolhe o idioma e o tema no próprio celular.',
      source: 'Usado na Digital Learning Week Rio 2026',
    },
  ],
}

export const activities = {
  eyebrow: 'Atividades',
  title: 'Oito jeitos de a plateia participar',
  items: [
    { name: 'Quiz', body: 'Uma resposta certa e a explicação.' },
    { name: 'Enquete', body: 'Uma ou várias escolhas, sem certo ou errado.' },
    { name: 'Mural', body: 'Ideias curtas em colunas, com apoio dos colegas.' },
    { name: 'Ligar pares', body: 'Cada termo com o seu significado.' },
    { name: 'Ordenar', body: 'Os passos de um processo na ordem certa.' },
    { name: 'Lacunas', body: 'Completar um texto ou um código.' },
    { name: 'Código ao vivo', body: 'HTML e CSS no celular, com verificação.' },
    { name: 'Check-in', body: 'Como está a prática, no meio da oficina.' },
  ],
}
