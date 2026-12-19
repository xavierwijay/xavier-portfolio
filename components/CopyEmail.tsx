"use client";

import { Check, Copy } from "lucide-react";
import { useEffect, useState } from "react";

export function CopyEmail({ email }: { email: string }) {
  const [status, setStatus] = useState("");

  useEffect(() => {
    if (!status) return;
    const timer = setTimeout(() => setStatus(""), 2400);
    return () => clearTimeout(timer);
  }, [status]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setStatus("Copied");
    } catch {
      setStatus("Select the address to copy");
    }
  }

  return (
    <div className="email-row">
      <a href={"mailto:" + email}>{email}</a>
      <button type="button" aria-label="Copy email address" onClick={copy}>
        {status === "Copied" ? <Check size={18} /> : <Copy size={18} />}
      </button>
      <span role="status">{status}</span>
    </div>
  );
}
