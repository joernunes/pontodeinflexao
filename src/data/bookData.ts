export interface Chapter {
  id: string;
  title: string;
  summary: string;
  content: string;
  highlights: string[];
  readingTime: number;
}

export interface BookData {
  title: string;
  author: string;
  subtitle: string;
  chapters: Chapter[];
  extras: {
    reflections: string[];
    dedication: string;
    preface: string;
    acknowledgments: string;
  };
  about: string;
}

export const bookData: BookData = {
  title: "Ponto de Inflexão",
  author: "Flávio Augusto da Silva",
  subtitle: "Como pequenas mudanças geram grandes transformações",
  chapters: [
    {
      id: "cap1",
      title: "O clique da autoconfiança",
      summary: "Descubra como um momento de clareza pode transformar sua vida para sempre.",
      content: `A autoconfiança não é algo que nasce conosco. É uma habilidade que desenvolvemos ao longo da vida, através das experiências que vivemos e das decisões que tomamos. 

O "clique" da autoconfiança acontece quando finalmente compreendemos que somos capazes de muito mais do que imaginávamos. É o momento em que paramos de subestimar nosso potencial e começamos a acreditar verdadeiramente em nossas capacidades.

Durante minha trajetória empresarial, percebi que os maiores obstáculos não estavam no mercado ou na concorrência, mas dentro de mim mesmo. As limitações que eu criava em minha mente eram muito mais restritivas do que qualquer barreira externa.

Quando você desenvolve autoconfiança genuína, não apenas acredita que pode fazer algo - você SABE que pode. E essa certeza muda completamente a forma como você enxerga os desafios e oportunidades.

A autoconfiança é construída através de pequenas vitórias diárias. Cada meta alcançada, cada promessa cumprida consigo mesmo, cada vez que você supera uma dificuldade, adiciona mais uma camada a essa base sólida de confiança.

Lembre-se: a diferença entre quem realiza e quem apenas sonha está na capacidade de confiar em si mesmo e dar o primeiro passo, mesmo quando o caminho não está completamente claro.`,
      highlights: [
        "A autoconfiança não é algo que nasce conosco. É uma habilidade que desenvolvemos.",
        "O clique da autoconfiança acontece quando paramos de subestimar nosso potencial.",
        "Os maiores obstáculos não estavam no mercado, mas dentro de mim mesmo."
      ],
      readingTime: 8
    },
    {
      id: "cap2", 
      title: "Transformando problemas em oportunidades",
      summary: "Como reframear desafios e encontrar soluções inovadoras em meio às dificuldades.",
      content: `Todo problema carrega em si uma oportunidade disfarçada. Esta é uma das lições mais valiosas que aprendi ao longo de décadas no mundo dos negócios. 

Quando enfrentamos dificuldades, nossa primeira reação natural é sentir frustração ou desânimo. Mas e se eu te dissesse que cada problema é na verdade um convite para crescer, inovar e descobrir soluções que você nem sabia que era capaz de criar?

A empresa Wise Up nasceu de um problema pessoal: eu não conseguia encontrar um curso de inglês que atendesse às minhas necessidades específicas. Em vez de aceitar a situação, decidi criar a solução que eu gostaria que existisse.

O segredo está em mudar a perspectiva. Em vez de perguntar "Por que isso está acontecendo comigo?", comece a questionar "O que isso pode me ensinar?" ou "Que oportunidade está escondida aqui?".

Problemas são como matéria-prima para o crescimento. Eles nos forçam a sair da zona de conforto, a pensar de forma criativa e a desenvolver habilidades que talvez nunca descobriríamos em situações confortáveis.

Cada obstáculo superado adiciona uma nova ferramenta ao seu kit de habilidades. Com o tempo, você começará a enxergar problemas não como inimigos, mas como parceiros no seu processo de evolução.`,
      highlights: [
        "Todo problema carrega em si uma oportunidade disfarçada.",
        "Em vez de 'Por que comigo?', pergunte 'O que isso pode me ensinar?'",
        "Problemas são como matéria-prima para o crescimento."
      ],
      readingTime: 7
    },
    {
      id: "cap3",
      title: "O poder das pequenas decisões", 
      summary: "Como escolhas aparentemente insignificantes moldam nosso destino.",
      content: `Tendemos a acreditar que apenas as grandes decisões moldam nossa vida. Escolher uma carreira, se casar, mudar de cidade - essas parecem ser as únicas que realmente importam. Mas a verdade é que são as pequenas decisões diárias que determinam quem nos tornamos.

Decidir acordar 30 minutos mais cedo para estudar. Escolher ler um livro em vez de assistir TV. Optar por ter uma conversa difícil em vez de evitá-la. Essas micro-decisões podem parecer insignificantes no momento, mas seu impacto cumulativo é transformador.

Cada pequena escolha é como um grau de mudança na rota de um avião. No início, a diferença é imperceptível, mas após milhares de quilômetros, você pode estar em um continente completamente diferente do destino original.

O que me fascina nas pequenas decisões é que elas estão completamente sob nosso controle. Não podemos controlar o que acontece conosco, mas sempre podemos escolher como responder. E essa resposta, multiplicada por dias, meses e anos, se torna nossa vida.

Comece prestando atenção às pequenas escolhas do seu dia. Questione-se: "Esta decisão me aproxima ou me afasta dos meus objetivos?" Com o tempo, você desenvolverá o hábito de fazer escolhas alinhadas com a pessoa que deseja se tornar.

A excelência não é um ato, mas um hábito formado por uma série de pequenas decisões consistentes.`,
      highlights: [
        "São as pequenas decisões diárias que determinam quem nos tornamos.",
        "Cada pequena escolha é como um grau de mudança na rota de um avião.",
        "A excelência não é um ato, mas um hábito formado por pequenas decisões consistentes."
      ],
      readingTime: 6
    },
    {
      id: "cap4",
      title: "Mindset de crescimento vs. mindset fixo",
      summary: "A diferença fundamental entre quem evolui e quem estagnou na vida.",
      content: `A forma como enxergamos nossas habilidades e potencial determina não apenas o que conseguimos realizar, mas também quem nos tornamos. Existem duas mentalidades fundamentais que moldam nossa jornada: o mindset fixo e o mindset de crescimento.

Pessoas com mindset fixo acreditam que suas qualidades são estáticas. "Eu não sou bom com números", "Não tenho jeito para vendas", "Não nasci para liderar". Essas crenças se tornam profecias autorrealizáveis que limitam severamente nosso potencial.

O mindset de crescimento, por outro lado, vê habilidades como músculos que podem ser desenvolvidos. Quando você acredita que pode melhorar através do esforço e aprendizado, fracassos se tornam feedback, desafios se tornam oportunidades de crescimento.

Durante minha jornada empreendedora, precisei desenvolver habilidades que jamais imaginei ter. Comunicação, liderança, visão estratégica - nada disso veio naturalmente. Mas acreditando que podia aprender e melhorar, cada experiência se tornou uma aula valiosa.

O mindset de crescimento não é sobre acreditar que você pode fazer qualquer coisa, mas sobre acreditar que pode melhorar em praticamente qualquer coisa através de dedicação inteligente.

Comece observando sua linguagem interna. Quando pegar-se dizendo "Eu não consigo", adicione a palavra "ainda" ao final. "Eu não consigo ainda". Esse pequeno ajuste abre possibilidades infinitas.`,
      highlights: [
        "A forma como enxergamos nosso potencial determina quem nos tornamos.",
        "O mindset de crescimento vê habilidades como músculos que podem ser desenvolvidos.",
        "Fracassos se tornam feedback, desafios se tornam oportunidades de crescimento."
      ],
      readingTime: 9
    },
    {
      id: "cap5",
      title: "O valor do networking genuíno",
      summary: "Como construir relacionamentos autênticos que transformam carreiras e vidas.",
      content: `Networking não é sobre coletar cartões de visita ou adicionar contatos no LinkedIn. É sobre construir relacionamentos genuínos baseados em valor mútuo e conexão humana autêntica.

A diferença entre networking superficial e networking genuíno está na intenção. O primeiro busca apenas o que pode receber; o segundo foca primeiro no que pode oferecer. Quando você genuinamente se importa com o sucesso das outras pessoas, elas naturalmente passam a se importar com o seu.

Ao longo da minha carreira, as oportunidades mais significativas não vieram de currículos enviados ou candidaturas formais, mas de relacionamentos cultivados ao longo do tempo. Pessoas que confiavam em mim porque me conheciam além do âmbito profissional.

O networking genuíno começa com a curiosidade autêntica sobre os outros. Faça perguntas reais, escute com atenção, lembre-se de detalhes importantes. Interesse-se pela pessoa, não apenas pelo que ela pode fazer por você.

Seja generoso com seu conhecimento, conexões e recursos. Apresente pessoas que poderiam se beneficiar mutuamente. Compartilhe oportunidades mesmo quando você não se beneficia diretamente. Essa generosidade sempre retorna multiplicada.

Lembre-se: networking é um jogo de longo prazo. Não meça o sucesso pelos benefícios imediatos, mas pela qualidade dos relacionamentos que você constrói ao longo do tempo.

Em um mundo cada vez mais digital, as conexões humanas autênticas se tornaram ainda mais valiosas e raras.`,
      highlights: [
        "Networking genuíno foca primeiro no que pode oferecer, não no que pode receber.",
        "As oportunidades mais significativas vêm de relacionamentos cultivados ao longo do tempo.",
        "Seja generoso com conhecimento, conexões e recursos - isso sempre retorna multiplicado."
      ],
      readingTime: 8
    },
    {
      id: "cap6",
      title: "Inteligência emocional no mundo dos negócios",
      summary: "Por que o QE pode ser mais importante que o QI para o sucesso profissional.",
      content: `Por muito tempo, acreditamos que o sucesso nos negócios dependia principalmente da inteligência técnica e conhecimento específico. Hoje sabemos que a inteligência emocional - a capacidade de compreender e gerenciar nossas emoções e as dos outros - é frequentemente o diferencial entre profissionais competentes e líderes excepcionais.

A inteligência emocional no mundo dos negócios se manifesta de várias formas: a capacidade de manter a calma sob pressão, de motivar equipes em momentos difíceis, de negociar com empatia, de tomar decisões equilibrando lógica e intuição.

Durante crises empresariais, vi como líderes emocionalmente inteligentes conseguiam manter suas equipes unidas e focadas, enquanto outros, apesar de toda sua competência técnica, perdiam o controle e criavam ainda mais instabilidade.

A autoconsciência é o primeiro pilar da inteligência emocional. Conhecer seus gatilhos emocionais, suas forças e limitações, permite que você tome decisões mais conscientes e assertivas. Quando você se conhece, consegue se autorregular.

A empatia, por sua vez, é fundamental para liderar pessoas. Compreender as motivações, medos e aspirações da sua equipe permite que você os conduza de forma mais efetiva. Pessoas não seguem apenas competência técnica - elas seguem quem as compreende e inspira.

Desenvolva o hábito de pausar antes de reagir emocionalmente. Essa pequena pausa pode ser a diferença entre uma decisão sábia e um erro que pode custar caro.`,
      highlights: [
        "Inteligência emocional é frequentemente o diferencial entre competentes e excepcionais.",
        "Autoconsciência permite que você tome decisões mais conscientes e assertivas.",
        "Pessoas não seguem apenas competência - elas seguem quem as compreende e inspira."
      ],
      readingTime: 10
    }
  ],
  extras: {
    reflections: [
      "Qual foi o último momento em que você sentiu um 'clique' de autoconfiança? O que o provocou?",
      "Que problema atual em sua vida poderia ser reframado como uma oportunidade de crescimento?",
      "Quais pequenas decisões você pode começar a tomar hoje para se aproximar de seus objetivos?",
      "Como você pode aplicar o mindset de crescimento em uma área onde se sente limitado?",
      "De que forma você pode agregar mais valor aos relacionamentos profissionais que possui?",
      "Em que situações sua inteligência emocional precisa ser mais desenvolvida?",
      "Qual seria o seu ponto de inflexão pessoal se você aplicasse todos esses conceitos?",
      "Como você pode transformar suas limitações atuais em suas maiores forças?"
    ],
    dedication: "Dedico este livro a todos aqueles que ousam acreditar que podem transformar não apenas suas próprias vidas, mas também impactar positivamente a vida de outras pessoas.",
    preface: "Este livro nasceu da minha convicção de que pequenas mudanças, quando aplicadas consistentemente, têm o poder de gerar transformações extraordinárias. Ao longo de minha jornada como empreendedor e educador, presenciei inúmeras vezes pessoas que conseguiram alterar completamente o rumo de suas vidas através de ajustes aparentemente simples em sua mentalidade e comportamento.",
    acknowledgments: "Agradeço a todos os empreendedores, estudantes e profissionais que compartilharam suas histórias comigo. Suas experiências, desafios e vitórias foram fundamentais para a construção deste livro. Gratidão especial à minha família, que sempre apoiou minha paixão por educar e inspirar pessoas."
  },
  about: "Flávio Augusto da Silva é empreendedor, educador e palestrante. Fundador da Wise Up, uma das maiores redes de ensino de inglês do Brasil, que foi posteriormente vendida para um grupo internacional. Hoje, dedica-se a compartilhar conhecimento sobre empreendedorismo, liderança e desenvolvimento pessoal através de livros, palestras e mentorias."
};