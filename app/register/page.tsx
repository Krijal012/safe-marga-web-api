import LeftSection from "@/components/auth/register/LeftSection";
import RightSection from "@/components/auth/register/RightSection";

export default function LoginPage() {
  return (
    <main className="grid min-h-screen lg:grid-cols-2">

      <LeftSection />

      <RightSection />

    </main>
  );
}