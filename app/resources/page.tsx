import Link from "next/link";

export default function ResourcesPage() {
  return (
    <main className="container section">
      <p className="eyebrow">Resources & Insights</p>

      <h1>Practical Engineering Knowledge</h1>

      <p className="sectionLead">
        Articles, guides, and hands-on engineering projects covering platform
        engineering, cloud modernization, production reliability, technical
        leadership, and AI-assisted software development.
      </p>

      <div className="grid cols-2">
        <article className="card">
          <h2>Platform Engineering</h2>
          <p>
            Kubernetes, CI/CD, release engineering, environment automation,
            cloud platforms, and developer enablement.
          </p>
        </article>

        <article className="card">
          <h2>Technical Leadership</h2>
          <p>
            Architecture reviews, code quality, mentoring, engineering
            standards, and cross-functional delivery.
          </p>
        </article>

        <article className="card">
          <h2>Production Reliability</h2>
          <p>
            Incident response, root-cause analysis, observability, deployment
            safety, and operational automation.
          </p>
        </article>

        <article className="card">
          <h2>Coastonia Labs</h2>
          <p>
            Hands-on projects exploring Kubernetes, Prometheus, Grafana,
            automation, platform operations, and AI engineering.
          </p>
        </article>
      </div>

      <div className="ctaRow">
        <Link className="button" href="/contact">
          Start a Conversation
        </Link>
      </div>
    </main>
  );
}
