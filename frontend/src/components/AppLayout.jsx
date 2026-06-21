import Navbar from './Navbar';

export default function AppLayout({ children }) {
  return (
    <div className="min-h-screen bg-ink-950">
      <Navbar />
      <main>{children}</main>
    </div>
  );
}
