<script setup lang="ts">
import { computed, ref } from 'vue'
import { useRouter } from 'vue-router'
import { Search, Menu, CreditCard, LogOut, ChevronDown, Bell } from 'lucide-vue-next'
import { crmData, crmSettings } from '@/composables/useCrmStore'

defineProps<{
  onToggleSidebar: () => void
}>()

const router = useRouter()
const searchQuery = ref('')
const accountDropdownOpen = ref(false)
const notificationsOpen = ref(false)
const notificationsRead = ref(false)
const accountNotice = ref('')
const profileName = computed(() => crmSettings.value.name || 'John Doe')
const profileEmail = computed(() => crmSettings.value.email || 'john@example.com')
const profileInitials = computed(() => profileName.value.split(/\s+/).filter(Boolean).map((part) => part[0]).slice(0, 2).join('').toUpperCase())
const searchResults = computed(() => {
  const query = searchQuery.value.trim().toLowerCase()
  if (query.length < 2) return []
  return [
    ...crmData.value.contacts
      .filter((item) => `${item.name} ${item.company} ${item.email}`.toLowerCase().includes(query))
      .map((item) => ({ id: item.id, label: item.name, detail: `Contact · ${item.company}`, path: '/contacts' })),
    ...crmData.value.companies
      .filter((item) => `${item.name} ${item.industry}`.toLowerCase().includes(query))
      .map((item) => ({ id: item.id, label: item.name, detail: `Company · ${item.industry}`, path: '/companies' })),
    ...crmData.value.deals
      .filter((item) => `${item.title} ${item.company}`.toLowerCase().includes(query))
      .map((item) => ({ id: item.id, label: item.title, detail: `Deal · ${item.company}`, path: '/deals' })),
    ...crmData.value.tasks
      .filter((item) => `${item.title} ${item.description}`.toLowerCase().includes(query))
      .map((item) => ({ id: item.id, label: item.title, detail: `Task · ${item.status.replace('-', ' ')}`, path: '/tasks' }))
  ].slice(0, 7)
})

const handleSearch = (e: Event) => {
  e.preventDefault()
  const firstResult = searchResults.value[0]
  if (firstResult) {
    router.push(firstResult.path)
    searchQuery.value = ''
  }
}

const toggleAccountDropdown = () => {
  accountDropdownOpen.value = !accountDropdownOpen.value
}

const closeAccountDropdown = () => {
  accountDropdownOpen.value = false
}

const navigateToBilling = () => {
  router.push('/billing')
  closeAccountDropdown()
}

const handleLogout = () => {
  accountNotice.value = 'Logout is unavailable in this local demo because no authentication provider is connected.'
}

const openSearchResult = (path: string) => {
  router.push(path)
  searchQuery.value = ''
}

const toggleNotifications = () => {
  notificationsOpen.value = !notificationsOpen.value
  if (notificationsOpen.value) notificationsRead.value = true
}
</script>

