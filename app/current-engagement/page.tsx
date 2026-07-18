import Image from "next/image";
import Link from "next/link";
import {
	Users,
  CloudCog,
  Network,
  ShieldCheck,
  TimerReset,
  CalendarDays,
  Rocket,
  Zap,
  GitBranch,
  RefreshCw,
  GraduationCap,
  Boxes,
  Database,
  Code2,
  LockKeyhole,
} from "lucide-react";

const engagementAreas = [
  {
    title: "Technical Leadership",
    description:
      "Coordinate technical delivery across a team of four software developers while serving as the primary technical point of contact.",
    icon: Users,
    items: [
      "Assign and prioritize Jira work items",
      "Support sprint planning and technical delivery",
      "Conduct architecture and design reviews",
      "Perform code reviews",
      "Mentor developers through complex technical issues",
      "Support cross-functional technical decisions",
    ],
  },
  {
    title: "Platform Engineering",
    description:
      "Support a cloud-native microservices platform deployed across AWS and Kubernetes environments.",
    icon: CloudCog,
    items: [
      "Kubernetes application deployments",
      "GitLab CI/CD pipeline improvement",
      "Release engineering and deployment coordination",
      "Environment configuration and automation",
      "Production troubleshooting and operational support",
      "Platform reliability and maintainability improvements",
    ],
  },
  {
    title: "Architecture & Integration",
    description:
      "Influence architecture and integration decisions across a distributed enterprise platform.",
    icon: Network,
    items: [
      "Spring Boot microservices",
      "GraphQL and REST APIs",
      "SOAP and external gateway integrations",
      "Event-driven messaging",
      "PostgreSQL and jOOQ data access",
      "Enterprise billing and customer lifecycle workflows",
    ],
  },
  {
    title: "Production Ownership",
    description:
      "Participate directly in production delivery and operational decision-making for business-critical customer environments.",
    icon: ShieldCheck,
    items: [
      "Monthly production release leadership",
      "Deployment readiness and go/no-go decisions",
      "Rollback planning",
      "Production incident investigation",
      "Root-cause analysis and corrective actions",
      "Continuous operational improvement",
    ],
  },
];

