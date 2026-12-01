<script setup lang="ts">
const props = withDefaults(defineProps<{
  strength?: number
  max?: number
}>(), {
  strength: 0.18,
  max: 12
})

const root = ref<HTMLElement | null>(null)
let frame = 0
let targetX = 0
let targetY = 0
let currentX = 0
let currentY = 0
let enabled = false

function apply() {
  if (!root.value) return
  const dx = targetX - currentX
  const dy = targetY - currentY
  currentX += dx * 0.18
  currentY += dy * 0.18

  if (Math.abs(dx) < 0.05 && Math.abs(dy) < 0.05) {
    currentX = targetX
    currentY = targetY
    root.value.style.translate = targetX === 0 && targetY === 0
      ? ''
      : `${currentX.toFixed(2)}px ${currentY.toFixed(2)}px`
    frame = 0
    return
  }

  root.value.style.translate = `${currentX.toFixed(2)}px ${currentY.toFixed(2)}px`
  frame = requestAnimationFrame(apply)
}

function start() {
  if (!frame) frame = requestAnimationFrame(apply)
}

function onPointerMove(event: PointerEvent) {
  if (!enabled || event.pointerType !== 'mouse' || !root.value) return
  const rect = root.value.getBoundingClientRect()
  const offsetX = event.clientX - (rect.left + rect.width / 2)
  const offsetY = event.clientY - (rect.top + rect.height / 2)
  targetX = Math.max(-props.max, Math.min(props.max, offsetX * props.strength))
  targetY = Math.max(-props.max, Math.min(props.max, offsetY * props.strength))
  start()
}

function reset() {
  targetX = 0
  targetY = 0
  start()
}

onMounted(() => {
  enabled = !window.matchMedia('(prefers-reduced-motion: reduce)').matches
})

onBeforeUnmount(() => {
  cancelAnimationFrame(frame)
})
</script>

<template>
  <span
    ref="root"
    class="magnetic-hover"
    @pointermove="onPointerMove"
    @pointerleave="reset"
    @focusout="reset"
  >
    <slot />
  </span>
</template>

<style scoped>
.magnetic-hover {
  display: inline-flex;
  will-change: translate;
}
</style>
