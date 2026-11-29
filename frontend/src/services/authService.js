import api, { clearSession, getToken, getStoredUser, setStoredUser, setToken } from '../services/api';

export const authService = {
  async login(payload) {
    const { data } = await api.post('/auth/login', payload);
    setToken(data.token);
    const me = await api.get('/auth/me');
    setStoredUser(me.data.user);
    return me.data.user;
  },
  async register(payload) {
    const { data } = await api.post('/auth/register', payload);
    setToken(data.token);
    const me = await api.get('/auth/me');
    setStoredUser(me.data.user);
    return me.data.user;
  },
  async loadDemo(role = 'VETERAN') {
    const { data } = await api.post('/auth/load-sample-profile', { role });
    setToken(data.token);
    const me = await api.get('/auth/me');
    setStoredUser(me.data.user);
    return me.data.user;
  },
  async me() {
    const { data } = await api.get('/auth/me');
    setStoredUser(data.user);
    return data.user;
  },
  async logout() {
    try {
      await api.post('/auth/logout');
    } catch {
      // The client token is discarded even if the network request fails.
    }
    clearSession();
  },
  hasSession() {
    return Boolean(getToken());
  },
  cachedUser() {
    return getStoredUser();
  },
};
