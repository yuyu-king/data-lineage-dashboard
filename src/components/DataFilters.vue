<template>
  <div class="data-filters">
    <div class="custom-card">
      <div class="filters-header">
        <el-icon><Filter /></el-icon>
        <h3 class="filters-title">筛选条件</h3>
      </div>
      
      <div class="filters-content">
        <div class="filter-item">
          <label class="filter-label">数据库 (DB)</label>
          <el-input
            v-model="filters.db"
            placeholder="模糊搜索..."
            clearable
            class="filter-input"
          >
            <template #prefix>
              <el-icon><Search /></el-icon>
            </template>
          </el-input>
        </div>

        <div class="filter-item">
          <label class="filter-label">模式 (Schema)</label>
          <el-input
            v-model="filters.schema"
            placeholder="模糊搜索..."
            clearable
            class="filter-input"
          >
            <template #prefix>
              <el-icon><Search /></el-icon>
            </template>
          </el-input>
        </div>

        <div class="filter-item">
          <label class="filter-label">表 (Table)</label>
          <el-input
            v-model="filters.table"
            placeholder="模糊搜索..."
            clearable
            class="filter-input"
          >
            <template #prefix>
              <el-icon><Search /></el-icon>
            </template>
          </el-input>
        </div>

        <div class="filter-item">
          <label class="filter-label">来源系统</label>
          <el-select
            v-model="filters.source"
            placeholder="选择来源..."
            clearable
            class="filter-select"
          >
            <el-option label="MySQL" value="mysql" />
            <el-option label="PostgreSQL" value="postgresql" />
            <el-option label="Oracle" value="oracle" />
            <el-option label="Hive" value="hive" />
            <el-option label="ClickHouse" value="clickhouse" />
          </el-select>
        </div>

        <div class="filter-actions">
          <el-button type="primary" @click="applyFilters">
            应用筛选
          </el-button>
          <el-button @click="resetFilters">
            重置
          </el-button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { reactive } from 'vue'

const filters = reactive({
  db: '',
  schema: '',
  table: '',
  source: '',
})

const applyFilters = () => {
  // 应用筛选逻辑
  console.log('应用筛选:', filters)
}

const resetFilters = () => {
  filters.db = ''
  filters.schema = ''
  filters.table = ''
  filters.source = ''
}
</script>

<style scoped lang="scss">
.data-filters {
  margin-bottom: 24px;
  
  .custom-card {
    padding: 24px;
    background-color: #ffffff;
    border: 1px solid #dcdfe6;
    border-radius: 8px;
    box-shadow: 0 1px 3px 0 rgba(0, 0, 0, 0.1);
    
    .filters-header {
      display: flex;
      align-items: center;
      gap: 8px;
      margin-bottom: 16px;
      
      .filters-title {
        font-size: 16px;
        font-weight: 600;
        color: #303133;
        margin: 0;
      }
    }
    
    .filters-content {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
      gap: 16px;
      align-items: end;
      
      .filter-item {
        display: flex;
        flex-direction: column;
        gap: 8px;
        
        .filter-label {
          font-size: 14px;
          color: #606266;
          font-weight: 500;
        }
        
        .filter-input,
        .filter-select {
          width: 100%;
        }
      }
      
      .filter-actions {
        display: flex;
        gap: 8px;
        justify-content: flex-end;
        
        @media (max-width: 768px) {
          justify-content: stretch;
          
          .el-button {
            flex: 1;
          }
        }
      }
    }
  }
}

@media (max-width: 768px) {
  .data-filters .custom-card .filters-content {
    grid-template-columns: 1fr;
    
    .filter-actions {
      grid-column: 1;
    }
  }
}
</style>
