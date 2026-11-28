import { Navigate, Route, Routes } from "react-router";
import { BankPage } from "@/features/bank/BankPage";
import { InventoryPage } from "@/features/inventory/InventoryPage";
import { SkillsPage } from "@/features/skills/SkillsPage";
import { PlaceholderPage } from "@/shared/components/PlaceholderPage";
import { GameLayout } from "./layout/GameLayout";

export function AppRouter() {
  return (
    <Routes>
      <Route element={<GameLayout />}>
        <Route index element={<Navigate to="/skills" replace />} />

        <Route path="skills/:skillId?" element={<SkillsPage />} />

        <Route
          path="world/:regionId?"
          element={
            <PlaceholderPage
              title="World"
              description="Explore regions, settlements and activity sites."
            />
          }
        />

        <Route path="inventory" element={<InventoryPage />} />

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
