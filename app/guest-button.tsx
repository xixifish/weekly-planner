"use client";

import { useRouter } from "next/navigation";

import { authClient } from "@/lib/auth-client";

export function GuestButton() {
  const router = useRouter();

  // Creates a guest account, then reloads the page's data as that guest
  async function handleClick() {
    const { error } = await authClient.signIn.anonymous();

    if (error) {
      console.error(error);
      return;
    }
    router.refresh();
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      className="h-8 whitespace-nowrap rounded-md bg-logo-blue px-2.5 text-[13px] font-extrabold text-white transition hover:bg-selected-blue md:h-9 md:px-3.5 md:text-[15px]"
    >
      Try as guest
    </button>
  );
}
