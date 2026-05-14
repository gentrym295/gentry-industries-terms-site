import { useEffect, useState } from 'react'
import './App.css'

const email = 'gentrym295@gmail.com'

const maintenanceIncludes = [
  'Text edits',
  'Photo swaps',
  'Business hour updates',
  'Menu, service, or pricing information updates',
  'Button and link updates',
  'Social media link updates',
  'Simple announcements',
  'Minor visual adjustments',
]

const maintenanceExclusions = [
  'Backend systems',
  'Databases',
  'Login systems',
  'E-commerce',
  'Online ordering',
  'Booking systems',
  'Payment processing on the client website',
  'Dashboards or admin panels',
  'Advanced integrations or automations',
  'Major redesigns',
  'Emergency support',
  'Unlimited support',
]

function navigate(path) {
  window.history.pushState({}, '', path)
  window.dispatchEvent(new PopStateEvent('popstate'))
  window.scrollTo({ top: 0, behavior: 'auto' })
}

function usePathname() {
  const [pathname, setPathname] = useState(window.location.pathname)

  useEffect(() => {
    const handleRouteChange = () => setPathname(window.location.pathname)
    window.addEventListener('popstate', handleRouteChange)
    return () => window.removeEventListener('popstate', handleRouteChange)
  }, [])

  return pathname
}

function NavLink({ href, children }) {
  const pathname = usePathname()
  const isActive = pathname === href

  return (
    <a
      aria-current={isActive ? 'page' : undefined}
      className={isActive ? 'active' : ''}
      href={href}
      onClick={(event) => {
        event.preventDefault()
        navigate(href)
      }}
    >
      {children}
    </a>
  )
}

function SiteHeader() {
  return (
    <header className="site-header">
      <a
        className="brand"
        href="/"
        onClick={(event) => {
          event.preventDefault()
          navigate('/')
        }}
      >
        Gentry Industries LLC
      </a>
      <nav aria-label="Main navigation">
        <NavLink href="/">Terms</NavLink>
        <NavLink href="/privacy">Privacy</NavLink>
      </nav>
    </header>
  )
}

function Page({ title, intro, children }) {
  return (
    <main className="document">
      <h1>{title}</h1>
      {intro && <p className="intro">{intro}</p>}
      <div className="document-body">{children}</div>
    </main>
  )
}

function Section({ title, children }) {
  return (
    <section className="content-section">
      <h2>{title}</h2>
      {children}
    </section>
  )
}

function SimpleList({ items }) {
  return (
    <ul>
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  )
}

