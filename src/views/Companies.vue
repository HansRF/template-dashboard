<script setup lang="ts">
import { computed, reactive, ref } from 'vue'
import { useRoute } from 'vue-router'
import Card from '@/components/ui/Card.vue'
import Button from '@/components/ui/Button.vue'
import { Search, Plus, Building2, Users, DollarSign, Pencil, Trash2, X } from 'lucide-vue-next'
import { createId, crmData, type Company } from '@/composables/useCrmStore'

const query = ref('')
const showForm = ref(false)
const editingId = ref<string | null>(null)
const form = reactive({ name: '', industry: '', contacts: 0, revenue: 0 })
if (useRoute().query.create === '1') showForm.value = true
const visibleCompanies = computed(() => crmData.value.companies.filter((company) =>
  `${company.name} ${company.industry}`.toLowerCase().includes(query.value.toLowerCase())
))
const formatCurrency = (value: number) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(value)

const resetForm = () => {
  Object.assign(form, { name: '', industry: '', contacts: 0, revenue: 0 })
  editingId.value = null
  showForm.value = false
}

const startEdit = (company: Company) => {
  Object.assign(form, company)
  editingId.value = company.id
  showForm.value = true
}

const saveCompany = () => {
  const values = {
    name: form.name.trim(),
    industry: form.industry.trim(),
    contacts: Math.max(0, Number(form.contacts) || 0),
    revenue: Math.max(0, Number(form.revenue) || 0)
  }
  if (!values.name) return
  if (editingId.value) {
    const company = crmData.value.companies.find((item) => item.id === editingId.value)
    if (company) Object.assign(company, values)
  } else {
    crmData.value.companies.unshift({ id: createId('company'), ...values })
  }
  resetForm()
}

const deleteCompany = (company: Company) => {
  if (!window.confirm(`Delete ${company.name}?`)) return
  crmData.value.companies = crmData.value.companies.filter((item) => item.id !== company.id)
}
</script>

<template>
  <div class="space-y-6">
    <div class="flex flex-wrap items-center justify-between gap-4">
      <div>
        <h1 class="text-xl font-bold tracking-tight">Companies</h1>
        <p class="text-muted-foreground">Manage your company relationships</p>
      </div>
      <Button size="sm" @click="showForm = !showForm; editingId = null">
        <Plus class="mr-2 h-4 w-4" />
        Add Company
      </Button>
    </div>

    <Card v-if="showForm" class="p-5">
      <div class="mb-4 flex items-center justify-between">
        <h2 class="font-semibold">{{ editingId ? 'Edit company' : 'Add company' }}</h2>
        <button class="rounded p-1 text-slate-400 hover:bg-slate-100" aria-label="Close form" @click="resetForm"><X :size="18" /></button>
      </div>
      <form class="grid gap-3 sm:grid-cols-2" @submit.prevent="saveCompany">
        <input v-model="form.name" required placeholder="Company name" class="rounded-md border border-input bg-background px-3 py-2 text-sm" />
        <input v-model="form.industry" placeholder="Industry" class="rounded-md border border-input bg-background px-3 py-2 text-sm" />
        <input v-model.number="form.contacts" type="number" min="0" placeholder="Contact count" class="rounded-md border border-input bg-background px-3 py-2 text-sm" />
        <input v-model.number="form.revenue" type="number" min="0" placeholder="Revenue ($)" class="rounded-md border border-input bg-background px-3 py-2 text-sm" />
        <div class="flex gap-2 sm:col-span-2">
          <Button size="sm" type="submit">{{ editingId ? 'Save company' : 'Create company' }}</Button>
          <Button size="sm" type="button" variant="outline" @click="resetForm">Cancel</Button>
        </div>
      </form>
    </Card>

    <Card>
      <div class="flex items-center gap-2 p-4">
        <Search class="h-4 w-4 text-muted-foreground" />
        <input v-model="query" type="search" placeholder="Search companies..." class="flex-1 bg-transparent text-sm outline-none" />
      </div>
    </Card>

    <div v-if="visibleCompanies.length" class="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      <Card v-for="company in visibleCompanies" :key="company.id" class="p-5">
        <div class="flex items-start gap-4">
          <div class="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-primary/10">
            <Building2 class="h-6 w-6 text-primary" />
          </div>
          <div class="min-w-0 flex-1">
            <h3 class="truncate text-lg font-semibold">{{ company.name }}</h3>
            <p class="truncate text-sm text-muted-foreground">{{ company.industry || 'Industry not specified' }}</p>
            <div class="mt-4 space-y-2">
              <div class="flex items-center justify-between text-sm">
                <span class="flex items-center gap-1 text-muted-foreground"><Users class="h-3 w-3" />Contacts</span>
                <span class="font-medium">{{ company.contacts }}</span>
              </div>
              <div class="flex items-center justify-between text-sm">
                <span class="flex items-center gap-1 text-muted-foreground"><DollarSign class="h-3 w-3" />Revenue</span>
                <span class="font-medium">{{ formatCurrency(company.revenue) }}</span>
              </div>
            </div>
          </div>
        </div>
        <div class="mt-4 flex justify-end gap-1 border-t pt-3">
          <button class="rounded-md p-2 text-slate-400 hover:bg-slate-100 hover:text-slate-700" :aria-label="`Edit ${company.name}`" @click="startEdit(company)"><Pencil :size="15" /></button>
          <button class="rounded-md p-2 text-slate-400 hover:bg-rose-50 hover:text-rose-600" :aria-label="`Delete ${company.name}`" @click="deleteCompany(company)"><Trash2 :size="15" /></button>
        </div>
      </Card>
    </div>
    <Card v-else class="p-8 text-center text-sm text-muted-foreground">
      {{ query ? 'No companies match your search.' : 'No companies yet. Add your first company to get started.' }}
    </Card>
  </div>
</template>
