import LeftSection from "@/components/auth/login/LeftSection";
import RightSection from "@/components/auth/login/RightSection";


export default function LoginPage() {
  return (
    <main className="grid min-h-screen lg:grid-cols-2">

      <LeftSection />

      <RightSection />
    </main>
  );
}