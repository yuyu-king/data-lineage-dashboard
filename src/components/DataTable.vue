<template>
  <div class="data-table">
    <div class="custom-card">
      <div class="table-header">
        <div class="table-title">
          <h3>数据表列表</h3>
          <p>共 {{ mockData.length }} 条记录</p>
        </div>
        <div v-if="selectedRows.length > 0" class="batch-actions">
          <span class="selected-count">已选择 {{ selectedRows.length }} 项</span>
            <el-button
              type="primary"
              size="small"
              @click="handleBatchFieldLineage"
            >
              <el-icon><User /></el-icon>
              批量查看字段血缘
            </el-button>
        </div>
      </div>

      <el-table
        :data="mockData"
        @selection-change="handleSelectionChange"
        class="custom-table"
        stripe
        border
      >
        <el-table-column type="selection" width="55" />
        <el-table-column prop="db" label="数据库" width="120">
          <template #default="{ row }">
            <span class="mono-text">{{ row.db }}</span>
          </template>
        </el-table-column>
        <el-table-column prop="schema" label="模式" width="100">
          <template #default="{ row }">
            <span class="mono-text">{{ row.schema }}</span>
          </template>
        </el-table-column>
        <el-table-column prop="table" label="表名" width="120">
          <template #default="{ row }">
            <span class="mono-text table-name">{{ row.table }}</span>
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
        <el-table-column prop="source" label="来源系统" width="100">
          <template #default="{ row }">
            <el-tag type="primary" size="small">
              {{ row.source }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="hasLineage" label="血缘状态" width="100">
          <template #default="{ row }">
            <el-tag 
              :type="row.hasLineage ? 'success' : 'info'" 
              size="small"
            >
              {{ row.hasLineage ? '已包含' : '未包含' }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column label="操作" width="200" fixed="right">
          <template #default="{ row }">
            <div class="action-buttons">
              <el-button
                type="text"
                size="small"
                @click="handleLineagePreview(row)"
              >
                <el-icon><View /></el-icon>
                血缘预览
              </el-button>
              <el-button
                type="text"
                size="small"
                @click="handleFieldLineage(row)"
              >
                <el-icon><Connection /></el-icon>
                字段血缘
              </el-button>
            </div>
          </template>
        </el-table-column>
      </el-table>

      <div class="table-footer">
        <div class="pagination-info">
          显示 1-{{ mockData.length }} 条，共 {{ mockData.length }} 条
        </div>
        <el-pagination
          :current-page="1"
          :page-size="10"
          :total="mockData.length"
          layout="prev, pager, next"
          small
        />
      </div>
    </div>

    <!-- 对话框 -->
    <LineagePreviewDialog 
      v-model:visible="lineageDialogVisible"
      :table="selectedTable"
    />
    
    <FieldLineageDialog 
      v-model:visible="fieldDialogVisible"
      :table="selectedTable"
    />
    
    <ParseInfoDialog 
      v-model:visible="parseInfoDialogVisible"
      :table="selectedTable"
    />
  </div>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'
import LineagePreviewDialog from './LineagePreviewDialog.vue'
import FieldLineageDialog from './FieldLineageDialog.vue'
import ParseInfoDialog from './ParseInfoDialog.vue'

const mockData = [
  {
    id: 1,
    db: "production_db",
    schema: "public",
    table: "users",
    product: "用户管理",
    subProduct: "用户中心",
    module: "用户认证",
    appId: "APP-001",
    parseInfo: "MySQL表结构解析，包含用户基础信息字段",
    source: "MySQL",
    hasLineage: true,
  },
  {
    id: 2,
    db: "analytics_db",
    schema: "warehouse",
    table: "orders",
    product: "电商平台",
    subProduct: "订单系统",
    module: "订单处理",
    appId: "APP-002",
    parseInfo: "PostgreSQL数据仓库表，订单交易数据汇总",
    source: "PostgreSQL",
    hasLineage: true,
  },
  {
    id: 3,
    db: "legacy_db",
    schema: "legacy",
    table: "products",
    product: "商品管理",
    subProduct: "商品中心",
    module: "商品信息",
    appId: "APP-003",
    parseInfo: "Oracle遗留系统表，商品基础信息存储",
    source: "Oracle",
    hasLineage: false,
  },
  {
    id: 4,
    db: "data_lake",
    schema: "raw",
    table: "events",
    product: "数据分析",
    subProduct: "事件追踪",
    module: "用户行为",
    appId: "APP-004",
    parseInfo: "Hive数据湖原始事件数据，用户行为埋点",
    source: "Hive",
    hasLineage: true,
  },
  {
    id: 5,
    db: "metrics_db",
    schema: "analytics",
    table: "user_metrics",
    product: "数据分析",
    subProduct: "用户分析",
    module: "指标统计",
    appId: "APP-005",
    parseInfo: "ClickHouse时序数据库，用户行为指标统计",
    source: "ClickHouse",
    hasLineage: true,
  },
]

const selectedRows = ref([])
const selectedTable = ref(null)
const lineageDialogVisible = ref(false)
const fieldDialogVisible = ref(false)
const parseInfoDialogVisible = ref(false)

const handleSelectionChange = (selection: any[]) => {
  selectedRows.value = selection
}

const handleLineagePreview = (table: any) => {
  selectedTable.value = table
  lineageDialogVisible.value = true
}

const handleFieldLineage = (table: any) => {
  selectedTable.value = table
  fieldDialogVisible.value = true
}

const handleParseInfo = (table: any) => {
  selectedTable.value = table
  parseInfoDialogVisible.value = true
}

const handleBatchFieldLineage = () => {
  if (selectedRows.value.length > 0) {
    selectedTable.value = selectedRows.value[0]
    fieldDialogVisible.value = true
  }
}
</script>

<style scoped lang="scss">
.data-table {
  .custom-card {
    background-color: #ffffff;
    border: 1px solid #dcdfe6;
    border-radius: 8px;
    box-shadow: 0 1px 3px 0 rgba(0, 0, 0, 0.1);
    
    .table-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 24px 24px 0;
      border-bottom: 1px solid #dcdfe6;
      margin-bottom: 0;
      
      .table-title {
        h3 {
          font-size: 16px;
          font-weight: 600;
          color: #303133;
          margin: 0 0 4px 0;
        }
        
        p {
          font-size: 14px;
          color: #606266;
          margin: 0;
        }
      }
      
      .batch-actions {
        display: flex;
        align-items: center;
        gap: 12px;
        
        .selected-count {
          font-size: 14px;
          color: #606266;
        }
      }
    }
    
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
        
        &.table-name {
          font-weight: 500;
        }
      }
      
      .action-buttons {
        display: flex;
        gap: 8px;
        
        .el-button {
          padding: 4px 8px;
        }
      }
    }
    
    .table-footer {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 16px 24px;
      border-top: 1px solid #dcdfe6;
      
      .pagination-info {
        font-size: 14px;
        color: #606266;
      }
    }
  }
}

@media (max-width: 768px) {
  .data-table .custom-card {
    .table-header {
      flex-direction: column;
      align-items: flex-start;
      gap: 16px;
    }
    
    .table-footer {
      flex-direction: column;
      gap: 16px;
    }
  }
}
</style>
