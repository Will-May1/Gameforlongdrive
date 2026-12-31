#!/bin/bash
# Makes the Android app, dist/the-last-coach.apk, with the game inside it.
#   KEY=file.p12 KEY_PASS=password android/build.sh
# Needs, on Ubuntu: apt install aapt apksigner zipalign dalvik-exchange libandroid-23-java default-jdk
# An update only installs over the old app if it's signed with the same key, so keep the key. Never put it in here.
set -euo pipefail
cd "$(dirname "$0")/.."
: "${KEY:?Say where the signing key is, with KEY=}" "${KEY_PASS:?Give its password, with KEY_PASS=}"
JAR=${ANDROID_JAR:-/usr/lib/android-sdk/platforms/android-23/android.jar}
CODE=$(git rev-list --count HEAD)
OUT=$(mktemp -d); trap 'rm -rf "$OUT"' EXIT
mkdir -p "$OUT/assets/www" "$OUT/classes" dist
cp -r index.html js css fonts art sound icons "$OUT/assets/www/"
sed -i '/rel="manifest"/d' "$OUT/assets/www/index.html"
javac -nowarn -Xlint:-options -source 8 -target 8 -bootclasspath "$JAR" -sourcepath android/stubs -d "$OUT/classes" $(find android/java -name '*.java') 2>&1 | { grep -v '^Picked up\|^Note' || true; }
rm -rf "$OUT/classes/android"
dalvik-exchange --dex --min-sdk-version=26 --output="$OUT/classes.dex" "$OUT/classes" 2>&1 | { grep -v '^Picked up' || true; }
aapt package -f -M android/AndroidManifest.xml -S android/res -A "$OUT/assets" -I "$JAR" -F "$OUT/a.apk" \
  --min-sdk-version 26 --target-sdk-version 34 --version-code "$CODE" --version-name "1.$CODE" -0 png -0 woff2 -0 mp3
(cd "$OUT" && aapt add a.apk classes.dex >/dev/null)
zipalign -f 4 "$OUT/a.apk" "$OUT/b.apk"
apksigner sign --ks "$KEY" --ks-type PKCS12 --ks-pass env:KEY_PASS --out dist/the-last-coach.apk "$OUT/b.apk" 2>&1 | { grep -v '^Picked up' || true; }
rm -f dist/the-last-coach.apk.idsig
apksigner verify --min-sdk-version 26 dist/the-last-coach.apk 2>&1 | { grep -v '^Picked up' || true; }
echo "dist/the-last-coach.apk, version 1.$CODE, $(du -h dist/the-last-coach.apk | cut -f1)"
