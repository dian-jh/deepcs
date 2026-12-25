import { usePluginData } from '@docusaurus/useGlobalData';
import type { ExampleFileEntry, ExamplesPluginData } from '@site/src/plugins/examples-loader';

/**
 * 根据相对路径（相对于 examples/）获取示例代码内容。
 * 作者在文档中无需关心此函数，由 <CodeCompare> 等公共组件内部自动调用。
 */
export function useExampleFiles(): Record<string, ExampleFileEntry> {
  const data = usePluginData('deepcs-examples-loader') as ExamplesPluginData | undefined;
  return data?.files ?? {};
}

/**
 * 按 #region <name> ... #endregion 或 // region <name> ... // endregion 截取代码片段。
 */
export function extractRegion(source: string, region?: string): string {
  if (!region) return source.trimEnd();

  const lines = source.split(/\r?\n/);
  const startRe = new RegExp(`^\\s*(?:#region|//\\s*#?region)\\s+${escapeRegExp(region)}\\s*$`);
  const endRe = /^\s*(?:#endregion|\/\/\s*#?endregion)\b/;

  let collecting = false;
  const collected: string[] = [];

  for (const line of lines) {
    if (!collecting) {
      if (startRe.test(line)) {
        collecting = true;
      }
    } else {
      if (endRe.test(line)) {
        break;
      }
      collected.push(line);
    }
  }

  if (collected.length === 0) {
    return source.trimEnd();
  }

  // 去掉公共前导缩进，保证展示整洁
  const nonEmpty = collected.filter((l) => l.trim().length > 0);
  const minIndent = nonEmpty.reduce((min, l) => {
    const match = l.match(/^(\s*)/);
    const indent = match ? match[1].length : 0;
    return Math.min(min, indent);
  }, Infinity);

  const strip = Number.isFinite(minIndent) ? minIndent : 0;
  return collected.map((l) => l.slice(strip)).join('\n').trimEnd();
}

function escapeRegExp(str: string): string {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}
