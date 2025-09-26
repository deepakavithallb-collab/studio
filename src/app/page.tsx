"use client";

import { Header } from "@/components/header";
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
                <SidebarMenuButton tooltip="Climate Changes">
                  <CloudSun />
                  <span>Climate Changes</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton tooltip="Fertilizers">
                  <Droplets />
                  <span>Fertilizers</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton tooltip="Stocks">
                  <Warehouse />
                  <span>Stocks</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton tooltip="Equipments">
                  <Tractor />
                  <span>Equipments</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton tooltip="Awareness Programs">
                  <Megaphone />
                  <span>Awareness Programs</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton tooltip="Subsidy">
                  <Landmark />
                  <span>Subsidy</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton tooltip="Utility Scanner">
                  <QrCode />
                  <span>Utility Scanner</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton tooltip="Demand & Supply">
                  <LineChart />
                  <span>Demand & Supply</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton tooltip="Price">
                  <Coins />
                  <span>Price</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton tooltip="Discounts">
                  <Percent />
                  <span>Discounts</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarContent>
          <SidebarFooter>
            <p className="px-4 text-xs text-muted-foreground">Powered by GenAI</p>
          </SidebarFooter>
        </Sidebar>

        <SidebarInset>
          <main className="flex-grow container mx-auto px-4 py-8">
            <div className="flex items-center gap-4 mb-8">
              <SidebarTrigger />
              <Header />
            </div>
            <div className="flex h-full min-h-[calc(100vh-200px)] items-center justify-center rounded-lg border-2 border-dashed border-border bg-card/20">
              <div className="text-center p-8">
                <h3 className="text-lg font-semibold text-foreground">
                  Welcome Farmer!
                </h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  Select a feature from the sidebar to get started.
                </p>
              </div>
            </div>
          </main>
        </SidebarInset>
      </div>
    </SidebarProvider>
  );
}
