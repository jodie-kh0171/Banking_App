"use client";

import HeaderBox from '@/components/HeaderBox'
import RecentTransactions from '@/components/RecentTransactions';
import RightSidebar from '@/components/RightSidebar';
import TotalBalanceBox from '@/components/TotalBalanceBox';
import { getAccount, getAccounts } from '@/lib/actions/bank.actions';
import { getLoggedInUser } from '@/lib/actions/user.actions';
import { useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';  

const Home = () => {
  const searchParams = useSearchParams();
  const id = searchParams?.get("id");
  const page = searchParams?.get("page");

  const [accounts, setAccounts] = useState<any>(null);
  const [account, setAccount] = useState<any>(null);
  const [loggedIn, setLoggedIn] = useState<any>(null);

  const currentPage = Number(page) || 1;

  useEffect(() => {
    const fetchData = async () => {
      const user = await getLoggedInUser();
      setLoggedIn(user);

      const accs = await getAccounts({ userId: user?.id || "guest" });
      setAccounts(accs);

      if (accs?.data?.length) {
        const bankId = id || accs.data[0]?.id;
        const acc = await getAccount({ bankId });
        setAccount(acc);
      }
    };

    fetchData();
  }, [id, page]);

  if (!accounts || !account) return <div>Loading...</div>;

  const accountsData = accounts.data;
  const bankId = id || accountsData[0]?.id;

  return (
    <section className="home">
      <div className="home-content">
        <header className="home-header">
          <HeaderBox 
            type="greeting"
            title="Welcome"
            user={loggedIn?.firstName || 'Guest'}
            subtext="Access and manage your account and transactions efficiently."
          />

          <TotalBalanceBox 
            accounts={accountsData}
            totalBanks={accounts.totalBanks}
            totalCurrentBalance={accounts.totalCurrentBalance}
          />
        </header>

        <RecentTransactions 
          accounts={accountsData}
          transactions={account?.transactions || []}
          bankId={bankId}
          page={currentPage}
        />
      </div>

      <RightSidebar 
        user={loggedIn}
        transactions={account?.transactions || []}
        banks={accountsData?.slice(0, 2)}
      />
    </section>
  )
}

export default Home;
