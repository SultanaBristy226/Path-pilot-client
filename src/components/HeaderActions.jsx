import { useNavigate } from 'react-router-dom';
import { Sun, Moon, LogOut } from 'lucide-react';
import { useAuth } from '../lib/auth.jsx';
import { useTheme } from '../lib/theme.jsx';

export default function HeaderActions() {
  const { logout } = useAuth();
  const { theme, toggle } = useTheme();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();                                // pp_token + pp_session clear, user = null
    navigate('/login', { replace: true });
  };

  return (
    <div className="flex items-center gap-1.5">
      <button
        type="button"
        onClick={toggle}
        aria-label="Toggle light / dark mode"
        title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
        className="group grid h-9 w-9 place-items-center rounded-xl text-[#1E3A8A] dark:text-[#BFDBFE] hover:bg-[#2563EB]/10 dark:hover:bg-white/10 transition-colors"
      >
        {theme === 'dark'
          ? <Sun className="h-[18px] w-[18px] group-hover:rotate-45 transition-transform" />
          : <Moon className="h-[18px] w-[18px] group-hover:-rotate-12 transition-transform" />}
      </button>

      <button
        type="button"
        onClick={handleLogout}
        title="Logout"
        className="group inline-flex items-center gap-1.5 rounded-xl bg-rose-500/10 px-3 py-2 text-xs font-bold text-rose-600 dark:text-rose-300 hover:bg-rose-500 hover:text-white dark:hover:text-white transition-all duration-300"
      >
        <LogOut className="h-4 w-4 group-hover:-translate-x-0.5 transition-transform" />
        <span className="hidden sm:inline">Logout</span>
      </button>
    </div>
  );
}