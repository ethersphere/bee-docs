module.exports = {
  desktop: [
    'desktop/introduction',
    'desktop/install',
    'desktop/configuration',
    'desktop/access-content',
    'desktop/postage-stamps',
    'desktop/upload-content',
    'desktop/backup-restore',
    'desktop/publish-a-website',
    'desktop/start-a-blog',
  ],
  bee: [
    {
      type: 'category',
      label: 'Get started',
      link: { type: 'generated-index', slug: '/bee/get-started' },
      items: [
        'bee/get-started/getting-started',
        'bee/get-started/quick-start',
        'bee/get-started/node-types',
        'bee/get-started/fund-your-node',
      ],
      collapsed: false
    },
    {
      type: 'category',
      label: 'Install',
      link: { type: 'generated-index', slug: '/bee/install' },
      items: [
        'bee/install/shell-script-install',
        'bee/install/docker',
        'bee/install/package-manager-install',
        'bee/install/build-from-source',
        { type: 'ref', id: 'develop/get-started/ai-agent-skills' },
      ],
      collapsed: false
    },
    {
      type: 'category',
      label: 'Configure',
      link: { type: 'generated-index', slug: '/bee/configure' },
      items: [
        'bee/configure/configuration',
        'bee/configure/connectivity',
        'bee/configure/set-target-neighborhood',
        'bee/configure/hive',
        'bee/configure/bcrypt',
        'bee/configure/ultra-light-nodes',
      ],
      collapsed: false
    },
    {
      type: 'category',
      label: 'Operate',
      link: { type: 'generated-index', slug: '/bee/operate' },
      items: [
        'bee/operate/introduction',
        'bee/operate/bee-api',
        'bee/operate/run-a-gateway',
        'bee/operate/staking',
        'bee/operate/cashing-out',
        'bee/operate/monitoring',
        'bee/operate/logs-and-files',
        'bee/operate/backups',
        'bee/operate/upgrading-bee',
        'bee/operate/uninstalling-bee',
      ],
      collapsed: false
    },
    {
      type: 'category',
      label: 'How it works',
      link: { type: 'generated-index', slug: '/bee/how-it-works' },
      items: [
        'bee/how-it-works/kademlia',
        'bee/how-it-works/neighborhoods',
        'bee/how-it-works/incentives',
        'bee/how-it-works/redistribution-game',
        'bee/how-it-works/bandwidth-incentives',
        'bee/how-it-works/price-oracle',
      ],
      collapsed: false
    },
    {
      type: 'category',
      label: 'Reference',
      link: { type: 'generated-index', slug: '/bee/reference' },
      items: [
        'bee/reference/bee-faq',
        'bee/reference/general-faq',
        'bee/reference/glossary',
        'bee/reference/tokens',
        'bee/reference/smart-contracts',
      ],
      collapsed: false
    },
    {
      type: 'category',
      label: 'Contribute',
      link: { type: 'generated-index', slug: '/bee/contribute' },
      items: [
        'bee/contribute/introduction',
        'bee/contribute/protocols',
      ],
      collapsed: false
    },
  ],
  develop: [
    'develop/introduction/index',
    {
      type: 'category',
      label: 'Get started',
      link: { type: 'generated-index', slug: '/develop/get-started' },
      items: [
        'develop/get-started/quickstart',
        'develop/get-started/choose-a-tool',
        'develop/get-started/ai-agent-skills',
        'develop/get-started/local-development',
        'develop/get-started/starting-a-test-network',
      ],
      collapsed: false
    },
    {
      type: 'category',
      label: 'Store data',
      link: { type: 'generated-index', slug: '/develop/store-data' },
      items: [
        'develop/store-data/upload-and-download',
        'develop/store-data/files',
        'develop/store-data/buy-a-stamp-batch',
        'develop/store-data/store-with-encryption',
        'develop/store-data/act',
        'develop/store-data/pinning',
        'develop/store-data/erasure-coding',
      ],
      collapsed: false
    },
    {
      type: 'category',
      label: 'Host websites',
      link: { type: 'generated-index', slug: '/develop/websites' },
      items: [
        'develop/websites/host-your-website',
        'develop/websites/routing',
      ],
      collapsed: false
    },
    {
      type: 'category',
      label: 'Updatable content',
      link: { type: 'generated-index', slug: '/develop/feeds' },
      items: [
        'develop/feeds/dynamic-content',
        'develop/feeds/multi-author-blog',
      ],
      collapsed: false
    },
    {
      type: 'category',
      label: 'Messaging',
      link: { type: 'generated-index', slug: '/develop/messaging' },
      items: [
        'develop/messaging/pss',
        'develop/messaging/gsoc',
      ],
      collapsed: false
    },
    {
      type: 'category',
      label: 'How it works',
      link: { type: 'generated-index', slug: '/develop/how-it-works' },
      items: [
        'develop/how-it-works/what-is-swarm',
        'develop/how-it-works/disc',
        'develop/how-it-works/chunk-types',
        'develop/how-it-works/manifests',
        'develop/how-it-works/feeds',
        'develop/how-it-works/postage-stamps',
        'develop/how-it-works/erasure-coding',
        'develop/how-it-works/pss',
        'develop/how-it-works/access-control',
      ],
      collapsed: false
    },
    {
      type: 'category',
      label: 'Reference',
      link: { type: 'generated-index', slug: '/develop/reference' },
      items: [
        'develop/reference/swarm-cli',
        'develop/reference/cheatsheets',
        'develop/reference/resources',
        'develop/reference/community',
        'develop/reference/awesome-list',
        'develop/reference/fair-data-society',
      ],
      collapsed: false
    },
  ],
};
