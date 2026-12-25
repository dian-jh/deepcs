import { themes as prismThemes } from 'prism-react-renderer';
import type { Config } from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';
import examplesLoaderPlugin from './src/plugins/examples-loader';

const config: Config = {
  title: '庖丁解 C#',
  tagline: '从 Roslyn 编译器、CLR 内存布局到操作系统 Syscall 的底层全景剖析',
  favicon: 'img/favicon.svg',

  // GitHub Pages 部署配置
  url: 'https://dian-jh.github.io',
  baseUrl: '/deepcs/',
  organizationName: 'dian-jh',
  projectName: 'deepcs',
  trailingSlash: false,

  onBrokenLinks: 'throw',
  onBrokenMarkdownLinks: 'warn',

  i18n: {
    defaultLocale: 'zh-Hans',
    locales: ['zh-Hans'],
  },

  markdown: {
    mermaid: true,
  },

  themes: ['@docusaurus/theme-mermaid'],

  plugins: [examplesLoaderPlugin],

  presets: [
    [
      'classic',
      {
        docs: {
          sidebarPath: './sidebars.ts',
          routeBasePath: 'docs',
          editUrl: 'https://github.com/dian-jh/deepcs/tree/main/',
          showLastUpdateTime: false,
        },
        blog: false,
        theme: {
          customCss: './src/css/custom.css',
        },
      } satisfies Preset.Options,
    ],
  ],

  themeConfig: {
    colorMode: {
      defaultMode: 'light',
      respectPrefersColorScheme: true,
    },
    docs: {
      sidebar: {
        hideable: true,
        autoCollapseCategories: false,
      },
    },
    navbar: {
      title: '庖丁解 C#',
      items: [
        {
          type: 'docSidebar',
          sidebarId: 'bookSidebar',
          position: 'left',
          label: '开始阅读',
        },
        {
          href: 'https://github.com/dian-jh/deepcs',
          label: 'GitHub',
          position: 'right',
        },
      ],
    },
    footer: {
      style: 'dark',
      links: [
        {
          title: '书籍目录',
          items: [
            {
              label: '序言与导读',
              to: '/docs/intro',
            },
          ],
        },
        {
          title: '参考源码',
          items: [
            {
              label: 'dotnet/runtime (CoreCLR)',
              href: 'https://github.com/dotnet/runtime',
            },
            {
              label: 'dotnet/roslyn',
              href: 'https://github.com/dotnet/roslyn',
            },
          ],
        },
        {
          title: '项目',
          items: [
            {
              label: 'GitHub 仓库',
              href: 'https://github.com/dian-jh/deepcs',
            },
          ],
        },
      ],
      copyright: `Copyright © ${new Date().getFullYear()} 庖丁解 C# (DeepCS). Built with Docusaurus.`,
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.vsDark,
      additionalLanguages: ['csharp', 'cpp', 'c', 'cil', 'nasm', 'bash', 'powershell', 'json', 'yaml'],
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
