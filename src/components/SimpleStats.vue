<template>
  <div class="simple-stats">
    <div class="stats-card">
      <div class="stats-header">
        <div class="stats-icon" :class="iconVariant">
          <el-icon v-if="icon === 'globe'"><Location /></el-icon>
          <el-icon v-else-if="icon === 'clipboard-list'"><List /></el-icon>
          <el-icon v-else><DataBoard /></el-icon>
        </div>
        <h3 v-if="title" class="stats-title">{{ title }}</h3>
      </div>
      <div class="stats-content">
        <div class="stats-row">
          <span class="stats-label">总数据量</span>
          <span class="stats-value">{{ total.toLocaleString() }}</span>
        </div>
        <div class="stats-row">
          <span class="stats-label">含血缘</span>
          <span class="stats-value large">{{ withLineage.toLocaleString() }}</span>
        </div>
        <div class="stats-row">
          <span class="stats-label">血缘占比</span>
          <div class="progress-container">
            <div class="progress-bar">
              <div 
                class="progress-fill" 
                :class="iconVariant"
                :style="{ width: `${percentage}%` }"
              />
            </div>
            <span class="progress-text" :class="iconVariant">{{ percentage }}%</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { Location, List, DataBoard } from '@element-plus/icons-vue'

interface Props {
  total: number
  withLineage: number
  title?: string
  icon?: 'globe' | 'clipboard-list' | 'database'
  iconVariant?: 'primary' | 'accent'
}

const props = withDefaults(defineProps<Props>(), {
  icon: 'database',
  iconVariant: 'primary'
})

const percentage = computed(() => {
  return props.total > 0 ? Math.round((props.withLineage / props.total) * 1000) / 10 : 0
})
</script>

<style scoped lang="scss">
.simple-stats {
  .stats-card {
    padding: 24px;
    background-color: #ffffff;
    border: 1px solid #dcdfe6;
    border-radius: 8px;
    box-shadow: 0 1px 3px 0 rgba(0, 0, 0, 0.1);
    min-height: 220px;
    
    .stats-header {
      display: flex;
      align-items: center;
      gap: 12px;
      margin-bottom: 16px;
      
      .stats-icon {
        padding: 8px;
        border-radius: 8px;
        background-color: #ecf5ff;
        color: #409eff;
        
        &.accent {
          background-color: rgba(139, 92, 246, 0.1);
          color: #8b5cf6;
        }
      }
      
      .stats-title {
        font-size: 14px;
        font-weight: 500;
        color: #606266;
        margin: 0;
      }
    }
    
    .stats-content {
      .stats-row {
        display: flex;
        justify-content: space-between;
        align-items: baseline;
        margin-bottom: 12px;
        
        &:last-child {
          margin-bottom: 0;
          padding-top: 12px;
          border-top: 1px solid #dcdfe6;
        }
        
        .stats-label {
          font-size: 14px;
          color: #606266;
        }
        
        .stats-value {
          font-size: 24px;
          font-weight: 600;
          color: #303133;
          
          &.large {
            font-size: 20px;
            font-weight: 500;
            color: #8b5cf6;
          }
        }
      }
      
      .progress-container {
        display: flex;
        align-items: center;
        gap: 8px;
        
        .progress-bar {
          height: 8px;
          width: 96px;
          background-color: #f5f7fa;
          border-radius: 4px;
          overflow: hidden;
          
          .progress-fill {
            height: 100%;
            background-color: #409eff;
            border-radius: 4px;
            transition: width 0.3s ease;
            
            &.accent {
              background-color: #8b5cf6;
            }
          }
        }
        
        .progress-text {
          font-size: 18px;
          font-weight: 600;
          color: #409eff;
          
          &.accent {
            color: #8b5cf6;
          }
        }
      }
    }
  }
}

@media (max-width: 768px) {
  .simple-stats .stats-card {
    padding: 16px;
    min-height: 180px;
    
    .stats-content .stats-row .stats-value {
      font-size: 20px;
      
      &.large {
        font-size: 18px;
      }
    }
  }
}
</style>
