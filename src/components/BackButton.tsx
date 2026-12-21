"use client";

import { ArrowLeft } from "lucide-react";
import { usePathname, useRouter } from "next/navigation";

export default function BackButton() {
  const pathname = usePathname();
  const router = useRouter();

  function goBack() {
    if (window.history.length > 1) {
      router.back();
    } else if (pathname !== "/") {
      router.replace("/");
    }
  }

  return (
    <button
      type="button"
      onClick={goBack}
      aria-label="Go back to the previous page"
      title="Go back"
      className="fixed bottom-20 left-5 z-40 grid h-12 w-12 place-items-center rounded-full border border-[#734E39]/25 bg-[#F6F3EE]/95 text-[#734E39] shadow-[0_8px_24px_rgba(38,38,38,0.18)] backdrop-blur transition-[background-color,color,transform] hover:-translate-y-0.5 hover:bg-[#734E39] hover:text-[#F6F3EE] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#734E39] sm:bottom-20 sm:left-6"
    >
      <ArrowLeft aria-hidden="true" className="h-5 w-5" />
    </button>
  );
}
