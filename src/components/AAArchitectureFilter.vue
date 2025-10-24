<template>
  <div class="aa-architecture-filter">
    <el-select
      :model-value="modelValue"
      @update:model-value="$emit('update:modelValue', $event)"
      @change="$emit('change', $event)"
      placeholder="选择AA架构"
      size="default"
      style="width: 200px"
    >
      <el-option
        v-for="option in architectureOptions"
        :key="option.value"
        :label="option.label"
        :value="option.value"
      />
    </el-select>
  </div>
</template>

<script setup lang="ts">
interface Props {
  modelValue: string
}

interface Emits {
  (e: 'update:modelValue', value: string): void
  (e: 'change', value: string): void
}

defineProps<Props>()
defineEmits<Emits>()

const architectureOptions = [
  { label: '全部', value: 'all' },
  { label: 'Layer 1', value: 'layer1' },
  { label: 'Layer 2', value: 'layer2' },
  { label: 'Layer 3', value: 'layer3' },
]
</script>

<style scoped lang="scss">
.aa-architecture-filter {
  // 样式已在 Element Plus 中定义
}
</style>
