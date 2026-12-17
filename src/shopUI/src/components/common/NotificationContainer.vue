<template>
  <div class="notifications-container">
    <NotificationToast
      v-for="notification in notifications"
      :key="notification.id"
      :message="notification.message"
      :type="notification.type"
      :duration="notification.duration"
      :visible="true"
      @close="removeNotification(notification.id)"
    />
  </div>
</template>

<script>
import { mapState, mapActions } from 'vuex'
import NotificationToast from './NotificationToast.vue'

export default {
  name: 'NotificationContainer',
  components: {
    NotificationToast
  },
  computed: {
    ...mapState('notifications', ['notifications'])
  },
  methods: {
    ...mapActions('notifications', ['removeNotification'])
  }
}
</script>

<style scoped>
.notifications-container {
  position: fixed;
  bottom: 0;
  right: 0;
  z-index: 10000;
  pointer-events: none;
}

.notifications-container > * {
  pointer-events: auto;
  margin-bottom: 10px;
}
</style>
