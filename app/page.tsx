import { brands } from "@/app/data/brands";
import Hero from "@/components/Hero";
import BrandCard from "@/components/BrandCard";
import AboutSection from "@/components/AboutSection";
import FAQ from "@/components/FAQ";
import MobileModal from "@/components/MobileModal";
import { Suspense } from "react";

interface PageProps {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}

export default async function Home({ searchParams }: PageProps) {
  const params = await searchParams;
  const gclid = typeof params.gclid === 'string' ? params.gclid : undefined;

  // Mobile true brands should NEVER be shown on main page
  const displayBrands = brands.filter(b => !b.isMobile);

  return (
    <>
      <Hero />

      <section id="selection" className="scroll-mt-24 mt-6">
        <div className="mx-auto max-w-5xl px-4 pb-2 sm:px-6">
          <h2 className="sr-only">Classement des plateformes de jeux en ligne</h2>
          <ol className="flex flex-col gap-3">
            {displayBrands.map((brand, index) => (
              <li key={brand.id} className="list-none">
                <BrandCard
                  brand={brand}
                  gclidValue={gclid}
                  rank={index + 1}
                  priority={index < 2}
                />
              </li>
            ))}
          </ol>
        </div>
      </section>

      <AboutSection />

      <FAQ />

      <Suspense fallback={null}>
        <MobileModal gclid={gclid} />
      </Suspense>
    </>
  );
}
