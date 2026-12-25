import React from 'react';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';
import styles from './index.module.css';

const PILLARS = [
  {
    badge: '01 · 编译器层',
    title: 'C# 与 Roslyn 编译器',
    description: '从词法分析、语法树（Green/Red Tree）、语义绑定（BoundTree）到 IL 代码生成与语法糖脱糖全链路。',
  },
  {
    badge: '02 · 运行时层',
    title: 'CLR 与内存布局',
    description: '对象头、MethodTable、字段对齐、栈帧与托管堆、分代 GC 算法与 JIT 汇编生成。',
  },
  {
    badge: '03 · 系统层',
    title: '操作系统与 Syscall',
    description: '虚拟内存、线程调度、I/O 多路复用（IOCP / epoll）、以及宽泛的托管语言运行时设计哲学。',
  },
];

export default function Home(): React.JSX.Element {
  const { siteConfig } = useDocusaurusContext();

  return (
    <Layout title={siteConfig.title} description={siteConfig.tagline}>
      <header className={styles.heroBanner}>
        <div className="container">
          <span className={styles.kicker}>DEEPCS · 开源在线技术书</span>
          <h1 className={styles.heroTitle}>{siteConfig.title}</h1>
          <p className={styles.heroSubtitle}>{siteConfig.tagline}</p>
          <div className={styles.buttons}>
            <Link className="button button--primary button--lg" to="/docs/intro">
              开始阅读 →
            </Link>
            <Link
              className="button button--secondary button--lg"
              href="https://github.com/dian-jh/deepcs"
            >
              GitHub 仓库
            </Link>
          </div>
        </div>
      </header>

      <main className={styles.main}>
        <section className="container">
          <div className={styles.grid}>
            {PILLARS.map((item) => (
              <div key={item.title} className={styles.card}>
                <span className={styles.badge}>{item.badge}</span>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            ))}
          </div>
        </section>
      </main>
    </Layout>
  );
}
