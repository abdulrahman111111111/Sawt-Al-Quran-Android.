import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const PROJECT_ROOT = path.resolve(process.cwd(), 'android-project');

test('Android Gradle Wrapper files exist and are non-empty', () => {
  const required = [
    'gradlew',
    'gradlew.bat',
    'gradle/wrapper/gradle-wrapper.properties',
    'gradle/wrapper/gradle-wrapper.jar',
    'settings.gradle.kts',
    'build.gradle.kts',
    'gradle.properties',
    'gradle/libs.versions.toml',
    'app/build.gradle.kts',
    'app/proguard-rules.pro',
    '.github/workflows/build-apk.yml',
    'app/src/main/AndroidManifest.xml',
    'app/src/main/res/mipmap-anydpi-v26/ic_launcher.xml',
    'app/src/main/res/mipmap-anydpi-v26/ic_launcher_round.xml',
  ];

  for (const rel of required) {
    const full = path.join(PROJECT_ROOT, rel);
    assert.ok(fs.existsSync(full), `Missing required Android file: ${rel}`);
    assert.ok(fs.statSync(full).size > 50, `File unexpectedly small: ${rel}`);
  }
});

test('app/build.gradle.kts targets SDK 35, minSdk 26, JDK 17, and ProGuard', () => {
  const content = fs.readFileSync(path.join(PROJECT_ROOT, 'app/build.gradle.kts'), 'utf8');
  assert.match(content, /compileSdk\s*=\s*35/);
  assert.match(content, /targetSdk\s*=\s*35/);
  assert.match(content, /minSdk\s*=\s*26/);
  assert.match(content, /JavaVersion\.VERSION_17/);
  assert.match(content, /jvmTarget\s*=\s*"17"/);
  assert.match(content, /"proguard-rules\.pro"/);
});

test('libs.versions.toml matches Kotlin 2.0.21 with KSP 2.0.21-1.0.27', () => {
  const toml = fs.readFileSync(path.join(PROJECT_ROOT, 'gradle/libs.versions.toml'), 'utf8');
  assert.match(toml, /agp\s*=\s*"8\.7\.3"/);
  assert.match(toml, /kotlin\s*=\s*"2\.0\.21"/);
  assert.match(toml, /ksp\s*=\s*"2\.0\.21-1\.0\.27"/);
  assert.match(toml, /room\s*=\s*"2\.6\.1"/);
});

test('GitHub Actions workflow builds Debug APK on JDK 17 + SDK 35 and uploads artifact', () => {
  const yml = fs.readFileSync(path.join(PROJECT_ROOT, '.github/workflows/build-apk.yml'), 'utf8');
  assert.match(yml, /workflow_dispatch/);
  assert.match(yml, /java-version:\s*"17"/);
  assert.match(yml, /platforms;android-35/);
  assert.match(yml, /\.\/gradlew :app:assembleDebug/);
  assert.match(yml, /actions\/upload-artifact@v4/);
  assert.match(yml, /app\/build\/outputs\/apk\/debug\/\*\.apk/);
});

test('public/SawtAlQuran-Android-Studio.zip exists and is non-empty', () => {
  const zipPath = path.resolve(process.cwd(), 'public/SawtAlQuran-Android-Studio.zip');
  assert.ok(fs.existsSync(zipPath), 'ZIP file missing from public/');
  assert.ok(fs.statSync(zipPath).size > 50000, 'ZIP file too small to hold gradle-wrapper.jar');
});
