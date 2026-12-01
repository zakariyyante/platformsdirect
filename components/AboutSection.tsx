const points = [
  {
    title: 'Agrément visible',
    text: "Nous ne gardons une plateforme jeux en ligne que si l'opérateur est agréé par l'ANJ et exploite un domaine en .fr. Sans ces deux points, la fiche n'entre pas.",
  },
  {
    title: 'Offre recopiée',
    text: "Le bonus affiché est celui transmis pour la fiche, avec le rappel que les conditions de mise, de durée et de retrait se lisent chez l'opérateur.",
  },
  {
    title: "Sortie d'argent annoncée",
    text: "Nous notons les délais et les moyens que l'opérateur publie. Nous ne promettons pas un virement que nous ne traitons pas.",
  },
  {
    title: 'Limites à portée',
    text: "Plafonds de dépôt, pause, auto-exclusion et modérateurs de temps doivent être trouvables. S'ils manquent, la note baisse.",
  },
];

export default function AboutSection() {
  return (
    <section id="lecture" className="scroll-mt-24 mx-auto mt-6 max-w-5xl px-4 sm:px-6">
      <p className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-primary">Lecture</p>
      <h2 className="mt-2 max-w-3xl text-2xl font-extrabold leading-tight sm:text-3xl">
        Ce qu&apos;une plateforme jeux en ligne doit montrer avant le clic
      </h2>
      <p className="mt-3 max-w-3xl text-sm leading-relaxed text-muted-foreground sm:text-base">
        Le classement est un quai d&apos;embarquement : chaque fiche est un billet vers une plateforme de jeux en ligne, pas une promesse rédigée par nos soins.
      </p>

      <ol className="mt-5 grid gap-3 sm:grid-cols-2">
        {points.map((point) => (
          <li key={point.title} className="rounded-2xl border border-border bg-card-bg p-4">
            <h3 className="text-lg font-extrabold text-foreground">{point.title}</h3>
            <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{point.text}</p>
          </li>
        ))}
      </ol>

      <div className="mt-6 max-w-3xl space-y-3 text-sm leading-relaxed text-muted-foreground">
        <p>
          Une plateforme jeux en ligne change ses offres souvent. Nous recopions le texte du moment et laissons les conditions de l&apos;opérateur primer. La date en haut de page indique la dernière relecture de cette présentation, pas une garantie que chaque bonus est encore ouvert.
        </p>
        <p>
          Sur téléphone, nous regardons d&apos;abord si l&apos;offre, la note sur 10 et le bouton restent lisibles sans zoom. Le même compte doit retrouver ses limites de dépôt et ses outils de pause, que l&apos;on ouvre le site de l&apos;opérateur dans un navigateur ou dans une application.
        </p>
        <p>
          Les moyens de paiement et les délais de retrait se vérifient sur la plateforme de l&apos;opérateur. Nous ne les dessinons pas sur la fiche : un logo de carte ne dit rien sur le délai réel, ni sur les pièces demandées pour le premier retrait.
        </p>
      </div>
    </section>
  );
}
