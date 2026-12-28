import { describe, expect, it } from 'vite-plus/test'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import AppInstallPrompt from '~/components/AppInstallPrompt.vue'

describe('AppInstallPrompt', () => {
  it('renders cleanly inside Nuxt runtime without prompt active', async () => {
    const wrapper = await mountSuspended(AppInstallPrompt)
    expect(wrapper.find('[role="alert"]').exists()).toBe(false)
  })
})