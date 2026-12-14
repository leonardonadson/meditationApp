const timers = new Map();

export async function notificationPermission(request = false) {
  if (typeof Notification === 'undefined') return false;
  if (request && Notification.permission === 'default') {
    return await Notification.requestPermission() === 'granted';
  }
  return Notification.permission === 'granted';
}

function nextDate(reminder) {
  if (reminder.date) return new Date(reminder.date);
  const [hour, minute] = reminder.time.split(':').map(Number);
  const next = new Date();
  next.setHours(hour, minute, 0, 0);
  if (next.getTime() <= Date.now()) next.setDate(next.getDate() + 1);
  return next;
}

function schedule(reminder) {
  const remaining = nextDate(reminder).getTime() - Date.now();
  if (remaining <= 0) return;
  // Browsers limit a single timer to a signed 32-bit duration.
  const delay = Math.min(remaining, 2_147_483_647);
  timers.set(reminder.id, setTimeout(() => {
    timers.delete(reminder.id);
    if (remaining > delay) {
      schedule(reminder);
      return;
    }
    if (Notification.permission !== 'granted') return;
    if (!reminder.date) schedule(reminder);
    new Notification('Entreato · Lembrete de meditação', {
      body: 'Reserve alguns minutos para a sua prática.',
    });
  }, delay));
}

export async function replaceNotifications(reminders) {
  for (const timer of timers.values()) clearTimeout(timer);
  timers.clear();
  for (const reminder of reminders) schedule(reminder);
}

export async function sendTestNotification() {
  new Notification('Entreato · Notificação de teste', {
    body: 'Seu navegador está pronto para receber lembretes.',
  });
}
