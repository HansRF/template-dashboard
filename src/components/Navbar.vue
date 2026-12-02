<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { Search, Menu, CreditCard, LogOut, ChevronDown, Bell } from 'lucide-vue-next'

defineProps<{
  onToggleSidebar: () => void
}>()

const router = useRouter()
const searchQuery = ref('')
const accountDropdownOpen = ref(false)

const handleSearch = (e: Event) => {
  e.preventDefault()
  console.log('Search:', searchQuery.value)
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
  console.log('Logout clicked')
  closeAccountDropdown()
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

          <form @submit="handleSearch" class="hidden md:block">
            <div class="relative">
              <Search :size="17" class="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                v-model="searchQuery"
                type="search"
                placeholder="Search anything..."
                class="pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-600/20 focus:border-emerald-500 w-64 lg:w-[360px] transition"
              />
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
            class="relative p-2.5 text-slate-500 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition"
            aria-label="Notifications"
          >
            <Bell :size="19" />
            <span class="absolute top-2 right-2 w-2 h-2 rounded-full bg-rose-500 ring-2 ring-white"></span>
          </button>

          <div class="h-8 w-px bg-slate-200 mx-1"></div>

          <div class="relative">
            <button
              @click="toggleAccountDropdown"
              class="flex items-center gap-2.5 px-1.5 py-1 hover:bg-slate-50 rounded-xl transition"
              aria-label="Account menu"
            >
              <div class="w-9 h-9 rounded-full bg-emerald-100 text-emerald-800 flex items-center justify-center text-xs font-bold ring-2 ring-white">
                JD
              </div>
              <span class="hidden sm:block text-left">
                <span class="block text-xs font-semibold text-slate-800">John Doe</span>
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
                  <p class="text-sm font-medium">John Doe</p>
                  <p class="text-xs text-muted-foreground">john@example.com</p>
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
              </div>
            </transition>
          </div>
        </div>
      </div>

      <div class="md:hidden pb-3">
        <form @submit="handleSearch">
          <div class="relative">
            <Search :size="17" class="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              v-model="searchQuery"
              type="search"
              placeholder="Search anything..."
              class="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-600/20 focus:border-emerald-500"
            />
          </div>
        </form>
      </div>
    </div>
  </nav>
</template>
