"use client";

// Helpers for localStorage
const getLocalData = (key: string) => {
  if (typeof window === "undefined") return [];
  const data = localStorage.getItem(key);
  return data ? JSON.parse(data) : [];
};

const setLocalData = (key: string, value: any) => {
  if (typeof window === "undefined") return;
  localStorage.setItem(key, JSON.stringify(value));
};

// Add a new bank account
export const addBank = async (bank: Bank) => {
  const banks = getLocalData("banks");

  const newBank = {
    id: bank.id || crypto.randomUUID(),
    name: bank.name,
    officialName: bank.officialName || "",
    mask: bank.mask || "",
    type: bank.type || "checking",
    subtype: bank.subtype || "",
    availableBalance: bank.availableBalance || 0,
    currentBalance: bank.currentBalance || 0,
    // ✅ FIX: was `sharableId` (typo), now `shareableId`
    shareableId: bank.shareableId || crypto.randomUUID(),
  };

  banks.push(newBank);
  setLocalData("banks", banks);

  return newBank;
};

// Get all bank accounts
export const getAccounts = async ({ userId }: { userId: string }) => {
  const banks = getLocalData("banks");

  const totalBanks = banks.length;

  const totalCurrentBalance = banks.reduce(
    (total: number, bank: Bank) => total + (bank.currentBalance || 0),
    0
  );

  return { data: banks, totalBanks, totalCurrentBalance };
};

// Get a single bank account
export const getAccount = async ({ bankId }: { bankId: string }) => {
  const banks = getLocalData("banks");
  const bank = banks.find((b: Bank) => b.id === bankId);

  if (!bank) return null;

  // Get transactions related to this bank
  const transactions = getLocalData("transactions").filter(
    (t: Transaction) =>
      t.senderBankId === bankId || t.receiverBankId === bankId
  );

  // Sort transactions by date (newest first)
  const sortedTransactions = transactions.sort(
    (a: Transaction, b: Transaction) =>
      new Date(b.date).getTime() - new Date(a.date).getTime()
  );

  // ✅ FIX: return consistent shape (like getAccounts does)
  return { data: bank, transactions: sortedTransactions };
};
