// docusaurus.config.mjs
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
import redirects from './redirects.mjs';

// Task-group folders in sidebar order. The llms files list each section's pages group by group in this order.
const llmsSections = (section, label, groups) =>
  Object.entries(groups).map(([group, name]) => ({
    path: `docs/${section}/${group}`,
    routeBasePath: `docs/${section}/${group}`,
    label: `${label}: ${name}`,
  }));
const DEVELOP_SECTIONS = llmsSections('develop', 'Develop', {
  introduction: 'Introduction',
  'get-started': 'Get started',
  'store-data': 'Store data',
  websites: 'Host websites',
  feeds: 'Updatable content',
  messaging: 'Messaging',
  'how-it-works': 'How it works',
  reference: 'Reference',
});
const BEE_SECTIONS = llmsSections('bee', 'Bee Node', {
  'get-started': 'Get started',
  install: 'Install',
  configure: 'Configure',
  operate: 'Operate',
  'how-it-works': 'How it works',
  reference: 'Reference',
  contribute: 'Contribute',
});
const DEVELOP_GROUPS = DEVELOP_SECTIONS.map(({ path }) => `${path}/**`);
const BEE_GROUPS = BEE_SECTIONS.map(({ path }) => `${path}/**`);

const LLMS_ROOT_CONTENT = `This is the documentation for [Swarm](https://www.ethswarm.org/) and its reference node implementation, [Bee](https://github.com/ethersphere/bee). It covers building on Swarm, running a Bee node, and using Swarm Desktop.

- [Full documentation](https://docs.ethswarm.org/llms-full.txt): Every page of these docs in one file
- [API & Development](https://docs.ethswarm.org/llms-api.txt): Every Develop page in one file, for agents building on Swarm
- [Node Operations](https://docs.ethswarm.org/llms-node-ops.txt): Every Bee Node page in one file, for agents running nodes
- [API Reference](https://docs.ethswarm.org/api/): Interactive OpenAPI documentation for all Bee endpoints
- [OpenAPI spec (Swarm.yaml)](https://docs.ethswarm.org/openapi.yaml): Machine-readable API definition
- [bee-js documentation](https://bee-js.ethswarm.org/): JavaScript/TypeScript SDK for Swarm
- [The Book of Swarm](https://www.ethswarm.org/The-Book-of-Swarm.pdf): Comprehensive technical reference
- [Swarm Whitepaper](https://www.ethswarm.org/swarm-whitepaper.pdf): Original design paper
- [A2A Agent Card](https://docs.ethswarm.org/.well-known/agent-card.json): Machine-readable agent capabilities for A2A protocol discovery
- [Swarm MCP Server](https://github.com/ethersphere/swarm-mcp): MCP server for AI agents to interact with Swarm programmatically
- [Swarm Quickstart Skills](https://github.com/ethersphere/swarm-quickstart-skills): Interactive Claude Code skills for guided Swarm onboarding`;

// Code block colours. The ethswarm.org design system has no syntax palette, so these are built
// from its tokens (see src/css/custom.css): greens and greys, no orange (orange marks actions).
const prismDark = {
  plain: { color: '#f2f2f2', backgroundColor: '#101411' },
  styles: [
    { types: ['comment', 'prolog', 'doctype', 'cdata'], style: { color: '#818c85', fontStyle: 'italic' } },
    { types: ['punctuation', 'operator'], style: { color: '#b5b5b5' } },
    { types: ['string', 'char', 'attr-value', 'inserted', 'url'], style: { color: '#a5d367' } },
    { types: ['number', 'boolean', 'constant', 'symbol', 'variable'], style: { color: '#def4b6' } },
    { types: ['keyword', 'tag', 'selector', 'atrule', 'builtin', 'important'], style: { color: '#979e7c' } },
    { types: ['property', 'attr-name', 'class-name'], style: { color: '#d2d9d4' } },
    { types: ['function'], style: { color: '#f2f2f2' } },
    { types: ['deleted'], style: { color: '#e5484d' } },
  ],
};
const prismLight = {
  plain: { color: '#121613', backgroundColor: '#e6e9e5' },
  styles: [
    { types: ['comment', 'prolog', 'doctype', 'cdata'], style: { color: '#636b65', fontStyle: 'italic' } },
    { types: ['punctuation', 'operator'], style: { color: '#454c47' } },
    { types: ['string', 'char', 'attr-value', 'inserted', 'url'], style: { color: '#4e6b23' } },
    { types: ['number', 'boolean', 'constant', 'symbol', 'variable'], style: { color: '#3d5a1a' } },
    { types: ['keyword', 'tag', 'selector', 'atrule', 'builtin', 'important'], style: { color: '#636b65' } },
    { types: ['property', 'attr-name', 'class-name'], style: { color: '#454c47' } },
    { types: ['function'], style: { color: '#121613' } },
    { types: ['deleted'], style: { color: '#b42318' } },
  ],
};

