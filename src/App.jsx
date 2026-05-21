import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import AppLayout from './layouts/AppLayout';
import Login from './pages/auth/Login';
import Register from './pages/auth/Register';
import ForgotPassword from './pages/auth/ForgotPassword';
import Dashboard from './pages/dashboard/Dashboard';
import TontineList from './pages/tontines/TontineList';
import TontineCreate from './pages/tontines/TontineCreate';
import TontineDetail from './pages/tontines/TontineDetail';
import MemberList from './pages/members/MemberList';
import ContributionList from './pages/contributions/ContributionList';
import NotificationList from './pages/notifications/NotificationList';
import Reports from './pages/reports/Reports';
import Settings from './pages/settings/Settings';
import UML from './docs/UML';

export default function App() {
  return (
    <BrowserRouter>
      <Toaster
        position="top-right"
        toastOptions={{
          duration: 3000,
          style: { borderRadius: '12px', padding: '12px 16px', fontSize: '14px' },
          success: { iconTheme: { primary: '#059669', secondary: '#fff' } },
          error: { iconTheme: { primary: '#e11d48', secondary: '#fff' } },
        }}
      />
      <Routes>
        <Route path="/connexion" element={<Login />} />
        <Route path="/inscription" element={<Register />} />
        <Route path="/mot-de-passe-oublie" element={<ForgotPassword />} />
        <Route path="/docs/uml" element={<UML />} />

        <Route element={<AppLayout />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/tontines" element={<TontineList />} />
          <Route path="/tontines/creer" element={<TontineCreate />} />
          <Route path="/tontines/:id" element={<TontineDetail />} />
          <Route path="/membres" element={<MemberList />} />
          <Route path="/cotisations" element={<ContributionList />} />
          <Route path="/notifications" element={<NotificationList />} />
          <Route path="/rapports" element={<Reports />} />
          <Route path="/parametres" element={<Settings />} />
        </Route>

        <Route path="*" element={<Navigate to="/connexion" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