<template>
  <nav class="bg-white/90 border-b border-slate-200/80 sticky top-0 z-20 backdrop-blur-md">
    <div class="px-4 lg:px-8">
      <div class="flex items-center justify-between min-h-[72px]">
        <div class="flex items-center gap-4">
          <button
            @click="onToggleSidebar"
            class="lg:hidden p-2 text-slate-500 hover:bg-slate-100 rounded-lg"
            aria-label="Toggle menu"
          >
            <Menu :size="19" />
          </button>

          <form @submit="handleSearch" class="relative hidden md:block">
            <div class="relative">
              <Search :size="17" class="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                v-model="searchQuery"
                type="search"
                placeholder="Search anything..."
                class="pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-600/20 focus:border-emerald-500 w-64 lg:w-[360px] transition"
              />
            </div>
            <div v-if="searchQuery.trim().length >= 2" class="absolute left-0 right-0 top-full z-50 mt-2 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xl shadow-slate-900/10">
              <button
                v-for="result in searchResults"
                :key="`${result.path}-${result.id}`"
                type="button"
                class="block w-full border-b border-slate-100 px-4 py-3 text-left last:border-0 hover:bg-slate-50"
                @click="openSearchResult(result.path)"
              >
                <span class="block text-sm font-medium text-slate-800">{{ result.label }}</span>
                <span class="mt-0.5 block text-xs text-slate-500">{{ result.detail }}</span>
              </button>
              <p v-if="!searchResults.length" class="px-4 py-3 text-sm text-slate-500">No matching records found.</p>
            </div>
          </form>
        </div>

        <div class="flex items-center gap-2">
          <button
            @click="onToggleSidebar"
            class="hidden lg:block p-2 text-slate-500 hover:bg-slate-100 rounded-lg"
            aria-label="Toggle sidebar"
          >
            <Menu :size="19" />
          </button>

          <button
            @click="toggleNotifications"
            class="relative p-2.5 text-slate-500 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition"
            :aria-expanded="notificationsOpen"
            aria-label="Notifications"
          >
            <Bell :size="19" />
            <span v-if="!notificationsRead" class="absolute top-2 right-2 w-2 h-2 rounded-full bg-rose-500 ring-2 ring-white"></span>
          </button>

          <div v-if="notificationsOpen" class="absolute right-4 top-[64px] z-50 w-80 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xl shadow-slate-900/10 lg:right-8">
            <div class="flex items-center justify-between border-b border-slate-100 px-4 py-3">
              <p class="text-sm font-semibold text-slate-900">Notifications</p>
              <button class="text-xs font-medium text-emerald-700" @click="notificationsOpen = false">Close</button>
            </div>
            <div class="space-y-3 p-4">
              <div class="flex gap-3">
                <span class="mt-1 h-2 w-2 shrink-0 rounded-full bg-emerald-500"></span>
                <p class="text-xs leading-5 text-slate-600"><strong class="text-slate-800">New deal created</strong><br />Website redesign · 10 minutes ago</p>
              </div>
              <div class="flex gap-3">
                <span class="mt-1 h-2 w-2 shrink-0 rounded-full bg-blue-500"></span>
                <p class="text-xs leading-5 text-slate-600"><strong class="text-slate-800">Task reminder</strong><br />Follow up with Olivia · Today</p>
              </div>
              <p class="border-t border-slate-100 pt-3 text-[11px] text-slate-400">Demo notifications are examples and are not sent by a server.</p>
            </div>
          </div>

          <div class="h-8 w-px bg-slate-200 mx-1"></div>

          <div class="relative">
            <button
              @click="toggleAccountDropdown"
              class="flex items-center gap-2.5 px-1.5 py-1 hover:bg-slate-50 rounded-xl transition"
              aria-label="Account menu"
            >
              <div class="w-9 h-9 rounded-full bg-emerald-100 text-emerald-800 flex items-center justify-center text-xs font-bold ring-2 ring-white">
                {{ profileInitials }}
              </div>
              <span class="hidden sm:block text-left">
                <span class="block text-xs font-semibold text-slate-800">{{ profileName }}</span>
                <span class="block text-[10px] text-slate-500">Administrator</span>
              </span>
              <ChevronDown :size="15" class="hidden sm:block text-slate-400" />
            </button>

            <div
              v-if="accountDropdownOpen"
              @click="closeAccountDropdown"
              class="fixed inset-0 z-40"
            ></div>

            <transition
              enter-active-class="transition ease-out duration-100"
              enter-from-class="transform opacity-0 scale-95"
              enter-to-class="transform opacity-100 scale-100"
              leave-active-class="transition ease-in duration-75"
              leave-from-class="transform opacity-100 scale-100"
              leave-to-class="transform opacity-0 scale-95"
            >
              <div
                v-if="accountDropdownOpen"
                class="absolute right-0 mt-2 w-56 bg-white border border-slate-200 rounded-xl shadow-lg shadow-slate-900/10 py-1 z-50"
              >
                <div class="px-4 py-3 border-b">
                  <p class="text-sm font-medium">{{ profileName }}</p>
                  <p class="text-xs text-muted-foreground">{{ profileEmail }}</p>
                </div>

                <button
                  @click="navigateToBilling"
                  class="w-full flex items-center gap-2 px-4 py-2.5 text-sm text-slate-600 hover:bg-slate-50"
                >
                  <CreditCard :size="16" />
                  <span>Billing</span>
                </button>

                <button
                  @click="handleLogout"
                  class="w-full flex items-center gap-2 px-4 py-2.5 text-sm hover:bg-rose-50 text-rose-600"
                >
                  <LogOut :size="16" />
                  <span>Logout</span>
                </button>
                <p v-if="accountNotice" role="status" class="mx-3 mb-2 rounded-md bg-amber-50 p-2 text-[11px] leading-4 text-amber-800">
                  {{ accountNotice }}
                </p>
              </div>
            </transition>
          </div>
        </div>
      </div>

      <div class="md:hidden pb-3">
        <form @submit="handleSearch" class="relative">
          <div class="relative">
            <Search :size="17" class="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              v-model="searchQuery"
              type="search"
              placeholder="Search anything..."
              class="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-600/20 focus:border-emerald-500"
            />
          </div>
          <div v-if="searchQuery.trim().length >= 2" class="absolute left-0 right-0 top-full z-50 mt-2 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xl shadow-slate-900/10">
            <button
              v-for="result in searchResults"
              :key="`${result.path}-${result.id}`"
              type="button"
              class="block w-full border-b border-slate-100 px-4 py-3 text-left last:border-0 hover:bg-slate-50"
              @click="openSearchResult(result.path)"
            >
              <span class="block text-sm font-medium text-slate-800">{{ result.label }}</span>
              <span class="mt-0.5 block text-xs text-slate-500">{{ result.detail }}</span>
            </button>
            <p v-if="!searchResults.length" class="px-4 py-3 text-sm text-slate-500">No matching records found.</p>
          </div>
        </form>
      </div>
    </div>
  </nav>
</template>
