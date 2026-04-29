import { useState } from 'react'
import { Link } from 'react-router-dom'

const FAQS = [
  {
    cat: 'Commande',
    items: [
      { q: 'Comment passer une commande ?', a: 'Ajoutez les produits à votre panier, puis cliquez sur "Commander". Remplissez le formulaire avec votre nom et numéro de téléphone. Notre équipe vous rappellera pour confirmer.' },
      { q: 'Est-ce que je peux modifier ou annuler ma commande ?', a: 'Oui, contactez-nous rapidement au 622 83 61 71 ou par WhatsApp. Tant que la commande n\'est pas prête à être récupérée, nous pouvons la modifier ou l\'annuler.' },
      { q: 'Comment récupérer ma commande ?', a: 'Une fois votre commande confirmée par notre équipe, venez la récupérer à notre boutique : Quartier Nongo Carrefour Kofi, Conakry. Lun–Sam de 8h à 18h.' },
      { q: 'Puis-je suivre l\'état de ma commande ?', a: 'Oui, rendez-vous sur la page "Suivi de commande" et entrez votre numéro de commande reçu lors de l\'achat.' },
    ]
  },
  {
    cat: 'Paiement',
    items: [
      { q: 'Quels sont les modes de paiement acceptés ?', a: 'Nous acceptons les espèces et le paiement par Orange Money. Le paiement se fait en boutique lors du retrait de votre commande.' },
      { q: 'Dois-je payer en avance en ligne ?', a: 'Non, aucun paiement en ligne n\'est requis. Vous payez uniquement au moment où vous venez récupérer votre produit en boutique.' },
    ]
  },
  {
    cat: 'Produits',
    items: [
      { q: 'Les produits sont-ils authentiques et garantis ?', a: 'Oui, 100%. Tous nos produits proviennent directement des distributeurs officiels et sont vérifiés avant la vente. Nous ne vendons aucun produit reconditionné sans le mentionner clairement.' },
      { q: 'Quelle est la durée de garantie ?', a: 'La garantie varie selon le fabricant, généralement 1 an. Les détails de garantie sont précisés pour chaque produit. En cas de problème, contactez-nous directement.' },
      { q: 'Un produit affiché "En stock" est-il disponible immédiatement ?', a: 'En principe oui. Si un produit se retrouve indisponible après votre commande, nous vous contactons immédiatement pour vous proposer une alternative ou un remboursement.' },
      { q: 'Proposez-vous des PC sur mesure (assemblage) ?', a: 'Oui ! Contactez-nous au 622 83 61 71 ou par WhatsApp pour discuter de votre configuration. Nous assemblons des PC gaming et bureautique selon votre budget.' },
    ]
  },
  {
    cat: 'Service après-vente',
    items: [
      { q: 'Que faire si mon produit présente un problème ?', a: 'Contactez-nous immédiatement au 622 83 61 71. Apportez le produit en boutique avec votre reçu. Nous évaluerons le problème et traiterons la garantie si applicable.' },
      { q: 'Proposez-vous un service de réparation ?', a: 'Oui, nous proposons un service de diagnostic et réparation pour les PC et laptops. Contactez-nous pour un devis.' },
    ]
  },
]

function FAQItem({ q, a }) {
  const [open, setOpen] = useState(false)
  return (
    <div className="border-b border-primary-100 last:border-0">
      <button onClick={() => setOpen(o => !o)}
        className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left group">
        <span className="text-xs font-bold text-dark group-hover:text-primary-500 transition-colors">{q}</span>
        <span className={`flex-shrink-0 w-5 h-5 border border-primary-200 flex items-center justify-center text-muted transition-transform ${open ? 'rotate-45' : ''}`}>
          <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
          </svg>
        </span>
      </button>
      {open && (
        <div className="px-6 pb-5 animate-fadeIn">
          <p className="text-xs text-muted leading-relaxed">{a}</p>
        </div>
      )}
    </div>
  )
}

export default function FAQ() {
  return (
    <div className="bg-white min-h-screen">
      <div className="border-b border-primary-100 bg-surface">
        <div className="container-main py-4 flex items-center gap-2 text-[10px] uppercase tracking-widest text-muted">
          <Link to="/" className="hover:text-dark transition-colors">Accueil</Link>
          <span>/</span>
          <span className="text-dark font-semibold">FAQ</span>
        </div>
      </div>

      <div className="container-main py-14">
        <div className="mb-10">
          <p className="text-[10px] font-bold uppercase tracking-[0.4em] text-muted mb-2">Questions fréquentes</p>
          <h1 className="text-2xl font-black text-dark tracking-tight">Tout ce que vous devez savoir</h1>
        </div>

        <div className="max-w-3xl space-y-8">
          {FAQS.map(section => (
            <div key={section.cat}>
              <p className="text-[10px] font-bold uppercase tracking-[0.4em] text-muted mb-4">{section.cat}</p>
              <div className="border border-primary-100">
                {section.items.map(item => <FAQItem key={item.q} {...item} />)}
              </div>
            </div>
          ))}

          <div className="bg-surface border border-primary-100 p-8">
            <p className="text-[10px] font-bold uppercase tracking-[0.4em] text-muted mb-3">Vous n'avez pas trouvé la réponse ?</p>
            <h3 className="text-sm font-black text-dark mb-5">Contactez-nous directement</h3>
            <div className="flex flex-wrap gap-3">
              <Link to="/contact" className="btn btn-primary">Envoyer un message</Link>
              <a href="tel:+224622836171" className="btn btn-outline">622 83 61 71</a>
              <a href="https://wa.me/224622836171" target="_blank" rel="noopener noreferrer"
                className="btn" style={{background:'#25d366', borderColor:'#25d366', color:'white'}}>WhatsApp</a>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
