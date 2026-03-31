import { ContactForm } from '../components/ContactForm'
import { PageSection } from '../components/PageSection'
import { company } from '../data/siteContent'

export function ContactPage() {
  return (
    <div className="container page-shell">
      <PageSection
        eyebrow="Contact"
        title="Speak with Abel Software in Nagercoil"
        description="Reach out for a product walkthrough, implementation discussion, or support enquiry."
      >
        <div className="contact-layout">
          <div className="contact-details">
            <article className="info-card">
              <span className="card-eyebrow">Address</span>
              <h3>Nagercoil Office</h3>
              <p>{company.addressLines.join(', ')}</p>
            </article>
            <article className="info-card">
              <span className="card-eyebrow">Email</span>
              <h3>{company.email}</h3>
              <p>Send us your requirement and we will help identify the right product fit.</p>
            </article>
            <article className="info-card">
              <span className="card-eyebrow">Phone Numbers</span>
              <h3>{company.phones.join(' / ')}</h3>
              <p>Call for demos, product consultation, onboarding queries, or technical assistance.</p>
            </article>
          </div>
          <ContactForm />
        </div>
      </PageSection>

      <PageSection
        eyebrow="Location"
        title="Visit or locate us easily"
        description="Map view centered on the Nagercoil area mentioned in the available company reference."
      >
        <div className="map-frame">
          <iframe
            title="Abel Software Nagercoil map"
            src={company.mapEmbed}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>
      </PageSection>
    </div>
  )
}
