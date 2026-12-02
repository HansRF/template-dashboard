<script setup lang="ts">
import { computed, reactive, ref } from 'vue'
import { useRoute } from 'vue-router'
import Card from '@/components/ui/Card.vue'
import Button from '@/components/ui/Button.vue'
import { Search, Plus, Mail, Phone, Pencil, Trash2, X } from 'lucide-vue-next'
import { createId, crmData, type Contact } from '@/composables/useCrmStore'

const query = ref('')
const showForm = ref(false)
const editingId = ref<string | null>(null)
const form = reactive({ name: '', role: '', company: '', email: '', phone: '' })
if (useRoute().query.create === '1') showForm.value = true
const visibleContacts = computed(() => crmData.value.contacts.filter((contact) =>
  `${contact.name} ${contact.role} ${contact.company} ${contact.email}`.toLowerCase().includes(query.value.toLowerCase())
))

const resetForm = () => {
  Object.assign(form, { name: '', role: '', company: '', email: '', phone: '' })
  editingId.value = null
  showForm.value = false
}

const startEdit = (contact: Contact) => {
  Object.assign(form, contact)
  editingId.value = contact.id
  showForm.value = true
}

const saveContact = () => {
  const values = { name: form.name.trim(), role: form.role.trim(), company: form.company.trim(), email: form.email.trim(), phone: form.phone.trim() }
  if (!values.name || !values.email) return
  if (editingId.value) {
    const contact = crmData.value.contacts.find((item) => item.id === editingId.value)
    if (contact) Object.assign(contact, values)
  } else {
    crmData.value.contacts.unshift({ id: createId('contact'), ...values })
  }
  resetForm()
}

const deleteContact = (contact: Contact) => {
  if (!window.confirm(`Delete ${contact.name}?`)) return
  crmData.value.contacts = crmData.value.contacts.filter((item) => item.id !== contact.id)
}
</script>

<template>
  <div class="space-y-6">
    <div class="flex flex-wrap items-center justify-between gap-4">
      <div>
        <h1 class="text-xl font-bold tracking-tight">Contacts</h1>
        <p class="text-muted-foreground">Manage your contact relationships</p>
      </div>
      <Button size="sm" @click="showForm = !showForm; editingId = null">
        <Plus class="mr-2 h-4 w-4" />
        Add Contact
      </Button>
    </div>

    <Card v-if="showForm" class="p-5">
      <div class="mb-4 flex items-center justify-between">
        <h2 class="font-semibold">{{ editingId ? 'Edit contact' : 'Add contact' }}</h2>
        <button class="rounded p-1 text-slate-400 hover:bg-slate-100" aria-label="Close form" @click="resetForm"><X :size="18" /></button>
      </div>
      <form class="grid gap-3 sm:grid-cols-2" @submit.prevent="saveContact">
        <input v-model="form.name" required placeholder="Full name" class="rounded-md border border-input bg-background px-3 py-2 text-sm" />
        <input v-model="form.role" placeholder="Job title" class="rounded-md border border-input bg-background px-3 py-2 text-sm" />
        <input v-model="form.company" placeholder="Company" class="rounded-md border border-input bg-background px-3 py-2 text-sm" />
        <input v-model="form.email" type="email" required placeholder="Email address" class="rounded-md border border-input bg-background px-3 py-2 text-sm" />
        <input v-model="form.phone" placeholder="Phone number" class="rounded-md border border-input bg-background px-3 py-2 text-sm sm:col-span-2" />
        <div class="flex gap-2 sm:col-span-2">
          <Button size="sm" type="submit">{{ editingId ? 'Save contact' : 'Create contact' }}</Button>
          <Button size="sm" type="button" variant="outline" @click="resetForm">Cancel</Button>
        </div>
      </form>
    </Card>

    <Card>
      <div class="flex items-center gap-2 p-4">
        <Search class="h-4 w-4 text-muted-foreground" />
        <input v-model="query" type="search" placeholder="Search contacts..." class="flex-1 bg-transparent text-sm outline-none" />
      </div>
    </Card>

    <div v-if="visibleContacts.length" class="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      <Card v-for="contact in visibleContacts" :key="contact.id" class="p-5">
        <div class="flex items-start gap-4">
          <div class="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary/10">
            <span class="font-semibold text-primary">{{ contact.name.split(' ').map((part) => part[0]).slice(0, 2).join('').toUpperCase() }}</span>
          </div>
          <div class="min-w-0 flex-1">
            <h3 class="truncate font-semibold">{{ contact.name }}</h3>
            <p class="truncate text-sm text-muted-foreground">{{ contact.role }}{{ contact.role && contact.company ? ' at ' : '' }}{{ contact.company }}</p>
            <div class="mt-3 space-y-2">
              <a :href="`mailto:${contact.email}`" class="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary">
                <Mail class="h-3 w-3 shrink-0" /><span class="truncate">{{ contact.email }}</span>
              </a>
              <a :href="`tel:${contact.phone}`" class="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary">
                <Phone class="h-3 w-3 shrink-0" /><span>{{ contact.phone || 'No phone number' }}</span>
              </a>
            </div>
          </div>
        </div>
        <div class="mt-4 flex justify-end gap-1 border-t pt-3">
          <button class="rounded-md p-2 text-slate-400 hover:bg-slate-100 hover:text-slate-700" :aria-label="`Edit ${contact.name}`" @click="startEdit(contact)"><Pencil :size="15" /></button>
          <button class="rounded-md p-2 text-slate-400 hover:bg-rose-50 hover:text-rose-600" :aria-label="`Delete ${contact.name}`" @click="deleteContact(contact)"><Trash2 :size="15" /></button>
        </div>
      </Card>
    </div>
    <Card v-else class="p-8 text-center text-sm text-muted-foreground">
      {{ query ? 'No contacts match your search.' : 'No contacts yet. Add your first contact to get started.' }}
    </Card>
  </div>
</template>
