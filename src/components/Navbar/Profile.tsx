import React, { useEffect, useState } from "react";
import GetUserClient from "@/lib/supabase/get.user.client";
import { CurrentUser } from "@/lib/supabase/get-user"; // import the interface

const Profile = () => {
  // Type the state as CurrentUser or null
  const [user, setUser] = useState<CurrentUser | null>(null);

  useEffect(() => {
    const fetchUser = async () => {
      const currentUser = await GetUserClient();
      setUser(currentUser);
    };
    fetchUser();
  }, []);

  return (
    <div className="w-48 rounded-md bg-white text-gray-900 shadow-lg p-3">
      <p className="text-sm font-semibold">
        {user?.user.user_metadata?.full_name || "Guest User"}
      </p>
      <p className="text-xs text-gray-500 truncate">
        {user?.user.email || "No email"}
      </p>
    </div>
  );
};

export default Profile;
