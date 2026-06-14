"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

export default function TestAuthPage() {
  const [email, setEmail] = useState("");

  useEffect(() => {
    const check = async () => {
      const {
        data: { session },
      } = await supabase.auth.getSession();

      setEmail(session?.user?.email ?? "Not logged in");
    };

    check();
  }, []);

  return <div>{email}</div>;
}