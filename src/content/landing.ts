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
  primary: { label: 'Ver uma apresentação real', href: deckUrl('apresenta') },
  secondary: { label: 'Quero testar', href: '#contato' },
  projector: {
    src: 'assets/decks/proj-hero.jpg',
    alt: 'Projetor na Oficina ADT Studio com a enquete "O que te trouxe a esta oficina?": 6 de 6 responderam, metade quer tornar o próprio material acessível.',
  } as Shot,
  phones: [
    { src: 'assets/decks/phone-poll.jpg', alt: 'Celular de um participante com a mesma enquete e o voto registrado em "Quero tornar meu material acessível".' },
    { src: 'assets/decks/phone-ask.jpg', alt: 'Celular de um participante escrevendo uma pergunta com a opção "Só o professor" marcada.' },
  ] as Shot[],
  joinChip: 'QR code ou código de 6 dígitos',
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
      deck: 'electron',
      title: 'Seminário Electron (IFAL)',
      context: 'Seminário · IFAL Maceió',
      body: 'Cinco apresentadores, um tema de desktop e enquetes de múltipla escolha.',
      tags: ['39 slides', '5 apresentadores'],
      image: 'assets/decks/electron-capa.jpg',
      imageAlt: 'Capa do seminário de Electron imitando uma área de trabalho de computador.',
    },
  ],
}

export const faq = [
  {
    q: 'Quem assiste precisa instalar algo?',
    a: 'Não. Basta ler o QR code ou digitar o código de 6 dígitos no navegador do celular. Não precisa de conta.',
  },
  {
    q: 'Funciona sem internet?',
    a: 'Sim. Sem internet, o seu computador abre a sala na rede Wi-Fi da escola (ou num roteador ou hotspot) e o QR code já leva os celulares até ela. Com internet ruim, a página de quem assiste abre em poucos segundos e volta sozinha se a conexão cair.',
  },
  {
    q: 'É acessível para quem é cego ou tem baixa visão?',
    a: 'Sim. Com leitor de tela, a apresentação vira texto organizado por títulos (VoiceOver, TalkBack, NVDA). Em baixa visão, o slide amplia até 250%, com mais contraste e leitura em voz alta.',
  },
  {
    q: 'Quem vê as perguntas da plateia?',
    a: 'Quem pergunta escolhe: só quem apresenta, a turma sem o nome ou a turma com o nome. O padrão é só quem apresenta.',
  },
  {
    q: 'Preciso ficar no computador para passar os slides?',
    a: 'Não. Seu celular vira o controle, e o projetor pode ser qualquer TV ou projetor com navegador.',
  },
  {
    q: 'Dá para apresentar em outro idioma?',
    a: 'Sim. Os slides podem ganhar uma versão traduzida, e cada pessoa escolhe o idioma no próprio celular.',
  },
  {
    q: 'Já posso usar?',
    a: 'Ainda não para todos: estamos em testes internos com um grupo seleto de professores e palestrantes. Se quiser fazer parte, preencha o formulário abaixo.',
  },
]

export const contact = {
  eyebrow: 'Programa Centelha Alagoas',
  titleLead: 'Estamos construindo isso com quem',
  titleMarked: 'apresenta',
  lead: 'Conte como você usaria e fale com a equipe. Leva um minuto.',
  roles: [
    { id: 'professor', label: 'Professor(a)' },
    { id: 'escola', label: 'Escola ou instituição' },
    { id: 'palestrante', label: 'Palestrante ou apresentador(a)' },
    { id: 'outro', label: 'Outro' },
  ],
  wouldUse: [
    { id: 'sim', label: 'Quero participar' },
    { id: 'talvez', label: 'Quero saber mais' },
    { id: 'nao', label: 'Agora não' },
  ],
  consent: 'Autorizo a equipe do Apresenta.ai a usar este contato só para falar sobre o projeto (LGPD).',
  submit: 'Quero testar',
  success: 'Obrigado! Se deixou contato, a equipe fala com você em breve.',
  // Contato direto (e-mail ou WhatsApp) mostrado ao lado do formulário. Vazio até a equipe definir.
  direct: null as null | { label: string; href: string; text: string },
}
