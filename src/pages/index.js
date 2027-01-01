import React from 'react';
import Layout from '@theme/Layout';
import CodeBlock from '@theme/CodeBlock';
import ThemedImage from '@theme/ThemedImage';
import Head from '@docusaurus/Head';
import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';
import styles from './styles.module.css';

const SAMPLE = `// npm install @ethersphere/bee-js
import { Bee, Duration, Size } from '@ethersphere/bee-js'

const bee = new Bee('http://localhost:1633')

const batchId = await bee.storage.buy(
  Size.fromMegabytes(1),
  Duration.fromDays(1),
)

const { reference } = await bee.file.upload(
  batchId,
  'Hello, Swarm!',
  'hello.txt',
)`;

const cards = [
  {
    icon: 'bee',
    label: 'Node operators',
    title: 'Run a Bee node',
    description: 'Install, configure and stake a node that can earn by storing data.',
    to: '/docs/bee/get-started',
  },
  {
    icon: 'desktop',
    label: 'Desktop app',
    title: 'Swarm Desktop',
    description: 'Run a node and publish content without code.',
    to: '/docs/desktop/introduction',
  },
];

function Icon({name}) {
  return (
    <ThemedImage
      className={styles.icon}
      alt=""
      sources={{
        light: useBaseUrl(`/img/${name}-dark.svg`),
        dark: useBaseUrl(`/img/${name}-light.svg`),
      }}
    />
  );
}

export default function Home() {
  return (
    <Layout
      title="Build on Swarm"
      description="Documentation for Swarm, a decentralized server: build with bee-js, swarm-cli or the Bee API, run a Bee node, or publish with Swarm Desktop.">
      <Head>
        <meta property="og:image" content="https://docs.ethswarm.org/img/preview-image.png" />
        <meta property="og:image:alt" content="Swarm Docs, docs.ethswarm.org" />
        <meta property="og:title" content="Swarm Documentation" />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://docs.ethswarm.org/" />
        <meta name="twitter:image" content="https://docs.ethswarm.org/img/preview-image.png" />
        <meta name="twitter:card" content="summary_large_image" />
      </Head>
      <main className={styles.page}>
        <section className={styles.hero}>
          <div>
            <Icon name="develop" />
            <p className={styles.eyebrow}>Swarm documentation</p>
            <h1 className={styles.title}>Build on Swarm</h1>
            <p className={styles.subtitle}>
              Everything a server does, without a single off switch.
              Host data and apps, publish content and communicate using bee-js, swarm-cli or the Bee API.
            </p>
            <div className={styles.buttons}>
              <Link className="button button--primary button--lg" to="/docs/develop/get-started/quickstart">
                Start building →
              </Link>
              <Link className="button button--secondary button--lg" to="/api/">
                API reference
              </Link>
            </div>
          </div>
          <div className={styles.code}>
            <CodeBlock language="js">{SAMPLE}</CodeBlock>
          </div>
        </section>
        <p className={styles.aiLine}>
          Using an AI assistant? Point it at <a href="/llms.txt">llms.txt</a> ·{' '}
          <a href="/llms-full.txt">llms-full.txt</a> · <a href="/openapi.yaml">openapi.yaml</a> ·{' '}
          <a href="https://github.com/ethersphere/swarm-mcp">swarm-mcp</a>
        </p>
        <ul className="hub-grid">
          {cards.map(({icon, label, title, description, to}) => (
            <li className="hub-card" key={to}>
              <Link className="hub-card__link" to={to}>
                <Icon name={icon} />
                <p className={styles.cardLabel}>{label}</p>
                <h2 className="hub-card__title">{title}</h2>
                <p className="hub-card__desc">{description}</p>
                <span className="hub-card__cta">Get started</span>
              </Link>
            </li>
          ))}
        </ul>
      </main>
    </Layout>
  );
}
