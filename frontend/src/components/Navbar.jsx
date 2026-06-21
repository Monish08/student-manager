import { NavLink, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import {
  LayoutGrid,
  Trophy,
  LogOut,
  Menu,
  X,
  GraduationCap,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const navItems = [
  {
    to: '/',
    label: 'Students',
    icon: LayoutGrid,
  },
  {
    to: '/leaderboard',
    label: 'Leaderboard',
    icon: Trophy,
  },
];

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const [mobileOpen, setMobileOpen] =
    useState(false);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <header className="border-b border-ink-700 bg-ink-900/80 backdrop-blur sticky top-0 z-40">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-gold-500 flex items-center justify-center text-ink-950">
              <GraduationCap
                size={18}
                strokeWidth={2.5}
              />
            </div>

            <span className="font-display font-semibold text-lg tracking-tight">
              Student Manager
            </span>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-1">
            {navItems.map(
              ({ to, label, icon: Icon }) => (
                <NavLink
                  key={to}
                  to={to}
                  className={({ isActive }) =>
                    `flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium transition ${
                      isActive
                        ? 'bg-ink-800 text-gold-400'
                        : 'text-parchment-200/70 hover:text-parchment-50 hover:bg-ink-800'
                    }`
                  }
                >
                  <Icon size={16} />
                  {label}
                </NavLink>
              )
            )}
          </nav>

          {/* User Info */}
          <div className="hidden md:flex items-center gap-2 pl-3 border-l border-ink-700">
            <div className="text-right">
              <p className="text-sm font-medium leading-tight">
                {user?.name}
              </p>

              <p className="text-xs text-parchment-200/50 leading-tight capitalize">
                {user?.role}
              </p>
            </div>

            <button
              onClick={handleLogout}
              aria-label="Log out"
              className="p-2 rounded-lg text-parchment-200/60 hover:text-ember-400 hover:bg-ink-800 transition"
            >
              <LogOut size={17} />
            </button>
          </div>

          {/* Mobile Toggle */}
          <button
            className="md:hidden p-2 text-parchment-100"
            onClick={() =>
              setMobileOpen((o) => !o)
            }
            aria-label="Toggle menu"
          >
            {mobileOpen ? (
              <X size={22} />
            ) : (
              <Menu size={22} />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="md:hidden border-t border-ink-700 bg-ink-900 px-4 py-3 space-y-1">
          {navItems.map(
            ({ to, label, icon: Icon }) => (
              <NavLink
                key={to}
                to={to}
                onClick={() =>
                  setMobileOpen(false)
                }
                className={({ isActive }) =>
                  `flex items-center gap-2 px-3 py-2.5 rounded-lg text-sm font-medium ${
                    isActive
                      ? 'bg-ink-800 text-gold-400'
                      : 'text-parchment-200/70'
                  }`
                }
              >
                <Icon size={16} />
                {label}
              </NavLink>
            )
          )}

          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-2 px-3 py-2.5 rounded-lg text-sm font-medium text-ember-400"
          >
            <LogOut size={16} />
            Log out
          </button>
        </div>
      )}
    </header>
  );
}