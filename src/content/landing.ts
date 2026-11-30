// Texto da página inicial (redesenho para o Centelha AL). Uma fonte só para
// as seções em src/components/landing/. Imagens em public/assets/decks/.

/** Onde as apresentações publicadas e o formulário de contato vivem. */
export const RUNTIME_URL: string =
  (import.meta.env.VITE_RUNTIME_URL as string | undefined) ?? 'https://apresenta-deck.eliezirneto.workers.dev'

export const deckUrl = (deck: string) => `${RUNTIME_URL}/?deck=${deck}`

export const hero = {
  eyebrow: 'Apresentações ao vivo · feitas com IA',
  title: 'A plateia já está no celular.',
  titleAccent: 'Faça ela participar.',
  lead: 'O Apresenta.ai transforma o seu conteúdo em apresentações interativas. Quem assiste entra pelo QR code, responde, pergunta e acompanha do próprio lugar, inclusive quem é cego ou tem baixa visão.',
  primary: { label: 'Ver uma apresentação de exemplo', href: deckUrl('apresenta') },
  secondary: { label: 'Fale com a gente', href: '#contato' },
  proof: 'Usado em aulas no IFAL, em formação docente com UNICEF e NEES/UFAL e na Digital Learning Week Rio 2026.',
  image: 'assets/decks/apresenta-sala.jpg',
  imageAlt:
    'Uma apresentação do Apresenta.ai: no centro, o projetor com o slide do ciclo da água; à esquerda, o celular do professor com os controles; à direita, o celular de um aluno acompanhando o mesmo slide.',
}

export const problem = {
  eyebrow: 'O problema',
  title: 'Slides foram feitos para alguém só falar.',
  items: [
    {
      title: 'A plateia assiste calada.',
      body: 'Em uma aula, palestra ou treinamento, quem tem dúvida não pergunta e quem se perdeu não avisa. Quem apresenta só descobre no fim, se descobrir.',
    },
    {
      title: 'Interagir dá trabalho demais.',
      body: 'Quiz num app, enquete em outro, QR code num terceiro. Cada ferramenta pede conta, e a apresentação para enquanto todo mundo troca de tela.',
    },
    {
      title: 'Acessibilidade fica para depois.',
      body: 'Um slide projetado não chega a quem é cego ou tem baixa visão. A Lei Brasileira de Inclusão exige o acesso, mas preparar outra versão do material raramente cabe no tempo de quem apresenta.',
    },
  ],
}

export const how = {
  eyebrow: 'Como funciona',
  title: 'Do seu conteúdo a uma apresentação viva',
  steps: [
    { title: 'Você escreve', body: 'Texto, roteiro ou o material que você já tem.' },
    {
      title: 'A IA organiza',
      body: 'Divide em slides, propõe atividades e escreve descrições acessíveis. Você revisa e aprova cada uma.',
    },
    {
      title: 'Os recursos já vêm prontos',
      body: 'Quiz, enquete, mural, perguntas e modo acessível funcionam igual em qualquer apresentação.',
    },
    { title: 'A plateia entra', body: 'QR code ou código de 6 dígitos. Sem conta e sem instalar nada.' },
  ],
  note: 'A IA escreve o conteúdo. O comportamento vem de um runtime fixo e testado, então nada quebra na hora de apresentar.',
}

export const screens = {
  eyebrow: 'Três telas, uma apresentação',
  title: 'Cada um vê o que precisa',
  items: [
    {
      icon: 'projector',
      title: 'Projetor',
      body: 'O slide e só os totais da plateia. Pode ser gravado sem expor ninguém.',
    },
    {
      icon: 'remote',
      title: 'Seu celular',
      body: 'Passa os slides, mostra as notas, desenha no projetor e recebe as perguntas.',
    },
    {
      icon: 'phone',
      title: 'Celular de quem assiste',
      body: 'Acompanha, amplia, responde e pergunta sem se expor.',
    },
  ],
  image: 'assets/decks/apresenta-aluno.jpg',
  imageAlt:
    'Slide "Cada aluno acompanha do lugar dele": o slide do ciclo da água ao lado do celular de um aluno, com os botões Perguntar e Explicar mais devagar.',
}

