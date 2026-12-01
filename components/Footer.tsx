import Link from 'next/link';
import Image from 'next/image';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 bg-harbor text-harbor-ink">
      <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
        <div className="relative w-[132px] h-11">
          <Image
            src="/logoelvin.png"
            alt="Plateforme Nevix"
            fill
            className="object-contain object-left"
            sizes="132px"
          />
        </div>

        <nav aria-label="Pied de page" className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm font-semibold">
          <Link href="/#selection" className="hover:text-primary transition-colors">Classement</Link>
          <Link href="/#lecture" className="hover:text-primary transition-colors">Lecture</Link>
          <Link href="/#faq" className="hover:text-primary transition-colors">FAQ</Link>
          <Link href="/privacy" className="hover:text-primary transition-colors">Confidentialité</Link>
          <Link href="/terms" className="hover:text-primary transition-colors">Conditions</Link>
          <Link href="/cookies" className="hover:text-primary transition-colors">Cookies</Link>
        </nav>

        <p className="mt-6 max-w-2xl text-xs leading-relaxed text-harbor-muted">
          Plateforme Nevix compare des plateformes de jeux en ligne. Une plateforme jeux en ligne de ce classement renvoie vers un opérateur agréé par l&apos;ANJ. Nous pouvons percevoir une commission de la part des opérateurs présentés ; cela n&apos;influence pas nos évaluations.
        </p>

        <p className="mt-3 text-xs text-harbor-muted">
          Joueurs Info Service : <span className="font-semibold text-harbor-ink">09 74 75 13 13</span> — appel non surtaxé.{' '}
          <a className="underline" href="https://www.joueurs-info-service.fr/" target="_blank" rel="noopener noreferrer">
            joueurs-info-service.fr
          </a>
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-8 opacity-60 grayscale hover:grayscale-0 hover:opacity-100 transition-all duration-700">
          <div className="relative w-8 h-8">
            <Image src="/icons/18plus.svg" alt="18+" fill className="object-contain" sizes="32px" />
          </div>
          <a href="https://anj.fr/" target="_blank" rel="noopener noreferrer" className="relative w-12 h-9">
            <Image src="/anj.webp" alt="ANJ — Autorité Nationale des Jeux" fill className="object-contain" sizes="48px" />
          </a>
          <a href="https://www.evalujeu.fr/" target="_blank" rel="noopener noreferrer" className="relative w-32 h-8">
            <Image src="/evalujeu.png" alt="Evalujeu" fill className="object-contain" sizes="128px" />
          </a>
          <a href="https://www.joueurs-info-service.fr/" target="_blank" rel="noopener noreferrer" className="relative w-40 h-8">
            <Image src="/joueurs-info-service.png" alt="Joueurs Info Service" fill className="object-contain" sizes="160px" />
          </a>
        </div>

        <p className="mt-6 text-xs font-semibold uppercase tracking-widest text-harbor-ink">18+ Interdit aux mineurs</p>

        <p className="mt-6 max-w-2xl text-[11px] leading-relaxed text-harbor-muted">
          Tous les liens sortants de ce site mènent exclusivement à des opérateurs agréés et autorisés par l&apos;ANJ en France. Les jeux d&apos;argent sont interdits aux mineurs — site réservé aux personnes majeures (18+). Ce site est un comparateur indépendant et ne référence que des opérateurs agréés par l&apos;ANJ.
        </p>

        <p className="mt-6 text-xs text-harbor-muted">© {currentYear} plateformenevix.com</p>
      </div>
    </footer>
  );
}
