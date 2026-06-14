import type { Metadata } from "next";
import { ProofSubmissionForm } from "@/components/proof-submission-form";

export const metadata: Metadata = {
  title: "Submit proof",
};

export default function SubmitProofPage() {
  return <ProofSubmissionForm />;
}
