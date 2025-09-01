"use client"

import { logoutAccount } from '@/lib/actions/user.actions'
import Image from 'next/image'
import { useRouter } from 'next/navigation'
import React, { useEffect, useState } from 'react'

const Footer = ({ user: initialUser, type = 'desktop' }: FooterProps) => {
  const router = useRouter();
  const [user, setUser] = useState(initialUser || null);

  // Always sync with localStorage on mount
  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    } else if (initialUser) {
      setUser(initialUser);
    }
  }, [initialUser]);

  const handleLogOut = async () => {
    // clear localStorage session
    localStorage.removeItem("user");

    try {
      await logoutAccount();
    } catch (e) {
      console.warn("Logout fallback:", e);
    }

    router.push('/sign-in');
  };

  return (
    <footer className="footer">
      <div className={type === 'mobile' ? 'footer_name-mobile' : 'footer_name'}>
        <p className="text-xl font-bold text-gray-700">
          {user?.firstName ? user.firstName[0] : "?"}
        </p>
      </div>

      <div className={type === 'mobile' ? 'footer_email-mobile' : 'footer_email'}>
        <h1 className="text-14 truncate text-gray-700 font-semibold">
          {user?.firstName || "Guest"}
        </h1>
        <p className="text-14 truncate font-normal text-gray-600">
          {user?.email || "No email"}
        </p>
      </div>

      <div className="footer_image" onClick={handleLogOut}>
        <Image src="/icons/logout.svg" fill alt="logout" />
      </div>
    </footer>
  );
};

export default Footer;
