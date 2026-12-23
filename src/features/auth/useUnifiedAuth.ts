import { useContext } from "react";

import { UnifiedAuthContext } from "./unified-auth.context";

export function useUnifiedAuth() {
  const context = useContext(UnifiedAuthContext);

  if (!context) {
    throw new Error("useUnifiedAuth must be used inside UnifiedAuthProvider.");
  }

  return context;
}
