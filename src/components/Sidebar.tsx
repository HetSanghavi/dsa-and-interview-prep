import React, { useEffect, useRef } from 'react';
import { ThemeToggle } from './ThemeToggle';
import { SettingsPanel } from './SettingsPanel';
import { InstallPrompt, type BeforeInstallPromptEvent } from './InstallPrompt';
import { LayoutDashboard, Code2, Database, Sparkles, Timer, BarChart3, GraduationCap, Container } from 'lucide-react';
import { ProfileButton } from './ProfileButton';

interface SidebarProps {
  currentTab: string;
  /** Stashed beforeinstallprompt from App - null until the browser offers install. */
  installPrompt?: BeforeInstallPromptEvent | null;
  setCurrentTab: (tab: string) => void;
  dsaProgress: number;
  sqlProgress: number;
}

export const Sidebar: React.FC<SidebarProps> = ({
  currentTab,
  installPrompt,
  setCurrentTab,
  dsaProgress,
  sqlProgress,
}) => {
  // On phones the section links are one horizontally scrolling row; keep the
  // current one in view when the tab changes (deep links, ⌘K, the hero CTAs).
  // 'nearest' is a no-op on the desktop rail, where every item is visible.
  const navRef = useRef<HTMLUListElement>(null);
  useEffect(() => {
    navRef.current
      ?.querySelector<HTMLElement>('.nav-item.active')
      ?.scrollIntoView({ block: 'nearest', inline: 'nearest' });
  }, [currentTab]);

  // Mono rail: every icon is a bright neutral so it stays legible at 20px, and
  // the one section you are in wears the lime brand colour. Colour means
  // "you are here" instead of seven competing hues.
  const navItems = [
    { id: 'dashboard', name: 'Dashboard',     icon: LayoutDashboard },
    { id: 'dsa',       name: 'DSA SDE Sheet', icon: Code2,           progress: dsaProgress },
    { id: 'sql',       name: 'SQL Top 50',    icon: Database,        progress: sqlProgress },
    { id: 'devops',    name: 'DevOps',        icon: Container },
    { id: 'core',      name: 'Core CS',       icon: GraduationCap },
    { id: 'drill',     name: 'Mock Drill',    icon: Timer },
    { id: 'stats',     name: 'Stats',         icon: BarChart3 },
  ];

  return (
    <div className="sidebar">
      <div className="logo-container">
        <div 
          className="fx-levitate"
          style={{
            background: 'hsl(var(--primary))',
            padding: '0.5rem',
            borderRadius: '8px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <Sparkles size={20} color="hsl(var(--on-brand))" />
        </div>
        <span className="logo-text gradient-text">Striver SDE</span>
      </div>

      <nav style={{ flex: 1 }}>
        {/* [discover] data-tour: the guided tour spotlights the whole rail (stop 1)
            and single tabs (nav-drill / nav-stats) without knowing this markup. */}
        <ul ref={navRef} className="nav-links" data-tour="sidebar-tabs">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentTab === item.id;
            return (
              <li key={item.id}>
                <button
                  type="button"
                  className={`nav-item ${isActive ? 'active' : ''}`}
                  onClick={() => setCurrentTab(item.id)}
                  aria-current={isActive ? 'page' : undefined}
                  data-tour={`nav-${item.id}`}
                  aria-label={item.name}
                  data-tip={item.progress !== undefined ? `${item.name} - ${Math.round(item.progress)}%` : item.name}
                  style={{ ['--nav-hue' as string]: isActive ? 'var(--primary)' : '0 0% 78%' }}
                >
                  <Icon size={20} strokeWidth={2.2} />
                  <span>{item.name}</span>
                  {/* Rail mode shows progress as a hairline under the icon; the exact
                      number lives in the hover tooltip. */}
                  {item.progress !== undefined && (
                    <span className="rail-progress" aria-hidden="true"
                      style={{ width: `${Math.max(8, Math.round(item.progress))}%`, background: 'hsl(var(--primary))' }} />
                  )}
                  {item.progress !== undefined && (
                    <span 
                      style={{
                        marginLeft: 'auto',
                        fontSize: '0.75rem',
                        background: 'hsl(var(--bg-tertiary))',
                        padding: '0.15rem 0.5rem',
                        borderRadius: '6px',
                        color: 'hsl(var(--text-secondary))',
                        border: '1px solid hsl(var(--border-color))'
                      }}
                    >
                      {Math.round(item.progress)}%
                    </span>
                  )}
                </button>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="nav-footer">
        <ProfileButton />
        <div className="rail-hide">
          <InstallPrompt deferred={installPrompt} />
        </div>
        <SettingsPanel />
        <ThemeToggle />
      </div>
    </div>
  );
};
