"use client";

import React, { useEffect } from "react";
import { useRouter } from "next/navigation";

import { useMe } from "../hooks/useMe";
import SidebarNavItem from "./dashboardComp/SidbarNavItem";
import HeaderItems from "./dashboardComp/HeardItems";

const PublicLayout = ({ children }: { children: React.ReactNode }) => {
  const router = useRouter();
  const { data, isLoading } = useMe();

  const isAuthenticated = data?.success;

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      router.replace("/signin"); // better than push for auth redirect
    }
  }, [isLoading, isAuthenticated, router]);

  if (isLoading) {
    return <p>Loading... public layout</p>;
  }

  if (!isAuthenticated) {
    return null; // IMPORTANT: don't render anything while redirecting
  }

  return (
    <div className="flex h-screen">
      <SidebarNavItem />

      <div className="flex flex-1 flex-col">
        <HeaderItems />

        <main className="overflow-y-auto p-4">{children}</main>
      </div>
    </div>
  );
};

export default PublicLayout;