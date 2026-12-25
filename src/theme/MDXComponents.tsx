import MDXComponents from '@theme-original/MDXComponents';
import { MemoryLayout } from '@site/src/components/MemoryLayout';
import { CodeCompare } from '@site/src/components/CodeCompare';
import { StepPlayer } from '@site/src/components/StepPlayer';
import { Figure } from '@site/src/components/Figure';
import { DeepDive } from '@site/src/components/DeepDive';
import { SourceRef } from '@site/src/components/SourceRef';

/**
 * 全局注册所有书籍公共组件。
 * 以后在 docs/ 下写任何 Markdown/MDX 文档时，都可以直接使用这些标签，无需手动 import。
 */
export default {
  ...MDXComponents,
  MemoryLayout,
  CodeCompare,
  StepPlayer,
  Figure,
  DeepDive,
  SourceRef,
};
