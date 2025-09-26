"use client";

import { useState } from "react";
import { Header } from "@/components/header";
import { LogoGeneratorForm } from "@/components/logo-generator-form";
import { LogoGallery } from "@/components/logo-gallery";

export default function Home() {
  const [logos, setLogos] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const handleLogoGenerated = (logoDataUri: string) => {
    setLogos((prevLogos) => [logoDataUri, ...prevLogos]);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <main className="flex-grow container mx-auto px-4 py-8">
        <Header />
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 mt-10">
          <div className="lg:col-span-1">
            <LogoGeneratorForm
              onLogoGenerated={handleLogoGenerated}
              setIsLoading={setIsLoading}
            />
          </div>
          <div className="lg:col-span-2">
            <LogoGallery logos={logos} isLoading={isLoading} />
          </div>
        </div>
      </main>
       <footer className="text-center py-6 text-sm text-muted-foreground">
        <p>Powered by Generative AI</p>
      </footer>
    </div>
  );
}
