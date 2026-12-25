import React, { useEffect, useState } from 'react';
import useBaseUrl from '@docusaurus/useBaseUrl';
import styles from './styles.module.css';

export interface FigureProps {
  /** 图片路径，例如 "/img/clr-heap.svg"（对应 static/img/clr-heap.svg）或外链 */
  src: string;
  alt?: string;
  caption?: string;
  width?: string | number;
  zoom?: boolean;
  /** 白底黑线手绘图在暗黑模式下可开启自动反色 */
  invertInDark?: boolean;
}

export function Figure({
  src,
  alt,
  caption,
  width,
  zoom = true,
  invertInDark = false,
}: FigureProps): React.JSX.Element {
  const resolvedSrc = useBaseUrl(src);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open]);

  return (
    <>
      <figure className={styles.figure}>
        <img
          src={resolvedSrc}
          alt={alt ?? caption ?? ''}
          style={width ? { width } : undefined}
          className={`${styles.img} ${zoom ? styles.zoomable : ''} ${
            invertInDark ? styles.invertDark : ''
          }`}
          onClick={() => zoom && setOpen(true)}
        />
        {caption && <figcaption className={styles.caption}>{caption}</figcaption>}
      </figure>

      {open && (
        <div className={styles.modal} onClick={() => setOpen(false)} role="dialog" aria-modal="true">
          <img
            src={resolvedSrc}
            alt={alt ?? caption ?? ''}
            className={`${styles.modalImg} ${invertInDark ? styles.invertDark : ''}`}
          />
          {caption && <div className={styles.modalCaption}>{caption}</div>}
        </div>
      )}
    </>
  );
}

export default Figure;
