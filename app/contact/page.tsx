export default function ContactPage() {
  return (
    <main className="container section">
      <p className="eyebrow">Contact Coastonia</p>

      <h1>Let&apos;s Discuss Your Platform</h1>

      <p className="sectionLead">
        Coastonia works with organizations that need experienced technical
        leadership, platform engineering, cloud modernization, enterprise
        integration, or help improving software delivery and production
        reliability.
      </p>

      <p>
        Share a little about your platform, engineering challenge, or upcoming
        initiative. We&apos;ll respond with an initial assessment and discuss
        whether Coastonia is the right fit.
      </p>

      <div className="grid cols-2 contactGrid">
        <section className="card">
          <h2>Start a Conversation</h2>

          <form className="contactForm" action="/api/contact" method="post">
            <div className="formGroup">
              <label htmlFor="name">Name</label>
              <input
                id="name"
                name="name"
                type="text"
                autoComplete="name"
                required
              />
            </div>

            <div className="formGroup">
              <label htmlFor="email">Email address</label>
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                required
              />
            </div>

            <div className="formGroup">
              <label htmlFor="company">Company</label>
              <input
                id="company"
                name="company"
                type="text"
                autoComplete="organization"
              />
            </div>

            <div className="formGroup">
              <label htmlFor="interest">How can Coastonia help?</label>
              <select id="interest" name="interest" defaultValue="">
                <option value="" disabled>
                  Select an area
                </option>
                <option value="technical-leadership">
                  Technical Leadership
                </option>
                <option value="platform-engineering">
                  Platform Engineering
                </option>
                <option value="cloud-modernization">
                  Cloud Modernization
                </option>
                <option value="enterprise-integration">
                  Enterprise Integration
                </option>
                <option value="enterprise-billing">
                  Enterprise Billing
                </option>
                <option value="training">Training & Enablement</option>
                <option value="other">Other</option>
              </select>
            </div>

            <div className="formGroup">
              <label htmlFor="message">Tell us about your needs</label>
              <textarea
                id="message"
                name="message"
                rows={7}
                required
                placeholder="Describe your platform, current challenge, timeline, or the type of support you need."
              />
            </div>

            <button className="button" type="submit">
              Send Inquiry
            </button>
          </form>
        </section>

        <aside className="contactSidebar">
          <div className="card">
            <h2>Contact Information</h2>

            <p>
              <strong>Email</strong>
              <br />
              <a href="mailto:jhynes@coastonia.com">
                jhynes@coastonia.com
              </a>
            </p>

            <p>
              <strong>Phone</strong>
              <br />
              <a href="tel:+17826405669">782-640-5669</a>
            </p>

            <p>
              <strong>Location</strong>
              <br />
              Halifax, Nova Scotia, Canada
            </p>

            <p>
              Coastonia supports remote consulting engagements with clients in
              Canada, the United States, and other approved locations.
            </p>
          </div>

          <div className="card">
            <h2>Good Engagement Fits</h2>

            <ul className="list">
              <li>Complex platform modernization</li>
              <li>Cloud and Kubernetes delivery challenges</li>
              <li>CI/CD and release process improvement</li>
              <li>Architecture and code-quality guidance</li>
              <li>Production reliability and troubleshooting</li>
              <li>Enterprise billing and integration initiatives</li>
              <li>Technical leadership or team enablement</li>
            </ul>
          </div>

          <div className="card">
            <h2>What Happens Next?</h2>

            <ol className="list">
              <li>We review your inquiry.</li>
              <li>We schedule an introductory conversation.</li>
              <li>We clarify goals, scope, and technical context.</li>
              <li>We recommend an engagement approach.</li>
            </ol>
          </div>
        </aside>
      </div>
    </main>
  );
}
