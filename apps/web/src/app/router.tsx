import { Navigate, Route, Routes } from "react-router";
import { LoginPage } from "@/features/auth/pages/LoginPage";
import { RegisterPage } from "@/features/auth/pages/RegisterPage";
import { ResetPasswordPage } from "@/features/auth/pages/ResetPasswordPage";
import { BankPage } from "@/features/bank/BankPage";
import { EquipmentPage } from "@/features/equipment/EquipmentPage.tsx";
import { InventoryPage } from "@/features/inventory/InventoryPage";
import { JournalPage } from "@/features/quests/JournalPage";
import { SettingsPage } from "@/features/settings/SettingsPage.tsx";
import { SkillsPage } from "@/features/skills/SkillsPage";
import { WorldPage } from "@/features/world/WorldPage.tsx";
import { PlaceholderPage } from "@/shared/components/PlaceholderPage";
import { GameLayout } from "./layout/GameLayout";

export function AppRouter() {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />
      <Route path="/reset-password" element={<ResetPasswordPage />} />

      <Route element={<GameLayout />}>
        <Route index element={<Navigate to="/skills" replace />} />

        <Route path="skills/:skillId?" element={<SkillsPage />} />
        <Route path="world/:regionId?" element={<WorldPage />} />
        <Route path="inventory" element={<InventoryPage />} />
        <Route path="equipment" element={<EquipmentPage />} />
        <Route path="bank" element={<BankPage />} />

        <Route path="journal" element={<JournalPage />} />

        <Route path="settings" element={<SettingsPage />} />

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
