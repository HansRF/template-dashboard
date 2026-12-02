<script setup lang="ts">
import { computed, ref } from 'vue'
import { RouterLink } from 'vue-router'
import Card from '@/components/ui/Card.vue'
import { Line } from 'vue-chartjs'
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Filler,
  type ChartData,
  type ChartOptions
} from 'chart.js'
import {
  Building2,
  CalendarDays,
  Clock3,
  DollarSign,
  Plus,
  TrendingUp,
  Users
} from 'lucide-vue-next'
import { crmData, crmSettings, type Task } from '@/composables/useCrmStore'

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Tooltip, Filler)

const formatCurrency = (value: number) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(value)

const metrics = computed(() => {
  const activeDeals = crmData.value.deals.filter((deal) => deal.stage !== 'Closed Won').length
  const closedRevenue = crmData.value.deals
    .filter((deal) => deal.stage === 'Closed Won')
    .reduce((total, deal) => total + deal.amount, 0)
  return [
    {
      label: 'Total contacts',
      value: crmData.value.contacts.length.toLocaleString(),
      comparison: 'From current records',
      icon: Users,
      iconStyle: 'bg-blue-50 text-blue-600'
    },
    {
      label: 'Companies',
      value: crmData.value.companies.length.toLocaleString(),
      comparison: 'From current records',
      icon: Building2,
      iconStyle: 'bg-violet-50 text-violet-600'
    },
    {
      label: 'Active deals',
      value: activeDeals.toLocaleString(),
      comparison: 'Open opportunities',
      icon: TrendingUp,
      iconStyle: 'bg-amber-50 text-amber-600'
    },
    {
      label: 'Closed revenue',
      value: formatCurrency(closedRevenue),
      comparison: 'From closed deals',
      icon: DollarSign,
      iconStyle: 'bg-emerald-50 text-emerald-700'
    }
  ]
})

const activities = [
  {
    initials: 'AM',
    name: 'Alex Morgan',
    action: 'created a new deal',
    detail: 'Website redesign · $8,400',
    time: '10 minutes ago',
    color: 'bg-blue-100 text-blue-700'
  },
  {
    initials: 'JD',
    name: 'Jamie Davis',
    action: 'joined the team',
    detail: 'Sales department',
    time: '1 hour ago',
    color: 'bg-violet-100 text-violet-700'
  },
  {
    initials: 'SK',
    name: 'Sam Kim',
    action: 'completed a task',
    detail: 'Follow up with Acme Inc.',
    time: '3 hours ago',
    color: 'bg-amber-100 text-amber-700'
  }
]

const upcomingTasks = computed(() => crmData.value.tasks.filter((task) => task.status !== 'completed').slice(0, 3))

const pipeline = computed(() => {
  const stages = [
    { name: 'Qualified', color: 'bg-emerald-500' },
    { name: 'Proposal', color: 'bg-blue-500' },
    { name: 'Negotiation', color: 'bg-amber-500' },
    { name: 'Closed Won', color: 'bg-violet-500' }
  ]
  const values = stages.map((stage) => {
    const deals = crmData.value.deals.filter((deal) => deal.stage === stage.name)
    return { ...stage, amount: deals.reduce((total, deal) => total + deal.amount, 0), count: deals.length }
  })
  const maxAmount = Math.max(...values.map((stage) => stage.amount), 1)
  return values.map((stage) => ({
    ...stage,
    width: `${Math.max((stage.amount / maxAmount) * 100, stage.count ? 8 : 0)}%`
  }))
})

const showAddMenu = ref(false)
const firstName = computed(() => crmSettings.value.name.trim().split(/\s+/)[0] || 'there')
const openPipelineTotal = computed(() => crmData.value.deals
  .filter((deal) => deal.stage !== 'Closed Won')
  .reduce((total, deal) => total + deal.amount, 0))

const toggleTask = (task: Task) => {
  task.status = task.status === 'completed' ? 'todo' : 'completed'
}

const revenueData = computed<ChartData<'line'>>(() => ({
  labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
  datasets: [
    {
      label: 'Revenue',
      data: [24, 31, 28, 38, 34, 45, 41, 52, 48, 61, 56, 72],
      borderColor: '#14946b',
      backgroundColor: (context) => {
        const chart = context.chart
        const { ctx, chartArea } = chart
        if (!chartArea) return 'rgba(20, 148, 107, 0.08)'
        const gradient = ctx.createLinearGradient(0, chartArea.top, 0, chartArea.bottom)
        gradient.addColorStop(0, 'rgba(20, 148, 107, 0.18)')
        gradient.addColorStop(1, 'rgba(20, 148, 107, 0)')
        return gradient
      },
      borderWidth: 2.5,
      pointRadius: 0,
      pointHoverRadius: 5,
      pointHoverBackgroundColor: '#14946b',
      pointHoverBorderColor: '#fff',
      pointHoverBorderWidth: 3,
      tension: 0.38,
      fill: true
    }
  ]
}))

