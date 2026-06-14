import type { Metadata } from "next";
import Link from "next/link";
import { Plus } from "lucide-react";
import { ChallengeList } from "@/components/challenges/challenge-list";
import { PageHeader } from "@/components/page-header";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Challenges",
};

export default function ChallengesPage() {
  return (
    <div>
      <PageHeader
        title="Challenges"
        description="Real-world briefs generated from the material you’ve learned."
        actions={
          <Button variant="signal" asChild>
            <Link href="/resources">
              <Plus /> Generate challenge
            </Link>
          </Button>
        }
      />
      <ChallengeList />
    </div>
  );
}
