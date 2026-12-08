import type { Metadata } from "next";

import DemoExperience from "./DemoExperience";

export const metadata: Metadata = {
  title: "Guided product demo — AgentRx",
  description:
    "Explore AgentRx's pharmacy workflow using a synthetic, read-only guided tour.",
};

export default function DemoPage() {
  return <DemoExperience />;
}
