import React from "react";
import NewGigForm from "@/components/new-gig-form";
import { createClient } from "@/utils/supabase/server";
import { redirect } from "next/navigation";

const page = async () => {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return redirect("/sign-in");
  }

  return (
    <div className="w-full px-44">
      <NewGigForm />
    </div>
  );
};

export default page;
