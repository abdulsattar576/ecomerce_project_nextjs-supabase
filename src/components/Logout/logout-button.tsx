"use client"

import { Button } from "@/components/ui/button"
import { SIGN_OUT_ACTION } from "@/actions/auth.sign-out"
import { useTransition } from "react"
import { Loader2 } from "lucide-react"

export function LogoutButton() {
  const [isPending, startTransition] = useTransition()

  const handleLogout = () => {
    startTransition(async () => {
      await SIGN_OUT_ACTION()
    })
  }

  return (
    <Button 
      onClick={handleLogout}
      disabled={isPending}
      variant="ghost" 
      className="text-red-500 bg-white font-semibold hover:bg-red-50 disabled:opacity-50"
    >
      {isPending ? (
        <>
          <Loader2 className="w-4 h-4 mr-2 animate-spin" />
          Logging out...
        </>
      ) : (
        "Logout"
      )}
    </Button>
  )
}