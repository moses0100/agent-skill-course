import Link from "next/link";
import AppLoading from "../components/app-loading";
import { Suspense } from "react";
import { Button } from "@/components/ui/button";

async function ApiVersion() {
  const response = await fetch('https://api.codingthailand.com/api/version');
  const apiInfo = await response.json();

  return (
    <p className="mt-2 font-medium text-3xl tracking-[-0.015em]">
      {apiInfo.data.version}
    </p>
  );
}

// http://localhost:3000/about
export default function AboutPage() {
  return (
    // 4rem = ความสูงของ Navbar (h-16) หักออกเพื่อให้เนื้อหาอยู่กึ่งกลางจอพอดี
    <main className="flex min-h-[calc(100dvh-4rem)] items-center justify-center px-6 py-20">
      <div className="w-full max-w-md text-center">
        <h1 className="font-medium text-4xl tracking-[-0.045em] sm:text-[2.75rem]/[1.2]">
          About Us
        </h1>
        <p className="mt-3 text-pretty text-lg text-muted-foreground tracking-[-0.01em]">
          ระบบ E-Commerce COSCI
        </p>

        <div className="mt-10 rounded-xl border bg-card p-6">
          <h2 className="text-muted-foreground">API Version</h2>
          <Suspense fallback={<AppLoading />}>
            <ApiVersion />
          </Suspense>
        </div>

        <Button asChild className="mt-10 rounded-full shadow-none" size="lg" variant="outline">
          <Link href="/">Home Page</Link>
        </Button>
      </div>
    </main>
  );
}
