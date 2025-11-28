"use client";

import { useEffect, useState } from "react";
import { createClientComponentClient } from "@supabase/auth-helpers-nextjs";
import { useSearchParams, useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";

export default function ConfirmEmail() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const supabase = createClientComponentClient();
  const [message, setMessage] = useState("Confirming your email...");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const email = searchParams.get("email");
    const token = searchParams.get("token");

    if (!email || !token) {
      setMessage("Invalid confirmation link.");
      setLoading(false);
      return;
    }

    const confirmEmail = async () => {
      try {
        const { error } = await supabase.auth.verifyOtp({
          email,
          token,
          type: "signup",
        });

        if (error) {
          setMessage("Failed to confirm your email. Please try again.");
        } else {
          setMessage("Email confirmed! You can now log in.");
        }
      } catch (err) {
        setMessage("Unexpected error occurred. Please try again.");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    confirmEmail();
  }, [searchParams, supabase]);

  return (
    <section className="flex justify-center px-4 py-14">
      <div className="w-full max-w-md bg-white shadow-lg rounded-2xl p-8 space-y-6 border border-gray-100 text-center">
        <h2 className="text-3xl font-semibold">Confirm your signup</h2>
        <p>{message}</p>
        {!loading && (
          <Button onClick={() => router.push("/sign-in")}>
            Go to Sign In
          </Button>
        )}
      </div>
    </section>
  );
}
