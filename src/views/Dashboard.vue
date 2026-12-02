<script setup lang="ts">
import { computed, ref } from 'vue'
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
  ArrowDownRight,
  ArrowUpRight,
  Building2,
  CalendarDays,
  Check,
  Clock3,
  DollarSign,
  MoreHorizontal,
  Plus,
  TrendingUp,
  Users
} from 'lucide-vue-next'

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Tooltip, Filler)

const metrics = [
  {
    label: 'Total contacts',
    value: '1,284',
    change: '+12.8%',
    comparison: 'vs. last month',
    icon: Users,
    positive: true,
    iconStyle: 'bg-blue-50 text-blue-600'
  },
  {
    label: 'Companies',
    value: '486',
    change: '+8.2%',
    comparison: 'vs. last month',
    icon: Building2,
    positive: true,
    iconStyle: 'bg-violet-50 text-violet-600'
  },
  {
    label: 'Active deals',
    value: '32',
    change: '+4.6%',
    comparison: 'vs. last month',
    icon: TrendingUp,
    positive: true,
    iconStyle: 'bg-amber-50 text-amber-600'
  },
  {
    label: 'Total revenue',
    value: '$48,294',
    change: '-2.4%',
    comparison: 'vs. last month',
    icon: DollarSign,
    positive: false,
    iconStyle: 'bg-emerald-50 text-emerald-700'
  }
]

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

const upcomingTasks = ref([
  { title: 'Follow up with Olivia', detail: 'Acme Inc. · 10:30 AM', done: false },
  { title: 'Send project proposal', detail: 'Brightside Studio · 1:00 PM', done: false },
  { title: 'Review monthly report', detail: 'Internal · 3:30 PM', done: true }
])

const pipeline = [
  { name: 'Qualified', amount: '$24,800', count: 12, width: '78%', color: 'bg-emerald-500' },
  { name: 'Proposal', amount: '$16,400', count: 8, width: '58%', color: 'bg-blue-500' },
  { name: 'Negotiation', amount: '$9,600', count: 5, width: '38%', color: 'bg-amber-500' },
  { name: 'Closing', amount: '$6,200', count: 3, width: '24%', color: 'bg-violet-500' }
]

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
        <h1 class="text-2xl font-bold tracking-tight text-slate-900">Good morning, John <span aria-hidden="true">👋</span></h1>
        <p class="mt-1 text-sm text-slate-500">Here’s what’s happening with your business today.</p>
      </div>
      <div class="flex items-center gap-2 self-start sm:self-auto">
        <div class="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-600 shadow-sm">
          <CalendarDays :size="15" class="text-slate-400" />
          Last 30 days
        </div>
        <button class="inline-flex items-center gap-2 rounded-lg bg-emerald-600 px-3.5 py-2 text-xs font-semibold text-white shadow-sm shadow-emerald-900/10 transition hover:bg-emerald-700">
          <Plus :size="15" />
          Add new
        </button>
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
            <span
              class="mb-0.5 inline-flex items-center gap-0.5 text-xs font-semibold"
              :class="metric.positive ? 'text-emerald-600' : 'text-rose-600'"
            >
              <ArrowUpRight v-if="metric.positive" :size="14" />
              <ArrowDownRight v-else :size="14" />
              {{ metric.change }}
            </span>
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
            <p class="mt-1 text-xs text-slate-500">Your revenue performance throughout the year</p>
          </div>
          <button class="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700" aria-label="Revenue chart options">
            <MoreHorizontal :size="19" />
          </button>
        </div>
        <div class="flex items-baseline gap-2 px-5 pt-5 sm:px-6">
          <span class="text-3xl font-bold tracking-tight text-slate-900">$72,840</span>
          <span class="inline-flex items-center gap-0.5 text-xs font-semibold text-emerald-600">
            <ArrowUpRight :size="14" />
            12.5%
          </span>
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
          <button class="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700" aria-label="Deal pipeline options">
            <MoreHorizontal :size="19" />
          </button>
        </div>
        <div class="px-5 pt-5">
          <div class="flex items-baseline gap-2">
            <p class="text-3xl font-bold tracking-tight text-slate-900">$57,000</p>
            <span class="text-xs text-slate-400">total value</span>
          </div>
          <div class="mt-5 space-y-4">
            <div v-for="stage in pipeline" :key="stage.name">
              <div class="mb-2 flex items-center justify-between gap-2 text-xs">
                <span class="font-medium text-slate-600">{{ stage.name }} <span class="text-slate-400">({{ stage.count }})</span></span>
                <span class="font-semibold text-slate-800">{{ stage.amount }}</span>
              </div>
              <div class="h-1.5 overflow-hidden rounded-full bg-slate-100">
                <div class="h-full rounded-full" :class="stage.color" :style="{ width: stage.width }"></div>
              </div>
            </div>
          </div>
          <button class="mt-6 w-full border-t border-slate-100 pt-4 pb-4 text-left text-xs font-semibold text-emerald-700 hover:text-emerald-800">
            View all deals <span aria-hidden="true">→</span>
          </button>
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
          <button class="text-xs font-semibold text-emerald-700 hover:text-emerald-800">View all</button>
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
          <button class="text-xs font-semibold text-emerald-700 hover:text-emerald-800">See calendar</button>
        </div>
        <div class="divide-y divide-slate-100 px-5 pt-3">
          <label
            v-for="task in upcomingTasks"
            :key="task.title"
            class="flex cursor-pointer items-center gap-3 py-3.5"
          >
            <input
              v-model="task.done"
              type="checkbox"
              class="h-4 w-4 rounded border-slate-300 accent-emerald-600 focus:ring-emerald-500"
            />
            <div class="min-w-0 flex-1">
              <p class="truncate text-xs font-medium" :class="task.done ? 'text-slate-400 line-through' : 'text-slate-800'">
                {{ task.title }}
              </p>
              <p class="mt-1 flex items-center gap-1 text-[11px] text-slate-400">
                <Clock3 :size="12" />
                {{ task.detail }}
              </p>
            </div>
            <span
              v-if="task.done"
              class="inline-flex h-6 w-6 items-center justify-center rounded-full bg-emerald-50 text-emerald-600"
              aria-label="Completed"
            >
              <Check :size="13" />
            </span>
          </label>
        </div>
      </Card>
    </section>
  </div>
</template>
