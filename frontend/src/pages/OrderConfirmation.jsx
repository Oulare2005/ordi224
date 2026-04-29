import { useParams, Link } from 'react-router-dom'

export default function OrderConfirmation() {
  const { id } = useParams()
  const orderId = String(id).padStart(4, '0')

  return (
    <div className="bg-white min-h-screen">
      <div className="container-main py-20 max-w-2xl">
        {/* Check icon */}
        <div className="flex items-center justify-center w-16 h-16 border-2 border-dark mb-8 mx-auto">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <polyline points="20 6 9 17 4 12"/>
          </svg>
        </div>

        <div className="text-center mb-10">
          <p className="text-[10px] font-bold uppercase tracking-[0.4em] text-muted mb-3">Commande reçue</p>
          <h1 className="text-2xl sm:text-3xl font-black text-dark tracking-tight mb-3">
            Merci pour votre commande !
          </h1>
          <p className="text-sm text-muted">
            Commande <span className="font-black text-dark">#ORD-{orderId}</span> bien reçue.
          </p>
          <p className="text-sm text-muted mt-1">
            Notre équipe vous contactera pour organiser le retrait en boutique.
          </p>
        </div>

        {/* Steps */}
        <div className="border border-primary-100 divide-y divide-primary-100 mb-10">
          <div className="px-6 py-4">
            <p className="text-[10px] font-bold uppercase tracking-widest text-muted">Prochaines étapes</p>
          </div>
          {[
            { n: '01', text: 'Notre équipe reçoit et traite votre commande' },
            { n: '02', text: 'Nous vous appelons pour confirmer les détails' },
            { n: '03', text: 'Vous venez récupérer vos articles en boutique à Conakry' },
          ].map(step => (
            <div key={step.n} className="flex items-center gap-5 px-6 py-5">
              <span className="text-2xl font-black text-primary-200 flex-shrink-0">{step.n}</span>
              <p className="text-sm text-dark">{step.text}</p>
            </div>
          ))}
        </div>

        <div className="flex flex-wrap gap-3 justify-center">
          <Link to="/" className="btn btn-primary btn-lg">Retour à l'accueil</Link>
          <Link to="/produits" className="btn btn-outline btn-lg">Voir les produits</Link>
        </div>
      </div>
    </div>
  )
}
