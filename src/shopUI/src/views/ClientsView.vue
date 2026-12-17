<template>
  <div class="page">
    <BaseSection title="Клиенты">
      <div v-if="loading" class="loading-container">
        <SkeletonGrid :count="12" type="client" />
      </div>
      
      <div v-else-if="clients.length === 0" class="empty">
        Клиенты не найдены
      </div>
      
      <div v-else class="clients-grid">
        <UniversalCard
          v-for="client in clients"
          :key="client.id"
          :item="client"
          type="client"
          @click="viewClient"
        />
      </div>
    </BaseSection>
    <ErrorDisplay />
  </div>
</template>

<script>
import { mapGetters, mapActions } from 'vuex'
import BaseSection from '../components/common/BaseSection.vue'
import UniversalCard from '../components/common/UniversalCard.vue'
import SkeletonGrid from '../components/common/SkeletonGrid.vue'
import ErrorDisplay from '../components/common/ErrorDisplay.vue'
import errorMixin from '../mixins/errorMixin.js'

export default {
  name: 'ClientsView',
  mixins: [errorMixin],
  components: {
    BaseSection,
    UniversalCard,
    SkeletonGrid,
    ErrorDisplay
  },
  computed: {
    ...mapGetters('clients', [
      'clients',
      'loading'
    ])
  },
  async mounted() {
    await this.loadClients()
  },
  methods: {
    ...mapActions('clients', [
      'fetchClients'
    ]),
    
    async loadClients() {
      try {
        await this.fetchClients()
      } catch (error) {
        this.showError('Не удалось загрузить клиентов. Проверьте соединение с сервером.')
      }
    },
    
    viewClient(client) {

    }
  }
}
</script>

<style scoped>
.page {
  min-height: 100vh;
  padding: 16px;
  background-color: #f9fafb;
}

.clients-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(320px, 320px));
  gap: 20px;
  min-height: calc(100vh - 120px);
  justify-content: start;
}

.loading-container {
  min-height: calc(100vh - 120px);
}

.error, .empty {
  text-align: center;
  padding: 40px;
  color: var(--gray-500);
  min-height: calc(100vh - 120px);
  display: flex;
  align-items: center;
  justify-content: center;
}

.error {
  color: #7d2d2d;
}
</style>