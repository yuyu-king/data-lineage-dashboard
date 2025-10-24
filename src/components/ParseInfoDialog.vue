<template>
  <el-dialog
    v-model="dialogVisible"
    :title="`解析信息 - ${table?.db}.${table?.schema}.${table?.table}`"
    width="600px"
    class="custom-dialog"
    @close="handleClose"
  >
    <div class="parse-info-content">
      <div class="info-section">
        <h4>基本信息</h4>
        <div class="info-grid">
          <div class="info-item">
            <label>数据库:</label>
            <span class="mono-text">{{ table?.db }}</span>
          </div>
          <div class="info-item">
            <label>模式:</label>
            <span class="mono-text">{{ table?.schema }}</span>
          </div>
          <div class="info-item">
            <label>表名:</label>
            <span class="mono-text table-name">{{ table?.table }}</span>
          </div>
          <div class="info-item">
            <label>来源系统:</label>
            <el-tag type="primary" size="small">{{ table?.source }}</el-tag>
          </div>
        </div>
      </div>

      <div class="info-section">
        <h4>解析详情</h4>
        <div class="parse-details">
          <p>{{ table?.parseInfo }}</p>
        </div>
      </div>

      <div class="info-section">
        <h4>血缘状态</h4>
        <div class="lineage-status">
          <el-tag 
            :type="table?.hasLineage ? 'success' : 'info'" 
            size="large"
          >
            {{ table?.hasLineage ? '已包含血缘信息' : '未包含血缘信息' }}
          </el-tag>
          <p v-if="table?.hasLineage" class="status-description">
            该表已成功解析血缘关系，可以查看上下游依赖。
          </p>
          <p v-else class="status-description">
            该表暂未解析血缘关系，请联系数据管理员进行处理。
          </p>
        </div>
      </div>
    </div>
  </el-dialog>
</template>

<script setup lang="ts">
import { computed } from 'vue'

interface Props {
  visible: boolean
  table: {
    db: string
    schema: string
    table: string
    source: string
    parseInfo: string
    hasLineage: boolean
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

const handleClose = () => {
  emit('update:visible', false)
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

.parse-info-content {
  .info-section {
    margin-bottom: 24px;
    
    &:last-child {
      margin-bottom: 0;
    }
    
    h4 {
      font-size: 16px;
      font-weight: 600;
      color: #303133;
      margin: 0 0 12px 0;
      padding-bottom: 8px;
      border-bottom: 1px solid #e4e7ed;
    }
    
    .info-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
      gap: 16px;
      
      .info-item {
        display: flex;
        flex-direction: column;
        gap: 4px;
        
        label {
          font-size: 14px;
          font-weight: 500;
          color: #606266;
        }
        
        .mono-text {
          font-family: 'Monaco', 'Menlo', 'Ubuntu Mono', monospace;
          font-size: 13px;
          color: #303133;
          
          &.table-name {
            font-weight: 500;
          }
        }
      }
    }
    
    .parse-details {
      p {
        font-size: 14px;
        line-height: 1.6;
        color: #303133;
        margin: 0;
        padding: 12px;
        background-color: #f5f7fa;
        border-radius: 6px;
        border-left: 4px solid #409eff;
      }
    }
    
    .lineage-status {
      display: flex;
      flex-direction: column;
      gap: 12px;
      
      .status-description {
        font-size: 14px;
        color: #606266;
        margin: 0;
        line-height: 1.5;
      }
    }
  }
}

@media (max-width: 768px) {
  .parse-info-content .info-section .info-grid {
    grid-template-columns: 1fr;
  }
}
</style>
