const faqs = [
  {
    question: "Qu'est-ce qu'une plateforme jeux en ligne sur Plateforme Nevix ?",
    answer: "Ici, une plateforme jeux en ligne est la fiche d'un opérateur agréé par l'ANJ. Plateforme Nevix ne tient pas de comptes joueurs et ne prend aucune mise. La fiche montre l'offre affichée et une note sur 10, puis envoie vers le site de l'opérateur.",
  },
  {
    question: "Quels jeux une plateforme de jeux en ligne peut-elle présenter en France ?",
    answer: "Le classement retient les verticales autorisées pour la publicité chez des opérateurs agréés ANJ qui exploitent un domaine en .fr.",
  },
  {
    question: "La note sur 10 veut-elle dire que l'offre est garantie ?",
    answer: "Non. La note résume notre lecture : agrément, lisibilité de l'offre, délais de retrait annoncés, outils de limite. En cas d'écart, les conditions publiées sur la plateforme de l'opérateur priment sur la fiche.",
  },
  {
    question: "La consultation est-elle payante ?",
    answer: "Non. Plateforme Nevix ne facture rien. Une commission peut être versée si vous ouvrez un compte via un lien de la fiche. Cette rémunération peut influencer l'ordre d'affichage. Elle ne fixe pas la note.",
  },
  {
    question: "Comment vérifier l'agrément avant de créer un compte ?",
    answer: "L'opérateur doit apparaître sur la liste publique de l'ANJ et présenter un domaine en .fr. Le pied de page de ce site rappelle que les liens sortants visent exclusivement des opérateurs agréés et autorisés par l'ANJ en France.",
  },
  {
    question: "Où trouver de l'aide si le jeu prend trop de place ?",
    answer: "Joueurs Info Service répond au 09 74 75 13 13 (appel non surtaxé, 8h-2h, 7j/7). Evalujeu permet une auto-évaluation. L'interdiction volontaire de jeux se demande via l'ANJ.",
  },
];

export default function FAQ() {
  return (
    <section id="faq" className="scroll-mt-24 mx-auto mt-8 max-w-5xl px-4 pb-4 sm:px-6">
      <h2 className="text-2xl font-extrabold">Questions fréquentes</h2>
      <div aria-label="Liste des questions" className="mt-4 divide-y divide-border rounded-2xl border border-border bg-card-bg">
        {faqs.map((item) => (
          <details key={item.question} className="group px-4 py-3 open:pb-4">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-3 text-sm font-semibold text-foreground marker:content-none">
              {item.question}
              <svg
                className="size-4 shrink-0 transition-transform group-open:rotate-180 text-primary"
                xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none"
                stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
              >
                <path d="m6 9 6 6 6-6" />
              </svg>
            </summary>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
