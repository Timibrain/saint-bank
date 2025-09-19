import { Button } from "@/components/ui/button";
import { Header } from "@/components/Header";
import Link from "next/link";
import { CreditCard, ShieldCheck, Zap } from "lucide-react";

// Sub-component for a feature highlight
const Feature = ({ icon, title, description }: { icon: React.ReactNode, title: string, description: string }) => (
  <div className="bg-white p-6 rounded-lg shadow-md border">
    <div className="text-blue-600 mb-4">{icon}</div>
    <h3 className="font-bold text-lg mb-2 text-gray-800">{title}</h3>
    <p className="text-gray-600">{description}</p>
  </div>
);

export default function HomePage() {
  return (
    <div className="bg-gray-50">
     <Header/>
      <main>
        {/* --- Hero Section --- */}
        <section className="text-center py-24 sm:py-32 bg-white">
          <div className="max-w-4xl mx-auto px-4">
            <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-gray-900">
              Modern Banking for Everyone
            </h1>
            <p className="mt-6 max-w-2xl mx-auto text-lg text-gray-500">
              Manage your finances with ease. Secure, simple, and always available, right from your pocket.
            </p>
            <div className="mt-8">
              <Button asChild size="lg">
                <Link href="/dashboard">Get Started</Link>
              </Button>
            </div>
          </div>
        </section>

        {/* --- Features Section --- */}
        <section className="py-24">
          <div className="max-w-7xl mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold text-gray-800">Why Saint Bank?</h2>
              <p className="text-md text-gray-500 mt-2">A better way to bank.</p>
            </div>
            <div className="grid md:grid-cols-3 gap-8">
              <Feature
                icon={<Zap size={32} />}
                title="Instant Transfers"
                description="Send and receive money to anyone, anytime, in just a few seconds."
              />
              <Feature
                icon={<ShieldCheck size={32} />}
                title="Secure by Design"
                description="Your security is our top priority. We use the latest encryption and security standards to protect your data."
              />
              <Feature
                icon={<CreditCard size={32} />}
                title="Smart Accounts"
                description="Get a dedicated virtual account to easily fund your wallet and manage your spending."
              />
            </div>
          </div>
        </section>

        {/* --- Social Proof Section --- */}
        <section className="py-24 bg-blue-600 text-white">
          <div className="max-w-4xl mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold">Trusted by Thousands of Users</h2>
            <p className="mt-4 text-lg opacity-90">
              "Saint Bank has revolutionized how I manage my money. It's simple, fast, and I feel secure. I can't imagine going back to a traditional bank."
            </p>
            <p className="mt-6 font-semibold">- A Happy Customer</p>
          </div>
        </section>
      </main>
    </div>
  );
}