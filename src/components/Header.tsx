"use client";

import Link from "next/link";
import { signOut } from "next-auth/react";
import { ShoppingCart, Users, Ruler, Coins, User } from "lucide-react";

interface HeaderProps {
  /** Show LV points balance (for authenticated layout) */
  lvPoints?: number;
  /** Show user menu instead of SIGN UP */
  showUser?: boolean;
}

export function Header({ lvPoints = 100, showUser = false }: HeaderProps) {
  return (
    <header className="w-full bg-white border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          <Link href="/" className="flex flex-col items-start">
            <span className="text-black font-bold text-lg md:text-xl tracking-tight">
              Learn <span className="border-b-2 border-black">Vault</span>
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-6 lg:gap-8">
            <Link
              href="/marketplace"
              className="flex items-center gap-2 text-gray-800 hover:text-black transition-colors"
            >
              <ShoppingCart className="w-4 h-4 text-lv-purple" />
              <span className="text-sm font-medium">Marketplace</span>
            </Link>
            <Link
              href="/tutors"
              className="flex items-center gap-2 text-gray-800 hover:text-black transition-colors"
            >
              <Users className="w-4 h-4" />
              <span className="text-sm font-medium">Tutors</span>
            </Link>
            <Link
              href="/study-tools"
              className="flex items-center gap-2 text-gray-800 hover:text-black transition-colors"
            >
              <Ruler className="w-4 h-4" />
              <span className="text-sm font-medium">Study tools</span>
            </Link>
            {showUser && (
              <>
                <Link
                  href="/wallet"
                  className="flex items-center gap-2 text-gray-800 hover:text-black transition-colors"
                >
                  <Coins className="w-4 h-4 text-amber-500" />
                  <span className="text-sm font-medium">{lvPoints} LV</span>
                </Link>
                <div className="flex items-center gap-4">
                <Link
                  href="/dashboard"
                  className="flex items-center gap-2 text-gray-800 hover:text-black transition-colors"
                >
                  <User className="w-4 h-4" />
                  <span className="text-sm font-medium">USER</span>
                </Link>
                <button
                  onClick={() => signOut({ callbackUrl: "/" })}
                  className="text-sm text-gray-600 hover:text-black"
                >
                  Sign out
                </button>
              </div>
              </>
            )}
            {!showUser && (
              <Link
                href="/signup"
                className="px-4 py-2 bg-gray-300 rounded text-black text-sm font-medium hover:bg-gray-400 transition-colors"
              >
                SIGN UP
              </Link>
            )}
          </nav>
        </div>
      </div>
    </header>
  );
}
