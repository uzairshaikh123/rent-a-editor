export const DEMO_ACCOUNTS = [
  {
    id: "creator",
    label: "Demo Creator",
    email: "creator@rentaeditor.com",
    password: "RentaEditor",
    role: "creator" as const,
  },
  {
    id: "editor",
    label: "Demo Editor",
    email: "editor@rentaeditor.com",
    password: "RentaEditor",
    role: "editor" as const,
  },
] as const;
