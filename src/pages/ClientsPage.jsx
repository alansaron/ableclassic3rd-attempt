import { ClientLogosGrid } from '../components/ClientLogosGrid'
import { PageSection } from '../components/PageSection'
import { clients } from '../data/siteContent'

export function ClientsPage() {
  return (
    <div className="container page-shell">
      <PageSection
        eyebrow="Client Portfolio"
        title="Organizations that trust Abel Software"
        description="Our client base reflects long-term confidence in our product reliability, financial workflow support, and service approach."
      >
        <ClientLogosGrid clients={clients} />
      </PageSection>
    </div>
  )
}
