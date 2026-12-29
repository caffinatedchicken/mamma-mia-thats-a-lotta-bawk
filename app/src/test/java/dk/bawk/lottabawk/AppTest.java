package dk.bawk.lottabawk;

import static org.junit.Assert.*;
import android.content.Intent;
import org.junit.Test;
import org.junit.runner.RunWith;
import org.robolectric.Robolectric;
import org.robolectric.RobolectricTestRunner;
import org.robolectric.Shadows;
import org.robolectric.annotation.Config;

@RunWith(RobolectricTestRunner.class)
@Config(sdk = 34)
public class AppTest {
    @Test public void startsAndRemembers() {
        MainActivity a = Robolectric.buildActivity(MainActivity.class).setup().get();
        assertEquals("file:///android_asset/index.html", Shadows.shadowOf(a.web).getLastLoadedUrl());
        a.new Bridge().save("{\"x\":1}");
        MainActivity b = Robolectric.buildActivity(MainActivity.class).setup().get();
        assertEquals("{\"x\":1}", b.new Bridge().load());
    }
    @Test public void shortcutOpensList() {
        MainActivity a = Robolectric.buildActivity(MainActivity.class, new Intent(MainActivity.SHOP)).setup().get();
        assertTrue(Shadows.shadowOf(a.web).getLastLoadedUrl().endsWith("#shop"));
    }
}
