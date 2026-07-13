import Link from "next/link";

export default function ServicesPage() {
  return (
    <section className="section">
      <h1>Services</h1>

      <p>
        Coastonia Technology Services helps engineering teams build,
        modernize, and operate reliable software platforms through hands-on
        technical leadership, platform engineering, cloud modernization,
        automation, and enterprise integration.
      </p>

      <div className="grid cols-2">
        <div className="card">
          <h2>Technical Leadership</h2>
          <p>
            Practical technical direction for teams responsible for complex,
            business-critical software.
          </p>
          <ul className="list">
            <li>Architecture and design reviews</li>
            <li>Code reviews and engineering standards</li>
            <li>Developer mentoring and technical enablement</li>
            <li>Sprint and delivery coordination</li>
            <li>Release planning and production decision support</li>
            <li>Cross-functional engineering alignment</li>
          </ul>
        </div>

        <div className="card">
          <h2>Platform Engineering</h2>
          <p>
            Platforms, workflows, and automation that help developers deliver
            reliable software efficiently.
          </p>
          <ul className="list">
            <li>Kubernetes-based application platforms</li>
            <li>GitLab CI/CD pipeline improvement</li>
            <li>Release engineering and deployment governance</li>
            <li>Environment provisioning and automation</li>
            <li>Production operations and troubleshooting</li>
            <li>Developer workflows and platform standards</li>
          </ul>
        </div>

        <div className="card">
          <h2>Cloud Modernization</h2>
          <p>
            Modernize existing applications and infrastructure without losing
            sight of reliability, maintainability, or business needs.
          </p>
          <ul className="list">
            <li>AWS-hosted application platforms</li>
            <li>Microservices modernization</li>
            <li>Kubernetes and container adoption</li>
            <li>PostgreSQL and managed cloud services</li>
            <li>Secrets, configuration, and secure delivery</li>
            <li>Infrastructure efficiency and cost improvement</li>
          </ul>
        </div>

        <div className="card">
          <h2>Enterprise Integration</h2>
          <p>
            Dependable integration across applications, cloud services,
            billing platforms, and external providers.
          </p>
          <ul className="list">
            <li>REST and SOAP APIs</li>
            <li>GraphQL services</li>
            <li>Event-driven and messaging architectures</li>
            <li>Data transformation and migration</li>
            <li>External system and gateway integration</li>
            <li>Integration troubleshooting and modernization</li>
          </ul>
        </div>

        <div className="card">
          <h2>Enterprise Billing</h2>
          <p>
            Deep billing-domain experience for complex revenue management and
            customer lifecycle systems.
          </p>
          <ul className="list">
            <li>Oracle BRM implementation and modernization</li>
            <li>Platform upgrades and migrations</li>
            <li>Product catalog, rating, billing, taxation, and payments</li>
            <li>Enterprise billing integrations</li>
            <li>Billing-to-ERP and general-ledger integration</li>
            <li>Custom BRM development and troubleshooting</li>
          </ul>
        </div>

        <div className="card">
          <h2>Training & Engineering Enablement</h2>
          <p>
            Help teams develop the knowledge and confidence needed to operate
            complex systems successfully.
          </p>
          <ul className="list">
            <li>Oracle BRM enterprise training</li>
            <li>Platform onboarding and knowledge transfer</li>
            <li>Developer mentoring</li>
            <li>Architecture and integration workshops</li>
            <li>Operational and release-readiness guidance</li>
          </ul>
        </div>
      </div>

      <div className="ctaRow">
        <Link className="button" href="/contact">
          Discuss an Engagement
        </Link>

        <Link className="button" href="/current-engagement">
          View Current Platform Experience
        </Link>
      </div>
    </section>
  );
}
