<script setup lang="ts">
defineProps<{ code: string; link: string }>()

// sRGB values of the Display P3 design tokens, which mail clients do not support
const heading = "'Exo 2', Arial, sans-serif"
const text = 'Poppins, Arial, sans-serif'
</script>

<template>
  <EHtml lang="en">
    <EHead />
    <EBody :style="{ backgroundColor: '#0f1212', color: '#edf0f5', fontFamily: text, margin: '0', padding: '48px 16px' }">
      <EContainer :style="{ maxWidth: '400px', backgroundColor: '#171b1b', borderRadius: '32px', padding: '48px 32px', textAlign: 'center' }">
        <EText :style="{ fontFamily: heading, fontSize: '24px', fontWeight: '500', lineHeight: '40px', margin: '0 0 24px' }">
          <EImg src="cid:logo" width="40" height="40" alt="" :style="{ display: 'inline-block', verticalAlign: 'middle', marginRight: '12px' }" />
          <span style="vertical-align: middle">UnPsy</span>
        </EText>
        <EText :style="{ color: '#9aa5b8', fontSize: '14px', margin: '0 0 24px' }">Your sign-in code</EText>
        <EText :style="{ fontFamily: heading, fontSize: '48px', fontWeight: '300', lineHeight: '56px', letterSpacing: '4px', margin: '0 0 24px' }">{{ code }}</EText>
        <EButton :href="link" :style="{ backgroundColor: '#37b1a7', color: '#0f1212', borderRadius: '999px', padding: '12px 24px', fontSize: '14px', fontWeight: '500' }">Sign in to UnPsy</EButton>
        <EText :style="{ color: '#9aa5b8', fontSize: '14px', lineHeight: '20px', margin: '24px 0 0' }"
          >The code and link work once and expire in 10 minutes. If you did not ask for them, ignore this email.</EText
        >
      </EContainer>
    </EBody>
  </EHtml>
</template>