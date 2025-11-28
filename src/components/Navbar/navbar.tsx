"use client";

import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";
import { Input } from "../ui/input";
import { ShoppingCart, User } from "lucide-react";
import { Button } from "../ui/button";
import Profile from "./Profile";
import GetUserClient from "@/lib/supabase/get.user.client";
import { CurrentUser } from "@/lib/supabase/get-user";
import { SIGN_OUT_ACTION } from "@/actions/auth.sign-out";

const Navbar = () => {
  const pathname = usePathname();
  const router = useRouter();

  const [user, setUser] = useState<CurrentUser | null>(null);
  const [showProfile, setShowProfile] = useState(false);

  // 🔥 Hooks MUST NOT be conditional → always run
  const hideNavbar = pathname.startsWith("/admin");

  useEffect(() => {
    const fetchUser = async () => {
      const currentUser = await GetUserClient();
      setUser(currentUser);
    };
    fetchUser();
  }, []);

  if (hideNavbar) return null;

  return (
    <nav className="bg-gradient-to-r from-indigo-500 to-indigo-600 text-white px-4 py-3 shadow-md sticky top-0 z-50">
      <div className="hidden md:flex items-center justify-between gap-6 max-w-7xl mx-auto">

        {/* Logo */}
        <div className="flex items-center gap-3">
          <Image src="/logo.png" width={40} height={40} alt="logo" className="object-cover" />
          <h1 className="text-xl font-bold tracking-wide">Fyndora</h1>
        </div>

        {/* Center Search */}
        <div className="flex-1 flex justify-center">
          <div className="w-full max-w-lg">
            <Input
              placeholder="Search a product"
              className="bg-white/90 text-gray-900 placeholder-gray-500 focus:ring-2 focus:ring-indigo-300 rounded-md"
            />
          </div>
        </div>

        {/* Right */}
        <div className="flex items-center gap-4">
          <select className="bg-indigo-700 text-white text-sm rounded px-2 py-1 focus:outline-none focus:ring-2 focus:ring-white/50">
            <option>Clothing</option>
            <option>Shoes</option>
            <option>Accessories</option>
            <option>Electronics</option>
            <option>Beauty</option>
          </select>

          {/* Profile Icon */}
          <div className="relative">
            <Button
              variant="ghost"
              size="icon"
              className="text-white hover:bg-white/10"
              onClick={() => setShowProfile((prev) => !prev)}
            >
              <User className="h-6 w-6" />
            </Button>

            {showProfile && (
              <div className="absolute right-0 mt-2">
                <Profile />
              </div>
            )}
          </div>

          {/* Cart */}
          <Button variant="ghost" size="icon" className="text-white hover:bg-white/10">
            <ShoppingCart className="h-6 w-6" />
          </Button>

          {/* Login / Logout */}
          {user ? (
            <form action={SIGN_OUT_ACTION}>
              <Button
                type="submit"
                size="sm"
                className="bg-white text-indigo-600 hover:bg-gray-100"
              >
                Logout
              </Button>
            </form>
          ) : (
            <Button
              size="sm"
              className="bg-white text-indigo-600 hover:bg-gray-100"
              onClick={() => router.push("/sign-in")}
            >
              Login
            </Button>
          )}
        </div>

      </div>
    </nav>
  );
};

export default Navbar;
