import Link from "next/link";

export default function CurrentEngagementPage() {
  return (
    <main className="container section">
      <p className="eyebrow">Current Engagement</p>

      <h1>Technical Leadership for a Cloud-Native Enterprise Platform</h1>

      <p className="sectionLead">
        Coastonia currently provides hands-on technical leadership, platform
        engineering, release management, and production support for an
        AWS-hosted enterprise billing platform.
      </p>

      <p>
        The engagement involves working alongside software developers, product
        stakeholders, quality assurance, operations, and client teams to
        deliver reliable platform improvements across multiple enterprise
        customer environments.
      </p>

      <p>
        Specific customer information and proprietary implementation details
        are intentionally excluded. The following overview describes the
        responsibilities and outcomes at a high level.
      </p>

      <div className="divider" />

      <h2>Engagement Overview</h2>

      <div className="grid cols-2">
        <div className="card">
          <h3>Technical Leadership</h3>
          <p>
            Coordinate technical delivery across a team of four software
            developers while serving as the primary technical point of contact.
          </p>

          <ul className="list">
            <li>Assign and prioritize Jira work items</li>
            <li>Support sprint planning and technical delivery</li>
            <li>Conduct architecture and design reviews</li>
            <li>Perform code reviews</li>
            <li>Mentor developers through complex technical issues</li>
            <li>Support cross-functional technical decisions</li>
          </ul>
        </div>

        <div className="card">
          <h3>Platform Engineering</h3>
          <p>
            Support a cloud-native microservices platform deployed across AWS
            and Kubernetes environments.
          </p>

          <ul className="list">
            <li>Kubernetes application deployments</li>
            <li>GitLab CI/CD pipeline improvement</li>
            <li>Release engineering and deployment coordination</li>
            <li>Environment configuration and automation</li>
            <li>Production troubleshooting and operational support</li>
            <li>Platform reliability and maintainability improvements</li>
          </ul>
        </div>

        <div className="card">
          <h3>Architecture & Integration</h3>
          <p>
            Influence architecture and integration decisions across a
            distributed enterprise platform.
          </p>

          <ul className="list">
            <li>Spring Boot microservices</li>
            <li>GraphQL and REST APIs</li>
            <li>SOAP and external gateway integrations</li>
            <li>Event-driven messaging</li>
            <li>PostgreSQL and jOOQ data access</li>
            <li>Enterprise billing and customer lifecycle workflows</li>
          </ul>
        </div>

        <div className="card">
          <h3>Production Ownership</h3>
          <p>
            Participate directly in production delivery and operational
            decision-making for business-critical customer environments.
          </p>

          <ul className="list">
            <li>Monthly production release leadership</li>
            <li>Deployment readiness and go/no-go decisions</li>
            <li>Rollback planning</li>
            <li>Production incident investigation</li>
            <li>Root-cause analysis and corrective actions</li>
            <li>Continuous operational improvement</li>
          </ul>
        </div>
      </div>

      <div className="divider" />

      <h2>Selected Engineering Outcome</h2>

      <div className="card featuredCard">
        <p className="eyebrow">Environment Automation</p>

        <h3>Reducing Environment Provisioning from Days to Hours</h3>

        <p>
          Coastonia led the design and implementation of an automated
          provisioning process for new enterprise customer environments.
        </p>

        <p>
          The previous process required several days of coordinated manual
          effort. The automated workflow reduced provisioning time to hours
          while improving consistency, reducing operational risk, and creating
          a repeatable foundation for future customer growth.
        </p>

        <ul className="list">
          <li>Reduced manual provisioning effort</li>
          <li>Improved environment consistency</li>
          <li>Accelerated customer onboarding</li>
          <li>Reduced the risk of configuration errors</li>
          <li>Created a repeatable and scalable deployment process</li>
        </ul>
      </div>

      <div className="divider" />

      <h2>Platform Scope</h2>

      <div className="statsGrid">
        <div className="statCard">
          <strong>4</strong>
          <span>Developers coordinated</span>
        </div>

        <div className="statCard">
          <strong>12</strong>
          <span>Core microservices supported</span>
        </div>

        <div className="statCard">
          <strong>Monthly</strong>
          <span>Production release cadence</span>
        </div>

        <div className="statCard">
          <strong>4</strong>
          <span>Enterprise production customers supported</span>
        </div>
      </div>

      <div className="divider" />

      <h2>Technology Environment</h2>

      <div className="technologyGroups">
        <div>
          <h3>Cloud & Platform</h3>
          <p>
            AWS • Kubernetes • Docker • Helm • EC2 • Amazon RDS • Amazon S3
          </p>
        </div>

        <div>
          <h3>Application Platform</h3>
          <p>
            Spring Boot • Groovy • Java • GraphQL • REST • React
          </p>
        </div>

        <div>
          <h3>Data & Messaging</h3>
          <p>
            PostgreSQL • jOOQ • Redis • ActiveMQ
          </p>
        </div>

        <div>
          <h3>Delivery & Security</h3>
          <p>
            GitLab CI/CD • HashiCorp Vault • Linux • Jira • Confluence
          </p>
        </div>
      </div>

      <div className="divider" />

      <h2>How This Experience Helps Clients</h2>

      <p>
        This engagement reflects Coastonia&apos;s broader approach to
        consulting: work directly with engineering teams, understand the
        platform in depth, take ownership of delivery and production outcomes,
        and leave systems and processes better than they were found.
      </p>

      <div className="ctaRow">
        <Link className="button" href="/services">
          Explore Our Services
        </Link>

        <Link className="button" href="/contact">
          Discuss Your Platform
        </Link>
      </div>
    </main>
  );
}
