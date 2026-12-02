"use client";

import { signInWithGoogle } from "@/lib/sign-in";

export function SignInButton() {
  return (
    <button
      type="button"
      onClick={() => signInWithGoogle()}
      className="h-8 w-16 rounded-md border border-link-blue text-[13px] font-extrabold text-link-blue hover:text-link-blue-hover hover:border-link-blue-hover md:h-9 md:w-19 md:text-[15px]"
    >
      Sign in
    </button>
  );
}
