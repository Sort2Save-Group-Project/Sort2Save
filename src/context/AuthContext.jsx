import { createContext, useContext, useEffect, useState } from 'react';
import { AppState } from 'react-native';
import { supabase } from '../services/supabase';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [session, setSession] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    if (!supabase) { setLoading(false); return; }
    let active = true;
    let authChanged = false;
    setLoading(true);
    setError(null);
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, next) => {
      if (!active) return;
      authChanged = true;
      setError(null);
      setSession(next);
      setLoading(false);
    });
    supabase.auth.getSession().then(({ data, error: sessionError }) => {
      if (!active || authChanged) return;
      if (sessionError) setError(sessionError.message);
      else setSession(data.session);
      setLoading(false);
    }).catch(() => {
      if (active && !authChanged) {
        setError('Could not restore your session. Please try again.');
        setLoading(false);
      }
    });
    const refresh = (state) => {
      if (state === 'active') supabase.auth.startAutoRefresh();
      else supabase.auth.stopAutoRefresh();
    };
    refresh(AppState.currentState);
    const appSubscription = AppState.addEventListener('change', refresh);
    return () => {
      active = false;
      subscription.unsubscribe();
      appSubscription.remove();
      supabase.auth.stopAutoRefresh();
    };
  }, [attempt]);

  return (
    <AuthContext.Provider value={{ session, user: session?.user ?? null, loading, error, retry: () => setAttempt((value) => value + 1) }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const value = useContext(AuthContext);
  if (!value) throw new Error('useAuth must be used inside AuthProvider');
  return value;
}
