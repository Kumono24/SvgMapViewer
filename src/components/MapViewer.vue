<template>
  <div class="container">
    <!-- 展示区 -->
    <div
      class="map-view"
      @mousedown="startDrag"
      @mousemove="dragging"
      @mouseup="endDrag"
      @mouseleave="endDrag"
      @wheel.prevent="zoomWheel"
    >
      <!-- SVG 渲染 -->
      <div v-html="svgContent" :style="transformStyle"></div>
    </div>

    <!-- 工具栏：楼层切换 -->
    <div class="toolbox">
      <h3>楼层切换</h3>
      <button @click="() => loadSVG('floor1.svg')">楼层 1</button>
      <button @click="() => loadSVG('floor2.svg')">楼层 2</button>
      <h3>视图控制</h3>
      <button @click="resetView">重置</button>
    </div>
  </div>
</template>

<script setup>
// @ts-nocheck
import { ref, computed, onMounted } from 'vue'

// 响应式变量
const svgContent = ref('')
const scale = ref(1)
const offsetX = ref(0)
const offsetY = ref(0)

// 拖拽状态
let isDragging = false
let startX = 0
let startY = 0

// 拖拽事件
const startDrag = (event) => {
  isDragging = true
  startX = event.clientX - offsetX.value
  startY = event.clientY - offsetY.value
}

const dragging = (event) => {
  if (isDragging) {
    offsetX.value = event.clientX - startX
    offsetY.value = event.clientY - startY
  }
}

const endDrag = () => {
  isDragging = false
}

// 滚轮缩放
const zoomWheel = (event) => {
  // 鼠标滚轮向上放大，向下缩小
  const zoomFactor = 1.1
  if (event.deltaY < 0) {
    scale.value *= zoomFactor
  } else {
    scale.value /= zoomFactor
  }

  // 可选：让缩放以鼠标位置为中心
  const rect = event.currentTarget.getBoundingClientRect()
  const mouseX = event.clientX - rect.left
  const mouseY = event.clientY - rect.top

  offsetX.value -= (mouseX - offsetX.value) * (zoomFactor - 1) * (event.deltaY < 0 ? 1 : -1)
  offsetY.value -= (mouseY - offsetY.value) * (zoomFactor - 1) * (event.deltaY < 0 ? 1 : -1)
}

// 动态生成 transform 样式
const transformStyle = computed(() => {
  return `transform: translate(${offsetX.value}px, ${offsetY.value}px) scale(${scale.value}); transform-origin: 0 0;`
})

// 动态加载 SVG 文件
const loadSVG = (fileName) => {
  fetch('/' + fileName)
    .then((res) => {
      if (!res.ok) {
        throw new Error(`无法加载 SVG 文件: ${fileName}`)
      }
      return res.text()
    })
    .then((data) => {
      svgContent.value = data
    })
    .catch((error) => {
      console.error('SVG 加载错误:', error)
      svgContent.value = `<div style="color: red; padding: 20px;">无法加载地图文件，请检查文件路径是否正确。</div>`
    })
}

// 重置视图
const resetView = () => {
  scale.value = 1
  offsetX.value = 0
  offsetY.value = 0
}

// 初始化加载楼层1
onMounted(() => {
  loadSVG('floor1.svg')
})
</script>

<style>
.container {
  display: flex;
  gap: 20px;
}

/* 地图展示区 */
.map-view {
  flex: 1;
  border: 1px solid #ccc;
  height: 600px;
  overflow: hidden;
  cursor: grab;
}

.map-view:active {
  cursor: grabbing;
}

/* 工具栏 */
.toolbox {
  width: 200px;
  padding: 10px;
  border-left: 1px solid #ccc;
  background: #f8f8f8;
}

.toolbox h3 {
  margin-top: 0;
}

.map-view svg {
  user-select: none; /* 禁止文字选中 */
  -webkit-user-select: none;
  -moz-user-select: none;
  -ms-user-select: none;
}
</style>
