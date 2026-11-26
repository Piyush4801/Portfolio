import { Outlet } from 'react-router-dom';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';

export const MainLayout = () => (
  <div className="relative min-h-screen flex flex-col bg-canvas text-ink overflow-x-clip">
    {/* Subtle ambient grid & radial glow */}
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      <div className="absolute inset-0 bg-grid-pattern opacity-75 [mask-image:radial-gradient(ellipse_at_top,black_35%,transparent_80%)]" />
      <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[780px] h-[420px] rounded-full bg-accent-purple/15 blur-[130px]" />
      <div className="absolute top-1/3 -right-40 w-[420px] h-[420px] rounded-full bg-accent-blue/10 blur-[140px]" />
    </div>

    <Navbar />
    <main className="flex-1">
      <Outlet />
    </main>
    <Footer />
  </div>
);
