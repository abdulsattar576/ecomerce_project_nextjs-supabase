"use client";

 
import { Label } from "@radix-ui/react-label";
import { useActionState, useEffect } from "react";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { AuthenticationError } from "@/actions/auth.sign-up";
import { SIGN_IN_ACTION } from "@/actions/auth.sign-in";

const InitialState: AuthenticationError = { errors: {}, success: false };

const UserSignIn = () => {
  const [state, formAction] = useActionState(SIGN_IN_ACTION, InitialState);
  const searchParams = useSearchParams();
  const redirectTo = searchParams.get("redirectTo");

  useEffect(() => {
    if (state.success) {
       window.location.href = "/";
    }
  }, [state.success]);

  return (
    <section className="flex justify-center px-4 py-14">
      <div className="w-full max-w-md bg-white shadow-lg rounded-2xl p-8 space-y-6 border border-gray-100">
        
        <h2 className="text-3xl font-semibold text-center">Welcome Back</h2>
        <p className="text-center text-gray-500 text-sm">
          Sign in to continue to your account
        </p>

        {redirectTo && (
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 text-sm text-blue-800">
            Please sign in to continue
          </div>
        )}

        <form action={formAction} className="flex flex-col gap-4 mt-4">
          {redirectTo && (
            <input type="hidden" name="redirectTo" value={redirectTo} />
          )}

          {/* Email */}
          <div className="flex flex-col gap-1">
            <Label htmlFor="email" className="font-medium">Email</Label>
            <Input
              type="email"
              name="email"
              id="email"
              className="h-11"
              placeholder="example@domain.com"
            />
            {state.errors.email && (
              <p className="text-red-500 text-sm">{state.errors.email[0]}</p>
            )}
          </div>

          {/* Password */}
          <div className="flex flex-col gap-1">
            <div className="flex justify-between items-center">
              <Label htmlFor="password" className="font-medium">Password</Label>
              {/* ADD THIS LINK */}
              <Link 
                href="/forgot-password" 
                className="text-sm text-blue-600 hover:underline"
              >
                Forgot Password?
              </Link>
            </div>
            <Input
              type="password"
              name="password"
              id="password"
              className="h-11"
              placeholder="••••••••"
            />
            {state.errors.password && (
              <p className="text-red-500 text-sm">{state.errors.password[0]}</p>
            )}
          </div>

          {state.errors.formErrors && (
            <p className="text-red-500 text-center text-sm">
              {state.errors.formErrors[0]}
            </p>
          )}

          <Button type="submit" className="w-full h-11 text-base">
            Sign In
          </Button>

          <p className="text-center text-sm">
            {`Don't have an account?`}{" "}
            <a
              href="/sign-up"
              className="text-blue-600 hover:underline font-medium"
            >
              Sign Up
            </a>
          </p>
        </form>
      </div>
    </section>
  );
};

export default UserSignIn;