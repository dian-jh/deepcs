import React from 'react';
import styles from './styles.module.css';

const REPO_MAP: Record<string, string> = {
  runtime: 'dotnet/runtime',
  roslyn: 'dotnet/roslyn',
  linux: 'torvalds/linux',
};

export interface SourceRefProps {
  /** 简写 "runtime" | "roslyn" | "linux"，或完整的 "owner/repo" */
  repo: 'runtime' | 'roslyn' | 'linux' | string;
  path: string;
  branch?: string;
  /** 例如 "120" 或 "120-165" */
  lines?: string;
  label?: string;
}

export function SourceRef({
  repo,
  path,
  branch = 'main',
  lines,
  label,
}: SourceRefProps): React.JSX.Element {
  const fullRepo = REPO_MAP[repo] ?? repo;
  const cleanPath = path.replace(/^\/+/, '');
  const lineAnchor = lines
    ? `#${lines
        .split('-')
        .map((n) => `L${n.trim()}`)
        .join('-')}`
    : '';
  const url = `https://github.com/${fullRepo}/blob/${branch}/${cleanPath}${lineAnchor}`;

  return (
    <a className={styles.badge} href={url} target="_blank" rel="noopener noreferrer">
      <span className={styles.repo}>{fullRepo}</span>
      <span className={styles.path}>
        {label ?? cleanPath}
        {lines ? `:${lines}` : ''}
      </span>
      <span className={styles.arrow}>↗</span>
    </a>
  );
}

export default SourceRef;