/** @type {import('@docusaurus/types').Config} */
export default {
  title: 'Swarm Documentation',
  tagline: 'Everything a server does, without a single off switch.',
  url: 'https://docs.ethswarm.org',
  baseUrl: '/', 

  onBrokenLinks: 'warn',
  onDuplicateRoutes: 'throw',
  favicon: 'img/favicon.png',
  organizationName: 'Swarm',
  projectName: 'bee',

  scripts: [{ src: "/matomo.js", async: true }],

  headTags: [
    {
      tagName: 'link',
      attributes: {
        rel: 'api-description',
        href: '/openapi.yaml',
        type: 'application/openapi+yaml',
      },
    },
    // Machine-readable pointer to the generated llms.txt index (no standard rel yet;
    // rel="alternate" + text/plain is the least-surprising choice for AI-agent discovery).
    {
      tagName: 'link',
      attributes: {
        rel: 'alternate',
        type: 'text/plain',
        title: 'llms.txt',
        href: '/llms.txt',
      },
    },
    // Site-wide structured data: Organization + WebSite. The @id values below are a shared
    // contract with the per-doc TechArticle in src/theme/DocItem/Layout — keep them identical.
    {
      tagName: 'script',
      attributes: { type: 'application/ld+json' },
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'Organization',
            '@id': 'https://docs.ethswarm.org/#organization',
            name: 'Swarm Foundation',
            url: 'https://www.ethswarm.org',
            logo: 'https://docs.ethswarm.org/img/logo-512.png',
            sameAs: [
              'https://twitter.com/ethswarm',
              'https://github.com/ethersphere',
              'https://www.reddit.com/r/ethswarm',
            ],
          },
          {
            '@type': 'WebSite',
            '@id': 'https://docs.ethswarm.org/#website',
            name: 'Swarm Documentation',
            url: 'https://docs.ethswarm.org',
            publisher: { '@id': 'https://docs.ethswarm.org/#organization' },
            potentialAction: {
              '@type': 'SearchAction',
              target: 'https://docs.ethswarm.org/search?q={search_term_string}',
              'query-input': 'required name=search_term_string',
            },
          },
        ],
      }),
    },
  ],

  stylesheets: [
    {
      href: 'https://cdn.jsdelivr.net/npm/katex@0.13.24/dist/katex.min.css',
      type: 'text/css',
      integrity: 'sha384-odtC+0UGzzFL/6PNoE8rX/SPcQDXBJ+uRepguP4QkPCm2LBxH3FA3y+fKSiJ+AmM',
      crossorigin: 'anonymous',
    },
  ],

  themes: ['@docusaurus/theme-mermaid'],
  markdown: {
    mermaid: true,
    hooks: {
      onBrokenMarkdownLinks: 'warn'
    }
  },

  plugins: [
    'plugin-image-zoom',
    [
      'docusaurus-plugin-llms',
      {
        generateLLMsTxt: true,
        generateLLMsFullTxt: true,
        generateMarkdownFiles: true,
        title: 'Ethereum Swarm Documentation',
        description: 'Swarm is a decentralized server — a network for hosting data and apps, publishing, and communicating without a single provider in control.',
        rootContent: LLMS_ROOT_CONTENT,
        docsDir: [
          ...DEVELOP_SECTIONS,
          ...BEE_SECTIONS,
          { path: 'docs/desktop', routeBasePath: 'docs/desktop', label: 'Desktop' },
        ],
        excludeImports: true,
        removeDuplicateHeadings: true,
        includeOrder: [
          ...DEVELOP_GROUPS,
          ...BEE_GROUPS,
          'docs/desktop/**',
        ],
        customLLMFiles: [
          {
            filename: 'llms-api.txt',
            includePatterns: [
              'docs/develop/**',
            ],
            orderPatterns: DEVELOP_GROUPS,
            includeUnmatchedLast: true,
            fullContent: true,
            title: 'Swarm API & Development',
            description: 'API usage, uploads, downloads, stamps, feeds, chunks, and integration patterns — for agents building on Swarm.',
            rootContent: 'Focused documentation slice for integration-focused agents. Covers the Bee HTTP API, data operations, stamps, feeds, encryption, and developer tooling. For the full documentation, see llms-full.txt.',
          },
          {
            filename: 'llms-node-ops.txt',
            includePatterns: [
              'docs/bee/**',
            ],
            orderPatterns: BEE_GROUPS,
            includeUnmatchedLast: true,
            fullContent: true,
            title: 'Swarm Node Operations',
            description: 'Installation, configuration, monitoring, staking, backups, and troubleshooting — for DevOps and sysadmin agents.',
            rootContent: 'Focused documentation slice for node operators. Covers installation methods, configuration, monitoring, staking, backups, upgrades, and FAQ. For the full documentation, see llms-full.txt.',
          },
        ],
      }
    ],
    [
      'docusaurus-plugin-copy-page-button',
      {
        enabledActions: ['copy', 'view'],
        customStyles: {
          button: { style: { borderRadius: 0 } },
          dropdown: { style: { borderRadius: 0 } },
        },
      },
    ],
    [
      '@docusaurus/plugin-client-redirects',
      { redirects },
    ],
  ],

  presets: [
    [
      '@docusaurus/preset-classic',
      {
        docs: {
          sidebarPath: './sidebars.js', // Simplified path for ESM
          editUrl: 'https://github.com/ethersphere/docs.github.io/blob/master',
          remarkPlugins: [remarkMath], // Now using imported ESM modules
          rehypePlugins: [rehypeKatex],
          routeBasePath: 'docs', // Serve the docs at the site's root
        },
        blog: { showReadingTime: false, editUrl: 'https://github.com/ethersphere/docs.github.io' },
        theme: { customCss: './src/css/custom.css' },
      },
    ],
    [
      'redocusaurus',
      {
        specs: [{ spec: 'openapi/Swarm.yaml', route: '/api/' }],
        theme: {
          primaryColor: '#e85d04',
          primaryColorDark: '#f47a20',
          // The request/response samples panel, dark in both modes (bg/surface).
          theme: { rightPanel: { backgroundColor: '#101411' } },
          options: {
            requiredPropsFirst: true,
            noAutoAuth: true,
            expandDefaultServerVariables: true,
            scrollYOffset: 60,
            searchMaxDepth: 10
          },
        },
      },
    ],
  ],

  themeConfig: {
    colorMode: { defaultMode: 'dark', disableSwitch: false, respectPrefersColorScheme: false },
    prism: { theme: prismLight, darkTheme: prismDark },
    mermaid: { theme: { light: 'neutral', dark: 'dark' } },
    navbar: {
      title: '',
      logo: { alt: 'Swarm', src: 'img/swarm-logo-on-light.svg', srcDark: 'img/swarm-logo-on-dark.svg' },
      items: [
        {
          type: 'dropdown',
          to: '/docs/develop/introduction',
          activeBasePath: '/docs/develop/',
          activeClassName: 'navbar__link--active',
          label: 'Develop',
          position: 'left',
          items: [
            { to: '/docs/develop/introduction', label: 'Introduction', activeBasePath: '/docs/develop/introduction' },
            { to: '/docs/develop/get-started', label: 'Get started', activeBasePath: '/docs/develop/get-started' },
            { to: '/docs/develop/store-data', label: 'Store data', activeBasePath: '/docs/develop/store-data' },
            { to: '/docs/develop/websites', label: 'Host websites', activeBasePath: '/docs/develop/websites' },
            { to: '/docs/develop/feeds', label: 'Updatable content', activeBasePath: '/docs/develop/feeds' },
            { to: '/docs/develop/messaging', label: 'Messaging', activeBasePath: '/docs/develop/messaging' },
            { to: '/docs/develop/how-it-works', label: 'How it works', activeBasePath: '/docs/develop/how-it-works' },
            { to: '/docs/develop/reference', label: 'Reference', activeBasePath: '/docs/develop/reference' },
          ],
        },
        {
          type: 'dropdown',
          to: '/docs/bee/get-started',
          activeBasePath: '/docs/bee/',
          activeClassName: 'navbar__link--active',
          label: 'Bee Node',
          position: 'left',
          items: [
            { to: '/docs/bee/get-started', label: 'Get started', activeBasePath: '/docs/bee/get-started' },
            { to: '/docs/bee/install', label: 'Install', activeBasePath: '/docs/bee/install' },
            { to: '/docs/bee/configure', label: 'Configure', activeBasePath: '/docs/bee/configure' },
            { to: '/docs/bee/operate', label: 'Operate', activeBasePath: '/docs/bee/operate' },
            { to: '/docs/bee/how-it-works', label: 'How it works', activeBasePath: '/docs/bee/how-it-works' },
            { to: '/docs/bee/reference/bee-faq', label: 'FAQ', activeBasePath: '/docs/bee/reference' },
            { to: '/docs/bee/contribute', label: 'Contribute', activeBasePath: '/docs/bee/contribute' },
          ],
        },
        {
          type: 'dropdown',
          to: '/docs/desktop/introduction',
          activeBasePath: '/docs/desktop/',
          activeClassName: 'navbar__link--active',
          label: 'Desktop',
          position: 'left',
          items: [
            { to: '/docs/desktop/introduction', label: 'Introduction' },
            { to: '/docs/desktop/install', label: 'Install' },
            { to: '/docs/desktop/upload-content', label: 'Upload content' },
            { to: '/docs/desktop/publish-a-website', label: 'Publish a website' },
          ],
        },
        { to: '/api/', label: 'API', position: 'left' },
        { href: 'https://github.com/ethersphere/bee', position: 'right', className: 'header-github-link', 'aria-label': 'GitHub repository' },
      ],
    },
    // The footer is src/theme/Footer (it follows the ethswarm.org footer); no footer config here.
    algolia: {
      appId: "UAJRQL15I8",
      apiKey: "7660a0b9a0f5aff5abd6c285b57f1e45",
      indexName: "ethswarm",
      contextualSearch: false,
    },
  },
};
