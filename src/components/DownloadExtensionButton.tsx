"use client";

import { Download } from "lucide-react";
import { cn } from "@/lib/utils";

const CHROME_WEB_STORE_URL =
  "https://chromewebstore.google.com/detail/fc27-fut-sniping-bot-elit/mpagdplacbjpamnegeadoababpdijabk";

export function DownloadExtensionButton({
  className,
}: {
  className?: string;
}) {
  return (
    <div className="relative w-full sm:w-auto">
      <a
        href={CHROME_WEB_STORE_URL}
        target="_blank"
        rel="noopener noreferrer"
        className={cn(
          "px-6 py-3 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 text-primary font-black text-xs uppercase tracking-widest hover:bg-primary/20 hover:border-primary/50 transition-colors",
          className,
        )}
      >
        <Download className="size-4" />
        <span>Download Extension</span>
      </a>
    </div>
  );
}