export default function CurrentEngagementPage() {
  return (
    <main className="currentEngagementPage">
      <section className="currentEngagementHero">
        <div className="container currentEngagementHeroGrid">
          <div className="currentEngagementHeroContent">
            <p className="eyebrow">Current Engagement</p>

            <h1>
              Technical Leadership for a Cloud-Native Enterprise Platform
            </h1>

            <p className="currentEngagementLead">
              Coastonia currently provides hands-on technical leadership,
              platform engineering, release management, and production support
              for an AWS-hosted enterprise billing platform.
            </p>

            <p>
              The engagement involves working alongside software developers,
              product stakeholders, quality assurance, operations, and client
              teams to deliver reliable platform improvements across multiple
              enterprise customer environments.
            </p>

            <p className="currentEngagementNote">
              Specific customer information and proprietary implementation
              details are intentionally excluded.
            </p>
          </div>

          <div className="currentEngagementHeroVisual">
            <Image
              src="/images/current-engagement-platform.png"
              alt="Coastonia cloud-native platform engagement showing AWS, Kubernetes, GitLab CI/CD, infrastructure automation, monitoring, release management, data integration, and engineering collaboration"
              width={1536}
              height={1024}
              className="currentEngagementHeroImage"
              priority
            />
          </div>
        </div>
      </section>

      <div className="container currentEngagementContent">
        <section className="engagementOverviewSection">
          <div className="sectionHeaderRow">
            <div>
              <p className="eyebrow">Engagement Overview</p>
              <h2>Where Coastonia Adds Value</h2>
            </div>

            <p>
              Senior technical leadership across delivery, platform operations,
              architecture, and production ownership.
            </p>
          </div>

          <div className="engagementOverviewGrid">
            {engagementAreas.map((area) => {
              const Icon = area.icon;

              return (
                <article
                  className="engagementOverviewCard"
                  key={area.title}
                >
                  <div className="engagementOverviewCardHeader">
                    <div className="engagementOverviewIcon">
                      <Icon aria-hidden="true" />
                    </div>

                    <div>
                      <h3>{area.title}</h3>
                      <p>{area.description}</p>
                    </div>
                  </div>

                  <ul>
                    {area.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </article>
              );
            })}
          </div>
        </section>

        <div className="divider" />

        <section className="selectedOutcomeSection">
          <div className="sectionHeaderRow">
            <div>
              <p className="eyebrow">Selected Engineering Outcome</p>
              <h2>
                Reducing Environment Provisioning from Days to Hours
              </h2>
            </div>
          </div>

          <div className="selectedOutcomePanel">
            <div className="selectedOutcomeIntro">
              <div className="selectedOutcomeIcon">
                <TimerReset aria-hidden="true" />
              </div>

              <div>
                <p>
                  Coastonia led the design and implementation of an automated
                  provisioning process for new enterprise customer
                  environments.
                </p>

                <p>
                  The workflow reduced manual coordination, improved
                  consistency, and created a repeatable foundation for future
                  customer growth.
                </p>
              </div>
            </div>

            <div className="selectedOutcomeComparison">
              <div className="outcomeState">
                <span>Before</span>
                <strong>Several days</strong>
                <p>
                  Manual setup, coordination, and configuration risk.
                </p>
              </div>

              <div className="outcomeArrowLarge" aria-hidden="true">
                →
              </div>

              <div className="outcomeState outcomeStateAfter">
                <span>After</span>
                <strong>Completed in hours</strong>
                <p>
                  Repeatable workflow with improved consistency and scale.
                </p>
              </div>
            </div>

            <div className="selectedOutcomeBenefits">
              <span>Reduced manual effort</span>
              <span>Improved consistency</span>
              <span>Faster onboarding</span>
              <span>Lower configuration risk</span>
              <span>Repeatable deployment process</span>
            </div>
          </div>
        </section>

        <div className="divider" />

        <section>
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
        </section>

        <div className="divider" />

	<section className="technologyEnvironmentSection">
  <div className="sectionHeaderRow">
    <div>
      <p className="eyebrow">Platform at a Glance</p>
      <h2>Technology Environment</h2>
    </div>

    <p>
      A cloud-native enterprise platform spanning application development,
      Kubernetes operations, data services, integrations, and secure delivery.
    </p>
  </div>

  <div className="technologyGroups">
    <article className="technologyCard">
      <div className="technologyCardIcon">
        <Boxes aria-hidden="true" />
      </div>

      <h3>Cloud &amp; Platform</h3>

      <p>
        AWS • Kubernetes • Docker • Helm • EC2 • Amazon RDS • Amazon S3
      </p>
    </article>

    <article className="technologyCard">
      <div className="technologyCardIcon">
        <Code2 aria-hidden="true" />
      </div>

      <h3>Application Platform</h3>

      <p>Spring Boot • Groovy • Java • GraphQL • REST • React</p>
    </article>

    <article className="technologyCard">
      <div className="technologyCardIcon">
        <Database aria-hidden="true" />
      </div>

      <h3>Data &amp; Messaging</h3>

      <p>PostgreSQL • jOOQ • Redis • ActiveMQ</p>
    </article>

    <article className="technologyCard">
      <div className="technologyCardIcon">
        <LockKeyhole aria-hidden="true" />
      </div>

      <h3>Delivery &amp; Security</h3>

      <p>GitLab CI/CD • HashiCorp Vault • Linux • Jira • Confluence</p>
    </article>
  </div>
</section>

        <div className="divider" />






<section className="experienceValueSection">
  <div className="experienceValueCard">
    <div className="experienceValueLeft">
      <p className="eyebrow">Why Clients Choose Coastonia</p>

      <h2>Engineering Leadership That Delivers Results</h2>

      <p className="experienceValueLead">
        Coastonia works as an extension of your engineering team—not just as
        consultants. We take ownership of delivery, improve platform
        reliability, and help engineering organizations move faster with
        confidence.
      </p>

      <div className="experienceChecklist">
        <div>
          <ShieldCheck aria-hidden="true" />
          <span>Technical leadership for complex engineering teams</span>
        </div>

        <div>
          <CloudCog aria-hidden="true" />
          <span>Cloud-native platform engineering</span>
        </div>

        <div>
          <GitBranch aria-hidden="true" />
          <span>CI/CD and deployment automation</span>
        </div>

        <div>
          <Rocket aria-hidden="true" />
          <span>Release management and production ownership</span>
        </div>

        <div>
          <RefreshCw aria-hidden="true" />
          <span>Architecture and platform modernization</span>
        </div>

        <div>
          <GraduationCap aria-hidden="true" />
          <span>Long-term knowledge transfer and mentoring</span>
        </div>
      </div>

      <div className="experienceButtons">
        <Link className="button primaryButton" href="/services">
          Explore Services →
        </Link>

        <Link className="button secondaryButton" href="/contact">
          Start a Conversation
        </Link>
      </div>
    </div>

    <div className="experienceValueRight">
      <div className="valueStat">
        <div className="valueStatIcon">
          <CalendarDays aria-hidden="true" />
        </div>

        <div className="valueStatText">
          <strong>30+</strong>
          <span>Years Building Enterprise Software</span>
        </div>
      </div>

      <div className="valueStat">
        <div className="valueStatIcon">
          <CloudCog aria-hidden="true" />
        </div>

        <div className="valueStatText">
          <strong>12+</strong>
          <span>Cloud Microservices Managed</span>
        </div>
      </div>

      <div className="valueStat">
        <div className="valueStatIcon">
          <Rocket aria-hidden="true" />
        </div>

        <div className="valueStatText">
          <strong>Monthly</strong>
          <span>Production Releases Led</span>
        </div>
      </div>

      <div className="valueStat">
        <div className="valueStatIcon">
          <Zap aria-hidden="true" />
        </div>

        <div className="valueStatText">
          <strong>Days → Hours</strong>
          <span>Environment Provisioning Improvement</span>
        </div>
      </div>
    </div>
  </div>
</section>




      </div>
    </main>
  );
}
