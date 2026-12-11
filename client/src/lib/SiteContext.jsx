import { createContext, useContext } from 'react';
import { useFetch } from './useFetch.js';

const SiteCtx = createContext({ settings: null, reload: () => {} });

export function SiteProvider({ children }) {
  const { data, reload } = useFetch('/settings');
  return <SiteCtx.Provider value={{ settings: data, reload }}>{children}</SiteCtx.Provider>;
}
export const useSite = () => useContext(SiteCtx);