function TermsPage() {
  return (
    <Page
      title="Website Terms"
      intro="These terms apply to website purchases, deployment, and optional maintenance services provided by Gentry Industries LLC."
    >
      <Section title="Agreement to These Terms">
        <p>
          By purchasing through Stripe, checking a terms box, submitting
          payment, or otherwise paying Gentry Industries LLC for website
          services, the client agrees to these terms.
        </p>
        <p>
          These are practical business terms and are not a substitute for legal
          advice.
        </p>
      </Section>

      <Section title="Website Preview and Purchase Workflow">
        <p>
          Gentry Industries creates and pitches a fully built static website
          preview before payment. Payment does not start a brand-new custom
          website build from scratch. Payment purchases the already-created and
          approved static website preview.
        </p>
        <p>
          If the client likes the website as-is, the client may buy it for $320
          upfront through Stripe. If the client likes the website but wants
          changes before purchase, the client may request reasonable changes
          first. Gentry Industries may make reasonable pre-payment changes and
          send the updated preview back before payment.
        </p>
        <p>
          Once the client pays, the website is considered approved for
          deployment unless otherwise agreed in writing.
        </p>
      </Section>

      <Section title="$320 Website Purchase">
        <p>
          The standard website purchase price is $320 upfront. The $320 payment
          purchases the approved static website preview and includes deployment
          of that approved website.
        </p>
        <p>
          After payment, Gentry Industries will deploy the approved website
          within 2 business days, assuming the client has provided any needed
          domain, business, or launch information.
        </p>
        <p>
          Post-payment changes are not automatically included unless they are
          minor corrections agreed by Gentry Industries or covered by the
          optional maintenance plan.
        </p>
      </Section>

      <Section title="Optional Maintenance Plan">
        <p>
          The optional maintenance plan is $25/month. Maintenance is not
          required and is frontend-only.
        </p>
        <p>Maintenance covers reasonable updates such as:</p>
        <SimpleList items={maintenanceIncludes} />
        <p>Maintenance does not include:</p>
        <SimpleList items={maintenanceExclusions} />
        <p>
          Gentry Industries is operated by a student founder with school,
          nonprofit, and internship responsibilities. Maintenance requests are
          handled within a reasonable timeframe and are not 24/7 emergency
          support.
        </p>
      </Section>

      <Section title="Hosting">
        <p>
          Hosting may be provided through Netlify or similar static hosting
          platforms. There is no lifetime hosting guarantee.
        </p>
        <p>
          Gentry Industries does not guarantee against third-party outages, DNS
          issues, registrar issues, unusual traffic spikes, platform changes, or
          hosting cost changes. If hosting needs materially change, Gentry
          Industries may require a revised hosting arrangement, a separate
          hosting fee, or transfer to client-controlled hosting.
        </p>
      </Section>

      <Section title="Ownership">
        <p>
          After payment, the client owns the final paid website codebase and
          client-provided content. Gentry Industries retains reusable templates,
          workflows, systems, snippets, and non-client-specific materials.
        </p>
      </Section>

      <Section title="Client Responsibilities">
        <p>
          The client is responsible for the accuracy of provided business
          information and for confirming that the client has rights to any
          photos, logos, written content, or other materials the client
          provides.
        </p>
      </Section>

      <Section title="No Guaranteed Results">
        <p>
          Gentry Industries does not guarantee sales, SEO rankings, traffic,
          revenue, leads, or other business outcomes.
        </p>
      </Section>

      <Section title="Limitation of Liability">
        <p>
          To the maximum extent allowed by law, Gentry Industries LLC's
          liability for any claim related to a specific service is limited to
          the amount paid for that specific service.
        </p>
      </Section>

      <Section title="Portfolio Use">
        <p>
          Gentry Industries may show completed work in a portfolio unless the
          client requests otherwise in writing.
        </p>
      </Section>

      <Section title="Contact">
        <p>
          Questions about these terms can be sent to{' '}
          <a href={`mailto:${email}`}>{email}</a>.
        </p>
      </Section>
    </Page>
  )
}

function PrivacyPage() {
  return (
    <Page
      title="Privacy Policy"
      intro="This policy explains the basic information Gentry Industries LLC may collect while providing website services."
    >
      <Section title="Information Collected">
        <p>
          Gentry Industries may collect basic project, contact, and
          payment-related information, such as a client's name, email address,
          phone number, business name, project details, website content,
          invoices, payment status, and communication history.
        </p>
      </Section>

      <Section title="Payments">
        <p>
          Payments are processed through Stripe. Gentry Industries does not
          receive or store full card numbers. Stripe processes payment
          information under its own policies.
        </p>
      </Section>

      <Section title="Third-Party Providers">
        <p>
          Third-party providers like Stripe, Netlify, domain registrars, Google,
          analytics tools, email providers, or similar services may process
          information under their own policies.
        </p>
      </Section>

      <Section title="No Sale of Personal Information">
        <p>Gentry Industries does not sell client personal information.</p>
      </Section>

      <Section title="Contact">
        <p>
          Questions about this policy can be sent to{' '}
          <a href={`mailto:${email}`}>{email}</a>.
        </p>
      </Section>
    </Page>
  )
}

function App() {
  const pathname = usePathname()
  const isPrivacy = pathname === '/privacy'

  useEffect(() => {
    document.title = isPrivacy
      ? 'Privacy Policy | Gentry Industries LLC'
      : 'Website Terms | Gentry Industries LLC'
  }, [isPrivacy])

  return (
    <>
      <SiteHeader />
      {isPrivacy ? <PrivacyPage /> : <TermsPage />}
      <footer className="site-footer">
        <span>Gentry Industries LLC</span>
        <a href={`mailto:${email}`}>{email}</a>
      </footer>
    </>
  )
}

export default App
