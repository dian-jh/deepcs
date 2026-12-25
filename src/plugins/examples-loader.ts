import fs from 'node:fs';
import path from 'node:path';
import type { LoadContext, Plugin } from '@docusaurus/types';

export interface ExampleFileEntry {
  path: string;
  language: string;
  content: string;
}

export interface ExamplesPluginData {
  files: Record<string, ExampleFileEntry>;
}

const IGNORED_DIRS = new Set(['bin', 'obj', 'node_modules', '.git', '.vs']);

const EXT_TO_LANG: Record<string, string> = {
  '.cs': 'csharp',
  '.csx': 'csharp',
  '.csproj': 'xml',
  '.il': 'cil',
  '.cpp': 'cpp',
  '.cc': 'cpp',
  '.cxx': 'cpp',
  '.hpp': 'cpp',
  '.h': 'c',
  '.c': 'c',
  '.asm': 'nasm',
  '.s': 'nasm',
  '.sh': 'bash',
  '.ps1': 'powershell',
  '.json': 'json',
  '.yml': 'yaml',
  '.yaml': 'yaml',
  '.ts': 'typescript',
  '.tsx': 'tsx',
  '.js': 'javascript',
  '.txt': 'text',
};

function inferLanguage(filePath: string): string {
  const ext = path.extname(filePath).toLowerCase();
  return EXT_TO_LANG[ext] ?? 'text';
}

function collectFiles(rootDir: string, currentDir: string, out: Record<string, ExampleFileEntry>) {
  if (!fs.existsSync(currentDir)) return;
  const entries = fs.readdirSync(currentDir, { withFileTypes: true });
  for (const entry of entries) {
    if (entry.isDirectory()) {
      if (IGNORED_DIRS.has(entry.name)) continue;
      collectFiles(rootDir, path.join(currentDir, entry.name), out);
    } else if (entry.isFile()) {
      const fullPath = path.join(currentDir, entry.name);
      const relPath = path.relative(rootDir, fullPath).split(path.sep).join('/');
      const content = fs.readFileSync(fullPath, 'utf8');
      out[relPath] = {
        path: relPath,
        language: inferLanguage(fullPath),
        content,
      };
    }
  }
}

/**
 * 解耦的示例代码加载插件：
 * 在构建/开发时自动扫描仓库根目录下的 examples/ 文件夹，
 * 让 Markdown 中的组件可以直接按相对路径引用真实可编译的示例源码，无需手动 import。
 */
export default function examplesLoaderPlugin(context: LoadContext): Plugin<ExamplesPluginData> {
  const examplesDir = path.join(context.siteDir, 'examples');

  return {
    name: 'deepcs-examples-loader',

    getPathsToWatch() {
      return [path.join(examplesDir, '**/*')];
    },

    async loadContent(): Promise<ExamplesPluginData> {
      const files: Record<string, ExampleFileEntry> = {};
      collectFiles(examplesDir, examplesDir, files);
      return { files };
    },

    async contentLoaded({ content, actions }) {
      actions.setGlobalData(content);
    },
  };
}
