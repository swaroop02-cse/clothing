"use client";

import React from "react";
import { useRouter } from "next/navigation";
import AdminMediaUploader from "@/components/AdminMediaUploader";

export default function AdminMediaUploadClient() {
  const router = useRouter();
  return (
    <div className="bg-[#FFFDF9] border border-[#EAE1D7] p-6">
      <AdminMediaUploader
        onComplete={() => {
          router.refresh();
        }}
      />
    </div>
  );
}
