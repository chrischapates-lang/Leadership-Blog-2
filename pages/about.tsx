import Head from 'next/head';
import Layout from '@/components/Layout';

export default function About() {
  return (
    <Layout>
      <Head>
        <title>About — Leadership Commons</title>
      </Head>
      <div className="prose prose-neutral max-w-none bg-white rounded-3xl border border-neutral-200 shadow-sm p-6">
        <h1>About</h1>
        <p>
          I’m Chris, an operator-turned-researcher pursuing a DBA focused on leadership.
          My goal with this site is to translate evidence-based research and field experience
          into practical tools leaders can use on Monday morning.
        </p>
        <h2>Topics</h2>
        <ul>
          <li>Leadership behaviors that drive outcomes</li>
          <li>Psychological safety and accountability</li>
          <li>Execution systems and daily management</li>
          <li>Culture as an operational advantage</li>
        </ul>
      </div>
    </Layout>
  );
}
