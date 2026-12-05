import { type BankSortMode, DEFAULT_BANK_SORT_MODE } from "./bank-entries";

const STORAGE_KEY = "glodvaka:bank-sort-mode";

export function isBankSortMode(value: unknown): value is BankSortMode {
  return value === "type" || value === "tier" || value === "name";
}

export function loadBankSortMode(): BankSortMode {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);

    return isBankSortMode(stored) ? stored : DEFAULT_BANK_SORT_MODE;
  } catch {
    return DEFAULT_BANK_SORT_MODE;
  }
}

export function saveBankSortMode(mode: BankSortMode): void {
  try {
    localStorage.setItem(STORAGE_KEY, mode);
  } catch {
    // Sorting remains available while the page is mounted.
  }
}
