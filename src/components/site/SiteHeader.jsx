import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { Image } from '@/components/ui/image';
import SimulationNotice from '@/components/site/SimulationNotice';
import { navigation, menuGroups, contact, logo } from '@/data/site';

export default function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled ? 'border-b border-border/70 bg-background/85 backdrop-blur-md' : 'border-b border-transparent bg-transparent'
      }`}
    >
      <SimulationNotice variant="top" />

      <div className="container-page flex h-20 items-center justify-between gap-6">
        <Link to="/" className="flex items-center gap-3">
          <Image
            src={logo}
            alt="Logo du laboratoire LAMS"
            fittingType="fill"
            className="h-11 w-11 shrink-0 rounded-full border border-border/80"
          />
          <span>
            <span className="block font-display text-xl leading-none tracking-tight text-foreground">LAMS</span>
            <span className="mt-1 block text-[9px] uppercase leading-none tracking-[0.24em] text-muted-foreground">
              Biologie médicale
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-4 xl:flex 2xl:gap-5">
          {navigation.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="whitespace-nowrap text-[12px] text-muted-foreground transition-colors duration-300 hover:text-foreground"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-4 xl:flex">
          <a
            href={`tel:${contact.phoneHref}`}
            className="hidden whitespace-nowrap text-[12.5px] text-foreground/80 transition-colors hover:text-foreground 2xl:inline"
          >
            {contact.phone}
          </a>
          <Link to="/rendez-vous" className="btn-primary min-h-11 whitespace-nowrap px-5 text-[12.5px]">
            Prendre rendez-vous
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'}
          aria-expanded={open}
          className="flex h-11 w-11 items-center justify-center rounded-full border border-border text-foreground xl:hidden"
        >
          {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </div>

      <div
        className={`border-border/70 bg-background/95 backdrop-blur-md transition-all duration-500 xl:hidden ${
          open ? 'max-h-[calc(100vh-5rem)] overflow-y-auto border-t opacity-100' : 'max-h-0 overflow-hidden opacity-0'
        }`}
      >
        <div className="container-page flex flex-col gap-6 py-6">
          {menuGroups.map((group) => (
            <div key={group.title}>
              <p className="text-[10px] uppercase tracking-[0.24em] text-muted-foreground">{group.title}</p>
              <div className="mt-2 flex flex-col">
                {group.links.map((item) => (
                  <Link
                    key={item.to}
                    to={item.to}
                    onClick={() => setOpen(false)}
                    className="flex min-h-11 items-center text-sm text-foreground/80 transition-colors hover:text-foreground"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>
          ))}
          <div className="border-t border-border/70 pt-4">
            <Link
              to="/rendez-vous"
              onClick={() => setOpen(false)}
              className="btn-primary min-h-11 justify-center"
            >
              Prendre rendez-vous
            </Link>
            <a
              href={`tel:${contact.phoneHref}`}
              onClick={() => setOpen(false)}
              className="mt-2 flex min-h-11 items-center justify-center text-[13px] text-muted-foreground"
            >
              {contact.phone}
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}