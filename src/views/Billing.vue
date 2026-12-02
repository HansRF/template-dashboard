<script setup lang="ts">
import { reactive, ref } from 'vue'
import Card from '@/components/ui/Card.vue'
import CardHeader from '@/components/ui/CardHeader.vue'
import CardTitle from '@/components/ui/CardTitle.vue'
import CardContent from '@/components/ui/CardContent.vue'
import Button from '@/components/ui/Button.vue'
import { CreditCard, Download, Calendar } from 'lucide-vue-next'
import { billingData, downloadCsv } from '@/composables/useCrmStore'

const plans = [
  { name: 'Starter', price: 19 },
  { name: 'Professional', price: 49 },
  { name: 'Business', price: 99 }
]
const invoices = [
  { id: 'INV-001', date: '2026-12-01', amount: 49, status: 'Paid' },
  { id: 'INV-002', date: '2026-11-01', amount: 49, status: 'Paid' },
  { id: 'INV-003', date: '2026-10-01', amount: 49, status: 'Paid' },
  { id: 'INV-004', date: '2026-09-01', amount: 49, status: 'Paid' }
]
const showPlanForm = ref(false)
const showPaymentForm = ref(false)
const selectedPlan = ref(billingData.value.plan)
const paymentDraft = reactive({
  type: billingData.value.paymentType,
  last4: billingData.value.last4,
  expiry: billingData.value.expiry
})
const feedback = ref('')
let feedbackTimer = 0

const setFeedback = (message: string) => {
  feedback.value = message
  window.clearTimeout(feedbackTimer)
  feedbackTimer = window.setTimeout(() => {
    feedback.value = ''
  }, 3000)
}

const savePlan = () => {
  const plan = plans.find((item) => item.name === selectedPlan.value)
  if (!plan) return
  billingData.value.plan = plan.name
  billingData.value.price = plan.price
  showPlanForm.value = false
  setFeedback(`Your plan is now ${plan.name}.`)
}

const savePaymentMethod = () => {
  const last4 = paymentDraft.last4.replace(/\D/g, '').slice(-4)
  if (last4.length !== 4 || !/^(0[1-9]|1[0-2])\/\d{2}$/.test(paymentDraft.expiry)) {
    setFeedback('Enter a valid card ending and expiry date (MM/YY).')
    return
  }
  billingData.value.paymentType = paymentDraft.type
  billingData.value.last4 = last4
  billingData.value.expiry = paymentDraft.expiry
  showPaymentForm.value = false
  setFeedback('Payment method updated for this demo.')
}

const downloadInvoice = (invoice: typeof invoices[number]) => {
  downloadCsv(`${invoice.id}.csv`, [
    ['Invoice', 'Date', 'Amount (USD)', 'Status'],
    [invoice.id, invoice.date, invoice.amount, invoice.status]
  ])
}
</script>

