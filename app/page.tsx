import {
  Cloud,
  GitBranch,
  ServerCog,
  Clock3,
  UploadCloud,
  Puzzle,
} from "lucide-react";

import {
  Calendar,
  Code2,
  Users,
  Timer
} from "lucide-react";

import Image from "next/image";
import Link from "next/link";


const services = [
  {
    eyebrow: "Leadership",
    title: "Technical Leadership",
    icon: Users,
    description:
      "Hands-on technical direction for teams responsible for complex, business-critical software.",
    items: [
      "Architecture and design reviews",
      "Code quality and engineering standards",
      "Developer mentoring and enablement",
      "Release planning and delivery support",
    ],
  },
  {
    eyebrow: "Platforms",
    title: "Platform Engineering",
    icon: Cloud,
    description:
      "Cloud platforms, workflows, and automation that help developers deliver reliable software efficiently.",
    items: [
      "Kubernetes application platforms",
      "CI/CD pipeline improvement",
      "Environment provisioning",
      "Release engineering",
    ],
  },
  {
    eyebrow: "Modernization",
    title: "Cloud Modernization",
    icon: UploadCloud,
    description:
      "Practical modernization of enterprise software, infrastructure, and delivery processes.",
    items: [
      "AWS-hosted application platforms",
      "Microservices modernization",
      "Cloud architecture improvements",
      "Operational efficiency and cost review",
    ],
  },
  {
    eyebrow: "Integration",
    title: "Enterprise Integration",
    icon: Puzzle,
    description:
      "Reliable integration across applications, cloud services, billing systems, and external providers.",
    items: [
      "REST and SOAP APIs",
      "GraphQL services",
      "Event-driven architectures",
      "Billing and finance integrations",
    ],
  },
];


const stats = [
  {
    value: "30+",
    label: "Years Building Enterprise Software",
    icon: Calendar,
  },
  {
    value: "12+",
    label: "Cloud Microservices Managed",
    icon: ServerCog,
  },
  {
    value: "Monthly",
    label: "Production Releases Led",
    icon: GitBranch,
  },
  {
    value: "Days → Hours",
    label: "Customer Environment Automation",
    icon: Clock3,
  },
];




