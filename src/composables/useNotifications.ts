import { ref } from 'vue';

export type NotificationType = 'success' | 'error' | 'info';

export type Notification = {
  id: number;
  message: string;
  type: NotificationType;
};

const notifications = ref<Notification[]>([]);
let nextId = 0;
let timeoutIds = new Map<number, ReturnType<typeof setTimeout>>();

export function useNotifications() {
  function showNotification(
    message: string,
    type: NotificationType = 'success',
  ) {
    const id = nextId++;
    notifications.value.push({ id, message, type });

    const timeoutId = setTimeout(() => {
      removeNotification(id);
    }, 3500);

    timeoutIds.set(id, timeoutId);
  }

  function removeNotification(id: number) {
    notifications.value = notifications.value.filter(
      (notification) => notification.id !== id,
    );

    const timeoutId = timeoutIds.get(id);
    if (timeoutId) {
      clearTimeout(timeoutId);
      timeoutIds.delete(id);
    }
  }

  return {
    notifications,
    showNotification,
    removeNotification,
  };
}
