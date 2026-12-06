import { Link } from 'react-router-dom';
import { Image } from '@/components/ui/image';
import SimulationNotice from '@/components/site/SimulationNotice';
import { menuGroups, contact, logo } from '@/data/site';
import { useAuth } from '@/lib/AuthContext';

export default function SiteFooter() {
  const { user } = useAuth();

  return (
    <footer className="border-t border-border/70 bg-background py-12">
      <div className="container-page">
        <div className="grid gap-10 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-4">
            <div className="flex items-center gap-3">
              <Image
                src={logo}
                alt="Logo du laboratoire LAMS"
                fittingType="fill"
                className="h-10 w-10 shrink-0 rounded-full border border-border/80"
              />
              <span className="font-display text-lg leading-none text-foreground">LAMS</span>
            </div>
            <p className="mt-4 max-w-xs text-[12.5px] leading-relaxed text-muted-foreground">
              Laboratoire privé de biologie médicale spécialisé en biochimie-immunologie, à Toulouse.
            </p>
            <div className="mt-4 space-y-1 text-[12.5px] text-muted-foreground">
              <p>
                {contact.street}, {contact.postalCode} {contact.city}
              </p>
              <a
                href={`tel:${contact.phoneHref}`}
                className="inline-flex min-h-11 items-center transition-colors hover:text-foreground"
              >
                {contact.phone}
              </a>
              <a
                href={`mailto:${contact.email}`}
                className="block break-all transition-colors hover:text-foreground"
              >
                {contact.email}
              </a>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 md:col-span-8">
            {menuGroups.map((group) => (
              <div key={group.title}>
                <p className="text-[10px] uppercase tracking-[0.24em] text-muted-foreground">{group.title}</p>
                <ul className="mt-2">
                  {group.links.map((link) => (
                    <li key={link.to}>
                      <Link
                        to={link.to}
                        className="flex min-h-11 items-center text-[12.5px] text-muted-foreground transition-colors hover:text-foreground"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-border/70 pt-6 text-[11px] text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Laboratoire LAMS — Toulouse</p>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <Link to="/mentions-legales" className="transition-colors hover:text-foreground">
              Mentions légales
            </Link>
            <Link to="/confidentialite" className="transition-colors hover:text-foreground">
              Politique de confidentialité
            </Link>
            {user?.role === 'admin' ? (
              <Link to="/messages" className="transition-colors hover:text-foreground">
                Demandes reçues
              </Link>
            ) : null}
          </div>
        </div>

        <div className="mt-5 border-t border-destructive/20 pt-5">
          <p className="text-center text-[11px] font-semibold text-foreground">
            Site fictif réalisé dans le cadre d’un projet pédagogique.
          </p>
          <div className="mt-3">
            <SimulationNotice variant="bottom" />
          </div>
        </div>
      </div>
    </footer>
  );
}