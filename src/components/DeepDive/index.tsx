import React from 'react';
import styles from './styles.module.css';

export interface DeepDiveProps {
  title?: string;
  defaultOpen?: boolean;
  children: React.ReactNode;
}

export function DeepDive({
  title = '底层深潜（展开查看细节）',
  defaultOpen = false,
  children,
}: DeepDiveProps): React.JSX.Element {
  return (
    <details className={styles.details} open={defaultOpen}>
      <summary className={styles.summary}>{title}</summary>
      <div className={styles.content}>{children}</div>
    </details>
  );
}

export default DeepDive;
