import { useEffect, useState } from 'react';
import { api, tokenStore } from '../api/client.js';
import { AuthContext } from './authContext.js';

export default function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(() => Boolean(tokenStore.get()));
  const [offline, setOffline] = useState(false);

  // Restore the session after a page refresh.
  useEffect(() => {
    const expire = () => setUser(null);
    window.addEventListener('session-expired', expire);
    if (tokenStore.get())
      api
        .get('/auth/me')
        .then(({ data }) => setUser(data.user))
        // A 401 is handled by the client. Anything else means the session is unknown.
        .catch((error) => setOffline(error.response?.status !== 401))
        .finally(() => setLoading(false));
    return () => window.removeEventListener('session-expired', expire);
  }, []);

  const authenticate = async (path, values) => {
    const { data } = await api.post(path, values);
    tokenStore.set(data.token);
    setUser(data.user);
  };

  const value = {
    user,
    loading,
    offline,
    login: (values) => authenticate('/auth/login', values),
    register: (values) => authenticate('/auth/register', values),
    logout: () => {
      tokenStore.clear();
      setUser(null);
    },
  };

  return <AuthContext value={value}>{children}</AuthContext>;
}
