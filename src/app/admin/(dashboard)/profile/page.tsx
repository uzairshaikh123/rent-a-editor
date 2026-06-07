import { ProfileSettings } from "@/features/profile/components/profile-settings";

export const metadata = { title: "Profile | RentaEditor Admin" };

export default function AdminProfilePage() {
  return <ProfileSettings role="admin" />;
}
