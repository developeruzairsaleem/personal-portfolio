"use client";

import { useEffect } from "react";
import { finishSignIn } from "@tensorpass/aiconnect/callback";

export function FinishSignIn() {
  useEffect(() => {
    void finishSignIn();
  }, []);
  return <p style={{ padding: 24 }}>Finishing the sign in. You can close this window if it stays open.</p>;
}
