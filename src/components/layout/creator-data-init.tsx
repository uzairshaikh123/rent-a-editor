"use client";

import { initializeCreatorData } from "@/lib/storage/init";
import { useEffect } from "react";

export function CreatorDataInit() {
  useEffect(() => {
    initializeCreatorData();
  }, []);
  return null;
}
