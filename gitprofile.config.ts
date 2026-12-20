// gitprofile.config.ts

const CONFIG = {
  github: {
    username: 'Dexter-Chang', // Your GitHub org/user name. (This is the only required config)
  },
  /**
   * If you are deploying to https://<USERNAME>.github.io/, for example your repository is at https://github.com/arifszn/arifszn.github.io, set base to '/'.
   * If you are deploying to https://<USERNAME>.github.io/<REPO_NAME>/,
   * for example your repository is at https://github.com/arifszn/portfolio, then set base to '/portfolio/'.
   */
  base: '/',
  projects: {
    github: {
      display: true, // Display GitHub projects?
      header: '示範作品',
      mode: 'manual', // Mode can be: 'automatic' or 'manual'
      automatic: {
        sortBy: 'stars', // Sort projects by 'stars' or 'updated'
        limit: 8, // How many projects to display.
        exclude: {
          forks: false, // Forked projects will not be displayed if set to true.
          projects: [], // These projects will not be displayed. example: ['arifszn/my-project1', 'arifszn/my-project2']
        },
      },
      manual: {
        // 只列這 5 個示範專案
        projects: [
          'Dexter-Chang/api-integration-workflow-demo',
          'Dexter-Chang/python-file-web-automation-demo',
          'Dexter-Chang/omniflow-business-sync-demo',
          'Dexter-Chang/ai-handoff-workflow-demo',
          'Dexter-Chang/secops-incident-pipeline-demo',
        ],
      },
    },
    external: {
      header: 'My Projects',
      // To hide the `External Projects` section, keep it empty.
      projects: [],
    },
  },
  seo: {
    title: 'Dexter Chang｜示範作品與技術經歷',
    description:
      'Dexter Chang 的技術作品頁：AI 應用與自動化、API 串接、資料處理與資安事件整理的示範專案，以及 IT 系統、網路、資安經歷。',
    imageURL: '',
  },
  social: {
    linkedin: 'dexterchang',
    x: '',
    mastodon: '',
    researchGate: '',
    facebook: '',
    instagram: '',
    reddit: '',
    threads: '',
    youtube: '', // example: 'pewdiepie'
    udemy: '',
    dribbble: '',
    behance: '',
    medium: '',
    dev: '',
    stackoverflow: '', // example: '1/jeff-atwood'
    discord: '',
    telegram: '',
    website: 'https://dexter.whotiger.com',
    phone: '',
    email: 'dexter@whotiger.com',
  },
  resume: {
    fileUrl: '', // Empty fileUrl will hide the `Download Resume` button.
  },
  // 與 dexter.whotiger.com 一致，只列網站上出現過的技術
  skills: [
    'Python',
    'FastAPI',
    'n8n',
    'REST API',
    'Webhook',
    'Google Apps Script',
    'Gemini API',
    'GitHub Actions',
    'Linux',
    'Docker',
    'Hyper-V',
    'IDS / IPS',
    'Java',
    'C#',
    'SQL',
  ],
  // 經歷（新到舊），與 dexter.whotiger.com 一致，不可自行增改
  experiences: [
    {
      company: '自學與示範作品',
      position: 'AI 應用與自動化',
      from: '2023',
      to: '至今',
    },
    {
      company: '台灣微軟 Lab（HCL 派遣）',
      position: 'System Administrator',
      from: '2023/01',
      to: '2023/06',
    },
    {
      company: '新堡科技',
      position: '高級系統工程師',
      from: '2021/02',
      to: '2022/03',
    },
    {
      company: '數聯資安',
      position: '資安工程師',
      from: '2018/01',
      to: '2019/07',
    },
    {
      company: '翔威國際',
      position: '軟體工程師',
      from: '2016/12',
      to: '2017/04',
    },
    {
      company: '聯合國際行動支付',
      position: 'MIS／網管主管',
      from: '2014/12',
      to: '2015/11',
    },
    {
      company: '趨勢科技（派遣）',
      position: '系統工程師',
      from: '2011/12',
      to: '2012/09',
    },
  ],
  certifications: [
    { name: 'RHCE', body: 'Red Hat' },
    { name: 'CEH', body: 'EC-Council' },
    { name: 'CCNA', body: 'Cisco' },
    { name: 'MCSE', body: 'Microsoft' },
  ],
  educations: [
    {
      institution: '世新大學',
      degree: '資訊管理學系（肄業）',
      from: '2006/09',
      to: '2008/06',
    },
  ],
  publications: [],
  // 不顯示部落格區塊
  blog: {
    source: 'dev', // medium | dev
    username: '', // to hide blog section, keep it empty
    limit: 2, // How many articles to display. Max is 10.
  },
  googleAnalytics: {
    id: '', // 不放追蹤代碼
  },
  // 不放追蹤代碼
  hotjar: { id: '', snippetVersion: 6 },
  themeConfig: {
    defaultTheme: 'abyss',

    // Hides the switch in the navbar
    // Useful if you want to support a single color mode
    disableSwitch: false,

    // Should use the prefers-color-scheme media-query,
    // using user system preferences, instead of the hardcoded defaultTheme
    respectPrefersColorScheme: false,

    // Display the ring in Profile picture
    displayAvatarRing: false,

    // Available themes. To remove any theme, exclude from here.
    themes: [
      'light',
      'dark',
      'cupcake',
      'bumblebee',
      'emerald',
      'corporate',
      'synthwave',
      'retro',
      'cyberpunk',
      'valentine',
      'halloween',
      'garden',
      'forest',
      'aqua',
      'lofi',
      'pastel',
      'fantasy',
      'wireframe',
      'black',
      'luxury',
      'dracula',
      'cmyk',
      'autumn',
      'business',
      'acid',
      'lemonade',
      'night',
      'coffee',
      'winter',
      'dim',
      'nord',
      'sunset',
      'caramellatte',
      'abyss',
      'silk',
      'procyon',
    ],
  },

  // Optional Footer. Supports plain text or HTML.
  footer: `頁面上的作品都是示範專案，用來展示可交付的內容，不包含任何客戶資料。<br />更完整的介紹在 <a
      class="text-primary" href="https://dexter.whotiger.com"
      target="_blank"
      rel="noreferrer"
    >dexter.whotiger.com</a>・Made with <a
      class="text-primary" href="https://github.com/arifszn/gitprofile"
      target="_blank"
      rel="noreferrer"
    >GitProfile</a>`,

  enablePWA: true,
};

export default CONFIG;
