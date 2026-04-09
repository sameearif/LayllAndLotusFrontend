"use client";

import { SearchModalRoot } from "./search-modal";

export function SearchProvider({ children }: { children: React.ReactNode }) {
  return (
    <>
      {children}
      <SearchModalRoot />
    </>
  );
}
