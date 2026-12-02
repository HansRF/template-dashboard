<script setup lang="ts">
import { reactive, ref } from 'vue'
import { useRoute } from 'vue-router'
import Card from '@/components/ui/Card.vue'
import CardContent from '@/components/ui/CardContent.vue'
import Button from '@/components/ui/Button.vue'
import { Plus, DollarSign, Pencil, Trash2, X } from 'lucide-vue-next'
import { createId, crmData, type Deal, type DealStage } from '@/composables/useCrmStore'

const stages: DealStage[] = ['Qualified', 'Proposal', 'Negotiation', 'Closed Won']
const showForm = ref(false)
const editingId = ref<string | null>(null)
const form = reactive<{ title: string; company: string; amount: number; stage: DealStage }>({
  title: '',
  company: '',
  amount: 0,
  stage: 'Qualified'
})
if (useRoute().query.create === '1') showForm.value = true

const dealsForStage = (stage: DealStage) => crmData.value.deals.filter((deal) => deal.stage === stage)
const formatCurrency = (value: number) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(value)

const resetForm = () => {
  Object.assign(form, { title: '', company: '', amount: 0, stage: 'Qualified' })
  editingId.value = null
  showForm.value = false
}

const startEdit = (deal: Deal) => {
  Object.assign(form, deal)
  editingId.value = deal.id
  showForm.value = true
}

const saveDeal = () => {
  const values = { title: form.title.trim(), company: form.company.trim(), amount: Math.max(0, Number(form.amount) || 0), stage: form.stage }
  if (!values.title || !values.company) return
  if (editingId.value) {
    const deal = crmData.value.deals.find((item) => item.id === editingId.value)
    if (deal) Object.assign(deal, values)
  } else {
    crmData.value.deals.unshift({ id: createId('deal'), ...values })
  }
  resetForm()
}

const deleteDeal = (deal: Deal) => {
  if (!window.confirm(`Delete "${deal.title}"?`)) return
  crmData.value.deals = crmData.value.deals.filter((item) => item.id !== deal.id)
}
</script>

<template>
  <div class="space-y-6">
    <div class="flex flex-wrap items-center justify-between gap-4">
      <div>
        <h1 class="text-xl font-bold tracking-tight">Deals Pipeline</h1>
        <p class="text-muted-foreground">Track your sales opportunities</p>
      </div>
      <Button size="sm" @click="showForm = !showForm; editingId = null">
        <Plus class="mr-2 h-4 w-4" />
        Add Deal
      </Button>
    </div>

    <Card v-if="showForm" class="p-5">
      <div class="mb-4 flex items-center justify-between">
        <h2 class="font-semibold">{{ editingId ? 'Edit deal' : 'Add deal' }}</h2>
        <button class="rounded p-1 text-slate-400 hover:bg-slate-100" aria-label="Close form" @click="resetForm"><X :size="18" /></button>
      </div>
      <form class="grid gap-3 sm:grid-cols-2" @submit.prevent="saveDeal">
        <input v-model="form.title" required placeholder="Deal name" class="rounded-md border border-input bg-background px-3 py-2 text-sm" />
        <input v-model="form.company" required placeholder="Company" class="rounded-md border border-input bg-background px-3 py-2 text-sm" />
        <input v-model.number="form.amount" type="number" min="0" required placeholder="Deal value ($)" class="rounded-md border border-input bg-background px-3 py-2 text-sm" />
        <select v-model="form.stage" class="rounded-md border border-input bg-background px-3 py-2 text-sm">
          <option v-for="stage in stages" :key="stage" :value="stage">{{ stage }}</option>
        </select>
        <div class="flex gap-2 sm:col-span-2">
          <Button size="sm" type="submit">{{ editingId ? 'Save deal' : 'Create deal' }}</Button>
          <Button size="sm" type="button" variant="outline" @click="resetForm">Cancel</Button>
        </div>
      </form>
    </Card>

    <div class="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      <div v-for="stage in stages" :key="stage" class="min-w-0 space-y-3">
        <div class="flex items-center justify-between">
          <h2 class="text-xs font-semibold tracking-wide text-muted-foreground uppercase">{{ stage }}</h2>
          <span class="rounded-full bg-slate-100 px-2 py-0.5 text-xs text-slate-500">{{ dealsForStage(stage).length }}</span>
        </div>
        <Card
          v-for="deal in dealsForStage(stage)"
          :key="deal.id"
          class="border-slate-200/80 shadow-sm"
        >
          <CardContent class="pt-4">
            <div class="flex items-start justify-between gap-2">
              <div class="min-w-0">
                <h3 class="mb-1 font-semibold">{{ deal.title }}</h3>
                <p class="truncate text-sm text-muted-foreground">{{ deal.company }}</p>
              </div>
              <div class="flex shrink-0 gap-0.5">
                <button class="rounded p-1.5 text-slate-400 hover:bg-slate-100" :aria-label="`Edit ${deal.title}`" @click="startEdit(deal)"><Pencil :size="14" /></button>
                <button class="rounded p-1.5 text-slate-400 hover:bg-rose-50 hover:text-rose-600" :aria-label="`Delete ${deal.title}`" @click="deleteDeal(deal)"><Trash2 :size="14" /></button>
              </div>
            </div>
            <div class="mt-3 flex items-center gap-1 text-sm font-semibold text-slate-800">
              <DollarSign class="h-3 w-3" />
              {{ formatCurrency(deal.amount) }}
            </div>
            <select v-model="deal.stage" :aria-label="`Stage for ${deal.title}`" class="mt-3 w-full rounded-md border border-slate-200 bg-white px-2 py-1.5 text-xs text-slate-600">
              <option v-for="option in stages" :key="option" :value="option">{{ option }}</option>
            </select>
          </CardContent>
        </Card>
        <Card v-if="!dealsForStage(stage).length" class="border-dashed p-5 text-center text-xs text-slate-400">
          No deals in this stage
        </Card>
      </div>
    </div>
  </div>
</template>
