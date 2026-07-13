import Image from "next/image";

import Link from "next/link";
import HeroBackdrop from "./components/HeroBackdrop";

export default function HomePage() {
  return (
    <>





      <section className="hero" style={{ position: "relative" }}>

    
    
      <HeroBackdrop />
  <div style={{ position: "relative" }}>
    {/* existing hero content stays the same */}
        <h1>Engineering Better Platforms</h1>
	 <div className="introGrid">
    {/* Text */}
        <div className="introText">



<h2>Technical Leadership and Platform Engineering</h2>
<p>
  Coastonia Technology Services helps engineering teams build, modernize,
  and operate reliable software platforms through hands-on technical
  leadership, cloud engineering, automation, and practical delivery.
</p>


	
 	</div>


  {/* Image */}
    <div className="introVisual">
      <Image
        src="/images/devops-cicd-transparent.png"
        alt="DevOps and CI/CD lifecycle for cloud-native platforms"
        width={1400}
        height={800}
        priority
      />
    </div>



 {/* Image */}
    <div className="introVisual">
      <Image
        src="/images/billing-rev-man-transparent.png"
        alt="Billing and Revenue Management"
        width={1400}
        height={800}
        priority
      />
    </div>

<div className="introText">

<h2>Billing & Revenue Management</h2>

<p>
  Coastonia Technology Services brings deep hands-on experience with enterprise billing platforms, including extensive work in <strong>Oracle Billing and Revenue Management (BRM)</strong>.
  Our approach remains platform-agnostic, allowing us to adapt solutions to existing systems or guide clients through modernization and migration initiatives.
</p>



 </div>
   </div>

    </div>
      </section>








<div className="divider" />
      
      <section className="section">
        <h2>What Coastonia Technology Services Delivers</h2>
        <div className="grid cols-3">
          <div className="card">
            <h3>💳 Enterprise Billing & Oracle BRM</h3>
            <p>Oracle BRM consulting, modernization, upgrades/migrations, and end-to-end billing enablement.</p>
          </div>
          <div className="card">
            <h3>Cloud Platforms (AWS)</h3>
            <p>AWS-hosted microservices operations, Kubernetes delivery, RDS/PostgreSQL ownership, and platform reliability.</p>
          </div>
          <div className="card">
            <h3>DevOps & Release Governance</h3>
            <p>CI/CD design and governance, release management, environment strategy, and operational excellence.</p>
          </div>
        </div>
      </section>
<div className="divider" />
      {/* Clients anchor target */}
      <section id="clients" className="section anchorTarget">
        <h2>Selected Clients & Engagements</h2>
        <p>
          Coastonia Technology Services works with organizations operating enterprise-scale, cloud-native platforms, providing
          hands-on architectural and operational leadership.
        </p>

        <div className="grid cols-2">
          <div className="card">
            <h3>Congero Technology Group</h3>
            <p>
              Principal consulting engagement providing platform architecture, DevOps leadership, and release governance for
              cloud-based billing systems.
            </p>
          </div>
          <div className="card">
            <h3>Embrix</h3>
            <p>
              Architectural and operational support for a cloud-native, microservices-based billing platform hosted on AWS.
            </p>
          </div>
        </div>

        <p style={{marginTop: "12px"}}>
          <em>Additional client references and engagement details are available upon request.</em>
        </p>
      </section>
<div className="divider" />
      <section className="section">
        <h2>How Coastonia Engages</h2>
        <ul className="list">
          <li><strong>Principal ownership</strong> of architecture, delivery, and operational outcomes.</li>
          <li><strong>Hands-on execution</strong> alongside engineering teams and stakeholders.</li>
          <li><strong>Client-safe communication</strong> with optional deeper references available privately.</li>
        </ul>
      </section>
    </>
  );
}
