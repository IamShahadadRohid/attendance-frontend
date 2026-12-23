import { useContext } from "react";

import { IdentityContext } from "../context/identity.context";

export function useAuth() {
  const context = useContext(IdentityContext);

  if (!context) {
    throw new Error("useAuth must be used inside AuthProvider.");
  }

  return context;
}
