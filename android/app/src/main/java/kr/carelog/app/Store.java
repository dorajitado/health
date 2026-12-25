package kr.carelog.app;

import android.content.Context;
import android.util.AtomicFile;
import java.io.File;
import java.io.FileOutputStream;
import java.nio.charset.StandardCharsets;

/** 앱 전용 폴더에 기록을 둡니다. 쓰는 도중 꺼져도 이전 내용이 남습니다. */
final class Store {
    private Store() {}

    private static AtomicFile file(Context c, String key) {
        if (!key.matches("[a-z]{1,20}")) throw new IllegalArgumentException(key);
        return new AtomicFile(new File(c.getFilesDir(), key + ".json"));
    }

    static synchronized String get(Context c, String key) {
        try {
            return new String(file(c, key).readFully(), StandardCharsets.UTF_8);
        } catch (Exception e) {
            return "";
        }
    }

    static synchronized boolean put(Context c, String key, String value) {
        AtomicFile f = file(c, key);
        FileOutputStream out = null;
        try {
            out = f.startWrite();
            out.write(value.getBytes(StandardCharsets.UTF_8));
            f.finishWrite(out);
            return true;
        } catch (Exception e) {
            if (out != null) f.failWrite(out);
            return false;
        }
    }
}
