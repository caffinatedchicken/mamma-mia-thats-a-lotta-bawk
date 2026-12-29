package dk.bawk.lottabawk;

import android.app.AlarmManager;
import android.app.Notification;
import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;
import java.util.Calendar;

/** One daily nudge with what is still on the list. The text is kept ready by the screens; nothing here goes online. */
public class Reminder extends BroadcastReceiver {
    static final String RING = "dk.bawk.lottabawk.RING";

    private static SharedPreferences prefs(Context c) { return c.getSharedPreferences("reminder", Context.MODE_PRIVATE); }

    static void set(Context c, int minutes, String title, String text) {
        SharedPreferences p = prefs(c);
        boolean moved = p.getInt("at", -1) != minutes;
        p.edit().putInt("at", minutes).putString("title", title).putString("text", text).apply();
        if (moved) schedule(c);
        if (text.isEmpty() || minutes < 0) c.getSystemService(NotificationManager.class).cancel(1);
    }

    static void schedule(Context c) {
        AlarmManager am = c.getSystemService(AlarmManager.class);
        PendingIntent pi = PendingIntent.getBroadcast(c, 1, new Intent(c, Reminder.class).setAction(RING), PendingIntent.FLAG_IMMUTABLE | PendingIntent.FLAG_UPDATE_CURRENT);
        int at = prefs(c).getInt("at", -1);
        if (at < 0) { am.cancel(pi); return; }
        am.setAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, next(Calendar.getInstance(), at), pi); // may be a few minutes late, and that is fine
    }

    static long next(Calendar now, int minutes) {
        Calendar t = (Calendar) now.clone();
        t.set(Calendar.HOUR_OF_DAY, minutes / 60);
        t.set(Calendar.MINUTE, minutes % 60);
        t.set(Calendar.SECOND, 0);
        t.set(Calendar.MILLISECOND, 0);
        if (!t.after(now)) t.add(Calendar.DAY_OF_YEAR, 1);
        return t.getTimeInMillis();
    }

    @Override public void onReceive(Context c, Intent i) {
        if (RING.equals(i.getAction())) show(c);
        schedule(c); // next day, and again after a restart or an update
    }

    private static void show(Context c) {
        String text = prefs(c).getString("text", "");
        if (text.isEmpty()) return;
        NotificationManager nm = c.getSystemService(NotificationManager.class);
        nm.createNotificationChannel(new NotificationChannel("husk", c.getString(R.string.shop), NotificationManager.IMPORTANCE_DEFAULT));
        PendingIntent open = PendingIntent.getActivity(c, 2, new Intent(c, MainActivity.class).setAction(MainActivity.SHOP), PendingIntent.FLAG_IMMUTABLE);
        nm.notify(1, new Notification.Builder(c, "husk").setSmallIcon(R.drawable.ic_bag).setContentTitle(prefs(c).getString("title", ""))
                .setContentText(text).setStyle(new Notification.BigTextStyle().bigText(text)).setContentIntent(open).setAutoCancel(true).build());
    }
}
