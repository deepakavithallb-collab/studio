
"use client";

import { useState } from "react";
import Link from "next/link";
import { Header } from "@/components/header";
import { LogoGeneratorForm } from "@/components/logo-generator-form";
import { LogoGallery } from "@/components/logo-gallery";
import {
  SidebarProvider,
  Sidebar,
  SidebarTrigger,
  SidebarContent,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
} from "@/components/ui/sidebar";
import {
  CloudSun,
  Tractor,
  Warehouse,
  Coins,
  Megaphone,
  QrCode,
  LineChart,
  Percent,
  Landmark,
  Droplets,
} from "lucide-react";

export default function Home() {
  const [logos, setLogos] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const handleLogoGenerated = (logoDataUri: string) => {
    setLogos((prevLogos) => [logoDataUri, ...prevLogos]);
  };

  return (
    <SidebarProvider>
      <div className="min-h-screen flex flex-col md:flex-row bg-background">
        <Sidebar>
          <SidebarContent>
            <SidebarHeader>
              <h2 className="text-xl font-bold px-2">Tamil Mann</h2>
            </SidebarHeader>
            <SidebarMenu>
              <SidebarMenuItem>
                <Link href="/climate">
                  <SidebarMenuButton tooltip="Climate Changes">
                    <CloudSun />
                    <span>Climate Changes</span>
                  </SidebarMenuButton>
                </Link>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <Link href="/fertilizers">
                  <SidebarMenuButton tooltip="Fertilizers">
                    <Droplets />
                    <span>Fertilizers</span>
                  </SidebarMenuButton>
                </Link>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <Link href="/stocks">
                  <SidebarMenuButton tooltip="Stocks">
                    <Warehouse />
                    <span>Stocks</span>
                  </SidebarMenuButton>
                </Link>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <Link href="/equipments">
                  <SidebarMenuButton tooltip="Equipments">
                    <Tractor />
                    <span>Equipments</span>
                  </SidebarMenuButton>
                </Link>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <Link href="/awareness-programs">
                  <SidebarMenuButton tooltip="Awareness Programs">
                    <Megaphone />
                    <span>Awareness Programs</span>
                  </SidebarMenuButton>
                </Link>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <Link href="/subsidy">
                  <SidebarMenuButton tooltip="Subsidy">
                    <Landmark />
                    <span>Subsidy</span>
                  </SidebarMenuButton>
                </Link>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <Link href="/utility-scanner">
                  <SidebarMenuButton tooltip="Utility Scanner">
                    <QrCode />
                    <span>Utility Scanner</span>
                  </SidebarMenuButton>
                </Link>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <Link href="/demand-supply">
                  <SidebarMenuButton tooltip="Demand & Supply">
                    <LineChart />
                    <span>Demand & Supply</span>
                  </SidebarMenuButton>
                </Link>
              </SidebarMenuItem>
              <SidebarMenuItem>
                 <Link href="/price">
                    <SidebarMenuButton tooltip="Price">
                      <Coins />
                      <span>Price</span>
                    </SidebarMenuButton>
                 </Link>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <Link href="/discounts">
                  <SidebarMenuButton tooltip="Discounts">
                    <Percent />
                    <span>Discounts</span>
                  </SidebarMenuButton>
                </Link>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarContent>
          <SidebarFooter>
            <p className="px-4 text-xs text-muted-foreground">
              Powered by GenAI
            </p>
          </SidebarFooter>
        </Sidebar>

        <SidebarInset>
          <main className="flex-grow container mx-auto px-4 py-8">
            <div className="flex items-center gap-4 mb-8">
              <SidebarTrigger />
              <Header />
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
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
        </SidebarInset>
      </div>
    </SidebarProvider>
  );
}
