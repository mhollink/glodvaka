import { Navigate, Route, Routes } from "react-router";
import { BankPage } from "@/features/bank/BankPage";
import { EquipmentPage } from "@/features/equipment/EquipmentPage.tsx";
import { InventoryPage } from "@/features/inventory/InventoryPage";
import { SkillsPage } from "@/features/skills/SkillsPage";
import { WorldPage } from "@/features/world/WorldPage.tsx";
import { PlaceholderPage } from "@/shared/components/PlaceholderPage";
import { GameLayout } from "./layout/GameLayout";

export function AppRouter() {
  return (
    <Routes>
      <Route element={<GameLayout />}>
        <Route index element={<Navigate to="/skills" replace />} />

        <Route path="skills/:skillId?" element={<SkillsPage />} />
        <Route path="world/:regionId?" element={<WorldPage />} />
        <Route path="inventory" element={<InventoryPage />} />
        <Route path="equipment" element={<EquipmentPage />} />
        <Route path="bank" element={<BankPage />} />

        <Route
          path="journal"
          element={
            <PlaceholderPage
              title="Journal"
              description="Track your quests and discoveries."
            />
          }
        />

        <Route
          path="settings"
          element={
            <PlaceholderPage
              title="Settings"
              description="Configure your Runemark experience."
            />
          }
        />

        <Route
          path="*"
          element={
            <PlaceholderPage
              title="Page not found"
              description="Use the navigation to return to the game."
            />
          }
        />
      </Route>
    </Routes>
  );
}