export const audiences = {
  eyebrow: 'Para quem',
  title: 'Da sala de aula ao auditório',
  groups: [
    {
      id: 'aula',
      label: 'Sala de aula',
      title: 'A turma inteira participa ao mesmo tempo',
      points: [
        'Quiz, enquete, mural, ligar pares, ordenar, lacunas e código ao vivo',
        'O que cada aluno respondeu, só no celular do professor',
        'Aula aberta depois para rever no próprio ritmo',
      ],
      image: 'assets/decks/pmbok-ligar.jpg',
      imageAlt: 'Atividade "Ligue cada nível à pergunta que ele responde", da aula de PMBOK.',
    },
    {
      id: 'palestra',
      label: 'Palestras e eventos',
      title: 'Perguntas da plateia, na hora certa',
      points: [
        'Modo palestra: perguntas moderadas, abertas só nos momentos que você escolhe',
        'Entrada sem nome, em segundos, pelo QR code',
        'Testado com 3.000 celulares na mesma sala',
      ],
      image: 'assets/decks/dlw-taxonomia.jpg',
      imageAlt: 'Slide da Digital Learning Week Rio 2026 sobre imersividade e aprendizagem ativa.',
    },
    {
      id: 'empresa',
      label: 'Empresas e treinamentos',
      title: 'Escute a equipe enquanto apresenta',
      points: [
        'Enquetes e murais de escuta, check-in nas práticas',
        'Avaliação no fim, com resultados em CSV',
        'O seu tema e a sua marca em todas as telas',
      ],
      image: 'assets/decks/oficina-enquete.jpg',
      imageAlt: 'Enquete "O que te trouxe a esta oficina?" no tema sala de aula, com as opções no quadro de cortiça.',
    },
    {
      id: 'acesso',
      label: 'Acessibilidade',
      title: 'Ninguém fica de fora',
      points: [
        'Leitor de tela: a apresentação vira texto por títulos (VoiceOver, TalkBack, NVDA)',
        'Baixa visão: slide ampliado até 250%, mais contraste e leitura em voz alta',
        'Leitura facilitada, fundo creme e modo calmo; contraste AA no claro e no escuro',
      ],
      image: 'assets/decks/apresenta-capa.jpg',
      imageAlt: 'Capa da apresentação dos recursos do Apresenta.ai: "Não apresente slides. Dê aulas vivas."',
    },
  ],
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
      context: 'Painel 8B · Breno Duarte, NEES/UFAL e IFAL',
      body: 'Materiais didáticos digitais, acessíveis e com IA. Em português e inglês.',
      tags: ['Palestra', '2 idiomas', 'Claro e escuro'],
      image: 'assets/decks/dlw-capa.jpg',
      imageAlt: 'Capa "Materiais didáticos e recursos educacionais digitais", Digital Learning Week Rio 2026.',
    },
    {
      deck: 'oficina-adt',
      title: 'Oficina ADT Studio',
      context: 'Formação docente · IFAL, UNICEF e NEES/UFAL',
      body: 'Quatro horas sobre materiais didáticos acessíveis, com escuta da turma do começo ao fim.',
      tags: ['87 slides', 'Enquetes e murais', 'Check-in nas práticas'],
      image: 'assets/decks/oficina-capa.jpg',
      imageAlt: 'Capa da Oficina ADT Studio desenhada como um quadro de sala de aula.',
    },
    {
      deck: 'pmbok-completo',
      title: 'PMBOK 7',
      context: 'Governança de TI · Prof. Augusto César, IFAL',
      body: 'Uma atividade depois de cada conteúdo para a turma praticar na hora.',
      tags: ['38 slides', '13 atividades', 'Animações por passo'],
      image: 'assets/decks/pmbok-capa.jpg',
      imageAlt: 'Capa "PMBOK 7: entrega de valor que começa na governança".',
    },
    {
      deck: 'electron',
      title: 'Electron',
      context: 'Seminário de frameworks · IFAL Maceió',
      body: 'Cinco apresentadores e um tema de desktop, com enquetes de múltipla escolha.',
      tags: ['39 slides', '5 apresentadores', 'Tema desktop'],
      image: 'assets/decks/electron-capa.jpg',
      imageAlt: 'Capa do seminário de Electron imitando uma área de trabalho de computador.',
    },
    {
      deck: 'html-basico',
      title: 'HTML do zero',
      context: 'Informática · primeira aula',
      body: 'Os alunos escrevem o primeiro código no celular e veem o resultado na hora.',
      tags: ['Laboratório de código', 'Lacunas', 'Ligar e ordenar'],
      image: 'assets/decks/html-codigo.jpg',
      imageAlt: 'Atividade "Escreva seu primeiro título e parágrafo" com editor de código e resultado.',
    },
    {
      deck: 'ciclo-da-agua',
      title: 'O ciclo da água',
      context: 'Ciências · ensino fundamental',
      body: 'Mural, quizzes e desenho, com tradução para o inglês.',
      tags: ['Mural', 'Quizzes', 'Inglês'],
      image: 'assets/decks/ciclo-capa.jpg',
      imageAlt: 'Capa "O ciclo da água" com o diagrama de evaporação, condensação, precipitação e coleta.',
    },
  ],
}

export const numbers = {
  eyebrow: 'Testado antes de subir ao palco',
  items: [
    { value: '3.000', label: 'celulares numa mesma sala no teste de carga' },
    { value: '~80 ms', label: 'para a troca de slide chegar a todos' },
    { value: '~2,3 s', label: 'para abrir no celular em 3G lento' },
    { value: '0', label: 'contas e instalações para quem assiste' },
  ],
}

export const contact = {
  eyebrow: 'Centelha AL',
  title: 'Estamos construindo isso com quem apresenta.',
  lead: 'O Apresenta.ai está no Programa Centelha Alagoas. Conte como você usaria e fale com a equipe.',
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
  consent: 'Autorizo a equipe do Apresenta.ai a usar este contato só para falar sobre o projeto.',
  success: 'Obrigado! Se deixou contato, a equipe fala com você em breve.',
  // Contato direto (e-mail ou WhatsApp) mostrado ao lado do formulário. Vazio até a equipe definir.
  direct: null as null | { label: string; href: string; text: string },
}
