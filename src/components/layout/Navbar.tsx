import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import { Home, FolderOpen, HelpCircle, Sun, Moon, Menu, X } from 'lucide-react'
import { useTheme } from '@/lib/theme'

const navItems = [
  { to: '/', icon: Home, label: 'ホーム' },
  { to: '/projects', icon: FolderOpen, label: '作成' },
  { to: '/help', icon: HelpCircle, label: 'ヘルプ' },
]

export function Navbar() {
  const { theme, toggle } = useTheme()
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <>
      {/* Desktop sidebar */}
      <nav
        className="hidden md:flex flex-col w-20 shrink-0 h-screen sticky top-0 items-center py-6 gap-1 border-r"
        style={{ backgroundColor: 'var(--color-surface)', borderColor: 'var(--color-border)' }}
      >
        <img src="/icon.png" alt="Bgmrp" className="w-10 h-10 rounded-lg mb-6" />
        {navItems.map(({ to, icon: Icon, label }) => (
          <NavLink
            key={to}
            to={to}
            end={to === '/'}
            className={({ isActive }) =>
              `flex flex-col items-center gap-1 w-16 py-2.5 rounded-xl text-xs transition-colors ${
                isActive
                  ? 'bg-primary text-white font-medium'
                  : 'text-text-muted hover:bg-surface-2 hover:text-text'
              }`
            }
          >
            <Icon size={20} />
            <span>{label}</span>
          </NavLink>
        ))}
        <div className="flex-1" />
        <button
          onClick={toggle}
          className="p-2.5 rounded-xl transition-colors cursor-pointer"
          style={{ color: 'var(--color-text-muted)' }}
          title="テーマ切替"
        >
          {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
        </button>
      </nav>

      {/* Mobile top navbar */}
      <div
        className="md:hidden fixed top-0 left-0 right-0 z-40"
        style={{ backgroundColor: 'var(--color-surface)', borderColor: 'var(--color-border)' }}
      >
        <div
          className="flex items-center justify-between px-4 h-14 border-b"
          style={{ borderColor: 'var(--color-border)' }}
        >
          <div className="flex items-center gap-2.5">
            <img src="/icon.png" alt="Bgmrp" className="w-7 h-7 rounded-md" />
            <span className="font-semibold text-sm" style={{ color: 'var(--color-text)' }}>Bgmrp</span>
          </div>
          <button
            onClick={() => setMenuOpen((o) => !o)}
            className="p-2 rounded-lg cursor-pointer transition-colors"
            style={{ color: 'var(--color-text-muted)' }}
            aria-label="メニュー"
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        {/* Dropdown menu */}
        {menuOpen && (
          <div
            className="border-b px-3 py-3 flex flex-col gap-1"
            style={{
              backgroundColor: 'var(--color-surface)',
              borderColor: 'var(--color-border)',
            }}
          >
            {navItems.map(({ to, icon: Icon, label }) => (
              <NavLink
                key={to}
                to={to}
                end={to === '/'}
                onClick={() => setMenuOpen(false)}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm transition-colors ${
                    isActive
                      ? 'bg-primary text-white font-medium'
                      : 'text-text-muted hover:bg-surface-2 hover:text-text'
                  }`
                }
              >
                <Icon size={18} />
                <span>{label}</span>
              </NavLink>
            ))}
            <button
              onClick={() => { toggle(); setMenuOpen(false) }}
              className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm transition-colors cursor-pointer hover:bg-surface-2"
              style={{ color: 'var(--color-text-muted)' }}
            >
              {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
              <span>{theme === 'dark' ? 'ライトモード' : 'ダークモード'}</span>
            </button>
          </div>
        )}
      </div>

      {/* Backdrop */}
      {menuOpen && (
        <div
          className="md:hidden fixed inset-0 z-30"
          onClick={() => setMenuOpen(false)}
        />
      )}
    </>
  )
}
