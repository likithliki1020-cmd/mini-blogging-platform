import type { Metadata } from "next";

import { PageHeader }    from "@/components/shared/page-header";
import { ProfileForm }   from "@/components/auth/profile-form";

export const metadata: Metadata = { title: "Settings" };

export default function SettingsPage() {
  return (
    <div>
      <PageHeader
        label="Account"
        title="Settings"
        subtitle="Update your profile and preferences."
      />
      <div className="mt-8 max-w-lg">
        <ProfileForm />
      </div>
    </div>
  );
}