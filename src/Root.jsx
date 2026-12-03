import React, { useCallback, useEffect, useState } from 'react';
import { Loader2 } from 'lucide-react';
import App from './App';
import LoginPage from './components/LoginPage';
import { fetchMe, getToken, clearToken } from './api/api';

// Gatekeeper: the app is only rendered for a signed-in user.
export default function Root() {
  const [status, setStatus] = useState(getToken() ? 'checking' : 'out'); // checking | in | out
  const [user, setUser] = useState(null);
  const [expired, setExpired] = useState(false);

  // Validate any saved session on load
  useEffect(() => {
    if (status !== 'checking') return;
    fetchMe()
      .then((res) => {
        setUser(res.user);
        setStatus('in');
      })
      .catch(() => {
        clearToken();
        setStatus('out');
      });
  }, [status]);

  // Any API call answering 401 (expired / revoked) ends the session
  useEffect(() => {
    const onLogout = () => {
      setUser(null);
      setExpired(true);
      setStatus('out');
    };
    window.addEventListener('auth:logout', onLogout);
    return () => window.removeEventListener('auth:logout', onLogout);
  }, []);

  const handleLoggedIn = useCallback((u) => {
    setUser(u);
    setExpired(false);
    setStatus('in');
  }, []);

  const handleLogout = useCallback(() => {
    clearToken();
    setUser(null);
    setExpired(false);
    setStatus('out');
  }, []);

  if (status === 'checking') {
    return (
      <div className="min-h-screen flex items-center justify-center text-slate-500">
        <Loader2 className="w-6 h-6 animate-spin text-indigo-600" />
      </div>
    );
  }
  if (status === 'out') return <LoginPage onLoggedIn={handleLoggedIn} sessionExpired={expired} />;
  return <App user={user} onLogout={handleLogout} />;
}
