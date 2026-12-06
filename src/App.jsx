import { Toaster } from "@/components/ui/toaster"
import { QueryClientProvider } from '@tanstack/react-query'
import { queryClientInstance } from '@/lib/query-client'
import { BrowserRouter as Router, Route, Routes, Navigate } from 'react-router-dom';
import PageNotFound from './lib/PageNotFound';
import { AuthProvider, useAuth } from '@/lib/AuthContext';
import UserNotRegisteredError from '@/components/UserNotRegisteredError';
import ScrollToTop from './components/ScrollToTop';
// Add page imports here
import Home from './pages/Home';
import Analyses from './pages/Analyses';
import EspacePatient from './pages/EspacePatient';
import PlateauTechnique from './pages/PlateauTechnique';
import RendezVous from './pages/RendezVous';
import Resultats from './pages/Resultats';
import InformationsPratiques from './pages/InformationsPratiques';
import PreparerAnalyse from './pages/PreparerAnalyse';
import Specialites from './pages/Specialites';
import Professionnels from './pages/Professionnels';
import Etablissements from './pages/Etablissements';
import QualiteEquipe from './pages/QualiteEquipe';
import Faq from './pages/Faq';
import Contact from './pages/Contact';
import MentionsLegales from './pages/MentionsLegales';
import Confidentialite from './pages/Confidentialite';
import Sante from './pages/Sante';
import ArticleSante from './pages/ArticleSante';
import SiteLayout from '@/components/site/SiteLayout';
import Messages from './pages/Messages';
import Login from './pages/Login';
import Register from './pages/Register';
import ForgotPassword from './pages/ForgotPassword';
import ResetPassword from './pages/ResetPassword';
import ProtectedRoute from '@/components/ProtectedRoute';

const AuthenticatedApp = () => {
  const { isLoadingAuth, isLoadingPublicSettings, authError, navigateToLogin } = useAuth();

  // Show loading spinner while checking app public settings or auth
  if (isLoadingPublicSettings || isLoadingAuth) {
    return (
      <div className="fixed inset-0 flex items-center justify-center">
        <div className="w-8 h-8 border-4 border-slate-200 border-t-slate-800 rounded-full animate-spin"></div>
      </div>
    );
  }

  // Handle authentication errors
  if (authError) {
    if (authError.type === 'user_not_registered') {
      return <UserNotRegisteredError />;
    } else if (authError.type === 'auth_required') {
      // Redirect to login automatically
      navigateToLogin();
      return null;
    }
  }

  // Render the main app
  return (
    <Routes>
      {/* Add your page Route elements here */}
      <Route element={<SiteLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/analyses" element={<Analyses />} />
        <Route path="/espace-patient" element={<EspacePatient />} />
        <Route path="/plateau-technique" element={<PlateauTechnique />} />
        <Route path="/rendez-vous" element={<RendezVous />} />
        <Route path="/resultats" element={<Resultats />} />
        <Route path="/informations-pratiques" element={<InformationsPratiques />} />
        <Route path="/preparer-mon-analyse" element={<PreparerAnalyse />} />
        <Route path="/specialites" element={<Specialites />} />
        <Route path="/professionnels" element={<Professionnels />} />
        <Route path="/etablissements" element={<Etablissements />} />
        <Route path="/qualite-equipe" element={<QualiteEquipe />} />
        <Route path="/faq" element={<Faq />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/mentions-legales" element={<MentionsLegales />} />
        <Route path="/confidentialite" element={<Confidentialite />} />
        <Route path="/sante" element={<Sante />} />
        <Route path="/sante/:slug" element={<ArticleSante />} />
      </Route>
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/forgot-password" element={<ForgotPassword />} />
      <Route path="/reset-password" element={<ResetPassword />} />
      <Route element={<ProtectedRoute unauthenticatedElement={<Navigate to="/login" replace />} />}>
        <Route path="/messages" element={<Messages />} />
      </Route>
      <Route path="*" element={<PageNotFound />} />
    </Routes>
  );
};


function App() {

  return (
    <AuthProvider>
      <QueryClientProvider client={queryClientInstance}>
        <Router basename={import.meta.env.BASE_URL.replace(/\/$/, '')}>
          <ScrollToTop />
          <AuthenticatedApp />
        </Router>
        <Toaster />
      </QueryClientProvider>
    </AuthProvider>
  )
}

export default App