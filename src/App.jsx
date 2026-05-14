import { useEffect, useState } from 'react'
import './App.css'

const email = 'gentrym295@gmail.com'

const updateBatchIncludes = [
  'Text edits',
  'Photo swaps',
  'Business hour updates',
  'Menu updates',
  'Service information updates',
  'Button/link changes',
  'Social media link updates',
  'Simple announcements',
  'Minor visual adjustments to the existing website',
]

const updateBatchExclusions = [
  'New pages unless separately agreed',
  'Major redesigns',
  'Backend systems',
  'Databases',
  'Login systems',
  'Online ordering',
  'E-commerce',
  'Booking or scheduling systems',
  'Payment systems',
  'Custom dashboards or admin panels',
  'Advanced integrations or automations',
  'SEO campaigns',
  'Emergency support',
  'Unlimited revisions',
  'Domain management',
  'Third-party platform support',
  'Fixing client-made code changes',
  'Teaching the client web development',
  'Rebuilding the site after someone else changes or breaks the code',
]

const notIncludedItems = [
  'Backend systems',
  'Databases',
  'Login systems',
  'Online ordering',
  'Booking systems',
  'Payment systems',
  'Custom dashboards or admin panels',
  'Advanced integrations or automations',
  'Major redesigns',
  'Emergency support',
  'Unlimited support or unlimited revisions',
  'Domain management',
  'Third-party platform support',
  'Fixing client-made code changes',
  'Teaching the client web development',
  'Rebuilding the site after someone else changes or breaks the code',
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
      intro="These terms apply to website purchases, deployment, and one-time website update batches provided by Gentry Industries LLC."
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
          website build from scratch. Payment purchases the already-created,
          approved static website codebase.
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

      <Section title="What You Are Purchasing">
        <p>
          By purchasing a website from Gentry Industries LLC, the client is
          purchasing the approved static website codebase. Hosting, deployment
          assistance, and future update batches are separate conveniences or
          services and do not change what is being purchased.
        </p>
        <p>
          The standard website purchase price is $320 upfront. The client is
          buying the approved website codebase, not permanent technical
          support, permanent hosting, domain management, backend software, or
          unlimited future service.
        </p>
        <p>
          Post-payment changes are not automatically included unless they are
          minor corrections agreed by Gentry Industries or covered by a paid
          Website Update Batch.
        </p>
      </Section>

      <Section title="Free Hosting Through Netlify">
        <p>
          Gentry Industries LLC may host the website through Netlify or a
          similar static hosting platform at no additional charge when
          practical. This free hosting is not a lifetime guarantee and may be
          ended or transferred at Gentry Industries LLC's discretion.
        </p>
        <p>
          Free Netlify hosting is a convenience when practical. It is not the
          actual item being sold, and it does not create a guarantee of
          permanent hosting, free platform support, or continued account
          management.
        </p>
      </Section>

      <Section title="Code Transfer and Client Responsibility">
        <p>
          Gentry Industries LLC may transfer the website codebase to the client
          at any time if continued free hosting is no longer practical, if
          costs or platform limits change, if the business model changes, or if
          Gentry Industries LLC decides to stop hosting the site for free.
        </p>
        <p>
          Upon transfer of the codebase, the client is responsible for creating
          or managing any needed GitHub account, Netlify account, domain
          settings, future hosting, future updates, and troubleshooting unless a
          separate written agreement is active.
        </p>
        <p>
          If the codebase is transferred, the client still owns the paid
          codebase, but Gentry Industries LLC is not responsible for teaching
          the client web development, fixing self-edits, managing third-party
          accounts, or providing future updates unless separately agreed in
          writing.
        </p>
      </Section>

      <Section title="Domain Responsibility">
        <p>
          The client is responsible for their domain name, domain registrar
          account, renewal payments, DNS access, and any cooperation required to
          connect the domain to the website. If the client does not provide the
          access or information needed to connect the domain, Gentry Industries
          LLC is not responsible for delays in launching the website on the
          client's custom domain.
        </p>
        <p>
          Gentry Industries LLC is not responsible for buying, renewing,
          controlling, recovering, troubleshooting, or managing the client's
          domain. If domain cooperation is delayed or unavailable, Gentry
          Industries LLC may still deploy the website to a Netlify URL while
          custom domain setup remains the client's responsibility.
        </p>
      </Section>

      <Section title="Website Update Batches">
        <p>
          After the initial website purchase, clients may request future
          changes through a $20 Website Update Batch. An update batch is one
          grouped request for reasonable frontend-only changes to the existing
          website.
        </p>
        <p>
          The $20 Website Update Batch is not a monthly plan, subscription,
          emergency support service, or unlimited update service.
        </p>
        <p>
          Update batches must be paid before update work begins unless Gentry
          Industries LLC agrees otherwise in writing.
        </p>
        <p>
          Gentry Industries LLC may refuse, delay, or separately quote requests
          that are too large, unclear, outside scope, technically risky, or not
          feasible.
        </p>
        <p>
          Website Update Batches are handled within a reasonable business
          timeframe based on the size, clarity, and complexity of the request.
          Update batches are not emergency support, 24/7 support, or guaranteed
          same-day service.
        </p>
        <p>A $20 update batch can include:</p>
        <SimpleList items={updateBatchIncludes} />
        <p>A $20 update batch does not include:</p>
        <SimpleList items={updateBatchExclusions} />
        <p>
          Requests that require new pages, major redesigns, backend systems,
          databases, online ordering, booking systems, payment systems, domain
          management, third-party platform support, advanced integrations, or
          other work outside the standard frontend update scope may be declined
          or quoted separately.
        </p>
        <p>
          Gentry Industries LLC is not responsible for teaching the client web
          development, fixing client-made code changes, or repairing issues
          caused by third-party edits unless separately agreed in writing.
        </p>
      </Section>

      <Section title="What Is Not Included">
        <p>
          The website purchase and $20 Website Update Batch do not include:
        </p>
        <SimpleList items={notIncludedItems} />
        <p>
          Gentry Industries LLC does not guarantee against third-party outages,
          DNS issues, registrar issues, unusual traffic spikes, platform
          changes, hosting cost changes, or third-party account restrictions.
        </p>
      </Section>

      <Section title="Transfer and Self-Update Guide">
        <p>
          Gentry Industries LLC provides a downloadable transfer and self-update
          guide explaining GitHub, Netlify, domains, and what the client would
          need to do if the codebase is transferred or self-managed.
        </p>
        <p>
          <a
            className="download-link"
            href="/Website_Transfer_and_Self_Update_Guide.pdf"
            download
          >
            Download the Website Transfer and Self-Update Guide
          </a>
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
