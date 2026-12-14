import { isRunningInExpoGo } from 'expo';
import * as Notifications from 'expo-notifications';
import { Platform } from 'react-native';

const channelId = 'entreato-reminders';
const prefix = `${channelId}:`;
const inExpoGo = isRunningInExpoGo();
let activeChannel = Platform.OS === 'android' && !inExpoGo ? channelId : undefined;

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowBanner: true,
    shouldShowList: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
  }),
});

function canNotify(permission) {
  return permission.granted ||
    permission.ios?.status === Notifications.IosAuthorizationStatus.PROVISIONAL;
}

export async function notificationPermission(request = false) {
  if (request && Platform.OS === 'android') {
    try {
      await Notifications.setNotificationChannelAsync(channelId, {
        name: 'Lembretes do Entreato',
        importance: Notifications.AndroidImportance.HIGH,
      });
      activeChannel = channelId;
    } catch (error) {
      // Expo Go SDK 58 can fail to create project notification channels.
      if (!inExpoGo) throw error;
      activeChannel = undefined;
    }
  }
  const permission = await Notifications.getPermissionsAsync();
  if (canNotify(permission)) return true;
  return request && permission.canAskAgain && canNotify(await Notifications.requestPermissionsAsync());
}

export async function replaceNotifications(reminders) {
  const pending = await Notifications.getAllScheduledNotificationsAsync();
  const desired = new Map(reminders.map((reminder) => [`${prefix}${reminder.id}`, reminder]));
  for (const item of pending) {
    if (!item.identifier.startsWith(prefix)) continue;
    if (!desired.delete(item.identifier)) {
      await Notifications.cancelScheduledNotificationAsync(item.identifier);
    }
  }
  for (const [identifier, reminder] of desired) {
    const [hour, minute] = reminder.time.split(':').map(Number);
    const trigger = reminder.date
      ? { type: Notifications.SchedulableTriggerInputTypes.DATE, date: new Date(reminder.date) }
      : { type: Notifications.SchedulableTriggerInputTypes.DAILY, hour, minute };
    await Notifications.scheduleNotificationAsync({
      identifier,
      content: {
        title: 'Entreato · Lembrete de meditação',
        body: 'Reserve alguns minutos para a sua prática.',
        sound: 'default',
      },
      trigger: { ...trigger, channelId: activeChannel, delivery: 'bestEffort' },
    });
  }
}

export async function sendTestNotification() {
  await Notifications.scheduleNotificationAsync({
    content: {
      title: 'Entreato · Notificação de teste',
      body: 'Seu dispositivo está pronto para receber lembretes.',
      sound: 'default',
    },
    trigger: activeChannel ? { channelId: activeChannel } : null,
  });
}
