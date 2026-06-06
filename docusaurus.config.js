const config = {
  title: 'Conhecimento Artrobots',
  tagline: 'Relatorios tecnicos, decisoes e transparencia de conhecimento',
  favicon: 'img/favicon.ico',
  url: 'https://artrobots-inteli.github.io',
  baseUrl: '/marketing-vendas-artrobots-pages/',
  organizationName: 'Artrobots-Inteli',
  projectName: 'marketing-vendas-artrobots-pages',
  onBrokenLinks: 'throw',
  markdown: {
    hooks: {
      onBrokenMarkdownLinks: 'warn'
    }
  },
  i18n: {
    defaultLocale: 'pt-BR',
    locales: ['pt-BR']
  },
  presets: [
    [
      'classic',
      {
        docs: {
          sidebarPath: './sidebars.js',
          routeBasePath: '/'
        },
        blog: false,
        theme: {
          customCss: './src/css/custom.css'
        }
      }
    ]
  ],
  themeConfig: {
    navbar: {
      title: 'Conhecimento Artrobots',
      items: [
        {
          type: 'docSidebar',
          sidebarId: 'conhecimentoSidebar',
          position: 'left',
          label: 'Conhecimento'
        },
        {
          href: 'https://github.com/Artrobots-Inteli',
          label: 'GitHub',
          position: 'right'
        }
      ]
    },
    footer: {
      style: 'dark',
      copyright: `Artrobots - ${new Date().getFullYear()}`
    }
  }
};

module.exports = config;
