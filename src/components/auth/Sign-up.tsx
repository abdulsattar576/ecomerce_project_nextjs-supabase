"use client";
import { Label } from "@radix-ui/react-label";
import { AuthenticationError, SIGN_UP_ACTION } from "@/actions/auth.sign-up";
import { useActionState, useEffect } from "react";
import { Button } from "../ui/button";
import { Input } from "../ui/input";

const InitailState: AuthenticationError = { errors: {}, success: false };

const UserSignUp = () => {
  const [state, fromAction] = useActionState(SIGN_UP_ACTION, InitailState);

 

  return (
    <section className="flex justify-center px-4 py-14">
      <div className="w-full max-w-md bg-white shadow-lg rounded-2xl p-8 space-y-6 border border-gray-100">
        <h2 className="text-3xl font-semibold text-center">Create Account</h2>
        <p className="text-center text-gray-500 text-sm">
          Sign up to get started with your new account
        </p>
 {state.success && (
          <p className="text-green-600 text-center text-sm font-medium">
            Account created! Please check your email to confirm.
          </p>
        )}
        <form action={fromAction} className="flex flex-col gap-4 mt-4">
          {/* Name */}
          <div className="flex flex-col gap-1">
            <Label htmlFor="name" className="font-medium">
              Full Name
            </Label>
            <Input
              type="text"
              name="name"
              id="name"
              className="h-11"
              placeholder="Enter your full name"
            />
            {state.errors.name && (
              <p className="text-red-500 text-sm">{state.errors.name[0]}</p>
            )}
          </div>

          {/* Email */}
          <div className="flex flex-col gap-1">
            <Label htmlFor="email" className="font-medium">
              Email
            </Label>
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
            <Label htmlFor="password" className="font-medium">
              Password
            </Label>
            <Input
              type="password"
              name="password"
              id="password"
              className="h-11"
              placeholder="••••••••"
            />
            {state.errors.password && (
              <p className="text-red-500 text-sm">
                {state.errors.password[0]}
              </p>
            )}
          </div>

          {/* Form Error */}
          {state.errors.formErrors && (
            <p className="text-red-500 text-center text-sm">
              {state.errors.formErrors[0]}
            </p>
          )}

          {/* Submit */}
          <Button type="submit" className="w-full h-11 text-base">
            Create Account
          </Button>

          {/* Login redirect */}
          <p className="text-center text-sm">
            Already have an account?{" "}
            <a
              href="/sign-in"
              className="text-blue-600 hover:underline font-medium"
            >
              Login
            </a>
          </p>
        </form>
      </div>
    </section>
  );
};

export default UserSignUp;
