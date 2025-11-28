"use client";

import { Label } from "@radix-ui/react-label";
import { useActionState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { RESET_PASSWORD_ACTION, ResetPasswordError } from "@/actions/auth.reset-password";
import { CheckCircle2, Lock } from "lucide-react";

const InitialState: ResetPasswordError = { errors: {}, success: false };

const ResetPassword = () => {
  const [state, formAction] = useActionState(RESET_PASSWORD_ACTION, InitialState);

  useEffect(() => {
    if (state.success) {
      // Redirect to sign in after 2 seconds
      const timer = setTimeout(() => {
        window.location.href = "/sign-in";
      }, 2000);
      return () => clearTimeout(timer);
    }
  }, [state.success]);

  return (
    <section className="flex justify-center px-4 py-14">
      <div className="w-full max-w-md bg-white shadow-lg rounded-2xl p-8 space-y-6 border border-gray-100">
        
        <div className="text-center">
          <div className="mx-auto w-16 h-16 bg-indigo-100 rounded-full flex items-center justify-center mb-4">
            <Lock className="w-8 h-8 text-indigo-600" />
          </div>
          <h2 className="text-3xl font-semibold">Reset Password</h2>
          <p className="text-gray-500 text-sm mt-2">
            Enter your new password below
          </p>
        </div>

        {/* Success Message */}
        {state.success ? (
          <div className="bg-green-50 border border-green-200 rounded-lg p-6 text-center">
            <CheckCircle2 className="w-16 h-16 text-green-600 mx-auto mb-4" />
            <p className="font-medium text-green-800 text-lg">Password Reset Successful!</p>
            <p className="text-green-700 text-sm mt-2">
              Redirecting to sign in page...
            </p>
          </div>
        ) : (
          <form action={formAction} className="flex flex-col gap-4 mt-4">
            {/* New Password */}
            <div className="flex flex-col gap-1">
              <Label htmlFor="password" className="font-medium">New Password</Label>
              <Input
                type="password"
                name="password"
                id="password"
                className="h-11"
                placeholder="••••••••"
                required
              />
              {state.errors.password && (
                <p className="text-red-500 text-sm">{state.errors.password[0]}</p>
              )}
            </div>

            {/* Confirm Password */}
            <div className="flex flex-col gap-1">
              <Label htmlFor="confirmPassword" className="font-medium">
                Confirm New Password
              </Label>
              <Input
                type="password"
                name="confirmPassword"
                id="confirmPassword"
                className="h-11"
                placeholder="••••••••"
                required
              />
              {state.errors.confirmPassword && (
                <p className="text-red-500 text-sm">
                  {state.errors.confirmPassword[0]}
                </p>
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
              Reset Password
            </Button>

            {/* Password Requirements */}
            <div className="bg-gray-50 rounded-lg p-4">
              <p className="text-xs text-gray-600 font-medium mb-2">
                Password must:
              </p>
              <ul className="text-xs text-gray-600 space-y-1">
                <li>• Be at least 6 characters long</li>
                <li>• Match the confirmation password</li>
              </ul>
            </div>
          </form>
        )}
      </div>
    </section>
  );
};

export default ResetPassword;