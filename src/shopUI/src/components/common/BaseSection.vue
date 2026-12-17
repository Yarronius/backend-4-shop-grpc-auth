<template>
  <section class="section">
    <header v-if="title || $slots.header" class="section__header">
      <h2 v-if="title" class="section__title">{{ title }}</h2>
      <slot name="header" />
    </header>
    
    <div class="section__content">
      <slot />
    </div>
    
    <footer v-if="$slots.footer" class="section__footer">
      <slot name="footer" />
    </footer>
  </section>
</template>

<script>
export default {
  name: 'BaseSection',
  props: {
    title: {
      type: String,
      default: ''
    }
  }
}
</script>

<style scoped>
.section {
  background: var(--primary-white);
  border-radius: var(--border-radius);
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
  overflow: hidden;
}

.section__header {
  padding: 20px 24px 16px;
  border-bottom: 1px solid var(--gray-200);
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.section__title {
  margin: 0;
  font-size: 20px;
  font-weight: 600;
  color: var(--primary-black);
}

.section__content {
  padding: 24px;
}

.section__footer {
  padding: 16px 24px;
  border-top: 1px solid var(--gray-200);
  background: var(--gray-100);
}
</style>
