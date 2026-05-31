const config = {
  title: 'Marketing e Vendas Artrobots',
  tagline: 'Playbook comercial para patrocinio e parcerias',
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
      title: 'Artrobots Comercial',
      items: [
        {
          type: 'docSidebar',
          sidebarId: 'playbookSidebar',
          position: 'left',
          label: 'Playbook'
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
