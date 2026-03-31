export function ClientLogosGrid({ clients }) {
  return (
    <div className="client-grid">
      {clients.map((client, index) => (
        <article key={client} className="client-tile">
          <span className="client-index">{String(index + 1).padStart(2, '0')}</span>
          <strong>{client}</strong>
          <p>Trusted client relationship</p>
        </article>
      ))}
    </div>
  )
}