export default function HomePage() {
  return (
    <main>
      <section className="homeHero">
        <div className="container homeHeroGrid">
          <div className="homeHeroContent">
            <p className="eyebrow">Technical Leadership. Platform Engineering. Real Outcomes.</p>

            <h1>Engineering Better Platforms</h1>

            <p className="homeHeroLead">
              Coastonia helps engineering teams build, modernize, and operate
              reliable software platforms through technical leadership, cloud
              engineering, automation, and practical delivery.
            </p>

            <div className="homeHeroActions">
              <Link className="button primaryButton" href="/contact">
               Start a Conversation → 
              </Link>

              <Link
                className="button secondaryButton"
                href="/current-engagement"
              >
                View Platform Experience
              </Link>
            </div>

<div className="heroCapabilities">
  <div className="capability">
     <Users aria-hidden="true" />
    <span>Technical<br /> Leadership</span>
  </div>

  <div className="capability">
  <Cloud aria-hidden="true" />
    <span>Platform <br /> Engineering</span>
  </div>

  <div className="capability">
    <UploadCloud aria-hidden="true" />
    <span>Cloud <br />Modernization</span>
  </div>

  <div className="capability">
  <Puzzle aria-hidden="true" />
    <span>Enterprise <br />Integration</span>
  </div>
</div>
</div>

          <div className="homeHeroVisual" aria-hidden="true">
            <div className="heroGlow heroGlowOne" />
            <div className="heroGlow heroGlowTwo" />

            <div className="heroImageFrame">
              <Image
                src="/images/coastonia-platform-architecture.png"
                alt="Coastonia cloud platform architecture showing applications, integrations, services, data stores, Kubernetes, CI/CD, observability, and AWS infrastructure"
                width={900}
                height={650}
                className="heroPlatformImage"
                priority
              />
            </div>

            <div className="heroFloatingCard heroFloatingCardTop">
              <span className="heroFloatingLabel">Platform Focus</span>
              <strong>Build · Modernize · Operate</strong>
            </div>

            <div className="heroFloatingCard heroFloatingCardBottom">
              <span className="heroStatusDot" />
              <div>
                <span className="heroFloatingLabel">Engineering Outcome</span>
                <strong>Reliable delivery at scale</strong>
              </div>
            </div>
          </div>
        </div>
      </section>

<section className="homeStatsSection">
  <div className="homeStatsGrid">
    {stats.map((stat) => {
      const Icon = stat.icon;

      return (
        <div className="statCard" key={stat.label}>
          <div className="statIcon">
            <Icon aria-hidden="true" />
          </div>

          <div className="statText">
            <strong>{stat.value}</strong>
            <span>{stat.label}</span>
          </div>
        </div>
      );
    })}
  </div>
</section>


      <section className="section homeServicesSection">
        <div className="container">
          <div className="sectionHeaderRow">
            <div>
              <p className="eyebrow">What We Do</p>
              <h2>Services Designed Around Engineering Outcomes</h2>
            </div>

            <Link className="textLink" href="/services">
              View all services →
            </Link>
          </div>


<div className="homeServiceGrid">
  {services.map((service) => {
    const Icon = service.icon;

    return (
      <article className="homeServiceCard" key={service.title}>
        <div className="serviceCardHeader">
          <div className="serviceIcon">
            <Icon aria-hidden="true" />
          </div>

          <div>
            <p className="serviceEyebrow">{service.eyebrow}</p>
            <h3>{service.title}</h3>
          </div>
        </div>

        <p className="serviceDescription">{service.description}</p>

        <ul>
          {service.items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>

        <Link className="serviceCardLink" href="/services">
          Learn more <span aria-hidden="true">→</span>
        </Link>
      </article>
    );
  })}
</div>



	  
        </div>
      </section>


<section className="section homeIntroSection">
  <div className="container narrowContent">
    <p className="eyebrow">Practical Engineering Leadership</p>

    <h2>Helping Engineering Teams Deliver Better Software</h2>

    <p className="sectionLead">
      Modern software delivery requires more than new tools. It requires
      clear technical direction, reliable engineering practices,
      production ownership, and platforms that help developers succeed.
    </p>

    <p>
      Coastonia works alongside engineering, product, quality assurance,
      and operations teams to improve software delivery, modernize
      platforms, automate repetitive work, strengthen production
      reliability, and raise engineering standards.
    </p>
  </div>
</section>


      <section className="section homeOutcomeSection">
        <div className="container homeOutcomeGrid">
          <div>
            <p className="eyebrow">Selected Engineering Outcome</p>

            <h2>Reducing Environment Provisioning from Days to Hours</h2>

            <p className="sectionLead">
              Coastonia led the design and implementation of an automated
              provisioning process for new enterprise customer environments.
            </p>

            <p>
              The previous process required several days of coordinated manual
              work. The redesigned workflow reduced provisioning time to hours
              while improving consistency, reducing operational effort, and
              creating a repeatable foundation for future growth.
            </p>

            <Link className="button secondaryButton" href="/current-engagement">
              Read the Engagement Overview
            </Link>
          </div>

          <div className="outcomePanel">
            <div className="outcomeMetric">
              <span>Before</span>
              <strong>Several days</strong>
            </div>

            <div className="outcomeArrow" aria-hidden="true">
              →
            </div>

            <div className="outcomeMetric">
              <span>After</span>
              <strong>Completed in hours</strong>
            </div>

            <div className="outcomeBenefits">
              <span>Improved consistency</span>
              <span>Reduced manual effort</span>
              <span>Accelerated onboarding</span>
              <span>Scalable process</span>
            </div>
          </div>
        </div>
      </section>

      <section className="section homeExperienceSection">
        <div className="container homeExperienceGrid">
          <div className="homeExperienceVisual">
            <Image
              src="/images/billing-rev-man-transparent.png"
              alt="Enterprise billing and revenue management platform"
              width={700}
              height={520}
              className="homeExperienceImage"
            />
          </div>

          <div>
            <p className="eyebrow">Deep Enterprise Experience</p>

            <h2>Enterprise Platforms, Billing, and Integration</h2>

            <p className="sectionLead">
              Coastonia combines modern platform engineering with decades of
              enterprise software and billing experience.
            </p>

            <p>
              This includes Oracle Billing and Revenue Management, enterprise
              Java applications, application security, REST and SOAP
              integrations, GraphQL, PostgreSQL, messaging platforms, and
              production delivery.
            </p>

            <p>
              Enterprise billing remains an important Coastonia capability, but
              it now sits within a broader platform-engineering and technical-
              leadership practice.
            </p>

            <Link className="textLink" href="/services">
              Explore enterprise capabilities →
            </Link>
          </div>
        </div>
      </section>

      <section className="homeCtaSection">
        <div className="container homeCtaInner">
          <div>
            <p className="eyebrow lightEyebrow">Build with confidence</p>
            <h2>Need help improving a complex software platform?</h2>
            <p>
              Let&apos;s discuss your architecture, delivery process, cloud
              platform, or production challenge.
            </p>
          </div>

          <Link className="button lightButton" href="/contact">
            Start a Conversation
          </Link>
        </div>
      </section>
    </main>
  );
}
