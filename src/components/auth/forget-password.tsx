"use client";

import { Label } from "@radix-ui/react-label";
import { useActionState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
 
import Link from "next/link";
import { ArrowLeft, Mail } from "lucide-react";
import { FORGOT_PASSWORD_ACTION, ForgotPasswordError } from "@/actions/auth.forget-password";

const InitialState: ForgotPasswordError = { errors: {}, success: false };

const ForgotPassword = () => {
  const [state, formAction] = useActionState(FORGOT_PASSWORD_ACTION, InitialState);

  return (
    <section className="flex justify-center px-4 py-14">
      <div className="w-full max-w-md bg-white shadow-lg rounded-2xl p-8 space-y-6 border border-gray-100">
        
        {/* Back to Sign In Link */}
        <Link 
          href="/sign-in" 
          className="flex items-center gap-2 text-sm text-gray-600 hover:text-gray-900 transition"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Sign In
        </Link>

        <div className="text-center">
          <div className="mx-auto w-16 h-16 bg-indigo-100 rounded-full flex items-center justify-center mb-4">
            <Mail className="w-8 h-8 text-indigo-600" />
          </div>
          <h2 className="text-3xl font-semibold">Forgot Password?</h2>
          <p className="text-gray-500 text-sm mt-2">
            No worries! Enter your email and {`we'll`} send you reset instructions.
          </p>
        </div>

        {/* Success Message */}
        {state.success && (
          <div className="bg-green-50 border border-green-200 rounded-lg p-4 text-green-800 text-sm">
            <p className="font-medium">✓ Email Sent!</p>
            <p className="mt-1">{state.message}</p>
          </div>
        )}

        {!state.success && (
          <form action={formAction} className="flex flex-col gap-4 mt-4">
            {/* Email */}
            <div className="flex flex-col gap-1">
              <Label htmlFor="email" className="font-medium">Email Address</Label>
              <Input
                type="email"
                name="email"
                id="email"
                className="h-11"
                placeholder="example@domain.com"
                required
              />
              {state.errors.email && (
                <p className="text-red-500 text-sm">{state.errors.email[0]}</p>
              )}
            </div>

            {/* Form Errors */}
            {state.errors.formErrors && (
              <p className="text-red-500 text-center text-sm">
                {state.errors.formErrors[0]}
              </p>
            )}

            {/* Submit */}
            <Button type="submit" className="w-full h-11 text-base">
              Send Reset Link
            </Button>

            {/* Sign Up Link */}
            <p className="text-center text-sm">
             { `Don't have an account?`}{" "}
              <Link
                href="/sign-up"
                className="text-blue-600 hover:underline font-medium"
              >
                Sign Up
              </Link>
            </p>
          </form>
        )}

        {/* After success, show another action */}
        {state.success && (
          <div className="text-center">
            <p className="text-sm text-gray-600 mb-4">
          {   ` Didn't receive the email? Check your spam folder or`}
            </p>
            <Button 
              onClick={() => window.location.reload()} 
              variant="outline" 
              className="w-full"
            >
              Try Again
            </Button>
          </div>
        )}
      </div>
    </section>
  );
};

export default ForgotPassword;