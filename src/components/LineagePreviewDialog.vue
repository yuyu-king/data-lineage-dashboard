<template>
  <el-dialog
    v-model="dialogVisible"
    title="血缘预览 - 一跳关系"
    width="800px"
    class="custom-dialog"
    @close="handleClose"
  >
    <div class="lineage-content">
      <div class="lineage-flow">
        <!-- 上游表 -->
        <div class="upstream-section">
          <div class="section-header">
            <div class="section-indicator primary"></div>
            <h3>上游表 (Upstream)</h3>
          </div>
          <div class="tables-list">
            <div 
              v-for="(table, index) in upstreamTables" 
              :key="index"
              class="table-card"
            >
              <div class="table-info">
                <el-icon class="table-icon"><DataBoard /></el-icon>
                <div class="table-details">
                  <div class="table-name">{{ table.table }}</div>
                  <div class="table-schema">{{ table.db }}.{{ table.schema }}</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- 箭头和当前表 -->
        <div class="center-section">
            <el-icon class="flow-arrow"><ArrowRight /></el-icon>
            <div class="current-table">
              <el-icon class="current-icon"><DataBoard /></el-icon>
            <div class="current-details">
              <div class="current-name">{{ table?.table }}</div>
              <div class="current-schema">{{ table?.db }}.{{ table?.schema }}</div>
            </div>
            <el-tag type="primary" size="small" class="current-tag">当前表</el-tag>
          </div>
            <el-icon class="flow-arrow"><ArrowRight /></el-icon>
        </div>

        <!-- 下游表 -->
        <div class="downstream-section">
          <div class="section-header">
            <div class="section-indicator accent"></div>
            <h3>下游表 (Downstream)</h3>
          </div>
          <div class="tables-list">
            <div 
              v-for="(table, index) in downstreamTables" 
              :key="index"
              class="table-card"
            >
              <div class="table-info">
                <el-icon class="table-icon accent"><DataBoard /></el-icon>
                <div class="table-details">
                  <div class="table-name">{{ table.table }}</div>
                  <div class="table-schema">{{ table.db }}.{{ table.schema }}</div>
                </div>
              </div>
            </div>
          </div>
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

const upstreamTables = [
  { db: "source_db", schema: "raw", table: "raw_users" },
  { db: "source_db", schema: "raw", table: "raw_profiles" },
]

const downstreamTables = [
  { db: "analytics_db", schema: "mart", table: "user_summary" },
  { db: "reporting_db", schema: "reports", table: "user_report" },
]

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

.lineage-content {
  .lineage-flow {
    display: flex;
    align-items: center;
    gap: 24px;
    min-height: 200px;
    
    .upstream-section,
    .downstream-section {
      flex: 1;
      
      .section-header {
        display: flex;
        align-items: center;
        gap: 8px;
        margin-bottom: 12px;
        
        .section-indicator {
          width: 4px;
          height: 32px;
          border-radius: 2px;
          
          &.primary {
            background-color: #409eff;
          }
          
          &.accent {
            background-color: #8b5cf6;
          }
        }
        
        h3 {
          font-size: 14px;
          font-weight: 600;
          color: #303133;
          margin: 0;
        }
      }
      
      .tables-list {
        display: flex;
        flex-direction: column;
        gap: 8px;
        
        .table-card {
          padding: 12px;
          background-color: #f5f7fa;
          border: 1px solid #dcdfe6;
          border-radius: 8px;
          
          .table-info {
            display: flex;
            align-items: center;
            gap: 8px;
            
            .table-icon {
              color: #409eff;
              
              &.accent {
                color: #8b5cf6;
              }
            }
            
            .table-details {
              flex: 1;
              
              .table-name {
                font-family: 'Monaco', 'Menlo', 'Ubuntu Mono', monospace;
                font-size: 13px;
                font-weight: 500;
                color: #303133;
              }
              
              .table-schema {
                font-size: 12px;
                color: #606266;
                margin-top: 2px;
              }
            }
          }
        }
      }
    }
    
    .center-section {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 16px;
      min-width: 200px;
      
      .flow-arrow {
        font-size: 24px;
        color: #606266;
      }
      
      .current-table {
        padding: 16px;
        background-color: rgba(59, 130, 246, 0.1);
        border: 2px solid #409eff;
        border-radius: 8px;
        text-align: center;
        min-width: 160px;
        
        .current-icon {
          font-size: 24px;
          color: #409eff;
          margin-bottom: 8px;
        }
        
        .current-details {
          margin-bottom: 8px;
          
          .current-name {
            font-family: 'Monaco', 'Menlo', 'Ubuntu Mono', monospace;
            font-size: 14px;
            font-weight: 600;
            color: #303133;
          }
          
          .current-schema {
            font-size: 12px;
            color: #606266;
            margin-top: 2px;
          }
        }
        
        .current-tag {
          font-size: 12px;
        }
      }
    }
  }
}

@media (max-width: 768px) {
  .lineage-content .lineage-flow {
    flex-direction: column;
    gap: 16px;
    
    .center-section {
      min-width: auto;
      width: 100%;
      
      .current-table {
        min-width: auto;
        width: 100%;
      }
    }
  }
}
</style>
