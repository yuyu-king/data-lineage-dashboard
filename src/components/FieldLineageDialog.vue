<template>
  <el-dialog
    v-model="dialogVisible"
    :title="`字段血缘 - ${table?.db}.${table?.schema}.${table?.table}`"
    width="1000px"
    class="custom-dialog"
    @close="handleClose"
  >
    <div class="field-lineage-content">
      <div v-if="selectedFields.length > 0" class="batch-actions">
        <span class="selected-count">已选择 {{ selectedFields.length }} 个字段</span>
          <el-button
            type="primary"
            size="small"
            @click="handleBatchFieldLineage"
          >
            <el-icon><User /></el-icon>
            批量查看血缘
          </el-button>
      </div>

      <el-table
        :data="mockFields"
        @selection-change="handleSelectionChange"
        class="fields-table"
        stripe
        border
      >
        <el-table-column type="selection" width="55" />
        <el-table-column prop="name" label="字段名" width="150">
          <template #default="{ row }">
            <span class="field-name">{{ row.name }}</span>
          </template>
        </el-table-column>
        <el-table-column prop="description" label="字段描述" />
        <el-table-column prop="hasLineage" label="血缘状态" width="120">
          <template #default="{ row }">
            <el-tag 
              :type="row.hasLineage ? 'success' : 'info'" 
              size="small"
            >
              {{ row.hasLineage ? '已包含' : '未包含' }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column label="操作" width="150">
          <template #default="{ row }">
            <el-button
              type="text"
              size="small"
              :disabled="!row.hasLineage"
              @click="handleFieldPreview(row)"
            >
              <el-icon><View /></el-icon>
              血缘预览
            </el-button>
          </template>
        </el-table-column>
      </el-table>
    </div>
  </el-dialog>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'

interface Props {
  visible: boolean
  table: {
    db: string
    schema: string
    table: string
  } | null
}

interface Emits {
  (e: 'update:visible', value: boolean): void
}

const props = defineProps<Props>()
const emit = defineEmits<Emits>()

const dialogVisible = computed({
  get: () => props.visible,
  set: (value) => emit('update:visible', value)
})

const selectedFields = ref([])

const mockFields = [
  { name: "id", description: "用户唯一标识", hasLineage: true },
  { name: "username", description: "用户名", hasLineage: true },
  { name: "email", description: "电子邮箱", hasLineage: true },
  { name: "created_at", description: "创建时间", hasLineage: true },
  { name: "updated_at", description: "更新时间", hasLineage: false },
  { name: "status", description: "用户状态", hasLineage: true },
]

const handleSelectionChange = (selection: any[]) => {
  selectedFields.value = selection
}

const handleFieldPreview = (field: any) => {
  console.log('查看字段血缘:', field)
}

const handleBatchFieldLineage = () => {
  console.log('批量查看字段血缘:', selectedFields.value)
}

const handleClose = () => {
  emit('update:visible', false)
  selectedFields.value = []
}
</script>

<style scoped lang="scss">
.custom-dialog {
  :deep(.el-dialog__header) {
    border-bottom: 1px solid #dcdfe6;
    padding-bottom: 16px;
    margin-bottom: 20px;
  }
}

.field-lineage-content {
  .batch-actions {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 16px;
    padding: 12px 16px;
    background-color: #f5f7fa;
    border-radius: 6px;
    
    .selected-count {
      font-size: 14px;
      color: #606266;
    }
  }
  
  .fields-table {
    :deep(.el-table__header) {
      th {
        background-color: #f5f7fa;
        color: #606266;
        font-weight: 500;
      }
    }
    
    .field-name {
      font-family: 'Monaco', 'Menlo', 'Ubuntu Mono', monospace;
      font-size: 13px;
      font-weight: 500;
      color: #303133;
    }
  }
}

@media (max-width: 768px) {
  .field-lineage-content .batch-actions {
    flex-direction: column;
    gap: 12px;
    align-items: stretch;
  }
}
</style>
