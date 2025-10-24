import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useAAArchitectureStore = defineStore('aaArchitecture', () => {
  const selectedArchitecture = ref('all')

  const setSelectedArchitecture = (architecture: string) => {
    selectedArchitecture.value = architecture
  }

  return {
    selectedArchitecture,
    setSelectedArchitecture,
  }
})
