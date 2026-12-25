import type { Metadata } from "next";
import { FinishSignIn } from "./finish-sign-in";

export const metadata: Metadata = {
  title: "Signing in",
  robots: { index: false, follow: false },
};

// Where the chat's sign in window returns to. It finishes the sign in and does nothing else.
export default function CallbackPage() {
  return <FinishSignIn />;
}
