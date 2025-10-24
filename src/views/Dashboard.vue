<template>
  <div class="dashboard">
    <!-- 头部 -->
    <header class="dashboard-header">
      <div class="container">
        <div class="header-content">
          <div class="header-title">
            <h1>数据血缘运营看板</h1>
            <p>Data Lineage Operations Dashboard</p>
          </div>
          <AAArchitectureFilter 
            v-model="selectedArchitecture"
            @change="handleArchitectureChange"
          />
        </div>
      </div>
    </header>

    <!-- 主要内容 -->
    <main class="dashboard-main">
      <div class="container">
        <el-tabs v-model="activeTab" class="dashboard-tabs">
          <el-tab-pane label="数据表" name="tables">
            <div class="tables-content">
              <!-- 统计卡片和来源分布 -->
              <div class="stats-section">
                <div class="stats-cards">
                  <StatsCards />
                </div>
                <div class="source-distribution">
                  <SourceDistribution />
                </div>
              </div>

              <!-- 筛选条件 -->
              <DataFilters />

              <!-- 数据表格 -->
              <DataTable />
            </div>
          </el-tab-pane>

          <el-tab-pane label="API" name="api">
            <ApiTab />
          </el-tab-pane>

          <el-tab-pane label="任务" name="tasks">
            <TasksTab />
          </el-tab-pane>
        </el-tabs>
      </div>
    </main>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { storeToRefs } from 'pinia'
import { useAAArchitectureStore } from '@/stores/aaArchitecture'
import AAArchitectureFilter from '@/components/AAArchitectureFilter.vue'
import StatsCards from '@/components/StatsCards.vue'
import SourceDistribution from '@/components/SourceDistribution.vue'
import DataFilters from '@/components/DataFilters.vue'
import DataTable from '@/components/DataTable.vue'
import ApiTab from '@/components/ApiTab.vue'
import TasksTab from '@/components/TasksTab.vue'

const aaArchitectureStore = useAAArchitectureStore()
const { selectedArchitecture } = storeToRefs(aaArchitectureStore)

const activeTab = ref('tables')

const handleArchitectureChange = (value: string) => {
  aaArchitectureStore.setSelectedArchitecture(value)
}
</script>

<style scoped lang="scss">
.dashboard {
  min-height: 100vh;
  background-color: #f5f7fa;
}

.dashboard-header {
  border-bottom: 1px solid #dcdfe6;
  background-color: #f5f7fa;
  
  .container {
    max-width: 1200px;
    margin: 0 auto;
    padding: 0 24px;
  }
  
  .header-content {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 16px 0;
  }
  
  .header-title {
    h1 {
      font-size: 24px;
      font-weight: 600;
      color: #303133;
      margin: 0;
    }
    
    p {
      font-size: 14px;
      color: #606266;
      margin: 4px 0 0 0;
    }
  }
}

.dashboard-main {
  .container {
    max-width: 1200px;
    margin: 0 auto;
    padding: 24px;
  }
}

.dashboard-tabs {
  :deep(.el-tabs__header) {
    background-color: #f5f7fa;
    border: 1px solid #dcdfe6;
    border-radius: 8px;
    margin-bottom: 24px;
  }
  
  :deep(.el-tabs__nav-wrap) {
    padding: 0 16px;
  }
  
  :deep(.el-tabs__item) {
    padding: 0 20px;
    height: 48px;
    line-height: 48px;
  }
}

.tables-content {
  .stats-section {
    display: grid;
    grid-template-columns: 2fr 1fr;
    gap: 24px;
    margin-bottom: 24px;
    
    @media (max-width: 1024px) {
      grid-template-columns: 1fr;
    }
  }
}

@media (max-width: 768px) {
  .dashboard-header .container {
    padding: 0 16px;
  }
  
  .dashboard-main .container {
    padding: 16px;
  }
  
  .header-content {
    flex-direction: column;
    align-items: flex-start;
    gap: 16px;
  }
}
</style>
