import { Link } from 'react-router-dom';
import { Logo } from '../ui/Logo';
import {
  MapPinIcon,
  PhoneIcon,
  ClockIcon,
  InstagramIcon,
  FacebookIcon,
  WhatsAppIcon,
} from '../ui/icons';

const horaires = [
  { jour: 'Lundi – Vendredi', heures: '09:00 – 19:00' },
  { jour: 'Samedi', heures: '09:00 – 17:00' },
  { jour: 'Dimanche', heures: 'Fermé' },
];

export function Footer() {
  const annee = new Date().getFullYear();

  return (
    <footer className="bg-noir text-white">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-3">
        {/* Identité */}
        <div>
          <Logo size="md" tone="light" className="items-start" />
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/70">
            Votre écrin de bien-être à Cotonou. Soins du visage, du corps et des
            ongles dans un cadre élégant et apaisant.
          </p>
          <div className="mt-5 flex gap-4">
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noreferrer noopener"
              aria-label="Instagram"
              className="text-white/70 transition-colors hover:text-or"
            >
              <InstagramIcon width={22} height={22} />
            </a>
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noreferrer noopener"
              aria-label="Facebook"
              className="text-white/70 transition-colors hover:text-or"
            >
              <FacebookIcon width={22} height={22} />
            </a>
            <a
              href="https://wa.me/22900000000"
              target="_blank"
              rel="noreferrer noopener"
              aria-label="WhatsApp"
              className="text-white/70 transition-colors hover:text-or"
            >
              <WhatsAppIcon width={22} height={22} />
            </a>
          </div>
        </div>

        {/* Contact */}
        <div>
          <h3 className="font-serif text-lg text-or">Nous contacter</h3>
          <ul className="mt-4 space-y-3 text-sm text-white/80">
            <li className="flex items-start gap-3">
              <MapPinIcon width={18} height={18} className="mt-0.5 shrink-0 text-or" />
              <span>Quartier Haie Vive, Cotonou, Bénin</span>
            </li>
            <li className="flex items-center gap-3">
              <PhoneIcon width={18} height={18} className="shrink-0 text-or" />
              <a href="tel:+22900000000" className="transition-colors hover:text-or">
                +229 00 00 00 00
              </a>
            </li>
          </ul>
        </div>

        {/* Horaires */}
        <div>
          <h3 className="flex items-center gap-2 font-serif text-lg text-or">
            <ClockIcon width={18} height={18} /> Horaires
          </h3>
          <ul className="mt-4 space-y-2 text-sm text-white/80">
            {horaires.map((h) => (
              <li key={h.jour} className="flex justify-between gap-4">
                <span>{h.jour}</span>
                <span className="text-white/60">{h.heures}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Bas de page */}
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-4 py-5 text-xs text-white/50 sm:flex-row sm:px-6">
          <p>© {annee} Glorious Touch — Tous droits réservés.</p>
          <div className="flex gap-4">
            <Link to="/faq" className="transition-colors hover:text-or">
              FAQ
            </Link>
            <span className="transition-colors hover:text-or">Mentions légales</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
