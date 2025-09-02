"use client";

import React, { useEffect, useState } from "react";
import HeaderBox from "@/components/HeaderBox";
import TotalBalanceBox from "@/components/TotalBalanceBox";
import RightSidebar from "@/components/RightSidebar";
import RecentTransactions from "@/components/RecentTransactions";

const Home = () => {
  const [user, setUser] = useState<any>(null);
  const [accounts, setAccounts] = useState<any[]>([]);
  const [transactions, setTransactions] = useState<any[]>([]);

  useEffect(() => {
    //  Load user
    const storedUser = localStorage.getItem("user");
    if (storedUser) setUser(JSON.parse(storedUser));
    else setUser({ firstName: "Guest", email: "guest@example.com" });

    // Load accounts
    const storedAccounts = localStorage.getItem("accounts");
    if (storedAccounts) setAccounts(JSON.parse(storedAccounts));
    else {
      // fallback demo data
      const demoAccounts = [
        { id: "acc_1", name: "Checking", currentBalance: 1200.5 },
        { id: "acc_2", name: "Savings", currentBalance: 500.25 },
      ];
      setAccounts(demoAccounts);
      localStorage.setItem("accounts", JSON.stringify(demoAccounts));
    }

    //  Load transactions
    const storedTransactions = localStorage.getItem("transactions");
    if (storedTransactions) setTransactions(JSON.parse(storedTransactions));
    else {
      const demoTransactions = [
        { id: "txn_1", accountId: "acc_1", amount: -25.5, description: "Groceries", date: "2025-09-01" },
        { id: "txn_2", accountId: "acc_1", amount: 1000, description: "Salary", date: "2025-08-30" },
        { id: "txn_3", accountId: "acc_2", amount: -120, description: "Amazon", date: "2025-08-29" },
      ];
      setTransactions(demoTransactions);
      localStorage.setItem("transactions", JSON.stringify(demoTransactions));
    }
  }, []);

  return (
    <section className="home">
      <div className="home-content">
        <header className="home-header">
          <HeaderBox
            type="greeting"
            title="Welcome"
            user={user?.firstName || "Guest"}
            subtext="Access and manage your account and transactions efficiently."
          />

          <TotalBalanceBox
            accounts={accounts}
            totalBanks={accounts.length}
            totalCurrentBalance={accounts.reduce(
              (sum, acc) => sum + (acc.currentBalance || 0),
              0
            )}
          />
        </header>

        <RecentTransactions
          accounts={accounts}
          transactions={transactions}
          page={1} appwriteItemId={""}        />
      </div>

      <RightSidebar user={user} transactions={transactions} banks={accounts.slice(0, 2)} />
    </section>
  );
};

export default Home;
