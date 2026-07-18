import ServicesCapabilitiesGraphic from "../components/ServicesCapabilitiesGraphic";
import Link from "next/link";
import {
  Users,
  Cloud,
  UploadCloud,
  Puzzle,
  ReceiptText,
  GraduationCap,
  ArrowRight,
} from "lucide-react";

import Image from "next/image";

const services = [
  {
    eyebrow: "Leadership",
    title: "Technical Leadership",
    icon: Users,
    description:
      "Practical technical direction for teams responsible for complex, business-critical software.",
    items: [
      "Architecture and design reviews",
      "Code reviews and engineering standards",
      "Developer mentoring and technical enablement",
      "Sprint and delivery coordination",
      "Release planning and production decision support",
      "Cross-functional engineering alignment",
    ],
  },
  {
    eyebrow: "Platforms",
    title: "Platform Engineering",
    icon: Cloud,
    description:
      "Platforms, workflows, and automation that help developers deliver reliable software efficiently.",
    items: [
      "Kubernetes application platforms",
      "GitLab CI/CD pipeline improvement",
      "Release engineering and deployment governance",
      "Environment provisioning and automation",
      "Production operations and troubleshooting",
      "Developer workflows and platform standards",
    ],
  },
  {
    eyebrow: "Modernization",
    title: "Cloud Modernization",
    icon: UploadCloud,
    description:
      "Modernize applications and infrastructure without losing sight of reliability, maintainability, or business needs.",
    items: [
      "AWS-hosted application platforms",
      "Microservices modernization",
      "Kubernetes and container adoption",
      "PostgreSQL and managed cloud services",
      "Secure configuration and secrets management",
      "Infrastructure efficiency and cost improvement",
    ],
  },
  {
    eyebrow: "Integration",
    title: "Enterprise Integration",
    icon: Puzzle,
    description:
      "Dependable integration across applications, cloud services, billing platforms, and external providers.",
    items: [
      "REST and SOAP APIs",
      "GraphQL services",
      "Event-driven and messaging architectures",
      "Data transformation and migration",
      "External gateway integration",
      "Integration troubleshooting and modernization",
    ],
  },
  {
    eyebrow: "Billing",
    title: "Enterprise Billing",
    icon: ReceiptText,
    description:
      "Deep billing-domain experience for complex revenue management and customer lifecycle systems.",
    items: [
      "Oracle BRM implementation and modernization",
      "Platform upgrades and migrations",
      "Product catalog, rating, billing, and payments",
      "Enterprise billing integrations",
      "Billing-to-ERP and general-ledger integration",
      "Custom BRM development and troubleshooting",
    ],
  },
  {
    eyebrow: "Enablement",
    title: "Training & Engineering Enablement",
    icon: GraduationCap,
    description:
      "Help teams build the knowledge and confidence needed to operate complex systems successfully.",
    items: [
      "Enterprise software training",
      "Platform onboarding and knowledge transfer",
      "Developer mentoring",
      "Architecture and integration workshops",
      "Operational readiness guidance",
      "Release-process coaching",
    ],
  },
];

export default function ServicesPage() {
  return (
    <main>
      <section className="servicesHero">
        <div className="container servicesHeroInner">
          <div>
            <p className="eyebrow">Coastonia Services</p>

            <h1>Engineering Services That Improve Delivery</h1>

            <p className="servicesHeroLead">
              Coastonia helps engineering teams build, modernize, and operate
              reliable software platforms through technical leadership, cloud
              engineering, automation, and enterprise integration.
            </p>
          </div>

<div className="servicesHeroVisual">
<ServicesCapabilitiesGraphic />
</div>

        </div>
      </section>

      <section className="servicesContentSection">
        <div className="container">
          <div className="servicesSectionHeading">
            <div>
              <p className="eyebrow">Capabilities</p>
              <h2>Capabilities That Improve Delivery</h2>
            </div>

            <p>
              Senior-led, hands-on engineering support for organizations
              responsible for complex platforms and production systems.
            </p>
          </div>

          <div className="servicesPageGrid">
            {services.map((service) => {
              const Icon = service.icon;

              return (
                <article className="servicesPageCard" key={service.title}>
                  <div className="servicesPageCardHeader">
                    <div className="servicesPageIcon">
                      <Icon aria-hidden="true" />
                    </div>

                    <div>
                      <p className="serviceEyebrow">{service.eyebrow}</p>
                      <h3>{service.title}</h3>
                    </div>
                  </div>

                  <p className="servicesPageDescription">
                    {service.description}
                  </p>

                  <ul>
                    {service.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </article>
              );
            })}
          </div>
        </div>
      </section>


<section className="servicesApproachSection">
  <div className="container servicesApproachGrid">
    <div className="servicesApproachIntro">
      <p className="eyebrow">Our Approach</p>

      <h2>Hands-On Engineering, Not Advice from the Sidelines</h2>

      <p>
        Coastonia works directly with engineering and business teams from
        discovery through implementation, release, and continuous improvement.
      </p>
    </div>

    <div className="servicesApproachItems">
      <article className="servicesApproachItem">
        <div className="servicesApproachNumber">01</div>

        <div>
          <h3>Understand the Platform</h3>
          <p>
            Work directly with engineering and business teams to understand
            the systems, constraints, risks, and desired outcomes.
          </p>
        </div>
      </article>

      <article className="servicesApproachItem">
        <div className="servicesApproachNumber">02</div>

        <div>
          <h3>Improve Delivery</h3>
          <p>
            Remove friction through automation, reliable processes, technical
            standards, and pragmatic architecture.
          </p>
        </div>
      </article>

      <article className="servicesApproachItem">
        <div className="servicesApproachNumber">03</div>

        <div>
          <h3>Own the Outcome</h3>
          <p>
            Stay involved through implementation, release, production support,
            and continuous operational improvement.
          </p>
        </div>
      </article>
    </div>
  </div>
</section>


      <section className="servicesCtaSection">
        <div className="container servicesCtaInner">
          <div>
            <p className="eyebrow servicesCtaEyebrow">
              Start a conversation
            </p>

            <h2>Need help improving a complex software platform?</h2>

            <p>
              Let&apos;s discuss your architecture, delivery process, cloud
              platform, integration, or production challenge.
            </p>
          </div>

          <Link className="servicesCtaButton" href="/contact">
            Discuss an Engagement
            <ArrowRight aria-hidden="true" />
          </Link>
        </div>
      </section>
    </main>
  );
}
