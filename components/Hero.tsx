export default function Hero() {
  const today = new Intl.DateTimeFormat('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' }).format(new Date());

  return (
    <div className="mx-auto max-w-5xl px-4 pt-5 sm:px-6 sm:pt-7">
      <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between sm:gap-3">
        <p className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-primary">
          Plateforme de jeux en ligne
        </p>
        <p className="text-[11px] text-muted-foreground">{today}</p>
      </div>

      <h1 className="mt-3 max-w-4xl text-2xl font-bold leading-[1.3] tracking-tight text-foreground sm:text-3xl lg:text-4xl">
        Classement des plateformes de jeux en ligne
      </h1>

      <p className="mt-2 max-w-2xl text-sm leading-snug text-muted-foreground sm:text-base">
        Plateforme Nevix aligne des plateformes de jeux en ligne tenues par des opérateurs agréés ANJ. Chaque fiche est une plateforme jeux en ligne : offre du moment, note sur 10, lien de suivi.
      </p>

      <ul className="mt-4 flex flex-wrap gap-2">
        {['Opérateurs agréés ANJ', '100 % légal en France', '18+ Jouez responsable', 'Comparateur indépendant'].map((item) => (
          <li key={item} className="rounded-full border border-border bg-card-bg px-3 py-1 text-[12px] font-semibold text-primary">
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}
