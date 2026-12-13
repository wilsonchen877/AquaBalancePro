# Enable full R8 shrinking, optimization, and obfuscation (Google Play DEX optimization compliant)
-keepattributes JavascriptInterface,*Annotation*,Signature,InnerClasses,EnclosingMethod

# Preserve WebView JavaScript Bridge methods (@JavascriptInterface)
-keep class com.aquabalance.aquabalance_pro.MainActivity$WebAppInterface {
    @android.webkit.JavascriptInterface <methods>;
}
-keepclassmembers class * {
    @android.webkit.JavascriptInterface <methods>;
}

# CRITICAL: Keep Room & WorkManager reflection targets (prevents WorkDatabase_Impl crash on launch)
-keep class * extends androidx.room.RoomDatabase {
    <init>();
}
-keep class * extends androidx.room.RoomDatabase$* { *; }
-keep class androidx.work.impl.WorkDatabase { *; }
-keep class androidx.work.impl.WorkDatabase_Impl { *; }
-keep class androidx.work.impl.WorkDatabase_Impl$* { *; }
-keep class androidx.work.** { *; }
-keep class androidx.room.** { *; }
-keep class androidx.sqlite.** { *; }
-keep class androidx.startup.** { *; }
-keep class androidx.core.content.FileProvider { *; }
