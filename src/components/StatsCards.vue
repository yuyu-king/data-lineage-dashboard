<template>
  <div class="stats-cards">
    <div class="stats-card">
      <div class="stats-header">
        <div class="stats-icon">
          <el-icon><DataBoard /></el-icon>
        </div>
        <h3 class="stats-title">表统计</h3>
      </div>
      <div class="stats-content">
        <div class="stats-row">
          <span class="stats-label">总数据量</span>
          <span class="stats-value">{{ tableStats.total.toLocaleString() }}</span>
        </div>
        <div class="stats-row">
          <span class="stats-label">含血缘</span>
          <span class="stats-value large">{{ tableStats.withLineage.toLocaleString() }}</span>
        </div>
        <div class="stats-row">
          <span class="stats-label">血缘占比</span>
          <div class="progress-container">
            <div class="progress-bar">
              <div 
                class="progress-fill" 
                :style="{ width: `${tableStats.percentage}%` }"
              />
            </div>
            <span class="progress-text">{{ tableStats.percentage }}%</span>
          </div>
        </div>
      </div>
    </div>

    <div class="stats-card">
      <div class="stats-header">
        <div class="stats-icon accent">
          <el-icon><Connection /></el-icon>
        </div>
        <h3 class="stats-title">字段统计</h3>
      </div>
      <div class="stats-content">
        <div class="stats-row">
          <span class="stats-label">总数据量</span>
          <span class="stats-value">{{ fieldStats.total.toLocaleString() }}</span>
        </div>
        <div class="stats-row">
          <span class="stats-label">含血缘</span>
          <span class="stats-value large">{{ fieldStats.withLineage.toLocaleString() }}</span>
        </div>
        <div class="stats-row">
          <span class="stats-label">血缘占比</span>
          <div class="progress-container">
            <div class="progress-bar">
              <div 
                class="progress-fill accent" 
                :style="{ width: `${fieldStats.percentage}%` }"
              />
            </div>
            <span class="progress-text accent">{{ fieldStats.percentage }}%</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { storeToRefs } from 'pinia'
import { useAAArchitectureStore } from '@/stores/aaArchitecture'

const aaArchitectureStore = useAAArchitectureStore()
const { selectedArchitecture } = storeToRefs(aaArchitectureStore)

// 根据AA架构筛选条件返回不同的统计数据
const getStatsByArchitecture = (architecture: string) => {
  const statsData = {
    "all": {
      tableStats: { total: 15234, withLineage: 12456, percentage: 81.8 },
      fieldStats: { total: 234567, withLineage: 189234, percentage: 80.7 }
    },
    "layer1": {
      tableStats: { total: 5234, withLineage: 4567, percentage: 87.3 },
      fieldStats: { total: 85678, withLineage: 74234, percentage: 86.6 }
    },
    "layer2": {
      tableStats: { total: 6543, withLineage: 5234, percentage: 80.0 },
      fieldStats: { total: 98765, withLineage: 78912, percentage: 79.9 }
    },
    "layer3": {
      tableStats: { total: 3457, withLineage: 2655, percentage: 76.8 },
      fieldStats: { total: 50124, withLineage: 36088, percentage: 72.0 }
    }
  }
  
  return statsData[architecture as keyof typeof statsData] || statsData["all"]
}

const stats = computed(() => {
  return getStatsByArchitecture(selectedArchitecture.value)
})

const tableStats = computed(() => stats.value.tableStats)
const fieldStats = computed(() => stats.value.fieldStats)
</script>

<style scoped lang="scss">
.stats-cards {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
  
  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
}

.stats-card {
  padding: 24px;
  background-color: #ffffff;
  border: 1px solid #dcdfe6;
  border-radius: 8px;
  box-shadow: 0 1px 3px 0 rgba(0, 0, 0, 0.1);
  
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
</style>