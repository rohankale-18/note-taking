import HeroSection from "@/components/hero-section";
import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";

export default async function Home() {
    const { isAuthenticated } = await auth()

    if (isAuthenticated) {
        return redirect('/note')
    }

    return (
        <HeroSection />
    );
}
