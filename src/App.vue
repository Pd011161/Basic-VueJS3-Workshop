<template>
  <RouterView />
</template>

<script>
let brand = ' || Vue Vite CRM App'
export default {
  watch: {
    $route(to) {
      // This will scroll to the top of the page on route change
      document.title = to.meta.title + brand;
    }
  },
}
</script>

<style scoped>

</style>
