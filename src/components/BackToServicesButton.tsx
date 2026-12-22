"use client";

import { ArrowLeft } from "lucide-react";
import { useRouter } from "next/navigation";
import {
  HOME_SERVICES_RETURN_HASH,
  queueHomeServicesScrollRestore,
} from "@/lib/home-services-navigation";

export default function BackToServicesButton() {
  const router = useRouter();

  function goBack() {
    if (window.location.hash === HOME_SERVICES_RETURN_HASH) {
      router.replace(
        queueHomeServicesScrollRestore() ? "/" : "/#services"
      );
      return;
    }

    if (window.history.length > 1) {
      router.back();
    } else {
      router.replace("/#services");
    }
  }

  return (
    <button
      type="button"
      onClick={goBack}
      className="mb-10 inline-flex items-center gap-2 text-xs font-semibold tracking-[0.16em] uppercase text-[#734E39] hover:text-[#262626]"
    >
      <ArrowLeft className="h-4 w-4" />
      <span>Back to Services</span>
    </button>
  );
}
