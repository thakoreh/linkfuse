import { Metadata } from "next";
import ClientProfile from "./ClientProfile";

export function generateStaticParams() {
  return [{ slug: ["example"] }, { slug: ["demo"] }];
}

export const metadata: Metadata = {
  title: "LinkFuse Profile",
};

export default function UserProfilePage({ params }: { params: { slug: string[] } }) {
  return <ClientProfile />;
}