<template>
  <div class="space-y-6">
    <header>
      <h1 class="text-xl font-bold tracking-tight">Billing</h1>
      <p class="text-muted-foreground">Manage your subscription and billing information</p>
    </header>

    <p v-if="feedback" role="status" class="rounded-md border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800">
      {{ feedback }}
    </p>

    <div class="grid gap-6 md:grid-cols-2">
      <Card>
        <CardHeader><CardTitle>Current Plan</CardTitle></CardHeader>
        <CardContent>
          <div class="space-y-4">
            <div>
              <p class="text-2xl font-bold">{{ billingData.plan }}</p>
              <p class="text-muted-foreground">${{ billingData.price }}/{{ billingData.billingCycle }}</p>
            </div>
            <div class="flex items-center gap-2 text-sm text-muted-foreground">
              <Calendar :size="16" />
              <span>Next billing date: {{ billingData.nextBillingDate }}</span>
            </div>
            <Button class="w-full" variant="outline" size="sm" @click="showPlanForm = !showPlanForm">
              {{ showPlanForm ? 'Cancel' : 'Change Plan' }}
            </Button>
            <form v-if="showPlanForm" class="space-y-3 rounded-lg border p-4" @submit.prevent="savePlan">
              <label for="billing-plan" class="block text-sm font-medium">Choose a plan</label>
              <select id="billing-plan" v-model="selectedPlan" class="w-full rounded-md border border-input bg-background px-3 py-2 text-sm">
                <option v-for="plan in plans" :key="plan.name" :value="plan.name">{{ plan.name }} — ${{ plan.price }}/month</option>
              </select>
              <p class="text-xs text-muted-foreground">Demo plan changes are saved in this browser; no payment is processed.</p>
              <Button size="sm" type="submit">Save Plan</Button>
            </form>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader><CardTitle>Payment Method</CardTitle></CardHeader>
        <CardContent>
          <div class="space-y-4">
            <div class="flex items-center gap-3">
              <div class="flex h-8 w-12 items-center justify-center rounded bg-accent"><CreditCard :size="20" /></div>
              <div>
                <p class="font-medium">{{ billingData.paymentType }} •••• {{ billingData.last4 }}</p>
                <p class="text-sm text-muted-foreground">Expires {{ billingData.expiry }}</p>
              </div>
            </div>
            <Button class="w-full" variant="outline" size="sm" @click="showPaymentForm = !showPaymentForm">
              {{ showPaymentForm ? 'Cancel' : 'Update Payment Method' }}
            </Button>
            <form v-if="showPaymentForm" class="space-y-3 rounded-lg border p-4" @submit.prevent="savePaymentMethod">
              <label for="card-type" class="block text-sm font-medium">Card type</label>
              <select id="card-type" v-model="paymentDraft.type" class="w-full rounded-md border border-input bg-background px-3 py-2 text-sm">
                <option>Visa</option>
                <option>Mastercard</option>
                <option>American Express</option>
              </select>
              <div class="grid grid-cols-2 gap-3">
                <label class="text-sm font-medium">Last 4 digits
                  <input v-model="paymentDraft.last4" inputmode="numeric" maxlength="4" pattern="[0-9]{4}" required class="mt-1 w-full rounded-md border border-input bg-background px-3 py-2 text-sm" />
                </label>
                <label class="text-sm font-medium">Expiry (MM/YY)
                  <input v-model="paymentDraft.expiry" placeholder="12/28" pattern="(0[1-9]|1[0-2])/[0-9]{2}" required class="mt-1 w-full rounded-md border border-input bg-background px-3 py-2 text-sm" />
                </label>
              </div>
              <p class="text-xs text-muted-foreground">Demo only: never enter or store a full card number.</p>
              <Button size="sm" type="submit">Save Payment Method</Button>
            </form>
          </div>
        </CardContent>
      </Card>
    </div>

    <Card>
      <CardHeader><CardTitle>Billing History</CardTitle></CardHeader>
      <CardContent>
        <div class="hidden grid-cols-4 gap-4 border-b px-4 py-2 text-sm font-medium text-muted-foreground md:grid">
          <div>Invoice</div><div>Date</div><div>Amount</div><div>Status</div>
        </div>
        <div
          v-for="invoice in invoices"
          :key="invoice.id"
          class="flex flex-col gap-2 rounded-md px-4 py-3 hover:bg-accent md:grid md:grid-cols-4 md:items-center md:gap-4"
        >
          <div class="flex justify-between md:block"><span class="text-sm font-medium text-muted-foreground md:hidden">Invoice</span><span class="font-medium">{{ invoice.id }}</span></div>
          <div class="flex justify-between md:block"><span class="text-sm font-medium text-muted-foreground md:hidden">Date</span><span>{{ invoice.date }}</span></div>
          <div class="flex justify-between md:block"><span class="text-sm font-medium text-muted-foreground md:hidden">Amount</span><span>${{ invoice.amount }}</span></div>
          <div class="flex items-center justify-between md:justify-start">
            <span class="inline-flex items-center rounded-full bg-green-100 px-2 py-1 text-xs font-medium text-green-800">{{ invoice.status }}</span>
            <button @click="downloadInvoice(invoice)" class="rounded p-2 text-slate-500 hover:bg-background" :aria-label="`Download ${invoice.id}`" title="Download invoice">
              <Download :size="16" />
            </button>
          </div>
        </div>
      </CardContent>
    </Card>
  </div>
</template>
