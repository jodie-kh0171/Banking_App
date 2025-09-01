"use client";

import React, { useState } from "react";
import { Button } from "./ui/button";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { createBankAccount } from "@/lib/actions/user.actions";

// Same props as before so nothing else breaks
interface PlaidLinkProps {
  user: any;
  variant?: "primary" | "ghost" | "default";
}

const PlaidLink = ({ user, variant = "default" }: PlaidLinkProps) => {
  const router = useRouter();
  const [success, setSuccess] = useState(false);

  // 🔄 Fake Plaid Connect
  const handleConnect = async () => {
    // Instead of calling Plaid, we just store a fake bank account in localStorage
    await createBankAccount({
      userId: user.id,
      bankId: "fake-bank-" + Date.now(),
      accountId: "acc_" + Date.now(),
      accessToken: "fake_access_" + Date.now(),
      fundingSourceUrl: "https://example.com/funding",
      shareableId: "share_" + Date.now(),
    });

    setSuccess(true);

    // Redirect to dashboard after short delay
    setTimeout(() => router.push("/"), 1500);
  };

  if (success) {
    return (
      <p className="text-green-600 font-semibold">
        ✅ Bank linked successfully!
      </p>
    );
  }

  return (
    <>
      {variant === "primary" ? (
        <Button onClick={handleConnect} className="plaidlink-primary">
          Connect bank
        </Button>
      ) : variant === "ghost" ? (
        <Button onClick={handleConnect} variant="ghost" className="plaidlink-ghost">
          <Image
            src="/icons/connect-bank.svg"
            alt="connect bank"
            width={24}
            height={24}
          />
          <p className="hidden text-[16px] font-semibold text-black-2 xl:block">
            Connect bank
          </p>
        </Button>
      ) : (
        <Button onClick={handleConnect} className="plaidlink-default">
          <Image
            src="/icons/connect-bank.svg"
            alt="connect bank"
            width={24}
            height={24}
          />
          <p className="text-[16px] font-semibold text-black-2">Connect bank</p>
        </Button>
      )}
    </>
  );
};

export default PlaidLink;
