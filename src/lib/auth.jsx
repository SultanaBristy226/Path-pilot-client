import { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { api } from './api.js';

const AuthCtx = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [booting, setBooting] = useState(true);
  const [lang, setLang] = useState(() => localStorage.getItem('pp_lang') || 'en');

  useEffect(() => {
    const session = localStorage.getItem('pp_session');
    const token = localStorage.getItem('pp_token');
    if (!session && !token) { setBooting(false); return; }
    api.me()
      .then(setUser)
      .catch(() => {
        localStorage.removeItem('pp_token');
        localStorage.removeItem('pp_session');
      })
      .finally(() => setBooting(false));
  }, []);

  const login = useCallback(async (creds) => {
    const res = await api.login(creds);
    if (res.token) localStorage.setItem('pp_token', res.token);
    setUser(res.user);
    return res.user;
  }, []);

  const register = useCallback(async (data) => {
    const res = await api.register(data);
    if (res.token) localStorage.setItem('pp_token', res.token);
    setUser(res.user);
    return res.user;
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem('pp_token');
    localStorage.removeItem('pp_session');
    setUser(null);
  }, []);

  const setLanguage = useCallback((l) => {
    localStorage.setItem('pp_lang', l);
    setLang(l);
  }, []);

  return (
    <AuthCtx.Provider value={{ user, booting, login, register, logout, lang, setLanguage }}>
      {children}
    </AuthCtx.Provider>
  );
}

export const useAuth = () => useContext(AuthCtx);