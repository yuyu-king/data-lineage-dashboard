<template>
  <div class="source-distribution">
    <div class="custom-card">
      <div class="chart-header">
        <div class="chart-icon">
          <el-icon><PieChart /></el-icon>
        </div>
        <h3 class="chart-title">来源分布</h3>
      </div>
      <div class="chart-container">
        <div 
          ref="chartRef" 
          class="chart"
        />
        <div class="chart-legend">
          <div 
            v-for="(item, index) in data" 
            :key="index" 
            class="legend-item"
          >
            <div 
              class="legend-color" 
              :style="{ backgroundColor: item.color }"
            />
            <span class="legend-text">{{ item.name }}</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted, nextTick } from 'vue'
import * as echarts from 'echarts'

const chartRef = ref<HTMLDivElement>()
let chartInstance: echarts.ECharts | null = null

const data = [
  { name: "MySQL", value: 4234, color: "#3b82f6" },
  { name: "PostgreSQL", value: 3456, color: "#10b981" },
  { name: "Oracle", value: 2789, color: "#f59e0b" },
  { name: "Hive", value: 2345, color: "#8b5cf6" },
  { name: "ClickHouse", value: 2410, color: "#ef4444" },
]

const chartOption = {
  tooltip: {
    trigger: 'item',
    formatter: '{b}: {c} ({d}%)'
  },
  series: [
    {
      name: '来源分布',
      type: 'pie',
      radius: ['35%', '55%'],
      center: ['50%', '50%'],
      data: data,
      emphasis: {
        itemStyle: {
          shadowBlur: 10,
          shadowOffsetX: 0,
          shadowColor: 'rgba(0, 0, 0, 0.5)'
        }
      },
      label: {
        show: false
      }
    }
  ]
}

const initChart = () => {
  if (chartRef.value) {
    chartInstance = echarts.init(chartRef.value)
    chartInstance.setOption(chartOption)
  }
}

const resizeChart = () => {
  if (chartInstance) {
    chartInstance.resize()
  }
}

onMounted(() => {
  nextTick(() => {
    initChart()
    window.addEventListener('resize', resizeChart)
  })
})

onUnmounted(() => {
  if (chartInstance) {
    chartInstance.dispose()
  }
  window.removeEventListener('resize', resizeChart)
})
</script>

<style scoped lang="scss">
.source-distribution {
  .custom-card {
    padding: 24px;
    background-color: #ffffff;
    border: 1px solid #dcdfe6;
    border-radius: 8px;
    box-shadow: 0 1px 3px 0 rgba(0, 0, 0, 0.1);
    
    .chart-header {
      display: flex;
      align-items: center;
      gap: 12px;
      margin-bottom: 16px;
      
      .chart-icon {
        padding: 8px;
        border-radius: 8px;
        background-color: #ecf5ff;
        color: #409eff;
      }
      
      .chart-title {
        font-size: 14px;
        font-weight: 500;
        color: #606266;
        margin: 0;
      }
    }
    
    .chart-container {
      display: flex;
      align-items: center;
      gap: 24px;
      height: 120px;
      
      .chart {
        width: 140px;
        height: 100%;
        flex-shrink: 0;
        min-height: 120px;
      }
      
      .chart-legend {
        flex: 1;
        display: flex;
        flex-direction: column;
        gap: 8px;
        
        .legend-item {
          display: flex;
          align-items: center;
          gap: 8px;
          
          .legend-color {
            width: 12px;
            height: 12px;
            border-radius: 2px;
            flex-shrink: 0;
          }
          
          .legend-text {
            font-size: 12px;
            color: #303133;
          }
        }
      }
    }
  }
}

@media (max-width: 768px) {
  .source-distribution .custom-card .chart-container {
    flex-direction: column;
    height: auto;
    gap: 16px;
    
    .chart {
      width: 100%;
      height: 200px;
    }
    
    .chart-legend {
      width: 100%;
    }
  }
}
</style>