const revenueOptions = computed<ChartOptions<'line'>>(() => ({
  responsive: true,
  maintainAspectRatio: false,
  interaction: { intersect: false, mode: 'index' },
  plugins: {
    legend: { display: false },
    tooltip: {
      backgroundColor: '#17211d',
      padding: 10,
      displayColors: false,
      callbacks: {
        label: (context) => `$${context.parsed.y}k`
      }
    }
  },
  scales: {
    x: {
      grid: { display: false },
      border: { display: false },
      ticks: { color: '#94a3b8', font: { size: 11 } }
    },
    y: {
      min: 0,
      max: 80,
      border: { display: false, dash: [4, 4] },
      grid: { color: '#eef2f5' },
      ticks: {
        stepSize: 20,
        color: '#94a3b8',
        font: { size: 11 },
        callback: (value) => `$${value}k`
      }
    }
  }
}))
</script>

<template>
  <div class="space-y-6">
    <header class="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <p class="text-xs font-medium text-slate-400 mb-1">Workspace / Overview</p>
        <h1 class="text-2xl font-bold tracking-tight text-slate-900">Good morning, {{ firstName }} <span aria-hidden="true">👋</span></h1>
        <p class="mt-1 text-sm text-slate-500">Here’s what’s happening with your business today.</p>
      </div>
      <div class="flex items-center gap-2 self-start sm:self-auto">
        <div class="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-600 shadow-sm">
          <CalendarDays :size="15" class="text-slate-400" />
          Last 30 days
        </div>
        <div class="relative">
          <button
            class="inline-flex items-center gap-2 rounded-lg bg-emerald-600 px-3.5 py-2 text-xs font-semibold text-white shadow-sm shadow-emerald-900/10 transition hover:bg-emerald-700"
            :aria-expanded="showAddMenu"
            @click="showAddMenu = !showAddMenu"
          >
            <Plus :size="15" />
            Add new
          </button>
          <div v-if="showAddMenu" class="absolute right-0 z-30 mt-2 w-44 overflow-hidden rounded-xl border border-slate-200 bg-white py-1 shadow-xl">
            <RouterLink v-for="item in [{ name: 'Contact', path: '/contacts' }, { name: 'Company', path: '/companies' }, { name: 'Deal', path: '/deals' }, { name: 'Task', path: '/tasks' }]" :key="item.path" :to="{ path: item.path, query: { create: '1' } }" class="block px-4 py-2.5 text-sm text-slate-700 hover:bg-slate-50" @click="showAddMenu = false">
              Add {{ item.name }}
            </RouterLink>
          </div>
        </div>
      </div>
    </header>

    <section aria-label="Business metrics" class="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      <Card
        v-for="metric in metrics"
        :key="metric.label"
        class="rounded-xl border-slate-200/80 shadow-sm shadow-slate-900/[0.025] transition hover:-translate-y-0.5 hover:shadow-md"
      >
        <div class="p-5">
          <div class="flex items-center justify-between">
            <p class="text-sm font-medium text-slate-500">{{ metric.label }}</p>
            <div class="flex h-9 w-9 items-center justify-center rounded-lg" :class="metric.iconStyle">
              <component :is="metric.icon" :size="18" />
            </div>
          </div>
          <div class="mt-4 flex items-end justify-between gap-2">
            <p class="text-2xl font-bold tracking-tight text-slate-900">{{ metric.value }}</p>
          </div>
          <p class="mt-1 text-xs text-slate-400">{{ metric.comparison }}</p>
        </div>
      </Card>
    </section>

    <section class="grid gap-5 xl:grid-cols-3">
      <Card class="rounded-xl border-slate-200/80 shadow-sm shadow-slate-900/[0.025] xl:col-span-2">
        <div class="flex flex-wrap items-start justify-between gap-3 px-5 pt-5 sm:px-6">
          <div>
            <h2 class="text-sm font-semibold text-slate-900">Revenue overview</h2>
            <p class="mt-1 text-xs text-slate-500">Illustrative monthly trend for the template</p>
          </div>
          <span class="rounded-md bg-slate-50 px-2.5 py-1 text-[11px] font-medium text-slate-500">This year</span>
        </div>
        <div class="flex items-baseline gap-2 px-5 pt-5 sm:px-6">
          <span class="text-3xl font-bold tracking-tight text-slate-900">$72,840</span>
          <span class="text-xs text-slate-400">sample data</span>
        </div>
        <div class="h-[250px] px-3 pb-4 pt-3 sm:px-5">
          <Line :data="revenueData" :options="revenueOptions" />
        </div>
      </Card>

      <Card class="rounded-xl border-slate-200/80 shadow-sm shadow-slate-900/[0.025]">
        <div class="flex items-start justify-between px-5 pt-5">
          <div>
            <h2 class="text-sm font-semibold text-slate-900">Deal pipeline</h2>
            <p class="mt-1 text-xs text-slate-500">Active opportunities by stage</p>
          </div>
          <span class="text-[11px] font-medium text-slate-400">{{ crmData.deals.length }} deals</span>
        </div>
        <div class="px-5 pt-5">
          <div class="flex items-baseline gap-2">
            <p class="text-3xl font-bold tracking-tight text-slate-900">{{ formatCurrency(openPipelineTotal) }}</p>
            <span class="text-xs text-slate-400">total value</span>
          </div>
          <div class="mt-5 space-y-4">
            <div v-for="stage in pipeline" :key="stage.name">
              <div class="mb-2 flex items-center justify-between gap-2 text-xs">
                <span class="font-medium text-slate-600">{{ stage.name }} <span class="text-slate-400">({{ stage.count }})</span></span>
                <span class="font-semibold text-slate-800">{{ formatCurrency(stage.amount) }}</span>
              </div>
              <div class="h-1.5 overflow-hidden rounded-full bg-slate-100">
                <div class="h-full rounded-full" :class="stage.color" :style="{ width: stage.width }"></div>
              </div>
            </div>
          </div>
          <RouterLink to="/deals" class="mt-6 block w-full border-t border-slate-100 pt-4 pb-4 text-left text-xs font-semibold text-emerald-700 hover:text-emerald-800">
            View all deals <span aria-hidden="true">→</span>
          </RouterLink>
        </div>
      </Card>
    </section>

    <section class="grid gap-5 xl:grid-cols-2">
      <Card class="rounded-xl border-slate-200/80 shadow-sm shadow-slate-900/[0.025]">
        <div class="flex items-center justify-between px-5 pt-5">
          <div>
            <h2 class="text-sm font-semibold text-slate-900">Recent activity</h2>
            <p class="mt-1 text-xs text-slate-500">Latest updates from your team</p>
          </div>
          <RouterLink to="/contacts" class="text-xs font-semibold text-emerald-700 hover:text-emerald-800">View contacts</RouterLink>
        </div>
        <div class="px-5 pb-2 pt-3">
          <div v-for="(activity, index) in activities" :key="activity.name" class="relative flex gap-3 py-3">
            <div v-if="index < activities.length - 1" class="absolute left-[17px] top-12 h-[calc(100%-24px)] w-px bg-slate-100"></div>
            <div class="relative z-10 flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-[10px] font-bold" :class="activity.color">
              {{ activity.initials }}
            </div>
            <div class="min-w-0 flex-1 pt-0.5">
              <p class="text-xs leading-5 text-slate-700">
                <span class="font-semibold text-slate-900">{{ activity.name }}</span>
                {{ activity.action }}
              </p>
              <p class="truncate text-xs text-slate-500">{{ activity.detail }}</p>
            </div>
            <span class="shrink-0 pt-1 text-[10px] text-slate-400">{{ activity.time }}</span>
          </div>
        </div>
      </Card>

      <Card class="rounded-xl border-slate-200/80 shadow-sm shadow-slate-900/[0.025]">
        <div class="flex items-center justify-between px-5 pt-5">
          <div>
            <h2 class="text-sm font-semibold text-slate-900">Upcoming tasks</h2>
            <p class="mt-1 text-xs text-slate-500">Stay on top of what’s next</p>
          </div>
          <RouterLink to="/tasks" class="text-xs font-semibold text-emerald-700 hover:text-emerald-800">See all tasks</RouterLink>
        </div>
        <div class="divide-y divide-slate-100 px-5 pt-3">
          <label
            v-for="task in upcomingTasks"
            :key="task.id"
            class="flex cursor-pointer items-center gap-3 py-3.5"
          >
            <input
              :checked="task.status === 'completed'"
              type="checkbox"
              class="h-4 w-4 rounded border-slate-300 accent-emerald-600 focus:ring-emerald-500"
              @change="toggleTask(task)"
            />
            <div class="min-w-0 flex-1">
              <p class="truncate text-xs font-medium" :class="task.status === 'completed' ? 'text-slate-400 line-through' : 'text-slate-800'">
                {{ task.title }}
              </p>
              <p class="mt-1 flex items-center gap-1 text-[11px] text-slate-400">
                <Clock3 :size="12" />
                {{ task.due || 'No due date' }}
              </p>
            </div>
          </label>
        </div>
      </Card>
    </section>
  </div>
</template>
