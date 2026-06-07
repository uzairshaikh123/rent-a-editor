"use client";

import { initializeEditorData } from "@/lib/storage/init";
import { useEffect } from "react";

export function EditorDataInit() {
  useEffect(() => {
    initializeEditorData();
  }, []);
  return null;
}
