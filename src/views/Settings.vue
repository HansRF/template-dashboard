<script setup lang="ts">
import { onMounted, reactive, ref } from 'vue'
import Card from '@/components/ui/Card.vue'
import CardHeader from '@/components/ui/CardHeader.vue'
import CardTitle from '@/components/ui/CardTitle.vue'
import CardContent from '@/components/ui/CardContent.vue'
import Button from '@/components/ui/Button.vue'
import { crmSettings, type CrmSettings } from '@/composables/useCrmStore'

const draft = reactive<CrmSettings>({ ...crmSettings.value })
const saved = ref(false)

const applyPreferences = () => {
  const isDark = draft.theme === 'Dark'
    || (draft.theme === 'System' && window.matchMedia('(prefers-color-scheme: dark)').matches)
  document.documentElement.classList.toggle('dark', isDark)
  document.documentElement.lang = draft.language === 'Indonesian' ? 'id' : 'en'
}

const saveChanges = () => {
  Object.assign(crmSettings.value, draft)
  applyPreferences()
  saved.value = true
  window.setTimeout(() => {
    saved.value = false
  }, 2500)
}

onMounted(() => {
  applyPreferences()
})
</script>

<template>
  <div class="space-y-6">
    <div>
      <h1 class="text-xl font-bold tracking-tight">Settings</h1>
      <p class="text-muted-foreground">Manage your application preferences</p>
    </div>

    <p v-if="saved" role="status" class="rounded-md border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800">
      Your settings have been saved.
    </p>

    <Card>
      <CardHeader>
        <CardTitle>Profile Settings</CardTitle>
      </CardHeader>
      <CardContent>
        <form class="space-y-4" @submit.prevent="saveChanges">
            <div class="space-y-2">
              <label for="profile-name" class="text-sm font-medium">Full Name</label>
              <input id="profile-name" v-model="draft.name" type="text" required class="w-full rounded-md border border-input bg-background p-2" />
            </div>
            <div class="space-y-2">
              <label for="profile-email" class="text-sm font-medium">Email Address</label>
              <input id="profile-email" v-model="draft.email" type="email" required class="w-full rounded-md border border-input bg-background p-2" />
            </div>
            <div class="space-y-2">
              <label for="profile-job" class="text-sm font-medium">Job Title</label>
              <input id="profile-job" v-model="draft.jobTitle" type="text" class="w-full rounded-md border border-input bg-background p-2" />
            </div>
            <Button size="sm" type="submit">Save Profile</Button>
        </form>
      </CardContent>
    </Card>

    <Card>
      <CardHeader>
        <CardTitle>Notification Preferences</CardTitle>
      </CardHeader>
      <CardContent>
        <form class="space-y-4" @submit.prevent="saveChanges">
          <label class="flex cursor-pointer items-center justify-between gap-4">
            <span>
              <span class="block font-medium">Email Notifications</span>
              <span class="block text-sm text-muted-foreground">Receive email updates for important events</span>
            </span>
            <input v-model="draft.emailNotifications" type="checkbox" class="h-4 w-4 rounded border-input accent-emerald-600" />
          </label>
          <label class="flex cursor-pointer items-center justify-between gap-4">
            <span>
              <span class="block font-medium">Deal Updates</span>
              <span class="block text-sm text-muted-foreground">Get notified when deals change status</span>
            </span>
            <input v-model="draft.dealUpdates" type="checkbox" class="h-4 w-4 rounded border-input accent-emerald-600" />
          </label>
          <label class="flex cursor-pointer items-center justify-between gap-4">
            <span>
              <span class="block font-medium">Task Reminders</span>
              <span class="block text-sm text-muted-foreground">Receive reminders for upcoming tasks</span>
            </span>
            <input v-model="draft.taskReminders" type="checkbox" class="h-4 w-4 rounded border-input accent-emerald-600" />
          </label>
          <Button size="sm" type="submit">Save Preferences</Button>
        </form>
      </CardContent>
    </Card>

    <Card>
      <CardHeader>
        <CardTitle>Display Settings</CardTitle>
      </CardHeader>
      <CardContent>
        <form class="space-y-4" @submit.prevent="saveChanges">
          <div class="space-y-2">
            <label for="display-theme" class="text-sm font-medium">Theme</label>
            <select id="display-theme" v-model="draft.theme" class="w-full rounded-md border border-input bg-background px-3 py-2">
              <option>Light</option>
              <option>Dark</option>
              <option>System</option>
            </select>
          </div>
          <div class="space-y-2">
            <label for="display-language" class="text-sm font-medium">Language preference</label>
            <select id="display-language" v-model="draft.language" class="w-full rounded-md border border-input bg-background px-3 py-2">
              <option>English</option>
              <option>Indonesian</option>
            </select>
            <p class="text-xs text-muted-foreground">The preference is saved for your workspace. App translations are not included yet.</p>
          </div>
          <Button size="sm" type="submit">Save Display Settings</Button>
        </form>
      </CardContent>
    </Card>
  </div>
</template>
