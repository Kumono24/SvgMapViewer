<template>
  <div id="app">
    <h2>SVG 多楼层切换示例</h2>
    <!-- 使用我们自定义组件 MapViewer -->
    <router-view></router-view>
  </div>
</template>

<script setup>
import MapViewer from './components/MapViewer.vue'
</script>

<style>
#app {
  font-family: Arial, sans-serif;
  padding: 20px;
}
</style>
