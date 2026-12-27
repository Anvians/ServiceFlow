import { Outlet, ScrollRestoration } from 'react-router';
import Footer from './Footer.jsx';
import Navbar from './Navbar.jsx';

export default function PublicLayout() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
      <ScrollRestoration />
    </div>
  );
}
