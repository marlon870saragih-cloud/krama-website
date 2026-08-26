import type { ScreenId } from "@/lib/screens";
import { HomeScreen } from "@/components/screens/HomeScreen";
import { WorkScreen } from "@/components/screens/WorkScreen";
import { ServicesScreen } from "@/components/screens/ServicesScreen";
import { AgenticAiScreen } from "@/components/screens/AgenticAiScreen";
import { AboutScreen } from "@/components/screens/AboutScreen";
import { ProcessScreen } from "@/components/screens/ProcessScreen";
import { ContactScreen } from "@/components/screens/ContactScreen";

export function ScreenView({ id }: { id: ScreenId }) {
  switch (id) {
    case "home":
      return <HomeScreen />;
    case "work":
      return <WorkScreen />;
    case "services":
      return <ServicesScreen />;
    case "ai":
      return <AgenticAiScreen />;
    case "about":
      return <AboutScreen />;
    case "process":
      return <ProcessScreen />;
    case "contact":
      return <ContactScreen />;
  }
}
