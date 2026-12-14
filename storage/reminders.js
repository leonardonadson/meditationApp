import { notificationPermission, replaceNotifications, sendTestNotification } from './device-notifications';
import { loadReminder, saveReminder } from './preferences';

export const permissionMessage = 'Permita notificações nas configurações do navegador ou do dispositivo.';

let accountId;
let pending = Promise.resolve();

function enqueue(action) {
  const operation = pending.then(action);
  pending = operation.catch(() => {});
  return operation;
}

async function apply({ enabled, reminders }) {
  const ready = enabled && await notificationPermission();
  await replaceNotifications(ready
    ? reminders.filter(({ date }) => !date || new Date(date).getTime() > Date.now())
    : []);
}

export function activateReminderAccount(id) {
  return enqueue(async () => {
    accountId = id;
    if (id) await apply(await loadReminder(id));
    else await replaceNotifications([]);
  });
}

export async function updateReminders(id, value, requestPermission) {
  if (requestPermission && !await notificationPermission(true)) throw new Error(permissionMessage);
  await enqueue(async () => {
    if (id !== accountId) throw new Error('Abra a conta novamente para alterar os lembretes.');
    const previous = await loadReminder(id);
    try {
      await apply(value);
      await saveReminder(id, value);
    } catch (error) {
      await apply(previous);
      throw error;
    }
  });
}

export async function testReminder() {
  if (!await notificationPermission(true)) throw new Error(permissionMessage);
  await sendTestNotification();
}
