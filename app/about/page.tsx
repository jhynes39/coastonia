import Link from "next/link";

export default function AboutPage() {
  return (
    <main className="container section">
      <h1>About Coastonia</h1>

      <p className="sectionLead">
        Coastonia Technology Services is a senior-led engineering consultancy
        that helps organizations build, modernize, and operate complex software
        platforms.
      </p>

      <p>
        We combine decades of enterprise software experience with hands-on
        technical leadership across cloud platforms, microservices, CI/CD,
        release engineering, enterprise integration, and production operations.
      </p>

      <p>
        Our work is grounded in a simple principle: strong engineering is not
        only about writing code. It is about creating reliable systems,
        improving how teams deliver software, reducing operational friction,
        and taking ownership of outcomes.
      </p>

      <div className="divider" />

      <h2>Engineering Better Platforms</h2>

      <p>
        Coastonia works alongside engineering, product, quality assurance, and
        operations teams to solve difficult technical problems and improve the
        systems they depend on.
      </p>

      <div className="grid cols-2">
        <div className="card">
          <h3>Technical Leadership</h3>
          <p>
            We provide practical technical direction through architecture
            reviews, code reviews, mentoring, release leadership, and
            cross-functional delivery.
          </p>
        </div>

        <div className="card">
          <h3>Platform Engineering</h3>
          <p>
            We improve cloud platforms, developer workflows, CI/CD pipelines,
            environment automation, and production operations.
          </p>
        </div>

        <div className="card">
          <h3>Enterprise Modernization</h3>
          <p>
            We help organizations evolve complex legacy and enterprise systems
            without sacrificing stability, maintainability, or business
            continuity.
          </p>
        </div>

        <div className="card">
          <h3>Engineering Enablement</h3>
          <p>
            We help developers and delivery teams become more effective through
            knowledge sharing, practical standards, repeatable processes, and
            hands-on support.
          </p>
        </div>
      </div>

      <div className="divider" />

      <h2>How We Work</h2>

      <p>
        Coastonia operates as a focused, senior-led consulting practice.
        Clients work directly with experienced technical leadership rather than
        through layers of account management and delivery overhead.
      </p>

      <ul className="aboutList">
        <li>Take ownership of problems and outcomes</li>
        <li>Prefer practical, maintainable solutions over unnecessary complexity</li>
        <li>Work collaboratively with existing engineering and business teams</li>
        <li>Automate repetitive work and improve delivery consistency</li>
        <li>Design with production reliability and long-term operation in mind</li>
        <li>Communicate clearly and document decisions</li>
      </ul>

      <div className="divider" />

      <h2>Principal Consultant</h2>

      <p>
        Coastonia was founded by Jeremy Hynes, a Senior Software Engineer and
        Technical Lead with nearly 30 years of experience delivering
        enterprise software platforms across telecommunications, cloud, SaaS,
        application security, and enterprise billing.
      </p>

      <p>
        Jeremy currently leads technical delivery for an AWS-hosted
        microservices platform, coordinating developers while supporting
        architecture, Kubernetes operations, CI/CD, production releases,
        incident response, code reviews, mentoring, and platform modernization.
      </p>

      <p>
        Earlier in his career, Jeremy spent 24 years at Bell Canada in software
        development, architecture, application security, systems integration,
        production support, and Oracle Billing and Revenue Management.
      </p>

      <div className="divider" />

      <h2>What We Believe</h2>

      <ul className="aboutList">
        <li>Engineering teams should be enabled, not slowed down by platforms</li>
        <li>Production ownership should influence architecture and design</li>
        <li>Automation should remove repetitive work and reduce risk</li>
        <li>Simple, dependable systems usually outperform clever complexity</li>
        <li>Every release and incident is an opportunity to improve</li>
        <li>Knowledge should be shared through mentoring and documentation</li>
      </ul>

      <div className="divider" />

      <h2>Building What Comes Next</h2>

      <p>
        Coastonia is continuing to expand its capabilities in platform
        engineering, observability, infrastructure automation, developer
        productivity, and AI-assisted software engineering.
      </p>

      <p>
        Through Coastonia Labs, we are building practical engineering projects
        that explore Kubernetes operations, cloud automation, monitoring,
        operational intelligence, and tools that help software teams work more
        effectively.
      </p>

      <div className="ctaRow">
        <Link className="button" href="/services">
          Explore Our Services
        </Link>

        <Link className="button" href="/contact">
          Start a Conversation
        </Link>
      </div>
    </main>
  );
}
