"use client";

import { signOut } from "next-auth/react";

export default function LogoutButton() {
  return (
    <button
      onClick={() => signOut({ callbackUrl: "/login" })}
      className="bg-gray-200 px-3 py-1 rounded-lg"
    >
      Sair
    </button>
  );
}