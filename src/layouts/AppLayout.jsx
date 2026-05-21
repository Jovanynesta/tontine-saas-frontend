import { useState } from 'react';
import { Outlet, Navigate } from 'react-router-dom';
import Sidebar from './Sidebar';
import Navbar from './Navbar';
import { authService } from '../services/api';

export default function AppLayout() {
  const [sidebarOuvert, setSidebarOuvert] = useState(false);

  if (!authService.isAuthenticated()) {
    return <Navigate to="/connexion" replace />;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Sidebar ouvert={sidebarOuvert} onFermer={() => setSidebarOuvert(false)} />
      <div className="lg:pl-72">
        <Navbar onToggleSidebar={() => setSidebarOuvert(true)} />
        <main className="p-4 lg:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
