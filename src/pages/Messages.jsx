import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { useAuth } from '@/lib/AuthContext';
import MessagesList from '@/components/admin/MessagesList';
import AppointmentsPanel from '@/components/admin/AppointmentsPanel';

export default function Messages() {
  const { user } = useAuth();
  const [tab, setTab] = useState('messages');
  const isAdmin = user?.role === 'admin';

  return (
    <div className="min-h-screen bg-background py-16">
      <div className="container-page max-w-4xl">
        <Link to="/" className="inline-flex items-center gap-2 text-[13px] text-muted-foreground hover:text-foreground">
          <ArrowLeft className="h-4 w-4" /> Retour au site
        </Link>

        <h1 className="mt-8 font-display text-3xl tracking-tight text-foreground sm:text-4xl">Espace administration</h1>
        <p className="mt-2 text-[14px] text-muted-foreground">
          Demandes envoyées depuis le formulaire de contact et rendez-vous réservés en ligne.
        </p>

        {!isAdmin ? (
          <p className="mt-10 rounded-2xl border border-border/70 bg-card px-6 py-8 text-[14px] text-muted-foreground">
            Cet espace est réservé à l’administration du laboratoire.
          </p>
        ) : (
          <>
            <div className="mt-8 flex gap-2">
              {[
                { id: 'messages', label: 'Messages' },
                { id: 'rendez-vous', label: 'Rendez-vous' },
              ].map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setTab(item.id)}
                  className={`min-h-11 rounded-full border px-5 py-2 text-[12.5px] transition-colors ${
                    tab === item.id
                      ? 'border-primary bg-primary text-primary-foreground'
                      : 'border-border bg-card text-muted-foreground hover:text-foreground'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            <div className="mt-6">{tab === 'messages' ? <MessagesList /> : <AppointmentsPanel />}</div>
          </>
        )}
      </div>
    </div>
  );
}