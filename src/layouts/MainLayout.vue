<script setup lang="ts">
import { computed, ref, onMounted, onUnmounted } from 'vue'
import { RouterView, useRoute } from 'vue-router'
import Navbar from '@/components/Navbar.vue'
import Footer from '@/components/Footer.vue'
import {
  LayoutDashboard,
  Users,
  Building2,
  TrendingUp,
  CheckSquare,
  BarChart3,
  Settings,
  BookOpen,
  ChevronLeft,
  ChevronRight,
  CreditCard
} from 'lucide-vue-next'
import { crmSettings } from '@/composables/useCrmStore'

const route = useRoute()
const sidebarOpen = ref(true)
const isMobile = ref(false)
const profileName = computed(() => crmSettings.value.name || 'John Doe')
const profileInitials = computed(() => profileName.value.split(/\s+/).filter(Boolean).map((part) => part[0]).slice(0, 2).join('').toUpperCase())
let systemThemeQuery: MediaQueryList | undefined

const navigation = [
  { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
  { name: 'Contacts', path: '/contacts', icon: Users },
  { name: 'Companies', path: '/companies', icon: Building2 },
  { name: 'Deals', path: '/deals', icon: TrendingUp },
  { name: 'Tasks', path: '/tasks', icon: CheckSquare },
  { name: 'Reports', path: '/reports', icon: BarChart3 },
  { name: 'Billing', path: '/billing', icon: CreditCard },
  { name: 'Settings', path: '/settings', icon: Settings },
  { name: 'Docs', path: '/docs', icon: BookOpen }
]

const isActive = (path: string) => route.path === path

const checkMobile = () => {
  isMobile.value = window.innerWidth < 1024
  if (isMobile.value) {
    sidebarOpen.value = false
  } else {
    sidebarOpen.value = true
  }
}

const toggleSidebar = () => {
  sidebarOpen.value = !sidebarOpen.value
}

const closeSidebarOnMobile = () => {
  if (isMobile.value) {
    sidebarOpen.value = false
  }
}

const applySavedAppearance = () => {
  const isDark = crmSettings.value.theme === 'Dark'
    || (crmSettings.value.theme === 'System' && Boolean(systemThemeQuery?.matches))
  document.documentElement.classList.toggle('dark', isDark)
  document.documentElement.lang = crmSettings.value.language === 'Indonesian' ? 'id' : 'en'
}

const handleSystemThemeChange = () => {
  if (crmSettings.value.theme === 'System') applySavedAppearance()
}

onMounted(() => {
  checkMobile()
  systemThemeQuery = window.matchMedia('(prefers-color-scheme: dark)')
  systemThemeQuery.addEventListener('change', handleSystemThemeChange)
  applySavedAppearance()
  window.addEventListener('resize', checkMobile)
})

onUnmounted(() => {
  window.removeEventListener('resize', checkMobile)
  systemThemeQuery?.removeEventListener('change', handleSystemThemeChange)
})
</script>

<template>
  <div class="flex h-screen bg-background">
    <div
      v-if="sidebarOpen && isMobile"
      @click="closeSidebarOnMobile"
      class="fixed inset-0 z-30 bg-slate-950/40 backdrop-blur-[2px] lg:hidden"
    ></div>

    <aside :class="[
      'bg-white border-r border-slate-200/80 transition-all duration-300 flex flex-col fixed lg:relative h-full z-40 overflow-hidden shrink-0',
      isMobile ? (sidebarOpen ? 'w-64' : 'w-0') : (sidebarOpen ? 'w-64' : 'w-16'),
      isMobile && !sidebarOpen ? '-translate-x-full' : 'translate-x-0'
    ]">
      <div class="h-[76px] px-4 border-b border-slate-100 flex items-center gap-3">
        <div class="w-10 h-10 shrink-0 rounded-xl bg-emerald-600 text-white flex items-center justify-center shadow-sm shadow-emerald-900/15">
          <LayoutDashboard :size="20" />
        </div>
        <div v-if="sidebarOpen" class="min-w-0 flex-1">
          <p class="text-sm font-bold tracking-tight text-slate-900">Nexus CRM</p>
          <p class="text-[11px] text-slate-500">Workspace</p>
        </div>
        <button
          @click="toggleSidebar"
          class="p-1.5 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded-md hidden lg:block"
          :class="{ 'mx-auto': !sidebarOpen }"
          :aria-label="sidebarOpen ? 'Collapse sidebar' : 'Expand sidebar'"
        >
          <ChevronRight v-if="!sidebarOpen" :size="17" />
          <ChevronLeft v-else :size="17" />
        </button>
      </div>

      <nav class="flex-1 p-3 pt-5 overflow-y-auto">
        <p v-if="sidebarOpen" class="px-3 mb-2 text-[10px] font-semibold tracking-[0.14em] uppercase text-slate-400">
          Workspace
        </p>
        <div class="space-y-1">
          <router-link
            v-for="item in navigation"
            :key="item.path"
            :to="item.path"
            @click="closeSidebarOnMobile"
            :title="!sidebarOpen ? item.name : undefined"
            :aria-current="isActive(item.path) ? 'page' : undefined"
            :class="[
              'flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all text-[13px] font-medium',
              !sidebarOpen && 'justify-center px-0',
              isActive(item.path)
                ? 'bg-emerald-50 text-emerald-700 shadow-sm shadow-emerald-950/[0.03]'
                : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900'
            ]"
          >
            <component :is="item.icon" :size="18" :stroke-width="isActive(item.path) ? 2.2 : 1.8" />
            <span v-if="sidebarOpen" class="truncate">{{ item.name }}</span>
          </router-link>
        </div>
      </nav>

      <div v-if="sidebarOpen" class="p-3 border-t border-slate-100">
        <div class="rounded-xl bg-slate-50 p-3">
          <div class="flex items-center gap-2.5">
            <div class="w-9 h-9 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center text-xs font-bold">
              {{ profileInitials }}
            </div>
            <div class="min-w-0">
              <p class="text-xs font-semibold text-slate-800 truncate">{{ profileName }}</p>
              <p class="text-[11px] text-slate-500 truncate">{{ crmSettings.jobTitle || 'Administrator' }}</p>
            </div>
          </div>
        </div>
      </div>
    </aside>

    <div class="flex-1 flex flex-col overflow-hidden">
      <Navbar :on-toggle-sidebar="toggleSidebar" />

      <main class="flex-1 overflow-auto">
        <div class="p-4 sm:p-6 xl:p-8 max-w-[1600px] w-full mx-auto">
          <RouterView />
        </div>
      </main>

      <Footer />
    </div>
  </div>
</template>
