<template>
  <div class="tasks-tab">
    <!-- 统计和图表 -->
    <div class="stats-section">
      <div class="stats-card">
        <SimpleStats
          :total="total"
          :with-lineage="withLineage"
          title="任务统计"
          icon="clipboard-list"
          icon-variant="accent"
        />
      </div>
      <div class="chart-card">
        <SourceDistribution />
      </div>
    </div>

    <!-- 筛选条件 -->
    <div class="filters-card">
      <div class="filters-content">
        <div class="filter-item">
          <label>任务名称</label>
          <el-input
            v-model="filters.name"
            placeholder="模糊搜索..."
            clearable
          />
        </div>
        <div class="filter-item">
          <label>应用ID</label>
          <el-input
            v-model="filters.appId"
            placeholder="模糊搜索..."
            clearable
          />
        </div>
        <div class="filter-item">
          <label>来源系统</label>
          <el-select
            v-model="filters.source"
            placeholder="选择来源..."
            clearable
          >
            <el-option label="全部" value="all" />
            <el-option label="MySQL" value="MySQL" />
            <el-option label="PostgreSQL" value="PostgreSQL" />
            <el-option label="Oracle" value="Oracle" />
          </el-select>
        </div>
      </div>
    </div>

    <!-- 任务表格 -->
    <div class="table-card">
      <el-table
        :data="filteredTasks"
        class="custom-table"
        stripe
        border
      >
        <el-table-column prop="name" label="任务名称" width="150">
          <template #default="{ row }">
            <span class="mono-text">{{ row.name }}</span>
          </template>
        </el-table-column>
        <el-table-column prop="product" label="产品" width="120" />
        <el-table-column prop="subProduct" label="子产品" width="120" />
        <el-table-column prop="module" label="模块" width="120" />
        <el-table-column prop="appId" label="应用ID" width="100" />
        <el-table-column prop="parseInfo" label="原始解析信息" width="120">
          <template #default="{ row }">
            <el-button
              type="text"
              size="small"
              @click="handleParseInfo(row)"
            >
              详情
            </el-button>
          </template>
        </el-table-column>
        <el-table-column prop="source" label="来源系统" width="120">
          <template #default="{ row }">
            <el-tag type="primary" size="small">
              {{ row.source }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="hasLineage" label="是否包含血缘" width="140">
          <template #default="{ row }">
            <el-tag 
              :type="row.hasLineage ? 'success' : 'info'" 
              size="small"
            >
              {{ row.hasLineage ? '已包含' : '未包含' }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column label="血缘预览" width="120">
          <template #default="{ row }">
            <el-button
              type="text"
              size="small"
              @click="handleLineagePreview(row)"
            >
              <el-icon><View /></el-icon>
              血缘预览
            </el-button>
          </template>
        </el-table-column>
      </el-table>
    </div>

    <!-- 对话框 -->
    <LineagePreviewDialog 
      v-model:visible="lineageDialogVisible"
      :table="selectedTask"
    />
    <ParseInfoDialog 
      v-model:visible="parseInfoDialogVisible"
      :table="selectedTask"
    />
  </div>
</template>

<script setup lang="ts">
import { ref, computed, reactive } from 'vue'
import SimpleStats from './SimpleStats.vue'
import SourceDistribution from './SourceDistribution.vue'
import LineagePreviewDialog from './LineagePreviewDialog.vue'
import ParseInfoDialog from './ParseInfoDialog.vue'

const mockTasks = [
  { 
    name: "用户同步", 
    product: "用户管理", 
    subProduct: "用户中心", 
    module: "用户认证", 
    appId: "APP-001", 
    parseInfo: "用户数据同步任务", 
    source: "MySQL", 
    hasLineage: true, 
    db: "production_db", 
    schema: "public", 
    table: "users", 
    url: "" 
  },
  { 
    name: "订单汇总", 
    product: "电商平台", 
    subProduct: "订单系统", 
    module: "订单处理", 
    appId: "APP-002", 
    parseInfo: "订单数据汇总任务", 
    source: "PostgreSQL", 
    hasLineage: true, 
    db: "analytics_db", 
    schema: "warehouse", 
    table: "orders", 
    url: "" 
  },
  { 
    name: "商品清洗", 
    product: "商品管理", 
    subProduct: "商品中心", 
    module: "商品信息", 
    appId: "APP-003", 
    parseInfo: "商品数据清洗任务", 
    source: "Oracle", 
    hasLineage: false, 
    db: "legacy_db", 
    schema: "legacy", 
    table: "products", 
    url: "" 
  },
]

const filters = reactive({
  name: '',
  appId: '',
  source: 'all',
})

const selectedTask = ref(null)
const lineageDialogVisible = ref(false)
const parseInfoDialogVisible = ref(false)

const filteredTasks = computed(() => {
  return mockTasks.filter(item =>
    (filters.name ? item.name.toLowerCase().includes(filters.name.toLowerCase()) : true) &&
    (filters.appId ? item.appId.toLowerCase().includes(filters.appId.toLowerCase()) : true) &&
    (filters.source !== 'all' ? item.source === filters.source : true)
  )
})

const total = computed(() => filteredTasks.value.length)
const withLineage = computed(() => filteredTasks.value.filter(i => i.hasLineage).length)

const handleLineagePreview = (task: any) => {
  selectedTask.value = task
  lineageDialogVisible.value = true
}

const handleParseInfo = (task: any) => {
  selectedTask.value = task
  parseInfoDialogVisible.value = true
}
</script>

<style scoped lang="scss">
.tasks-tab {
  .stats-section {
    display: grid;
    grid-template-columns: 1fr 2fr;
    gap: 24px;
    margin-bottom: 24px;
    
    @media (max-width: 1024px) {
      grid-template-columns: 1fr;
    }
  }
  
  .filters-card,
  .table-card {
    background-color: #ffffff;
    border: 1px solid #dcdfe6;
    border-radius: 8px;
    box-shadow: 0 1px 3px 0 rgba(0, 0, 0, 0.1);
    margin-bottom: 24px;
  }
  
  .filters-card {
    padding: 24px;
    
    .filters-content {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
      gap: 16px;
      
      .filter-item {
        display: flex;
        flex-direction: column;
        gap: 8px;
        
        label {
          font-size: 14px;
          font-weight: 500;
          color: #606266;
        }
      }
    }
  }
  
  .table-card {
    .custom-table {
      :deep(.el-table__header) {
        th {
          background-color: #f5f7fa;
          color: #606266;
          font-weight: 500;
        }
      }
      
      .mono-text {
        font-family: 'Monaco', 'Menlo', 'Ubuntu Mono', monospace;
        font-size: 13px;
        color: #303133;
      }
    }
  }
}

@media (max-width: 768px) {
  .tasks-tab .filters-card .filters-content {
    grid-template-columns: 1fr;
  }
}
</style>
