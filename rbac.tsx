import React, { createContext, useContext, useMemo } from 'react';
import type { User, Role } from './types';

interface RbacContextValue {
  user: User | null;
  hasRole: (role: Role) => boolean;
}

const RbacContext = createContext<RbacContextValue>({
  user: null,
  hasRole: () => false
});

// simple stub, in real world you hydrate from oidc / jwt claims
const defaultUser: User = {
  id: 'demo',
  name: 'demo-operator',
  roles: ['viewer', 'operator']
};

export const RbacProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const value = useMemo<RbacContextValue>(() => ({
    user: defaultUser,
    hasRole: (role: Role) => defaultUser.roles.includes(role)
  }), []);

  return (
    <RbacContext.Provider value={value}>
      {children}
    </RbacContext.Provider>
  );
};

export const useRbac = () => useContext(RbacContext);

export const IfRole: React.FC<{ role: Role; children: React.ReactNode }> = ({ role, children }) => {
  const { hasRole } = useRbac();
  if (!hasRole(role)) return null;
  return <>{children}</>;
};
