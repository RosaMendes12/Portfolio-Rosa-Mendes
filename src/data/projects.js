
const projetos = [
  {
    id: 1,
    nome: 'Tabacaria Havana',
    categoria: 'Full Stack',

    descricao:
      'Sistema web Full Stack para uma tabacaria, com catálogo de produtos, carrinho de compras, dashboard administrativo, gerenciamento de clientes, produtos e estoque, com integração à API REST em desenvolvimento.',

    imagem: '/images/Projects/havana/havana-home.webp',

    imagens: [
      {
        src: '/images/Projects/havana/havana-home.webp',
        legenda: 'Página inicial'
      },
      {
        src: '/images/Projects/havana/havana-catalogo.webp',
        legenda: 'Catálogo de produtos'
      },
      {
        src: '/images/Projects/havana/havana-dashboard.webp',
        legenda: 'Dashboard administrativo'
      }
    ],

    tecnologias: [
      'Java',
      'Spring Boot',
      'React',
      'JavaScript',
      'MySQL',
      'HTML',
      'CSS'
    ],

    github:
      'https://github.com/RosaMendes12/Tabacaria-Havana',

    demo: '',

    status: 'Projeto acadêmico em desenvolvimento'
  }
];

export default projetos;
