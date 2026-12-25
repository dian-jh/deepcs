import React, { useMemo, useState } from 'react';
import styles from './styles.module.css';

export type MemoryFieldColor = 'blue' | 'purple' | 'green' | 'amber' | 'red' | 'gray' | 'dashed';

export interface MemoryField {
  name: string;
  bytes: number;
  type?: string;
  color?: MemoryFieldColor;
  desc?: string;
  /** 可选：显式覆盖偏移标签，例如对象头的 -0x08 */
  offsetLabel?: string;
}

export interface MemoryLayoutProps {
  title?: string;
  arch?: 'x64' | 'x86';
  startOffset?: number;
  fields: MemoryField[];
}

function formatOffset(offset: number): string {
  const sign = offset < 0 ? '-' : '+';
  const hex = Math.abs(offset).toString(16).toUpperCase().padStart(2, '0');
  return `${sign}0x${hex}`;
}

export function MemoryLayout({
  title = '内存布局',
  arch = 'x64',
  startOffset = 0,
  fields,
}: MemoryLayoutProps): React.JSX.Element {
  const [selectedIndex, setSelectedIndex] = useState<number>(0);

  const computed = useMemo(() => {
    let cursor = startOffset;
    const items = fields.map((f) => {
      const offset = cursor;
      cursor += f.bytes;
      return {
        ...f,
        offset,
        displayOffset: f.offsetLabel ?? formatOffset(offset),
      };
    });
    const totalBytes = fields.reduce((sum, f) => sum + f.bytes, 0);
    return { items, totalBytes };
  }, [fields, startOffset]);

  const active = computed.items[selectedIndex] ?? computed.items[0];
  const wordSize = arch === 'x64' ? 8 : 4;

  return (
    <div className={styles.wrapper}>
      <div className={styles.header}>
        <div className={styles.titleGroup}>
          <span className={styles.title}>{title}</span>
          <span className={styles.meta}>
            {arch.toUpperCase()} · 指针 {wordSize}B · 总计 {computed.totalBytes} 字节
          </span>
        </div>
        <span className={styles.hint}>点击或悬停区块查看详情</span>
      </div>

      <div className={styles.strip} role="list">
        {computed.items.map((item, idx) => {
          const isSelected = idx === selectedIndex;
          const colorClass = styles[`color_${item.color ?? 'blue'}`] ?? styles.color_blue;
          return (
            <button
              key={`${item.name}-${idx}`}
              type="button"
              role="listitem"
              style={{ flexGrow: Math.max(item.bytes, 1) }}
              className={`${styles.block} ${colorClass} ${isSelected ? styles.selected : ''}`}
              onClick={() => setSelectedIndex(idx)}
              onMouseEnter={() => setSelectedIndex(idx)}
            >
              <span className={styles.offset}>{item.displayOffset}</span>
              <span className={styles.name}>{item.name}</span>
              <span className={styles.bytes}>{item.bytes} B</span>
            </button>
          );
        })}
      </div>

      {active && (
        <div className={styles.inspector}>
          <div className={styles.inspectorRow}>
            <strong>{active.name}</strong>
            <span className={styles.tag}>偏移 {active.displayOffset} ({active.offset}B)</span>
            <span className={styles.tag}>大小 {active.bytes} 字节</span>
            {active.type && <span className={styles.tag}>类型 {active.type}</span>}
          </div>
          {active.desc && <p className={styles.desc}>{active.desc}</p>}
        </div>
      )}
    </div>
  );
}

export default MemoryLayout;
