package dk.bawk.lottabawk;

import static org.junit.Assert.*;
import android.content.Intent;
import android.speech.tts.Voice;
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
    @Test public void grogOnlyUsesOfflineVoices() {
        java.util.Locale da = new java.util.Locale("da", "DK");
        Voice net = new Voice("net", da, 500, 200, true, new java.util.HashSet<>()), off = new Voice("off", da, 300, 200, false, new java.util.HashSet<>());
        assertSame(off, MainActivity.pick(new java.util.HashSet<>(java.util.Arrays.asList(net, off)), "da"));
        assertNull(MainActivity.pick(java.util.Collections.singleton(net), "da"));
        assertNull(MainActivity.pick(java.util.Collections.singleton(off), "en"));
    }
    @Test public void grogCanBeStartedAndStopped() {
        org.robolectric.android.controller.ActivityController<MainActivity> c = Robolectric.buildActivity(MainActivity.class).setup();
        c.get().say("BAWK", "da");
        c.get().hush();
        c.pause().stop().destroy();
    }
    @Test public void offersOpenInTheBrowser() {
        MainActivity a = Robolectric.buildActivity(MainActivity.class).setup().get();
        a.new Bridge().offers("æg/../x?y", "");
        Shadows.shadowOf(android.os.Looper.getMainLooper()).idle();
        Intent i = Shadows.shadowOf(a).getNextStartedActivity();
        assertEquals(Intent.ACTION_VIEW, i.getAction());
        assertEquals("https://etilbudsavis.dk/soeg/%C3%A6g%2F..%2Fx%3Fy", i.getDataString());
    }
    @Test public void offersOnlyFromChosenStores() {
        MainActivity a = Robolectric.buildActivity(MainActivity.class).setup().get();
        a.new Bridge().offers("hakket oksekød", "c1edq,9ba51,11deC,DWZE1w");
        Shadows.shadowOf(android.os.Looper.getMainLooper()).idle();
        assertEquals("https://etilbudsavis.dk/soeg/hakket%20oksek%C3%B8d?businessIds=%5B%22c1edq%22%2C%229ba51%22%2C%2211deC%22%2C%22DWZE1w%22%5D",
                Shadows.shadowOf(a).getNextStartedActivity().getDataString());
    }
    @Test public void shortcutOpensList() {
        MainActivity a = Robolectric.buildActivity(MainActivity.class, new Intent(MainActivity.SHOP)).setup().get();
        assertTrue(Shadows.shadowOf(a.web).getLastLoadedUrl().endsWith("#shop"));
    }
}
