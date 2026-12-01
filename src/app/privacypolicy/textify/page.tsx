import type { Metadata } from "next";
import PrivacyPortal from "../PrivacyPortal";

export const metadata: Metadata = {
  title: "Textify Privacy Policy",
  description: "How Textify uses information for text recognition, PDF processing, subscriptions, and optional completion alerts.",
  alternates: { canonical: "https://www.techdevprime.com/privacypolicy/textify" },
};

export default function TextifyPrivacyPolicyPage() {
  return <PrivacyPortal initialTab="textify" />;
}
