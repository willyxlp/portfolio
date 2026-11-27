// ---------------------------------------------------------------------------
// All portfolio content lives in this file.
//
// - `shared` holds things that are the same in every language (links, photo).
// - `content.en` and `content.pt` hold the text for each language.
//   Both have exactly the same shape, so when you change one, change the other.
// - In titles, wrap a word in *asterisks* to show it in burgundy.
//
// To add another language (e.g. Spanish): copy the `en` block, translate it,
// name it `es`, and add it to the `languages` list below.
// ---------------------------------------------------------------------------

export const languages = [
  { code: 'en', label: 'EN', name: 'English' },
  { code: 'pt', label: 'PT', name: 'Português' },
]

export const shared = {
  firstName: 'William',
  lastName: 'Panzo',
  fullName: 'William Xavier Lopez Panzo',
  email: 'willpanzo300@gmail.com',
  photo: {
    webp: { 640: '/william-panzo-640.webp', 1000: '/william-panzo-1000.webp' },
    jpg: { 640: '/william-panzo-640.jpg', 1000: '/william-panzo-1000.jpg' },
  },
  links: {
    linkedin: 'https://www.linkedin.com/in/william-panzo-ba37602b0/',
    github: 'https://github.com/willyxlp',
  },
  passwordChecker: 'https://github.com/willyxlp/Projects-OOP/tree/main/password%20checker',
  ventureLinks: {
    twelve: [
      { label: 'YouTube', href: 'https://www.youtube.com/@twelvemuzik' },
      // TODO: add the exact Spotify artist URL for @twelvemuzik
    ],
    quotes: [
      { label: 'YouTube', href: 'https://www.youtube.com/@quotesjournal365' },
      { label: 'Instagram', href: 'https://www.instagram.com/quotesjournal365/' },
      { label: 'TikTok', href: 'https://www.tiktok.com/@quotesjournal365' },
    ],
    streamflare: [],
  },
}

