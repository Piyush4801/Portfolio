import { Outlet } from 'react-router-dom';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { AnimatedBackgroundController } from '../components/backgrounds/AnimatedBackgroundController';

export const MainLayout = () => (
  <div className="relative min-h-screen flex flex-col bg-canvas text-ink overflow-x-clip">
    <AnimatedBackgroundController />

    <Navbar />
    <main className="relative z-10 flex-1">
      <Outlet />
    </main>
    <div className="relative z-10">
      <Footer />
    </div>
  </div>
);
