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

/* ------------------------------------------------------------------------------------------
 * Página inicial (Cosmos) em três idiomas. O português acima continua valendo para a página
 * /participe e o ContactForm; a Cosmos lê daqui com `useLanding()` (src/content/use-landing.ts).
 * Os ids (deck, role, wouldUse) são os mesmos em todos os idiomas: o Worker só aceita esses.
 * ------------------------------------------------------------------------------------------ */

export interface LandingContent {
  demoLink: string
  examples: { eyebrow: string; title: string; description: string; items: { deck: string; title: string; context: string; image: string; imageAlt: string }[] }
  faq: { q: string; a: string }[]
  roles: { id: string; label: string }[]
  wouldUse: { id: string; label: string }[]
  consent: string
}

const EXAMPLE_IMAGES = { 'dlw-rio': 'assets/decks/dlw-capa.jpg', 'oficina-adt': 'assets/decks/oficina-capa.jpg', electron: 'assets/decks/electron-capa.jpg' }

export const LANDING: Record<'pt' | 'en' | 'es', LandingContent> = {
  pt: {
    demoLink: 'Ver uma apresentação real',
    examples: {
      eyebrow: examples.eyebrow,
      title: examples.title,
      description: examples.description,
      items: examples.items.map(({ deck, title, context, image, imageAlt }) => ({ deck, title, context, image, imageAlt })),
    },
    faq,
    roles: contact.roles,
    wouldUse: contact.wouldUse,
    consent: contact.consent,
  },
  en: {
    demoLink: 'See a real presentation',
    examples: {
      eyebrow: 'Real examples',
      title: 'Presentations that have already faced an audience',
      description: 'Open any of them: it is the real presentation, with the activities working.',
      items: [
        { deck: 'dlw-rio', title: 'Digital Learning Week Rio 2026', context: 'Talk · NEES/UFAL and IFAL', image: EXAMPLE_IMAGES['dlw-rio'], imageAlt: 'Cover "Digital learning materials and educational resources", Digital Learning Week Rio 2026.' },
        { deck: 'oficina-adt', title: 'ADT Studio Workshop', context: 'Teacher training · IFAL, UNICEF and NEES/UFAL', image: EXAMPLE_IMAGES['oficina-adt'], imageAlt: 'Cover of the ADT Studio Workshop, drawn as a classroom board.' },
        { deck: 'electron', title: 'Electron Seminar (IFAL)', context: 'Seminar · IFAL Maceió', image: EXAMPLE_IMAGES.electron, imageAlt: 'Cover of the Electron seminar, styled as a computer desktop.' },
      ],
    },
    faq: [
      { q: 'Does the audience need to install anything?', a: 'No. They scan the QR code or type the 6-digit code in their phone’s browser. No account needed.' },
      { q: 'Does it work without internet?', a: 'Yes. Without internet, your computer opens the room on the school’s Wi-Fi (or on a router or hotspot), and the QR code takes phones straight to it. On a weak connection, the audience page opens in a few seconds and reconnects on its own if the connection drops.' },
      { q: 'Is it accessible to people who are blind or have low vision?', a: 'Yes. With a screen reader, the presentation becomes text organised by headings (VoiceOver, TalkBack, NVDA). In low vision mode, the slide zooms up to 250%, with more contrast and read-aloud.' },
      { q: 'Who sees the audience’s questions?', a: 'Whoever asks chooses: only the presenter, the class without their name, or the class with their name. The default is only the presenter.' },
      { q: 'Do I have to stay at the computer to change slides?', a: 'No. Your phone becomes the remote, and the projector can be any TV or projector with a browser.' },
      { q: 'Can I present in another language?', a: 'Yes. Slides can have a translated version, and each person picks the language on their own phone.' },
      { q: 'Can I use it already?', a: 'Not for everyone yet: we are in internal testing with a select group of teachers and speakers. If you want to join, fill in the form below.' },
    ],
    roles: [
      { id: 'professor', label: 'Teacher' },
      { id: 'escola', label: 'School or institution' },
      { id: 'palestrante', label: 'Speaker or presenter' },
      { id: 'outro', label: 'Other' },
    ],
    wouldUse: [
      { id: 'sim', label: 'I want to join' },
      { id: 'talvez', label: 'I want to know more' },
      { id: 'nao', label: 'Not now' },
    ],
    consent: 'I allow the Apresenta.ai team to use this contact only to talk about the project (LGPD).',
  },
  es: {
    demoLink: 'Ver una presentación real',
    examples: {
      eyebrow: 'Ejemplos reales',
      title: 'Presentaciones que ya estuvieron frente a un público',
      description: 'Abre cualquiera: es la presentación de verdad, con las actividades funcionando.',
      items: [
        { deck: 'dlw-rio', title: 'Digital Learning Week Rio 2026', context: 'Charla · NEES/UFAL e IFAL', image: EXAMPLE_IMAGES['dlw-rio'], imageAlt: 'Portada "Materiales didácticos y recursos educativos digitales", Digital Learning Week Rio 2026.' },
        { deck: 'oficina-adt', title: 'Taller ADT Studio', context: 'Formación docente · IFAL, UNICEF y NEES/UFAL', image: EXAMPLE_IMAGES['oficina-adt'], imageAlt: 'Portada del Taller ADT Studio, dibujada como una pizarra de aula.' },
        { deck: 'electron', title: 'Seminario Electron (IFAL)', context: 'Seminario · IFAL Maceió', image: EXAMPLE_IMAGES.electron, imageAlt: 'Portada del seminario de Electron, como un escritorio de computadora.' },
      ],
    },
    faq: [
      { q: '¿El público necesita instalar algo?', a: 'No. Basta con leer el código QR o escribir el código de 6 dígitos en el navegador del celular. No hace falta cuenta.' },
      { q: '¿Funciona sin internet?', a: 'Sí. Sin internet, tu computadora abre la sala en la red Wi-Fi de la escuela (o en un router o hotspot), y el código QR lleva los celulares directamente a ella. Con una conexión débil, la página del público abre en pocos segundos y se reconecta sola si la conexión se cae.' },
      { q: '¿Es accesible para personas ciegas o con baja visión?', a: 'Sí. Con lector de pantalla, la presentación se convierte en texto organizado por títulos (VoiceOver, TalkBack, NVDA). En baja visión, la diapositiva se amplía hasta 250%, con más contraste y lectura en voz alta.' },
      { q: '¿Quién ve las preguntas del público?', a: 'Quien pregunta elige: solo quien presenta, la clase sin su nombre o la clase con su nombre. Por defecto, solo quien presenta.' },
      { q: '¿Tengo que quedarme en la computadora para pasar las diapositivas?', a: 'No. Tu celular se convierte en el control, y el proyector puede ser cualquier TV o proyector con navegador.' },
      { q: '¿Se puede presentar en otro idioma?', a: 'Sí. Las diapositivas pueden tener una versión traducida, y cada persona elige el idioma en su propio celular.' },
      { q: '¿Ya lo puedo usar?', a: 'Todavía no para todos: estamos en pruebas internas con un grupo selecto de docentes y presentadores. Si quieres participar, completa el formulario de abajo.' },
    ],
    roles: [
      { id: 'professor', label: 'Docente' },
      { id: 'escola', label: 'Escuela o institución' },
      { id: 'palestrante', label: 'Conferencista o presentador(a)' },
      { id: 'outro', label: 'Otro' },
    ],
    wouldUse: [
      { id: 'sim', label: 'Quiero participar' },
      { id: 'talvez', label: 'Quiero saber más' },
      { id: 'nao', label: 'Ahora no' },
    ],
    consent: 'Autorizo al equipo de Apresenta.ai a usar este contacto solo para hablar del proyecto (LGPD).',
  },
}
