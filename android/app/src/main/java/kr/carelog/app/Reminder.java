package kr.carelog.app;

import android.Manifest;
import android.app.AlarmManager;
import android.app.Notification;
import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;
import android.content.pm.PackageManager;
import android.os.Build;
import java.text.SimpleDateFormat;
import java.util.Calendar;
import java.util.Date;
import java.util.Locale;
import org.json.JSONObject;

/** 하루 두 번 알림. 이미 적었으면 울리지 않습니다. */
public class Reminder extends BroadcastReceiver {
    private static final String FIRE = "kr.carelog.app.REMIND";
    private static final String[] SLOT = {"아침", "밤"};

    @Override
    public void onReceive(Context c, Intent i) {
        if (FIRE.equals(i.getAction())) {
            int n = i.getIntExtra("slot", 0) == 1 ? 1 : 0;
            String today = new SimpleDateFormat("yyyy-MM-dd", Locale.US).format(new Date()) + " " + SLOT[n];
            if (!Store.get(c, "done").contains(today)) show(c, SLOT[n]);
        }
        schedule(c);
    }

    static void schedule(Context c) {
        AlarmManager am = c.getSystemService(AlarmManager.class);
        JSONObject set;
        try {
            set = new JSONObject(Store.get(c, "remind"));
        } catch (Exception e) {
            set = new JSONObject();
        }
        String[] times = {set.optString("am", "08:00"), set.optString("pm", "22:30")};
        for (int n = 0; n < 2; n++) {
            PendingIntent p = PendingIntent.getBroadcast(c, n, new Intent(c, Reminder.class).setAction(FIRE).putExtra("slot", n),
                    PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);
            am.cancel(p);
            if (!set.optBoolean("on") || !times[n].matches("\\d{2}:\\d{2}")) continue;
            Calendar t = Calendar.getInstance();
            t.set(Calendar.HOUR_OF_DAY, Integer.parseInt(times[n].substring(0, 2)));
            t.set(Calendar.MINUTE, Integer.parseInt(times[n].substring(3)));
            t.set(Calendar.SECOND, 0);
            t.set(Calendar.MILLISECOND, 0);
            if (t.getTimeInMillis() <= System.currentTimeMillis()) t.add(Calendar.DATE, 1);
            am.setAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, t.getTimeInMillis(), p);
        }
    }

    private static void show(Context c, String slot) {
        if (Build.VERSION.SDK_INT >= 33 && c.checkSelfPermission(Manifest.permission.POST_NOTIFICATIONS) != PackageManager.PERMISSION_GRANTED) return;
        NotificationManager nm = c.getSystemService(NotificationManager.class);
        nm.createNotificationChannel(new NotificationChannel("daily", "기록 알림", NotificationManager.IMPORTANCE_DEFAULT));
        PendingIntent open = PendingIntent.getActivity(c, 9, new Intent(c, MainActivity.class).putExtra("check", true).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK),
                PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);
        // 잠금 화면에서도 보이므로 증상이나 점수는 넣지 않습니다.
        nm.notify(1, new Notification.Builder(c, "daily").setSmallIcon(R.drawable.ic_bell).setColor(0xFF17352F)
                .setContentTitle(slot + " 기록할 시간이에요").setContentText("10초면 끝나요").setContentIntent(open).setAutoCancel(true).build());
    }
}
