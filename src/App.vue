<template>
  <AntdDesignForm @save="save" />
</template>
<script setup>
// import { AntdDesignForm } from '../dist/index.js' 
function save(e) {
  console.log(111, e)
}
</script>