// ============================== ENGLISH ===================================
const en = {
  meta: {
    title: 'William Panzo · Computer Engineering student',
  },
  ui: {
    skip: 'Skip to content',
    nav: { story: 'Story', now: 'Now', work: 'Work', skills: 'Skills', contact: 'Contact' },
    language: 'Language',
    toLight: 'Switch to light mode',
    toDark: 'Switch to dark mode',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
    contact: 'Contact',
    readStory: 'Read my story',
    inProgress: 'In progress',
    progress: 'Progress',
    stageDone: 'done',
    stageCurrent: 'current stage',
    stageNext: 'upcoming',
    alsoBuilding: 'Also building',
    pastVentures: 'Ventures & experience',
    showDetailsOngoing: 'What I do',
    tookFromIt: 'What I took from it',
    showDetails: 'What I did, and why it ended',
    hideDetails: 'Hide details',
    whyEnded: 'Why it ended',
    coursework: 'University coursework · BSc Computer Engineering, Vistula University',
    certificates: 'Certificates',
    copy: 'Copy',
    copied: 'Copied',
    backToTop: 'Back to top',
    newTab: '(opens in a new tab)',
  },
  hero: {
    kicker: 'Computer Engineering student · Warsaw, Poland',
    statement: 'I study Computer Engineering and learn by building: software, products and small ventures.',
    intro:
      "I'm a Computer Engineering student at Vistula University in Warsaw, originally from Luanda, Angola. I'm interested in software development, AI and entrepreneurship, and in how good technology and a well-run business are built in much the same way.",
    photoAlt: 'Portrait of William Panzo wearing a navy suit and burgundy tie',
  },
  story: {
    label: 'My story',
    title: 'From curiosity to *building*',
    paragraphs: [
      'I was always the kid in front of the computer: playing games, clicking through settings, exploring whatever I could open. Somewhere along the way I realised there was much more going on than what appeared on the screen. Something was making those experiences happen, and I wanted to understand it.',
      "Over time, that curiosity turned into wanting to build things myself, creating experiences through technology like the ones that had shaped me. That's why I chose Computer Engineering. I moved from Luanda to Warsaw to study at Vistula University in English, with a simple plan: learn the foundations, try a bit of everything, and find out where my creativity fits best.",
      'I also noticed that the urge to create pulls me toward entrepreneurship. Building software and building a business feel like the same process to me. In code, you combine tools and logic to get a result. In a company, you combine resources and people, each one a different part of the engine, and make them run in sync.',
      "So alongside my studies, I started building. A service agency taught me sales and negotiation. A music label taught me how to lead people. A content brand taught me how organic growth works, and also that effort alone isn't enough: the results weren't matching the work I put in, and I came to see I had chosen a niche that was too crowded. Each venture showed me something, whether it worked out or not. Today I'm putting those lessons into the projects I'm building now.",
    ],
    facts: [
      { label: 'From', value: 'Luanda, Angola' },
      { label: 'Based in', value: 'Warsaw, Poland' },
      { label: 'Studying', value: 'BSc Computer Engineering, Vistula University, 2023 to present' },
    ],
    languagesTitle: 'Languages',
    // Levels use the CEFR scale (A1–C2). 'Native' fills the whole bar.
    languages: [
      { name: 'Portuguese', level: 'Native' },
      { name: 'English', level: 'B2' },
      { name: 'Spanish', level: 'B2' },
      { name: 'Polish', level: 'A1' },
    ],
  },
  now: {
    label: 'Currently working on',
    title: "What I'm *building* now",
    featured: {
      name: 'PoTranslation',
      label: "Bachelor's thesis",
      summary:
        'Real-time transcription and translation of Polish speech into English, for lectures, sermons and presentations.',
      details: [
        {
          term: "What I'm building",
          text: "A web app that captures audio from a lecturer's or speaker's microphone, transcribes Polish speech and shows a live English translation.",
        },
        {
          term: 'The problem',
          text: "International students and non-Polish speakers often can't follow lectures, sermons or talks given in Polish.",
        },
        {
          term: 'The approach',
          text: 'A low-latency system that puts accuracy and privacy first, with the option to run AI models locally instead of relying entirely on cloud services.',
        },
        { term: 'My role', text: "Author and developer. This is my bachelor's thesis project." },
        {
          term: 'Technologies',
          text: "Still being chosen. I'm currently evaluating speech-recognition and translation models.",
        },
      ],
      stages: ['Research', 'Prototype', 'Build', 'Evaluate'],
      // 0 = first stage. Move this forward as the project progresses.
      currentStage: 1,
      progressNote:
        'Early development: exploring speech-recognition and translation models, testing audio processing and designing the system architecture.',
    },
    also: [
      {
        name: 'Vida em Moz',
        label: 'Side project, built with a friend',
        summary:
          'A multiplayer life simulation set in Maputo, Mozambique. Players find work, rent property and build relationships in real neighbourhoods, in a persistent world shared with other players.',
        note: "Grounded in Mozambican culture, from meticais and chapas to local slang. I'm using it to practise collaborative Git workflows, a production database and AI-assisted development with Claude Code.",
        tags: ['JavaScript', 'Supabase', 'GitHub Pages'],
      },
      {
        name: 'LoveLink',
        label: 'Experiment, early stage',
        summary:
          'Personalised digital gifts: custom web pages for birthdays and special occasions, built from reusable templates.',
        note: 'A hands-on way to learn e-commerce on Shopify, from product setup and customer journeys to delivery workflows and paid ads.',
        tags: ['HTML & CSS', 'JavaScript', 'Shopify'],
      },
      {
        name: 'Angodev',
        label: 'Venture, early stage',
        summary:
          "Exploring how AI and automation can help businesses in Angola. I'm researching the local market and testing a first commercial model: digital products sold through creator partnerships and affiliates.",
        note: 'It has also taught me how agentic AI, LLMs and generative AI work, and how they fit into businesses and industries, in Angola and beyond.',
        tags: ['Market research', 'Digital products', 'AI & automation'],
      },
    ],
  },
  work: {
    label: 'Projects & experiences',
    title: "What I've *built* so far",
    intro: 'My ventures and work experience, and the coursework behind my technical skills.',
    ventures: [
      {
        id: 'training',
        name: 'Personal Training',
        role: 'Personal trainer (freelance)',
        period: 'Ongoing',
        summary:
          'I work as a personal trainer and currently coach three clients. Each one gets a personalised workout plan and meal plan, adjusted throughout the process so they reach their goals.',
        did: [
          'Create personalised workout plans and meal plans for each client.',
          'Track progress and adapt the plans throughout the process so clients keep moving toward their goals.',
          'Manage training programmes and client check-ins in Hevy Coach.',
          'Design plans and client materials in Canva.',
          'Currently coaching three clients, who are reaching the goals they set.',
        ],
        learned:
          'How to manage clients and work within a structured system: setting clear goals, following a consistent process for every client, and adapting based on their results.',
        skills: ['Client management', 'Programme design', 'Meal planning', 'Hevy Coach', 'Canva'],
      },
      {
        id: 'twelve',
        name: 'Twelve Music',
        role: 'Project Manager',
        period: 'Dec 2024 – early 2026',
        place: 'Angola',
        summary:
          'An independent music label working with Angolan artists. I coordinated each release from market research through to promotion, and over one year we put out 11 singles.',
        did: [
          'Researched trends in the Angolan music market to guide which projects to pursue and how to position them.',
          'Worked with artists to agree on the creative direction of each project.',
          'Shaped the visual identity of each release, and created and edited its videos in CapCut.',
          'Ran marketing: reached out to music pages, ran paid ads and set up collaborations with influencers.',
          'Developed new ways for the label to earn money, and coordinated the teams so everyone worked toward the same vision.',
        ],
        learned:
          'Mostly leadership. I worked with people from different backgrounds who each had their own artistic vision, and my job was to bring them together around one direction. Artists’ personal lives often affected the creative work, so I had to understand what motivated each person and adapt how I communicated. My communication improved enormously as a result.',
        ended:
          'Some of the artists decided to take different paths. I felt the goal of getting the group to work toward one shared vision had been achieved, so I chose to step away.',
        skills: ['Leadership', 'Project management', 'Market research', 'Branding', 'CapCut', 'Paid ads', 'Influencer marketing'],
      },
      {
        id: 'quotes',
        name: 'QuotesJournal',
        role: 'Founder & content creator',
        period: 'Jun 2024 – Mar 2025',
        summary:
          'A daily learning and motivation brand built on one idea: you can learn something every day. I shared a short piece of knowledge or motivation each day across a blog, Instagram, TikTok and YouTube Shorts.',
        did: [
          'Built the blog myself in WordPress, my first website, and wrote its articles with SEO in mind. The blog is no longer online.',
          'Created daily content (quotes, short videos and blog posts) using Canva and CapCut.',
          'Published more than 150 posts across the platforms.',
          'Grew the YouTube Shorts channel past 100,000 views through organic reach alone, with no paid ads.',
          'Tracked how each platform’s algorithm behaved, spotted trends early and adjusted the content to match.',
        ],
        learned:
          'How organic growth actually works on YouTube, Instagram and TikTok, and how differently each one rewards content. Most of all, the discipline to plan, produce and publish every single day.',
        ended:
          'I started QuotesJournal to build a brand of my own. The niche turned out to be very crowded, the results weren’t matching the effort, and posting daily took time I needed for other projects. It also showed me how much organic marketing can do to drive real sales, and I wanted to put that to work elsewhere.',
        skills: ['Content creation', 'Organic growth', 'WordPress', 'SEO', 'Canva', 'CapCut'],
      },
      {
        id: 'streamflare',
        name: 'StreamFlare Agency',
        role: 'Founder',
        period: 'May – Nov 2024',
        place: 'Poland',
        summary:
          'A small agency offering branding and channel setup to streamers: overlays, emotes, OBS configuration and coaching. The work was delivered by experienced freelancers working under the agency’s name.',
        did: [
          'Found clients by looking for streamers with a weak visual identity or a poor setup, then contacted them by cold DM and cold email.',
          'Brought in experienced freelancers and negotiated agreements for them to work under the StreamFlare name.',
          'Took service requests and sales through the agency’s website (built by a friend), with payments handled by Stripe.',
          'Coordinated the work between clients and partners using Discord, and used Canva for branding and marketing material.',
          'Landed a few paid projects.',
        ],
        learned:
          'This was my first direct experience of selling and negotiating: pitching to strangers, agreeing terms with partners and closing deals. I also learned how online payments work in practice by selling through Stripe.',
        ended:
          'When other people do the work, it’s hard to guarantee quality or build a brand. Streaming setups also needed hardware knowledge that couldn’t be outsourced well. I closed it to focus on something longer-term, with a brand I could stand behind.',
        skills: ['Sales & negotiation', 'Cold outreach', 'Partner management', 'Client communication', 'Stripe', 'Canva', 'Discord'],
      },
    ],
    coursework: [
      {
        language: 'C#',
        area: 'Object-oriented programming',
        text: 'Windows Forms desktop apps, including a password strength checker, a profit calculator and a multi-screen product manager that loads data from files.',
        linkLabel: 'Password checker on GitHub',
      },
      {
        language: 'HTML, CSS & JavaScript',
        area: 'Web technologies',
        text: 'How websites are built end to end: page structure with HTML, styling with CSS, interactivity with JavaScript, and connecting to APIs.',
      },
      {
        language: 'Java',
        area: 'Programming',
        text: 'Object-oriented projects using inheritance, interfaces, custom exceptions and the observer pattern, such as a banking app and a payment system.',
      },
      {
        language: 'SQL',
        area: 'Databases',
        text: 'Relational schemas in SQL Server with joins, stored procedures, views and triggers.',
      },
      { language: 'Python', area: 'Data analysis & big data', text: 'Python projects in data analysis and an introduction to big data, including statistical analysis of datasets with NumPy and Pandas.' },
      { language: 'C++', area: 'Electronics', text: 'Basic Arduino circuits and microcontroller programming in Tinkercad.' },
    ],
    certificates: [
      { name: 'Python Essentials 1', issuer: 'Cisco Networking Academy', date: 'Jan 2025' },
      { name: 'Introduction to Packet Tracer', issuer: 'Cisco Networking Academy', date: 'Nov 2024' },
    ],
  },
  skills: {
    label: 'Skills',
    title: 'What I *work* with',
    intro: "Each skill is listed with where I've actually used it.",
    groups: [
      {
        category: 'Software development',
        items: [
          { name: 'HTML & CSS', where: 'Web technologies coursework, Vida em Moz, LoveLink, gift websites' },
          { name: 'JavaScript', where: 'Web technologies coursework, Vida em Moz, LoveLink' },
          { name: 'Working with APIs', where: 'Web technologies coursework' },
          { name: 'C# & Windows Forms', where: 'OOP coursework' },
          { name: 'Java', where: 'OOP coursework' },
          { name: 'Git & GitHub', where: 'Vida em Moz' },
        ],
      },
      {
        category: 'Data & databases',
        items: [
          { name: 'SQL (T-SQL)', where: 'Databases coursework' },
          { name: 'Supabase', where: 'Vida em Moz' },
          { name: 'Python, NumPy & Pandas', where: 'Data analysis & big data coursework, Cisco Python Essentials' },
        ],
      },
      {
        category: 'AI & automation',
        items: [
          { name: 'AI-assisted development (Claude Code)', where: 'Vida em Moz' },
          { name: 'Agentic AI, LLMs & generative AI (concepts)', where: 'Angodev research' },
          { name: 'Speech recognition & translation', where: 'PoTranslation, exploring' },
        ],
      },
      {
        category: 'Business & projects',
        items: [
          { name: 'Sales & negotiation', where: 'StreamFlare' },
          { name: 'Team leadership', where: 'Twelve Music' },
          { name: 'Client management (Hevy Coach)', where: 'Personal training, StreamFlare' },
          { name: 'Market research', where: 'Twelve Music, Angodev' },
          { name: 'Project coordination', where: 'StreamFlare, Twelve Music' },
          { name: 'E-commerce (Shopify, Stripe)', where: 'LoveLink, StreamFlare' },
        ],
      },
      {
        category: 'Creative & digital media',
        items: [
          { name: 'Video editing (CapCut)', where: 'Twelve Music, QuotesJournal' },
          { name: 'Design (Canva)', where: 'StreamFlare, QuotesJournal, personal training' },
          { name: 'Organic social growth', where: 'QuotesJournal' },
          { name: 'Paid ads & influencer marketing', where: 'Twelve Music' },
          { name: 'WordPress & SEO', where: 'QuotesJournal' },
        ],
      },
    ],
  },
  contact: {
    label: 'Contact',
    title: "Let's *talk*.",
    text: "I'm open to internships, collaborations and conversations about technology or building something new.",
  },
}

