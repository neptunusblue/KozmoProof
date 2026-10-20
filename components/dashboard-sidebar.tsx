'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarGroupContent,
  SidebarFooter,
} from '@/components/ui/sidebar'
import { Badge } from '@/components/ui/badge'
import {
  LayoutDashboard,
  Package,
  PlusCircle,
  Sparkles,
  QrCode,
  BarChart3,
  ExternalLink,
} from 'lucide-react'

const menuItems = [
  {
    title: 'Genel Bakış',
    href: '/dashboard',
    icon: LayoutDashboard,
    badge: null,
  },
  {
    title: 'Ürünler',
    href: '/dashboard/products',
    icon: Package,
    badge: '3',
  },
  {
    title: 'Yeni Ürün Ekle',
    href: '/dashboard/add-product',
    icon: PlusCircle,
    badge: null,
  },
  {
    title: 'AI İçerikler',
    href: '/dashboard/ai-results',
    icon: Sparkles,
    badge: 'AI',
  },
  {
    title: 'Analitik',
    href: '/dashboard/analytics',
    icon: BarChart3,
    badge: null,
  },
]

const externalLinks = [
  {
    title: 'Ürün Pasaportu',
    href: '/passport/1',
    icon: QrCode,
  },
]

export function DashboardSidebar() {
  const pathname = usePathname()

  return (
    <Sidebar>
      <SidebarHeader className="border-b border-sidebar-border px-4 py-5">
        <Link href="/" className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary shadow-sm">
            <Sparkles className="h-4.5 w-4.5 text-primary-foreground" />
          </div>
          <div>
            <span className="text-lg font-bold tracking-tight">KozmoProof</span>
            <p className="text-[10px] text-muted-foreground -mt-0.5">AI Marketing Engine</p>
          </div>
        </Link>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel className="text-xs font-medium text-muted-foreground/70">Menu</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {menuItems.map((item) => (
                <SidebarMenuItem key={item.href}>
                  <SidebarMenuButton
                    asChild
                    isActive={pathname === item.href || (item.href !== '/dashboard' && pathname.startsWith(item.href))}
                    className="group"
                  >
                    <Link href={item.href} className="flex items-center justify-between">
                      <span className="flex items-center gap-2">
                        <item.icon className="h-4 w-4" />
                        <span>{item.title}</span>
                      </span>
                      {item.badge && (
                        <Badge 
                          variant={item.badge === 'AI' ? 'default' : 'secondary'} 
                          className={`text-[10px] h-5 px-1.5 ${item.badge === 'AI' ? 'bg-primary/80' : ''}`}
                        >
                          {item.badge}
                        </Badge>
                      )}
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <SidebarGroup>
          <SidebarGroupLabel className="text-xs font-medium text-muted-foreground/70">Public Links</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {externalLinks.map((item) => (
                <SidebarMenuItem key={item.href}>
                  <SidebarMenuButton
                    asChild
                    isActive={pathname.startsWith(item.href)}
                  >
                    <Link href={item.href} className="flex items-center justify-between">
                      <span className="flex items-center gap-2">
                        <item.icon className="h-4 w-4" />
                        <span>{item.title}</span>
                      </span>
                      <ExternalLink className="h-3 w-3 text-muted-foreground" />
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter className="border-t border-sidebar-border p-4">
        <div className="rounded-lg bg-primary/5 p-3 border border-primary/10">
          <div className="flex items-center gap-2 mb-1">
            <Sparkles className="h-3.5 w-3.5 text-primary" />
            <span className="text-xs font-medium">Demo Modu</span>
          </div>
          <p className="text-[10px] text-muted-foreground leading-relaxed">
            Bu bir yarışma prototipidir. Tüm veriler demo amaçlıdır.
          </p>
        </div>
      </SidebarFooter>
    </Sidebar>
  )
}
