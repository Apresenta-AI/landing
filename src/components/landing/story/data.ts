// Roteiro da história com rolagem (spec em .context/landing-redesign/scroll-story/spec.md).
// Câmera: foco (fx, fy) em % da cena 1600×900, zoom z (1 = a altura da cena enche o palco)
// e âncora (ax, ay) em % do palco: onde o foco cai na tela.

export type RoomId = 'sala' | 'teatro' | 'empresa'

export interface Cam {
  fx: number
  fy: number
  z: number
  ax: number
  ay: number
}
const cam = (fx: number, fy: number, z: number, ax: number, ay: number): Cam => ({ fx, fy, z, ax, ay })

export interface Shot {
  src: string
  alt: string
  label: string
}

const S = {
  poll: { src: 'assets/decks/phone-poll.jpg', alt: 'Celular de quem assiste com a enquete “O que te trouxe a esta oficina?” e as opções para votar.' },
  ask: { src: 'assets/decks/phone-ask.jpg', alt: 'Celular com uma pergunta escrita e a escolha de quem vê: só o professor, a turma sem o nome ou a turma com o nome.' },
  slow: { src: 'assets/decks/phone-slow.jpg', alt: 'Celular de quem assiste com o botão “Explicar mais devagar” tocado.' },
  sinais: { src: 'assets/decks/remote-sinais.jpg', alt: 'Celular de quem apresenta mostrando “Explicar mais devagar: 2”, sem nomes.' },
  reader: { src: 'assets/decks/phone-reader.jpg', alt: 'O mesmo slide no celular, como texto organizado por títulos para leitor de tela.' },
  ajustes: { src: 'assets/decks/phone-ajustes2.jpg', alt: 'Painel de ajustes de leitura no celular: modo calmo, leitura facilitada, fundo creme e texto maior.' },
  dlw: { src: 'assets/decks/phone-dlw.jpg', alt: 'Celular acompanhando a palestra da Digital Learning Week em inglês.' },
  lowvision: { src: 'assets/decks/phone-lowvision.jpg', alt: 'Celular em modo baixa visão: slide ampliado e descrição em letra grande.' },
  electron: { src: 'assets/decks/phone-electron.jpg', alt: 'Celular com a enquete “Você já ouviu falar de Electron?”.' },
  perguntas: { src: 'assets/decks/remote-perguntas.jpg', alt: 'Celular de quem apresenta com a lista de perguntas recebidas e o botão Projetar.' },
}

export const SLIDES = {
  oficinaEnquete: 'assets/decks/oficina-enquete.jpg',
  projHero: 'assets/decks/proj-hero.jpg',
  dlwCapa: 'assets/decks/dlw-capa.jpg',
  dlwTax: 'assets/decks/dlw-taxonomia.jpg',
  electronCapa: 'assets/decks/electron-capa.jpg',
  electronEnquete: 'assets/decks/electron-enquete.jpg',
}

/** O que a cena mostra num passo (e, se houver, no segundo momento "b"). */
export interface SceneState {
  slide: string
  /** tela de cada pessoa (id → imagem); quem não está aqui fica apagado */
  phones: Record<string, string>
  /** quem recebe o anel e o brilho */
  ring?: string[]
  /** pessoas/apresentador em destaque; o resto escurece */
  spot?: string[]
  /** tela do celular de quem apresenta (se a cena tiver um) */
  presenter?: string
  /** selo "EN" no celular desta pessoa */
  en?: string
}

export interface Step {
  id: string
  room: RoomId
  kind: 'hero' | 'feature' | 'chapter' | 'end'
  /** altura em vh */
  vh: number
  vhMobile?: number
  cam: Cam
  camM: Cam
  /** câmera do momento b no celular (meia-etapa) */
  camMb?: Cam
  side?: 'left' | 'right'
  a: SceneState
  b?: SceneState
  eyebrow?: string
  title?: string
  body?: string
  chip?: string
  source?: string[]
  phones?: Shot[]
  /** miniaturas no celular: a e (opcional) b */
  thumbs?: Shot[]
  veil?: boolean
}

