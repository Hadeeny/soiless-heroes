import NewGigForm from "@/components/new-gig-form";
import FetchDataSteps from "@/components/tutorial/fetch-data-steps";
import { Button } from "@/components/ui/button";
import { db } from "@/lib/db";
import { createClient } from "@/utils/supabase/server";
import { InfoIcon } from "lucide-react";
import { redirect } from "next/navigation";
import { formatDistanceToNow } from 'date-fns';

export default async function ProtectedPage() {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return redirect("/sign-in");
  }

  const gigs = await db.gig.findMany()

  if(!gigs || gigs.length == 0){
    return <p>There is nothing to show.</p>
  }

  return (
    <div className="flex-1 w-full px-8 flex flex-col gap-12">

      <p>Recent gigs</p>
      <ul>
        {gigs.map((gig, i)=>(
          <div key={gig.id} className="border-white/30 p-2 border-2 rounded-lg">
            <p  className="">{gig.name} @ <span className="font-bold">{gig.companyName}</span></p>
            <p className="text-xs mb-2">Created {formatDistanceToNow(new Date(gig.createdAt), { addSuffix: true })}</p>
            <pre className="">{gig.jobDescription}</pre>
            <p className="mt-2 text-xs">Reward: {gig.reward}</p>
            <div className="flex w-full justify-end">
            <Button className="w-1/3 mt-2">Apply</Button>
            </div>
          </div>
        ))}
      </ul>
     
    </div>
  );
}
