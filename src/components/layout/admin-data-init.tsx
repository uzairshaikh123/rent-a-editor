"use client";

import { initializeAdminData } from "@/lib/storage/admin";
import { useEffect } from "react";

export function AdminDataInit() {
  useEffect(() => {
    initializeAdminData();
  }, []);
  return null;
}
