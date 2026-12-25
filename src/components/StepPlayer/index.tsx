import React, { useEffect, useState } from 'react';
import CodeBlock from '@theme/CodeBlock';
import styles from './styles.module.css';

export interface StepStateCell {
  label: string;
  value: string;
  badge?: string;
  highlight?: boolean;
}

export interface StepItem {
  title: string;
  summary: string;
  state?: StepStateCell[];
  code?: string;
  language?: string;
}

export interface StepPlayerProps {
  title?: string;
  steps: StepItem[];
  autoPlayMs?: number;
}

export function StepPlayer({
  title = '交互演进演示',
  steps,
  autoPlayMs = 2200,
}: StepPlayerProps): React.JSX.Element {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    if (!playing || steps.length <= 1) return;
    const timer = window.setInterval(() => {
      setIndex((prev) => {
        if (prev >= steps.length - 1) {
          setPlaying(false);
          return prev;
        }
        return prev + 1;
      });
    }, autoPlayMs);
    return () => window.clearInterval(timer);
  }, [playing, steps.length, autoPlayMs]);

  if (!steps || steps.length === 0) {
    return <div className={styles.wrapper}>暂无步骤数据。</div>;
  }

  const current = steps[index] ?? steps[0];

  return (
    <div className={styles.wrapper}>
      <div className={styles.header}>
        <span className={styles.title}>{title}</span>
        <span className={styles.counter}>
          步骤 {index + 1} / {steps.length}
        </span>
      </div>

      <div className={styles.timeline}>
        {steps.map((s, i) => (
          <button
            key={`${s.title}-${i}`}
            type="button"
            className={`${styles.stepPill} ${i === index ? styles.stepPillActive : ''} ${
              i < index ? styles.stepPillDone : ''
            }`}
            onClick={() => {
              setPlaying(false);
              setIndex(i);
            }}
          >
            {i + 1}. {s.title}
          </button>
        ))}
      </div>

      <div className={styles.body}>
        <h4 className={styles.stepTitle}>{current.title}</h4>
        <p className={styles.summary}>{current.summary}</p>

        {current.state && current.state.length > 0 && (
          <div className={styles.stateGrid}>
            {current.state.map((cell, i) => (
              <div
                key={`${cell.label}-${i}`}
                className={`${styles.stateCard} ${cell.highlight ? styles.stateCardHighlight : ''}`}
              >
                <div className={styles.stateHead}>
                  <span className={styles.stateLabel}>{cell.label}</span>
                  {cell.badge && <span className={styles.stateBadge}>{cell.badge}</span>}
                </div>
                <div className={styles.stateValue}>{cell.value}</div>
              </div>
            ))}
          </div>
        )}

        {current.code && (
          <div className={styles.codeWrap}>
            <CodeBlock language={current.language ?? 'csharp'}>{current.code.trim()}</CodeBlock>
          </div>
        )}
      </div>

      <div className={styles.controls}>
        <button
          type="button"
          className={styles.ctrlBtn}
          disabled={index === 0}
          onClick={() => {
            setPlaying(false);
            setIndex((i) => Math.max(0, i - 1));
          }}
        >
          ← 上一步
        </button>
        <button
          type="button"
          className={styles.ctrlBtn}
          onClick={() => {
            if (!playing && index === steps.length - 1) {
              setIndex(0);
            }
            setPlaying((p) => !p);
          }}
        >
          {playing ? '暂停' : '自动播放'}
        </button>
        <button
          type="button"
          className={styles.ctrlBtn}
          onClick={() => {
            setPlaying(false);
            setIndex(0);
          }}
        >
          重置
        </button>
        <button
          type="button"
          className={`${styles.ctrlBtn} ${styles.ctrlPrimary}`}
          disabled={index === steps.length - 1}
          onClick={() => {
            setPlaying(false);
            setIndex((i) => Math.min(steps.length - 1, i + 1));
          }}
        >
          下一步 →
        </button>
      </div>
    </div>
  );
}

export default StepPlayer;
