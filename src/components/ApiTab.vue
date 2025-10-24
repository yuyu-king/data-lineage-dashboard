<template>
  <div class="api-tab">
    <!-- 统计和图表 -->
    <div class="stats-section">
      <div class="stats-card">
        <SimpleStats
          :total="total"
          :with-lineage="withLineage"
          title="API统计"
          icon="globe"
          icon-variant="primary"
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
          <label>API KEY</label>
          <el-input
            v-model="filters.apiKey"
            placeholder="模糊搜索..."
            clearable
          />
        </div>
        <div class="filter-item">
          <label>URL</label>
          <el-input
            v-model="filters.url"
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

    <!-- API 表格 -->
    <div class="table-card">
      <el-table
        :data="filteredApis"
        class="custom-table"
        stripe
        border
      >
        <el-table-column prop="apiKey" label="API KEY" width="150">
          <template #default="{ row }">
            <span class="mono-text">{{ row.apiKey }}</span>
          </template>
        </el-table-column>
        <el-table-column prop="url" label="URL" />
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
      :table="selectedApi"
    />
    <ParseInfoDialog 
      v-model:visible="parseInfoDialogVisible"
      :table="selectedApi"
    />
  </div>
</template>

<script setup lang="ts">
import { ref, computed, reactive } from 'vue'
import SimpleStats from './SimpleStats.vue'
import SourceDistribution from './SourceDistribution.vue'
import LineagePreviewDialog from './LineagePreviewDialog.vue'
import ParseInfoDialog from './ParseInfoDialog.vue'

const mockApis = [
  { 
    apiKey: "API-KEY-001", 
    url: "https://api.example.com/users", 
    source: "MySQL", 
    hasLineage: true, 
    appId: "APP-001", 
    db: "production_db", 
    schema: "public", 
    table: "users", 
    product: "用户管理", 
    subProduct: "用户中心", 
    module: "用户认证", 
    parseInfo: "用户API解析：返回用户基本信息" 
  },
  { 
    apiKey: "API-KEY-002", 
    url: "https://api.example.com/orders", 
    source: "PostgreSQL", 
    hasLineage: true, 
    appId: "APP-002", 
    db: "analytics_db", 
    schema: "warehouse", 
    table: "orders", 
    product: "电商平台", 
    subProduct: "订单系统", 
    module: "订单处理", 
    parseInfo: "订单API解析：返回订单数据" 
  },
  { 
    apiKey: "API-KEY-003", 
    url: "https://api.example.com/products", 
    source: "Oracle", 
    hasLineage: false, 
    appId: "APP-003", 
    db: "legacy_db", 
    schema: "legacy", 
    table: "products", 
    product: "商品管理", 
    subProduct: "商品中心", 
    module: "商品信息", 
    parseInfo: "商品API解析：返回商品基础信息" 
  },
]

const filters = reactive({
  apiKey: '',
  url: '',
  source: 'all',
})

const selectedApi = ref(null)
const lineageDialogVisible = ref(false)
const parseInfoDialogVisible = ref(false)

const filteredApis = computed(() => {
  return mockApis.filter(item =>
    (filters.apiKey ? item.apiKey.toLowerCase().includes(filters.apiKey.toLowerCase()) : true) &&
    (filters.url ? item.url.toLowerCase().includes(filters.url.toLowerCase()) : true) &&
    (filters.source !== 'all' ? item.source === filters.source : true)
  )
})

const total = computed(() => filteredApis.value.length)
const withLineage = computed(() => filteredApis.value.filter(i => i.hasLineage).length)

const handleLineagePreview = (api: any) => {
  selectedApi.value = api
  lineageDialogVisible.value = true
}
</script>

<style scoped lang="scss">
.api-tab {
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
  .api-tab .filters-card .filters-content {
    grid-template-columns: 1fr;
  }
}
</style>
