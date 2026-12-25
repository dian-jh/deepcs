import React, { useMemo, useState } from 'react';
import CodeBlock from '@theme/CodeBlock';
import { extractRegion, useExampleFiles } from '@site/src/utils/examples';
import styles from './styles.module.css';

export interface CodeCompareFileItem {
  /** 相对于仓库根目录 examples/ 的路径，例如 "01-object-layout/Program.cs" */
  path: string;
  /** 标签页显示名，省略时默认显示文件名 */
  label?: string;
  /** 可选：只截取文件中的 #region <name> 片段 */
  region?: string;
  /** 可选：覆盖自动推断的语法高亮语言 */
  language?: string;
}

export interface CodeCompareInlineTab {
  label: string;
  language: string;
  code: string;
}

export interface CodeCompareProps {
  title?: string;
  /** 从 examples/ 目录自动读取真实代码文件 */
  files?: CodeCompareFileItem[];
  /** 或者直接内联传入多段代码 */
  tabs?: CodeCompareInlineTab[];
  /** 默认展示模式：tabs（标签切换）或 split（左右对照） */
  defaultMode?: 'tabs' | 'split';
}

interface ResolvedPane {
  label: string;
  language: string;
  code: string;
  sourcePath?: string;
}

export function CodeCompare({
  title,
  files,
  tabs,
  defaultMode = 'tabs',
}: CodeCompareProps): React.JSX.Element {
  const exampleMap = useExampleFiles();
  const [activeIdx, setActiveIdx] = useState(0);
  const [mode, setMode] = useState<'tabs' | 'split'>(defaultMode);

  const panes = useMemo<ResolvedPane[]>(() => {
    const result: ResolvedPane[] = [];

    if (files) {
      for (const item of files) {
        const normalized = item.path.replace(/^\/+/, '');
        const found = exampleMap[normalized];
        const fallbackLabel = normalized.split('/').pop() ?? normalized;
        if (found) {
          result.push({
            label: item.label ?? fallbackLabel,
            language: item.language ?? found.language,
            code: extractRegion(found.content, item.region),
            sourcePath: `examples/${normalized}`,
          });
        } else {
          result.push({
            label: item.label ?? fallbackLabel,
            language: item.language ?? 'text',
            code: `// 未找到示例文件: examples/${normalized}\n// 请确认文件已放入仓库的 examples/ 目录下。`,
            sourcePath: `examples/${normalized}`,
          });
        }
      }
    }

    if (tabs) {
      for (const t of tabs) {
        result.push({
          label: t.label,
          language: t.language,
          code: t.code.trim(),
        });
      }
    }

    return result;
  }, [files, tabs, exampleMap]);

  if (panes.length === 0) {
    return <div className={styles.empty}>CodeCompare 未配置 files 或 tabs。</div>;
  }

  const canSplit = panes.length >= 2;
  const activePane = panes[activeIdx] ?? panes[0];

  return (
    <div className={styles.wrapper}>
      <div className={styles.toolbar}>
        <div className={styles.left}>
          {title && <span className={styles.title}>{title}</span>}
          {mode === 'tabs' && (
            <div className={styles.tabList} role="tablist">
              {panes.map((pane, idx) => (
                <button
                  key={`${pane.label}-${idx}`}
                  type="button"
                  role="tab"
                  aria-selected={idx === activeIdx}
                  className={`${styles.tabBtn} ${idx === activeIdx ? styles.tabBtnActive : ''}`}
                  onClick={() => setActiveIdx(idx)}
                >
                  {pane.label}
                </button>
              ))}
            </div>
          )}
        </div>

        {canSplit && (
          <div className={styles.modeSwitch}>
            <button
              type="button"
              className={`${styles.modeBtn} ${mode === 'tabs' ? styles.modeBtnActive : ''}`}
              onClick={() => setMode('tabs')}
            >
              标签页
            </button>
            <button
              type="button"
              className={`${styles.modeBtn} ${mode === 'split' ? styles.modeBtnActive : ''}`}
              onClick={() => setMode('split')}
            >
              并排对照
            </button>
          </div>
        )}
      </div>

      {mode === 'tabs' ? (
        <div className={styles.singleBody}>
          <CodeBlock
            language={activePane.language}
            title={activePane.sourcePath ?? activePane.label}
            showLineNumbers
          >
            {activePane.code}
          </CodeBlock>
        </div>
      ) : (
        <div className={styles.splitGrid}>
          {panes.map((pane, idx) => (
            <div key={`${pane.label}-${idx}`} className={styles.splitCol}>
              <CodeBlock
                language={pane.language}
                title={pane.sourcePath ? `${pane.label} · ${pane.sourcePath}` : pane.label}
                showLineNumbers
              >
                {pane.code}
              </CodeBlock>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default CodeCompare;