// ============================= PORTUGUÊS ==================================
const pt = {
  meta: {
    title: 'William Panzo · Estudante de Engenharia Informática',
  },
  ui: {
    skip: 'Saltar para o conteúdo',
    nav: { story: 'História', now: 'Agora', work: 'Projetos', skills: 'Competências', contact: 'Contacto' },
    language: 'Idioma',
    toLight: 'Mudar para o modo claro',
    toDark: 'Mudar para o modo escuro',
    openMenu: 'Abrir menu',
    closeMenu: 'Fechar menu',
    contact: 'Contacto',
    readStory: 'Ler a minha história',
    inProgress: 'Em curso',
    progress: 'Progresso',
    stageDone: 'concluído',
    stageCurrent: 'fase atual',
    stageNext: 'por fazer',
    alsoBuilding: 'Também estou a construir',
    pastVentures: 'Negócios e experiência',
    showDetailsOngoing: 'O que faço',
    tookFromIt: 'O que aprendi',
    showDetails: 'O que fiz, e porque terminou',
    hideDetails: 'Esconder detalhes',
    whyEnded: 'Porque terminou',
    coursework: 'Trabalho académico · Licenciatura em Engenharia Informática, Universidade Vistula',
    certificates: 'Certificados',
    copy: 'Copiar',
    copied: 'Copiado',
    backToTop: 'Voltar ao topo',
    newTab: '(abre num novo separador)',
  },
  hero: {
    kicker: 'Estudante de Engenharia Informática · Varsóvia, Polónia',
    statement: 'Estudo Engenharia Informática e aprendo construindo: software, produtos e pequenos negócios.',
    intro:
      'Sou estudante de Engenharia Informática na Universidade Vistula, em Varsóvia, e sou natural de Luanda, Angola. Interesso-me por desenvolvimento de software, inteligência artificial e empreendedorismo, e pela forma como boa tecnologia e um negócio bem gerido se constroem quase da mesma maneira.',
    photoAlt: 'Retrato de William Panzo de fato azul-marinho e gravata bordô',
  },
  story: {
    label: 'A minha história',
    title: 'Da curiosidade à *construção*',
    paragraphs: [
      'Sempre fui aquela criança em frente ao computador: a jogar, a mexer nas definições, a explorar tudo o que conseguia abrir. Pelo caminho, percebi que havia muito mais a acontecer do que aquilo que aparecia no ecrã. Algo fazia aquelas experiências acontecerem, e eu queria perceber o quê.',
      'Com o tempo, essa curiosidade transformou-se na vontade de construir coisas eu mesmo, de criar através da tecnologia experiências como as que me marcaram. Foi por isso que escolhi Engenharia Informática. Mudei-me de Luanda para Varsóvia para estudar na Universidade Vistula, em inglês, com um plano simples: aprender as bases, experimentar um pouco de tudo e descobrir onde a minha criatividade se encaixa melhor.',
      'Também percebi que a vontade de criar me puxa para o empreendedorismo. Para mim, construir software e construir um negócio são o mesmo processo. No código, combinamos ferramentas e lógica para chegar a um resultado. Numa empresa, combinamos recursos e pessoas, cada uma uma peça diferente do motor, e pomos tudo a funcionar em sincronia.',
      'Por isso, em paralelo com os estudos, comecei a construir. Uma agência de serviços ensinou-me vendas e negociação. Uma editora musical ensinou-me a liderar pessoas. Uma marca de conteúdo ensinou-me como funciona o crescimento orgânico, e também que o esforço, por si só, não basta: os resultados não acompanhavam o trabalho que eu investia, e percebi que tinha escolhido um nicho demasiado saturado. Cada projeto ensinou-me algo, tenha corrido bem ou não. Hoje estou a aplicar essas lições nos projetos que estou a construir.',
    ],
    facts: [
      { label: 'Natural de', value: 'Luanda, Angola' },
      { label: 'Vivo em', value: 'Varsóvia, Polónia' },
      { label: 'Estudo', value: 'Licenciatura em Engenharia Informática, Universidade Vistula, desde 2023' },
    ],
    languagesTitle: 'Línguas',
    languages: [
      { name: 'Português', level: 'Nativo' },
      { name: 'Inglês', level: 'B2' },
      { name: 'Espanhol', level: 'B2' },
      { name: 'Polaco', level: 'A1' },
    ],
  },
  now: {
    label: 'Em que estou a trabalhar',
    title: 'O que estou a *construir* agora',
    featured: {
      name: 'PoTranslation',
      label: 'Projeto de licenciatura',
      summary:
        'Transcrição e tradução em tempo real de discurso em polaco para inglês, para aulas, sermões e apresentações.',
      details: [
        {
          term: 'O que estou a construir',
          text: 'Uma aplicação web que capta o áudio do microfone de um professor ou orador, transcreve o discurso em polaco e mostra uma tradução em inglês em tempo real.',
        },
        {
          term: 'O problema',
          text: 'Estudantes internacionais e pessoas que não falam polaco muitas vezes não conseguem acompanhar aulas, sermões ou palestras dadas em polaco.',
        },
        {
          term: 'A abordagem',
          text: 'Um sistema de baixa latência que dá prioridade à precisão e à privacidade, com a opção de executar modelos de IA localmente, em vez de depender totalmente de serviços na nuvem.',
        },
        { term: 'O meu papel', text: 'Autor e programador. Este é o meu projeto de licenciatura.' },
        {
          term: 'Tecnologias',
          text: 'Ainda em definição. Estou a avaliar modelos de reconhecimento de voz e de tradução.',
        },
      ],
      stages: ['Pesquisa', 'Protótipo', 'Desenvolvimento', 'Avaliação'],
      currentStage: 1,
      progressNote:
        'Fase inicial: a explorar modelos de reconhecimento de voz e de tradução, a testar o processamento de áudio e a desenhar a arquitetura do sistema.',
    },
    also: [
      {
        name: 'Vida em Moz',
        label: 'Projeto paralelo, com um amigo',
        summary:
          'Uma simulação de vida multijogador passada em Maputo, Moçambique. Os jogadores procuram trabalho, arrendam casa e criam relações em bairros reais, num mundo persistente partilhado com outros jogadores.',
        note: 'Enraizado na cultura moçambicana, dos meticais e chapas à gíria local. Estou a usá-lo para praticar trabalho colaborativo com Git, uma base de dados em produção e desenvolvimento assistido por IA com o Claude Code.',
        tags: ['JavaScript', 'Supabase', 'GitHub Pages'],
      },
      {
        name: 'LoveLink',
        label: 'Experiência, fase inicial',
        summary:
          'Presentes digitais personalizados: páginas web feitas à medida para aniversários e ocasiões especiais, a partir de modelos reutilizáveis.',
        note: 'Uma forma prática de aprender e-commerce na Shopify, desde a criação de produtos e a jornada do cliente até aos fluxos de entrega e aos anúncios pagos.',
        tags: ['HTML e CSS', 'JavaScript', 'Shopify'],
      },
      {
        name: 'Angodev',
        label: 'Negócio, fase inicial',
        summary:
          'A explorar como a IA e a automação podem ajudar empresas em Angola. Estou a estudar o mercado local e a testar um primeiro modelo comercial: produtos digitais vendidos através de parcerias com criadores e afiliados.',
        note: 'Também me ensinou como funcionam a IA agêntica, os LLMs e a IA generativa, e como se encaixam em negócios e indústrias, em Angola e não só.',
        tags: ['Estudo de mercado', 'Produtos digitais', 'IA e automação'],
      },
    ],
  },
  work: {
    label: 'Projetos e experiências',
    title: 'O que *construí* até agora',
    intro: 'Os meus negócios e experiência de trabalho, e o trabalho académico por trás das minhas competências técnicas.',
    ventures: [
      {
        id: 'training',
        name: 'Personal Training',
        role: 'Personal trainer (freelancer)',
        period: 'Em curso',
        summary:
          'Trabalho como personal trainer e acompanho atualmente três clientes. Cada um recebe um plano de treino e um plano alimentar personalizados, ajustados ao longo do processo para alcançar os seus objetivos.',
        did: [
          'Crio planos de treino e planos alimentares personalizados para cada cliente.',
          'Acompanho a evolução e adapto os planos ao longo do processo para que os clientes continuem a avançar para os seus objetivos.',
          'Faço a gestão dos programas de treino e do acompanhamento dos clientes no Hevy Coach.',
          'Desenho os planos e os materiais para os clientes no Canva.',
          'Acompanho atualmente três clientes, que estão a alcançar os objetivos que definiram.',
        ],
        learned:
          'Como gerir clientes e trabalhar dentro de um sistema estruturado: definir objetivos claros, seguir um processo consistente com cada cliente e adaptar com base nos resultados.',
        skills: ['Gestão de clientes', 'Planeamento de treino', 'Planos alimentares', 'Hevy Coach', 'Canva'],
      },
      {
        id: 'twelve',
        name: 'Twelve Music',
        role: 'Gestor de projetos',
        period: 'Dez 2024 – início de 2026',
        place: 'Angola',
        summary:
          'Uma editora musical independente com artistas angolanos. Coordenei cada lançamento, do estudo de mercado à promoção, e num ano lançámos 11 singles.',
        did: [
          'Estudei as tendências do mercado musical angolano para orientar que projetos seguir e como posicioná-los.',
          'Trabalhei com os artistas para alinhar a direção criativa de cada projeto.',
          'Defini a identidade visual de cada lançamento e criei e editei os vídeos no CapCut.',
          'Tratei do marketing: contactei páginas de música, fiz anúncios pagos e organizei colaborações com influenciadores.',
          'Desenvolvi novas formas de a editora gerar receita e coordenei as equipas para que todos trabalhassem na mesma visão.',
        ],
        learned:
          'Sobretudo liderança. Trabalhei com pessoas de diferentes origens, cada uma com a sua visão artística, e o meu papel era uni-las numa só direção. A vida pessoal dos artistas afetava muitas vezes o trabalho criativo, por isso tive de perceber o que motivava cada pessoa e adaptar a forma como comunicava. A minha comunicação melhorou imenso.',
        ended:
          'Alguns artistas decidiram seguir caminhos diferentes. Senti que o objetivo de pôr o grupo a trabalhar numa visão comum tinha sido alcançado, por isso decidi seguir em frente.',
        skills: ['Liderança', 'Gestão de projetos', 'Estudo de mercado', 'Branding', 'CapCut', 'Anúncios pagos', 'Marketing de influência'],
      },
      {
        id: 'quotes',
        name: 'QuotesJournal',
        role: 'Fundador e criador de conteúdo',
        period: 'Jun 2024 – Mar 2025',
        summary:
          'Uma marca diária de aprendizagem e motivação, assente numa ideia: podemos aprender algo novo todos os dias. Todos os dias partilhava um pouco de conhecimento ou motivação num blogue, no Instagram, no TikTok e no YouTube Shorts.',
        did: [
          'Construí eu mesmo o blogue em WordPress, o meu primeiro site, e escrevi os artigos a pensar em SEO. O blogue já não está online.',
          'Criei conteúdo diário (citações, vídeos curtos e artigos) com o Canva e o CapCut.',
          'Publiquei mais de 150 conteúdos nas várias plataformas.',
          'Levei o canal de YouTube Shorts a mais de 100 000 visualizações só com alcance orgânico, sem anúncios pagos.',
          'Acompanhei o comportamento do algoritmo de cada plataforma, identifiquei tendências cedo e ajustei o conteúdo.',
        ],
        learned:
          'Como funciona realmente o crescimento orgânico no YouTube, no Instagram e no TikTok, e como cada plataforma recompensa o conteúdo de forma diferente. Acima de tudo, a disciplina de planear, produzir e publicar todos os dias.',
        ended:
          'Criei o QuotesJournal para construir uma marca própria. O nicho revelou-se muito saturado, os resultados não acompanhavam o esforço e publicar todos os dias tirava-me tempo de outros projetos. Também me mostrou o quanto o marketing orgânico pode gerar vendas reais, e quis aplicar isso noutros projetos.',
        skills: ['Criação de conteúdo', 'Crescimento orgânico', 'WordPress', 'SEO', 'Canva', 'CapCut'],
      },
      {
        id: 'streamflare',
        name: 'StreamFlare Agency',
        role: 'Fundador',
        period: 'Mai – Nov 2024',
        place: 'Polónia',
        summary:
          'Uma pequena agência que oferecia branding e configuração de canal a streamers: overlays, emotes, configuração do OBS e coaching. O trabalho era feito por freelancers experientes, em nome da agência.',
        did: [
          'Encontrei clientes ao procurar streamers com uma identidade visual fraca ou uma configuração pobre, e contactei-os por mensagem direta e e-mail.',
          'Recrutei freelancers experientes e negociei acordos para trabalharem com o nome StreamFlare.',
          'Recebi pedidos e vendas através do site da agência (feito por um amigo), com pagamentos processados pela Stripe.',
          'Coordenei o trabalho entre clientes e parceiros no Discord e usei o Canva para materiais de marca e marketing.',
          'Fechei alguns projetos pagos.',
        ],
        learned:
          'Foi a minha primeira experiência direta de vender e negociar: apresentar-me a desconhecidos, acordar condições com parceiros e fechar negócios. Também aprendi, na prática, como funcionam os pagamentos online ao vender através da Stripe.',
        ended:
          'Quando são outras pessoas a fazer o trabalho, é difícil garantir qualidade ou construir uma marca. A configuração de streams também exigia conhecimentos de hardware que não se conseguiam subcontratar bem. Fechei a agência para me focar em algo de longo prazo, com uma marca em que pudesse confiar.',
        skills: ['Vendas e negociação', 'Prospeção a frio', 'Gestão de parceiros', 'Comunicação com clientes', 'Stripe', 'Canva', 'Discord'],
      },
    ],
    coursework: [
      {
        language: 'C#',
        area: 'Programação orientada a objetos',
        text: 'Aplicações de desktop em Windows Forms, incluindo um verificador de força de palavras-passe, uma calculadora de lucro e um gestor de produtos com vários ecrãs que carrega dados de ficheiros.',
        linkLabel: 'Verificador de palavras-passe no GitHub',
      },
      {
        language: 'HTML, CSS e JavaScript',
        area: 'Tecnologias web',
        text: 'Como se constrói um site de ponta a ponta: estrutura das páginas com HTML, estilo com CSS, interatividade com JavaScript e ligação a APIs.',
      },
      {
        language: 'Java',
        area: 'Programação',
        text: 'Projetos orientados a objetos com herança, interfaces, exceções personalizadas e o padrão observer, como uma aplicação bancária e um sistema de pagamentos.',
      },
      {
        language: 'SQL',
        area: 'Bases de dados',
        text: 'Esquemas relacionais em SQL Server com joins, procedimentos armazenados, vistas e triggers.',
      },
      { language: 'Python', area: 'Análise de dados e big data', text: 'Projetos em Python de análise de dados e uma introdução ao big data, incluindo análise estatística de conjuntos de dados com NumPy e Pandas.' },
      { language: 'C++', area: 'Eletrónica', text: 'Circuitos básicos com Arduino e programação de microcontroladores no Tinkercad.' },
    ],
    certificates: [
      { name: 'Python Essentials 1', issuer: 'Cisco Networking Academy', date: 'Jan 2025' },
      { name: 'Introduction to Packet Tracer', issuer: 'Cisco Networking Academy', date: 'Nov 2024' },
    ],
  },
  skills: {
    label: 'Competências',
    title: 'Com o que *trabalho*',
    intro: 'Cada competência indica onde a usei de facto.',
    groups: [
      {
        category: 'Desenvolvimento de software',
        items: [
          { name: 'HTML e CSS', where: 'Cadeira de Tecnologias Web, Vida em Moz, LoveLink, sites de presente' },
          { name: 'JavaScript', where: 'Cadeira de Tecnologias Web, Vida em Moz, LoveLink' },
          { name: 'Trabalhar com APIs', where: 'Cadeira de Tecnologias Web' },
          { name: 'C# e Windows Forms', where: 'Trabalhos de POO' },
          { name: 'Java', where: 'Trabalhos de POO' },
          { name: 'Git e GitHub', where: 'Vida em Moz' },
        ],
      },
      {
        category: 'Dados e bases de dados',
        items: [
          { name: 'SQL (T-SQL)', where: 'Cadeira de Bases de Dados' },
          { name: 'Supabase', where: 'Vida em Moz' },
          { name: 'Python, NumPy e Pandas', where: 'Cadeira de Análise de Dados e Big Data, Cisco Python Essentials' },
        ],
      },
      {
        category: 'IA e automação',
        items: [
          { name: 'Desenvolvimento assistido por IA (Claude Code)', where: 'Vida em Moz' },
          { name: 'IA agêntica, LLMs e IA generativa (conceitos)', where: 'Pesquisa para a Angodev' },
          { name: 'Reconhecimento de voz e tradução', where: 'PoTranslation, em exploração' },
        ],
      },
      {
        category: 'Negócios e projetos',
        items: [
          { name: 'Vendas e negociação', where: 'StreamFlare' },
          { name: 'Liderança de equipas', where: 'Twelve Music' },
          { name: 'Gestão de clientes (Hevy Coach)', where: 'Personal training, StreamFlare' },
          { name: 'Estudo de mercado', where: 'Twelve Music, Angodev' },
          { name: 'Coordenação de projetos', where: 'StreamFlare, Twelve Music' },
          { name: 'E-commerce (Shopify, Stripe)', where: 'LoveLink, StreamFlare' },
        ],
      },
      {
        category: 'Criativo e media digital',
        items: [
          { name: 'Edição de vídeo (CapCut)', where: 'Twelve Music, QuotesJournal' },
          { name: 'Design (Canva)', where: 'StreamFlare, QuotesJournal, personal training' },
          { name: 'Crescimento orgânico nas redes sociais', where: 'QuotesJournal' },
          { name: 'Anúncios pagos e marketing de influência', where: 'Twelve Music' },
          { name: 'WordPress e SEO', where: 'QuotesJournal' },
        ],
      },
    ],
  },
  contact: {
    label: 'Contacto',
    title: 'Vamos *conversar*.',
    text: 'Estou aberto a estágios, colaborações e conversas sobre tecnologia ou sobre construir algo novo.',
  },
}

export const content = { en, pt }
export const navOrder = ['story', 'now', 'work', 'skills', 'contact']
