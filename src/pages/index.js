
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';
import styles from './index.module.css';
import Admonition from '@theme/Admonition';
 
const PAPER_URL = '/paper/library';
 
const takeaways = [
  'Reorganizing library space to create a more suitable study environment.',
  'Developing a mobile app to make library features more convenient.',
];
 
export default function Home() {
  const {siteConfig} = useDocusaurusContext();
  return (
    <Layout
      title={siteConfig.title}
      description={siteConfig.tagline}>
      <main className={styles.page}>
        <Link to={PAPER_URL} className={styles.titleLink}>
          <h1 className={styles.title}>
            Rethinking the UCSB Library: Creating a Better Study Environment for Students
          </h1>
        </Link>
 
        <div className="byline">
          <span><strong>Tad Broekaert</strong></span>
          <span><strong>Julianna Flores</strong></span>
          <span><strong>Kenneth Myrow</strong></span>
          <span><strong>Dylan Schwarz</strong></span>
          <span><strong>Jenna Liu</strong></span>
        </div><br />
        <Admonition type="note" title="Key Takeaways">
          <ul>
            {takeaways.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        </Admonition>
 
        <Link to={PAPER_URL} className={styles.readMore}>
          Read the full working paper →
        </Link>
      </main>
    </Layout>
  );
}
