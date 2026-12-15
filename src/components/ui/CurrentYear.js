"use client";

// Rendered on the client so a statically built page still shows the current year.
export default function CurrentYear() {
  return <span suppressHydrationWarning>{new Date().getFullYear()}</span>;
}
