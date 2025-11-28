"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Button } from "../ui/button";
import {
  LayoutDashboard,
  Users,
  Settings,
  Package,
  Tags,
  LogOut,
} from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
  useSidebar,
} from "@/components/ui/sidebar";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";

const SidebarData = [
  { name: "Dashboard", href: "/admin/dashboard", icon: LayoutDashboard },
  { name: "Users", href: "/admin/dashboard/users", icon: Users },
  { name: "Settings", href: "/admin/dashboard/settings", icon: Settings },
  {
    name: "Products",
    href: "/admin/dashboard/products",
    icon: Package,
    children: [
      { name: "Add Product", href: "/admin/dashboard/products/add" },
      { name: "Edit Product", href: "/admin/dashboard/products/edit" },
    ],
  },
  {
    name: "Categories",
    href: "/admin/dashboard/categories",
    icon: Tags,
    children: [
      { name: "Add Category", href: "/admin/dashboard/categories/add" },
      { name: "Edit Category", href: "/admin/dashboard/categories/edit" },
    ],
  },
];

const AppSidebar = () => {
  const { setOpenMobile } = useSidebar();

  return (
    <Sidebar>
      <SidebarHeader>
        <div className="flex items-center gap-2 px-2 py-2">
          <Image src="/logo.png" width={38} height={38} alt="logo" />
          <h1 className="text-xl font-bold">Fyndora</h1>
        </div>
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu>
              {SidebarData.map((item) => {
                const Icon = item.icon;
                
                if (item.children) {
                  return (
                    <Collapsible key={item.name} asChild className="group/collapsible">
                      <SidebarMenuItem>
                        <CollapsibleTrigger asChild>
                          <SidebarMenuButton tooltip={item.name}>
                            <Icon className="h-4 w-4" />
                            <span>{item.name}</span>
                          </SidebarMenuButton>
                        </CollapsibleTrigger>
                        <CollapsibleContent>
                          <SidebarMenuSub>
                            {item.children.map((child) => (
                              <SidebarMenuSubItem key={child.name}>
                                <SidebarMenuSubButton asChild>
                                  <Link 
                                    href={child.href}
                                    onClick={() => setOpenMobile(false)}
                                  >
                                    <span>{child.name}</span>
                                  </Link>
                                </SidebarMenuSubButton>
                              </SidebarMenuSubItem>
                            ))}
                          </SidebarMenuSub>
                        </CollapsibleContent>
                      </SidebarMenuItem>
                    </Collapsible>
                  );
                }

                return (
                  <SidebarMenuItem key={item.name}>
                    <SidebarMenuButton asChild tooltip={item.name}>
                      <Link 
                        href={item.href}
                        onClick={() => setOpenMobile(false)}
                      >
                        <Icon className="h-4 w-4" />
                        <span>{item.name}</span>
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                );
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter>
        <SidebarMenu>
          <SidebarMenuItem>
            <div className="flex items-center justify-between px-2 py-2">
              <Image
                src="/boy.jpeg"
                width={40}
                height={40}
                alt="User Avatar"
                className="rounded-full border"
              />
              <Button variant="outline" size="sm" className="flex items-center gap-2">
                <LogOut size={16} /> Logout
              </Button>
            </div>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  );
};

export default AppSidebar;