const all = (ids: string[], src: string) => Object.fromEntries(ids.map((i) => [i, src]))
const SALA = ['person-1', 'person-2', 'person-3', 'person-4', 'person-5']
const TEATRO = SALA
const PAL = S.poll.src

export const STEPS: Step[] = [
  {
    id: 'inicio',
    room: 'sala',
    kind: 'hero',
    vh: 100,
    cam: cam(50, 29, 1.0, 66, 40),
    camM: cam(50, 29, 0.78, 50, 84),
    a: { slide: SLIDES.oficinaEnquete, phones: {} },
  },
  {
    id: 'sala-enquete',
    room: 'sala',
    kind: 'feature',
    vh: 130,
    cam: cam(50, 42, 1.05, 66, 50),
    camM: cam(50, 38, 0.78, 50, 33),
    side: 'left',
    a: { slide: SLIDES.oficinaEnquete, phones: all(SALA, PAL) },
    b: { slide: SLIDES.projHero, phones: all(SALA, PAL) },
    eyebrow: 'Sala de aula · 1 de 4',
    title: 'Todo mundo responde ao mesmo tempo',
    body: 'A turma entra pelo QR code ou por um código de 6 dígitos, sem conta e sem instalar nada. O projetor mostra só o total da sala, nunca quem votou em quê.',
    source: ['Telas reais · Oficina ADT Studio'],
    phones: [{ ...S.poll, label: 'Quem assiste' }],
  },
  {
    id: 'sala-pergunta',
    room: 'sala',
    kind: 'feature',
    vh: 100,
    cam: cam(30, 71, 2.2, 34, 52),
    camM: cam(30, 71, 2.0, 50, 35),
    side: 'right',
    a: { slide: SLIDES.projHero, phones: { ...all(SALA, PAL), 'person-1': S.ask.src }, ring: ['person-1'], spot: ['person-1'] },
    eyebrow: 'Sala de aula · 2 de 4',
    title: 'Perguntar sem levantar a mão',
    body: 'Antes de enviar, a pessoa escolhe quem vê. Com “Só o professor”, a pergunta vai direto para o celular de quem apresenta. Para quem é tímido, ansioso ou tem TEA, a dúvida deixa de ficar guardada.',
    chip: 'Só o professor vê',
    source: ['Tela real · Oficina ADT Studio'],
    phones: [{ ...S.ask, label: 'Quem pergunta' }],
  },
  {
    id: 'sala-devagar',
    room: 'sala',
    kind: 'feature',
    vh: 130,
    vhMobile: 120,
    cam: cam(27, 36, 2.0, 40, 56),
    camM: cam(26.4, 51.3, 1.6, 50, 35),
    camMb: cam(27, 30, 1.6, 50, 40),
    side: 'right',
    a: { slide: SLIDES.projHero, phones: { ...all(SALA, PAL), 'person-4': S.slow.src }, ring: ['person-4'], spot: ['person-4', 'presenter'] },
    b: { slide: SLIDES.projHero, phones: { ...all(SALA, PAL), 'person-4': S.slow.src }, ring: ['presenter'], spot: ['person-4', 'presenter'], presenter: S.sinais.src },
    eyebrow: 'Sala de aula · 3 de 4',
    title: 'Se perdeu? Um toque avisa.',
    body: '“Explicar mais devagar” chega ao celular de quem apresenta como uma contagem, sem nomes. A aula não para e ninguém fica exposto.',
    chip: 'Explicar mais devagar: 2',
    source: ['Telas reais · Oficina ADT Studio'],
    phones: [
      { ...S.slow, label: 'Quem assiste' },
      { ...S.sinais, label: 'Quem apresenta' },
    ],
    thumbs: [
      { ...S.slow, label: 'Quem assiste' },
      { ...S.sinais, label: 'Quem apresenta · Explicar mais devagar: 2' },
    ],
  },
  {
    id: 'sala-acessivel',
    room: 'sala',
    kind: 'feature',
    vh: 100,
    vhMobile: 120,
    cam: cam(62, 48, 1.3, 73, 52),
    camM: cam(54, 62, 1.3, 50, 42),
    camMb: cam(73, 51, 1.6, 45, 35),
    side: 'left',
    a: {
      slide: SLIDES.projHero,
      phones: { ...all(SALA, PAL), 'person-3': S.reader.src, 'person-5': S.ajustes.src },
      ring: ['person-3', 'person-5'],
      spot: ['person-3', 'person-5', 'screen'],
    },
    eyebrow: 'Sala de aula · 4 de 4',
    title: 'O mesmo slide, do jeito de cada um',
    body: 'Com leitor de tela, o slide vira texto organizado por títulos (VoiceOver, TalkBack, NVDA). Modo calmo, leitura facilitada, fundo creme e texto maior ficam só no celular de quem escolheu.',
    source: ['Telas reais · Oficina ADT Studio'],
    phones: [
      { ...S.reader, label: 'Leitor de tela' },
      { ...S.ajustes, label: 'Ajustes de leitura' },
    ],
    thumbs: [
      { ...S.reader, label: 'Leitor de tela' },
      { ...S.ajustes, label: 'Modo calmo e leitura facilitada' },
    ],
  },
  {
    id: 'palestra',
    room: 'teatro',
    kind: 'chapter',
    vh: 60,
    cam: cam(50, 50, 1.1, 50, 50),
    camM: cam(58, 70, 1.4, 45, 38),
    a: { slide: SLIDES.dlwCapa, phones: {} },
    eyebrow: '2 · Palestra',
    title: 'Agora num auditório',
    body: 'Plateia grande, gente longe da tela e mais de um idioma. Na tela, a palestra real da Digital Learning Week Rio 2026.',
    veil: true,
  },
  {
    id: 'palestra-idioma',
    room: 'teatro',
    kind: 'feature',
    vh: 100,
    cam: cam(50, 50, 1.0, 48, 50),
    camM: cam(58, 70, 1.4, 45, 38),
    side: 'right',
    a: { slide: SLIDES.dlwCapa, phones: all(TEATRO, S.dlw.src), ring: ['person-3'], en: 'person-3' },
    eyebrow: 'Palestra · 1 de 2',
    title: 'Cada pessoa no seu idioma',
    body: 'Na mesma palestra, quem assiste escolhe português ou inglês e o tema claro ou escuro no próprio celular.',
    chip: 'Teste de carga: 3.000 celulares numa mesma sala',
    source: ['Telas reais · Digital Learning Week Rio 2026', 'Teste de carga · nov. 2026'],
    phones: [{ ...S.dlw, label: 'Celular em inglês' }],
  },
  {
    id: 'palestra-baixa-visao',
    room: 'teatro',
    kind: 'feature',
    vh: 100,
    cam: cam(88.2, 70.3, 1.2, 83.3, 79.1),
    camM: cam(88.2, 70.3, 0.82, 68.9, 48.5),
    side: 'left',
    a: { slide: SLIDES.dlwTax, phones: { ...all(TEATRO, S.dlw.src), 'person-5': S.lowvision.src }, ring: ['person-5'], spot: ['person-5', 'screen'] },
    eyebrow: 'Palestra · 2 de 2',
    title: 'Longe da tela, com o slide na mão',
    body: 'No modo baixa visão, o slide amplia até 250%, com a descrição em letra grande e leitura em voz alta. Quem senta no fundo acompanha como quem está na frente.',
    source: ['Tela real · Oficina ADT Studio'],
    phones: [{ ...S.lowvision, label: 'Modo baixa visão · outra apresentação' }],
  },
  {
    id: 'empresa',
    room: 'empresa',
    kind: 'chapter',
    vh: 60,
    cam: cam(50, 50, 1.1, 50, 50),
    camM: cam(50, 48, 0.78, 50, 36),
    a: { slide: SLIDES.electronCapa, phones: {} },
    eyebrow: '3 · Empresa',
    title: 'E numa reunião de equipe',
    body: 'Treinamentos, reuniões e seminários. Na tela, um seminário real sobre Electron.',
    veil: true,
  },
  {
    id: 'empresa-enquete',
    room: 'empresa',
    kind: 'feature',
    vh: 100,
    cam: cam(50, 48, 1.2, 56, 50),
    camM: cam(50, 48, 0.78, 50, 36),
    side: 'left',
    a: { slide: SLIDES.electronEnquete, phones: all(['person-2', 'person-3', 'person-4'], S.electron.src) },
    eyebrow: 'Empresa · 1 de 2',
    title: 'Ouvir a equipe sem parar a reunião',
    body: 'Enquete, quiz ou mural no meio da apresentação. Cada pessoa responde pelo celular, e a tela mostra o resultado sem o nome de ninguém.',
    source: ['Telas reais · seminário de Electron (IFAL)'],
    phones: [{ ...S.electron, label: 'Quem participa' }],
  },
  {
    id: 'empresa-pergunta',
    room: 'empresa',
    kind: 'feature',
    vh: 130,
    vhMobile: 120,
    cam: cam(33.5, 46.7, 1.75, 42, 56),
    camM: cam(38, 66, 2.0, 50, 35),
    camMb: cam(28, 40, 1.8, 50, 45),
    side: 'right',
    a: {
      slide: SLIDES.electronEnquete,
      phones: { ...all(['person-1', 'person-3', 'person-4'], S.electron.src), 'person-2': S.ask.src },
      ring: ['person-2'],
      spot: ['person-2', 'presenter'],
    },
    b: {
      slide: SLIDES.electronEnquete,
      phones: { ...all(['person-1', 'person-3', 'person-4'], S.electron.src), 'person-2': S.ask.src },
      ring: ['presenter'],
      spot: ['person-2', 'presenter'],
      presenter: S.perguntas.src,
    },
    eyebrow: 'Empresa · 2 de 2',
    title: 'A pergunta que ninguém faria em voz alta',
    body: 'Cada pessoa escolhe quem vê: só quem apresenta, ou o grupo, sem o nome dela. As perguntas chegam ao seu celular, e você decide o que projetar.',
    source: ['Telas reais · Oficina ADT Studio'],
    phones: [
      { ...S.ask, label: 'Quem pergunta' },
      { ...S.perguntas, label: 'Quem apresenta' },
    ],
    thumbs: [
      { ...S.ask, label: 'Quem pergunta' },
      { ...S.perguntas, label: 'Quem apresenta' },
    ],
  },
]

export const ROOMS: Record<RoomId, { label: string; first: string }> = {
  sala: { label: 'Sala de aula', first: 'sala-enquete' },
  teatro: { label: 'Palestra', first: 'palestra' },
  empresa: { label: 'Empresa', first: 'empresa' },
}

/** Cor das bordas além do desenho (até a cena ganhar sangria exportada). */
export const ROOM_FILL: Record<RoomId, { top: string; bottom: string; topDark: string; bottomDark: string }> = {
  sala: { top: '#DFF3FA', bottom: '#FFEBD6', topDark: '#1B1E38', bottomDark: '#171A33' },
  teatro: { top: '#ECE7FF', bottom: '#ECE7FF', topDark: '#1B1E38', bottomDark: '#171A33' },
  empresa: { top: '#ECE7FF', bottom: '#FFEBD6', topDark: '#1B1E38', bottomDark: '#171A33' },
}

export const END_CAM: Cam = cam(50, 50, 1.0, 50, 50)
export const END_CAM_M: Cam = cam(50, 50, 0.82, 50, 50)
