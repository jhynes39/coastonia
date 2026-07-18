import Link from "next/link";

import Image from "next/image";

<Image
  src="/images/jeremy-hynes.png"
  alt="Jeremy Hynes, Founder and Principal Consultant"
  width={360}
  height={480}
  className="consultantPhoto"
/>

import {
  BriefcaseBusiness,
  CloudCog,
  Code2,
  GraduationCap,
  Network,
  ShieldCheck,
  Users,
  Wrench,
} from "lucide-react";

const strengths = [
  {
    title: "Technical Leadership",
    description:
      "Direct architecture, delivery, and engineering guidance for teams responsible for complex software systems.",
    icon: Users,
  },
  {
    title: "Platform Ownership",
    description:
      "Hands-on involvement from application code and integrations through cloud infrastructure and production operations.",
    icon: CloudCog,
  },
  {
    title: "Enterprise Perspective",
    description:
      "Experience across billing, security, systems integration, customer platforms, and business-critical applications.",
    icon: Network,
  },
  {
    title: "Engineering Enablement",
    description:
      "Improved practices, mentoring, automation, knowledge transfer, and clearer engineering standards.",
    icon: GraduationCap,
  },
];

const principles = [
  {
    number: "01",
    title: "Own the Outcome",
    description:
      "Remain accountable through implementation, release, production validation, and continuous improvement.",
  },
  {
    number: "02",
    title: "Work Alongside the Team",
    description:
      "Collaborate directly with engineering, product, quality assurance, operations, and business stakeholders.",
  },
  {
    number: "03",
    title: "Prefer Practical Solutions",
    description:
      "Choose maintainable improvements that solve the real problem without introducing unnecessary complexity.",
  },
  {
    number: "04",
    title: "Automate Repeated Work",
    description:
      "Reduce manual effort, inconsistency, operational risk, and avoidable delivery friction.",
  },
  {
    number: "05",
    title: "Design for Production",
    description:
      "Consider reliability, security, supportability, observability, deployment, and rollback from the beginning.",
  },
  {
    number: "06",
    title: "Leave Teams Stronger",
    description:
      "Share knowledge, document decisions, mentor developers, and improve the engineering capability behind the platform.",
  },
];

export default function AboutPage() {
  return (
    <main className="aboutPage">

<section className="aboutHeroSection">
  <div className="container">
    <div className="aboutHero">

      <div className="aboutHeroContent">

        <p className="eyebrow">
          About Coastonia
        </p>

        <h1>
          Senior Engineering Leadership for
          <br />
          Complex Software Platforms
        </h1>

        <p className="aboutLead">
          Coastonia Technology Services helps organizations build,
          modernize, and operate complex enterprise software through
          hands-on technical leadership, platform engineering, cloud
          modernization, and release management.
        </p>

        <p>
          Rather than acting as outside advisors, we become an extension
          of your engineering team—helping solve difficult technical
          challenges while improving delivery, reliability, and long-term
          maintainability.
        </p>

        <div className="aboutHeroButtons">
          <Link href="/services" className="primaryButton">
            Explore Services →
          </Link>

          <Link href="/current-engagement" className="secondaryButton">
            Current Engagement
          </Link>
        </div>

      </div>

      <div className="aboutHeroImage">

        <Image
          src="/images/jeremy-hynes.png"
          alt="Jeremy Hynes, Founder and Principal Consultant"
          width={420}
          height={520}
          priority
        />

        <div className="aboutProfileCard">
          <h3>Jeremy Hynes</h3>

          <p className="profileTitle">
            Founder & Principal Consultant
          </p>

          <div className="profileStats">

            <span>30+ Years Experience</span>

            <span>AWS • Kubernetes • Platform Engineering</span>

            <span>Technical Leadership • Enterprise Architecture</span>

          </div>

        </div>

      </div>

    </div>
  </div>
</section>

      <section className="aboutStrengthsSection">
        <div className="container">
          <div className="sectionHeaderRow">
            <div>
              <p className="eyebrow">What Coastonia Brings</p>
              <h2>Experienced Leadership Across the Platform</h2>
            </div>

            <p>
              Coastonia combines technical depth, delivery ownership, and
              enterprise experience to help teams improve both their systems
              and the way they build them.
            </p>
          </div>

          <div className="aboutStrengthsGrid">
            {strengths.map((strength) => {
              const Icon = strength.icon;

              return (
                <article className="aboutStrengthCard" key={strength.title}>
                  <div className="aboutStrengthIcon">
                    <Icon aria-hidden="true" />
                  </div>

                  <h3>{strength.title}</h3>
                  <p>{strength.description}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="aboutPrinciplesSection">
        <div className="container aboutPrinciplesGrid">
          <div className="aboutPrinciplesIntro">
            <p className="eyebrow">How We Work</p>

            <h2>Practical Engineering with Direct Ownership</h2>

            <p>
              Coastonia works as part of the delivery team rather than from the
              sidelines. The focus is on clear decisions, dependable execution,
              and improvements that remain useful after the engagement ends.
            </p>
          </div>

          <div className="aboutPrinciplesList">
            {principles.map((principle) => (
              <article className="aboutPrincipleItem" key={principle.number}>
                <div className="aboutPrincipleNumber">
                  {principle.number}
                </div>

                <div>
                  <h3>{principle.title}</h3>
                  <p>{principle.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>


      <section className="aboutClosingSection">
        <div className="container aboutClosingInner">
          <div>
            <p className="eyebrow lightEyebrow">Why Coastonia Exists</p>

            <h2>
              Direct Access to Experienced Technical Leadership
            </h2>

            <p>
              Coastonia gives engineering organizations hands-on senior
              leadership without adding unnecessary management layers.
            </p>
          </div>

          <div className="aboutClosingActions">
            <Link className="button lightButton" href="/current-engagement">
              View Current Engagement
            </Link>

            <Link className="button lightButton" href="/contact">
              Start a Conversation
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
