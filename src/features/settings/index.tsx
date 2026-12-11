import { Outlet, useRouterState } from '@tanstack/react-router'
import { Monitor, Bell, Palette, Wrench, UserCog } from 'lucide-react'
import { ConfigDrawer } from '@/components/config-drawer'
import { Header } from '@/components/layout/header'
import { Main } from '@/components/layout/main'
import { PageBreadcrumb } from '@/components/layout/page-breadcrumb'
import { ProfileDropdown } from '@/components/profile-dropdown'
import { ThemeSwitch } from '@/components/theme-switch'
import { SidebarNav } from './components/sidebar-nav'

const sidebarNavItems = [
  {
    title: '个人资料',
    href: '/settings/profile',
    icon: <UserCog size={18} />,
  },
  {
    title: '账户',
    href: '/settings/account',
    icon: <Wrench size={18} />,
  },
  {
    title: '外观',
    href: '/settings/appearance',
    icon: <Palette size={18} />,
  },
  {
    title: '通知',
    href: '/settings/notifications',
    icon: <Bell size={18} />,
  },
  {
    title: '显示',
    href: '/settings/display',
    icon: <Monitor size={18} />,
  },
]

const settingsPageTitles: Record<string, string> = {
  '/settings/profile': '个人资料',
  '/settings/account': '账户',
  '/settings/appearance': '外观',
  '/settings/notifications': '通知',
  '/settings/display': '显示',
}

export function Settings() {
  const pathname = useRouterState({ select: (state) => state.location.pathname })
  const currentPageTitle = settingsPageTitles[pathname]

  return (
    <>
      {/* ===== Top Heading ===== */}
      <Header>
        <PageBreadcrumb
          items={[
            { title: '设置', href: '/settings/profile' },
            ...(currentPageTitle
              ? [{ title: currentPageTitle }]
              : []),
          ]}
        />
        <ThemeSwitch />
        <ConfigDrawer />
        <ProfileDropdown />
      </Header>

      <Main fixed>
        <div className='flex flex-1 flex-col space-y-2 overflow-hidden md:space-y-2 lg:flex-row lg:space-y-0 lg:space-x-12'>
          <aside className='top-0 lg:sticky lg:w-1/5'>
            <SidebarNav items={sidebarNavItems} />
          </aside>
          <div className='flex w-full overflow-y-hidden p-1'>
            <Outlet />
          </div>
        </div>
      </Main>
    </>
  )
}
