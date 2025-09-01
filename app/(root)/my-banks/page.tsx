"use client";

import BankCard from '@/components/BankCard';
import HeaderBox from '@/components/HeaderBox'
import { getAccounts } from '@/lib/actions/bank.actions';
import { getLoggedInUser } from '@/lib/actions/user.actions';
import React, { useEffect, useState } from 'react';

const MyBanks = () => {
  const [loggedIn, setLoggedIn] = useState<any>(null);
  const [accounts, setAccounts] = useState<any>(null);

  useEffect(() => {
    const fetchData = async () => {
      const user = await getLoggedInUser();
      setLoggedIn(user);

      const accs = await getAccounts({ userId: user?.id || "guest" }); 
      setAccounts(accs);
    };

    fetchData();
  }, []);

  if (!loggedIn || !accounts) return <div>Loading...</div>;

  return (
    <section className='flex'>
      <div className="my-banks">
        <HeaderBox 
          title="My Bank Accounts"
          subtext="Effortlessly manage your banking activities."
        />

        <div className="space-y-4">
          <h2 className="header-2">
            Your cards
          </h2>
          <div className="flex flex-wrap gap-6">
            {accounts?.data?.map((a: Account) => (
              <BankCard 
                key={a.id}
                account={a}
                userName={loggedIn?.firstName || "Guest"}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default MyBanks;
