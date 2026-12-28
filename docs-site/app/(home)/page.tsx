import Link from 'next/link';
import { gitConfig } from '@/lib/shared';

const repoUrl = `https://github.com/${gitConfig.user}/${gitConfig.repo}`;

// Source: docs/BENCHMARK_PLAN.md, Sep 2026 gpt-4o-mini audit (10 PRs + 1 large PR).
const audit = [
  { value: '21 / 21', label: 'seeded bugs found' },
  { value: '~1 in 10', label: 'findings were false positives' },
  { value: '~$0.006', label: 'LLM cost per PR' },
];

const features = [
  {
    title: 'Inline review on the PR',
    body: 'Findings are posted as one GitHub review, each comment anchored to the changed line. Fixes come as committable suggestions where possible.',
    wide: true,
  },
  {
    title: 'Scanners run first',
    body: 'gitleaks, semgrep and govulncheck run in parallel. A missing scanner is logged and skipped.',
  },
  {
    title: 'Effort score, 0–10',
    body: 'Computed in Go from the diff. The PR body shows the table each point comes from.',
  },
  {
    title: 'No repeat comments',
    body: 'Findings are fingerprinted by content. After a fix commit, resolved findings drop, open ones carry over, new ones appear.',
  },
  {
    title: 'Import graph',
    body: 'A Mermaid diagram of the packages the PR touches, built from parsed import statements.',
  },
  {
    title: 'Cross-PR overlap',
    body: 'Compares the PR with other open PRs and flags the ones likely to conflict.',
    wide: true,
  },
  {
    title: 'SARIF for Code Scanning',
    body: 'Scanner results upload as SARIF 2.1.0 and appear in the repository Security tab.',
  },
];

const steps = [
  ['git clone ' + repoUrl + '.git', ''],
  ['cd ' + gitConfig.repo + ' && make build', ''],
  ['export OPENAI_API_KEY=…', 'or ANTHROPIC_API_KEY, DEEPSEEK_API_KEY'],
  ['./bin/sacr review --from main --to HEAD', 'review the branch locally'],
  ['./bin/sacr review --from main --to HEAD --format github --pr 42', 'post to PR #42'],
] as const;

export default function HomePage() {
  return (
    <main className="sacr-home">
      <section className="mx-auto w-full max-w-5xl px-6 pt-24 pb-20 md:pt-32 md:pb-28">
        <p className="reveal sacr-tag">Pre-release · build from source</p>
        <h1 className="reveal sacr-display mt-8 max-w-3xl text-5xl sm:text-6xl md:text-7xl">
          Code review for pull requests, from one Go binary.
        </h1>
        <p className="reveal mt-8 max-w-2xl text-lg leading-relaxed text-[var(--sacr-muted)]">
          sacr reads the diff, runs security scanners, asks an LLM to review
          each changed file, and posts inline comments to the pull request.
          Scoring, deduplication and the effort score are computed in Go, not
          by the model.
        </p>
        <div className="reveal mt-10 flex flex-wrap items-center gap-3">
          <Link href="/docs/getting-started/quickstart" className="sacr-btn">
            Quickstart
          </Link>
          <Link href="/docs" className="sacr-btn sacr-btn-ghost">
            Documentation
          </Link>
          <a href={repoUrl} className="sacr-link ml-2 text-sm">
            Source on GitHub
          </a>
        </div>
      </section>

      <section
        aria-label="Example session"
        className="reveal mx-auto w-full max-w-5xl px-6"
      >
        <div className="sacr-window">
          <div className="sacr-window-bar" aria-hidden>
            <span />
            <span />
            <span />
          </div>
          <pre className="sacr-mono overflow-x-auto px-6 py-5 text-[13px] leading-7">
            <code>
              {steps.map(([cmd, note]) => (
                <span key={cmd} className="block">
                  <span className="select-none text-[var(--sacr-muted)]">$ </span>
                  {cmd}
                  {note && (
                    <span className="text-[var(--sacr-muted)]">{'  # ' + note}</span>
                  )}
                </span>
              ))}
            </code>
          </pre>
        </div>
      </section>

      <section className="mx-auto w-full max-w-5xl px-6 py-24 md:py-32">
        <h2 className="reveal sacr-display max-w-2xl text-3xl md:text-4xl">
          What each review produces
        </h2>
        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {features.map((f) => (
            <article
              key={f.title}
              className={`reveal sacr-card ${f.wide ? 'md:col-span-2' : ''}`}
            >
              <h3 className="text-base font-medium">{f.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-[var(--sacr-muted)]">
                {f.body}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section className="border-y border-[var(--sacr-border)] bg-[var(--sacr-bone)]">
        <div className="mx-auto w-full max-w-5xl px-6 py-24 md:py-28">
          <div className="grid gap-12 md:grid-cols-[1fr_1.4fr]">
            <div className="reveal">
              <h2 className="sacr-display text-3xl md:text-4xl">
                Measured, not promised
              </h2>
              <p className="mt-5 text-sm leading-relaxed text-[var(--sacr-muted)]">
                Seeded-bug audit, September 2026: 10 pull requests plus one
                40-file pull request, reviewed with{' '}
                <code className="sacr-mono">gpt-4o-mini</code>. Results on your
                code will differ.
              </p>
              <Link
                href="/docs/capabilities/benchmark"
                className="sacr-link mt-6 inline-block text-sm"
              >
                Method and limits
              </Link>
            </div>
            <dl className="grid grid-cols-1 gap-px overflow-hidden rounded-lg border border-[var(--sacr-border)] bg-[var(--sacr-border)] sm:grid-cols-3">
              {audit.map((a) => (
                <div key={a.label} className="reveal bg-white p-6">
                  <dt className="sr-only">{a.label}</dt>
                  <dd className="sacr-display text-4xl">{a.value}</dd>
                  <dd className="mt-2 text-sm text-[var(--sacr-muted)]">
                    {a.label}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-5xl px-6 py-24 md:py-32">
        <div className="grid gap-10 md:grid-cols-2">
          <div className="reveal">
            <h2 className="sacr-display text-3xl md:text-4xl">
              Your model, your infrastructure
            </h2>
            <p className="mt-5 max-w-md leading-relaxed text-[var(--sacr-muted)]">
              sacr runs where you run it and calls the provider you configure.
              Apache-2.0 licensed.
            </p>
          </div>
          <dl className="reveal divide-y divide-[var(--sacr-border)] border-y border-[var(--sacr-border)] text-sm">
            {[
              ['Providers', 'Anthropic, OpenAI, AWS Bedrock, DeepSeek'],
              ['Outputs', 'stdout, JSON, GitHub review, SARIF'],
              ['Platforms', 'Linux, macOS, Windows'],
              ['State', 'One SQLite index per repository'],
            ].map(([k, v]) => (
              <div key={k} className="flex justify-between gap-6 py-4">
                <dt className="text-[var(--sacr-muted)]">{k}</dt>
                <dd className="text-right">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <footer className="border-t border-[var(--sacr-border)]">
        <div className="mx-auto flex w-full max-w-5xl flex-wrap items-center justify-between gap-4 px-6 py-10 text-sm text-[var(--sacr-muted)]">
          <span>sacr · Apache-2.0</span>
          <nav aria-label="Footer" className="flex gap-6">
            <Link href="/docs" className="sacr-link">
              Docs
            </Link>
            <a href={`${repoUrl}/issues`} className="sacr-link">
              Issues
            </a>
            <a href={`${repoUrl}/blob/main/ROADMAP.md`} className="sacr-link">
              Roadmap
            </a>
          </nav>
        </div>
      </footer>
    </main>
  );
}
