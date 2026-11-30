// Variante de conversão (/participe): uma página só para quem chega por um link
// de campanha (QR code de palestra, e-mail, anúncio). Segue o checklist de
// landing page: título para um cético, um único CTA repetido no fim, prova
// social logo abaixo da dobra, benefícios como resultados e FAQ de objeções.

export const cta = { label: 'Quero testar o Apresenta.ai', href: '#quero-testar' }

export const hero = {
  eyebrow: 'Programa Centelha Alagoas',
  title: 'Sua plateia responde, pergunta e acompanha pelo celular.',
  subtitle:
    'O Apresenta.ai transforma o seu conteúdo numa apresentação interativa. Quem assiste entra por um QR code, sem instalar nada, inclusive quem é cego ou tem baixa visão.',
  reassurance: 'Leva um minuto. Sem cadastro, sem cartão.',
}

export const proof = {
  title: 'Já usado com plateias de verdade',
  names: ['IFAL', 'UNICEF', 'NEES/UFAL', 'Digital Learning Week Rio 2026'],
  stat: { value: '3.000', label: 'celulares na mesma sala, no teste de carga' },
  cases: [
    {
      deck: 'dlw-rio',
      title: 'Digital Learning Week Rio 2026',
      context: 'Palestra · NEES/UFAL e IFAL',
      image: 'assets/decks/dlw-capa.jpg',
      imageAlt: 'Capa da palestra na Digital Learning Week Rio 2026.',
    },
    {
      deck: 'oficina-adt',
      title: 'Oficina ADT Studio',
      context: 'Formação docente · IFAL, UNICEF e NEES/UFAL',
      image: 'assets/decks/oficina-capa.jpg',
      imageAlt: 'Capa da Oficina ADT Studio desenhada como um quadro de sala de aula.',
    },
    {
      deck: 'electron',
      title: 'Seminário de Electron',
      context: 'Seminário · IFAL Maceió',
      image: 'assets/decks/electron-capa.jpg',
      imageAlt: 'Capa do seminário de Electron imitando uma área de trabalho de computador.',
    },
  ],
}

export const benefits = {
  title: 'O que muda na sua próxima apresentação',
  items: [
    {
      title: 'Todo mundo participa, não só quem levanta a mão',
      body: 'Quiz, enquete e mural no celular de cada pessoa. O projetor mostra o total da sala, sem expor ninguém.',
      image: 'assets/decks/phone-poll.jpg',
      imageAlt: 'Celular de uma pessoa da plateia com o voto registrado numa enquete.',
      fill: 'bg-fill-lilac',
    },
    {
      title: 'Você descobre na hora quem se perdeu',
      body: '"Não entendi" e perguntas chegam ao seu celular durante a fala, inclusive de quem nunca perguntaria em voz alta.',
      image: 'assets/decks/remote-sinais.jpg',
      imageAlt: 'Celular de quem apresenta com "Explicar mais devagar: 2" e uma pergunta nova da turma.',
      fill: 'bg-fill-cyan',
    },
    {
      title: 'Ninguém fica de fora',
      body: 'Leitor de tela, baixa visão, leitura facilitada e modo calmo. Cada pessoa escolhe no próprio celular.',
      image: 'assets/decks/phone-reader.jpg',
      imageAlt: 'Modo leitor de tela: o slide como texto, seguido da enquete.',
      fill: 'bg-fill-pink',
    },
    {
      title: 'Pronto sem virar um projeto',
      body: 'Você escreve o conteúdo; a IA monta os slides, as atividades e as descrições acessíveis para você revisar.',
      image: 'assets/decks/describe.jpg',
      imageAlt: 'Revisão das descrições acessíveis escritas pela IA, esperando aprovação.',
      fill: 'bg-fill-peach',
    },
  ],
}

export const objections = {
  title: 'Antes de você perguntar',
  items: [
    {
      q: 'A plateia precisa baixar um app ou criar conta?',
      a: 'Não. Ler o QR code ou digitar um código de 6 dígitos no navegador do celular basta.',
    },
    {
      q: 'E se a internet do lugar for ruim?',
      a: 'A página de quem assiste abre em cerca de 2,3 s numa conexão 3G lenta e reconecta sozinha se a conexão cair.',
    },
    {
      q: 'Funciona com plateias grandes?',
      a: 'Sim. No teste de carga, 3.000 celulares acompanharam a mesma sala, e a troca de slide chegou a todos em cerca de 80 ms.',
    },
    {
      q: 'Vou ter que refazer minha apresentação?',
      a: 'Não do zero. Você parte do texto ou roteiro que já tem; a IA organiza em slides e você revisa cada parte.',
    },
    {
      q: 'O que acontece com os dados de quem participa?',
      a: 'O projetor mostra só totais. Respostas de cada pessoa ficam no celular de quem apresenta, e o seu contato aqui só é guardado se você autorizar.',
    },
    {
      q: 'Já posso usar?',
      a: 'Estamos em testes com professores, palestrantes e empresas pelo Programa Centelha Alagoas. Deixe seu contato e a equipe fala com você.',
    },
  ],
}

export const final = {
  title: 'Teste o Apresenta.ai na sua próxima aula, palestra ou treinamento.',
  lead: 'Conte como você usaria e deixe um contato. A equipe responde.',
}
