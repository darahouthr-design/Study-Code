import type { Lesson } from '../types/academy';

const B = {
  overview: 'lesson-course-flutter-sidekick-1-b01',
  ch1To2Heading: 'lesson-course-flutter-sidekick-1-b02',
  ch1To2Guide: 'lesson-course-flutter-sidekick-1-b03',
  ch1To2Code: 'lesson-course-flutter-sidekick-1-b04',
  ch3To4Heading: 'lesson-course-flutter-sidekick-1-b05',
  ch3To4Guide: 'lesson-course-flutter-sidekick-1-b06',
  ch3To4Code: 'lesson-course-flutter-sidekick-1-b07',
  ch5To6Heading: 'lesson-course-flutter-sidekick-1-b08',
  ch5To6Guide: 'lesson-course-flutter-sidekick-1-b09',
  ch5To6Code: 'lesson-course-flutter-sidekick-1-b10',
  ch7To8Heading: 'lesson-course-flutter-sidekick-1-b11',
  ch7To8Guide: 'lesson-course-flutter-sidekick-1-b12',
  ch7To8Code: 'lesson-course-flutter-sidekick-1-b13',
  ch9To10Heading: 'lesson-course-flutter-sidekick-1-b14',
  ch9To10Guide: 'lesson-course-flutter-sidekick-1-b15',
  ch9To10Code: 'lesson-course-flutter-sidekick-1-b16',
  ch11To12Heading: 'lesson-course-flutter-sidekick-1-b17',
  ch11To12Guide: 'lesson-course-flutter-sidekick-1-b18',
  ch11To12Code: 'lesson-course-flutter-sidekick-1-b19',
  ch13To14Heading: 'lesson-course-flutter-sidekick-1-b20',
  ch13To14Guide: 'lesson-course-flutter-sidekick-1-b21',
  ch13To14Code: 'lesson-course-flutter-sidekick-1-b22',
  ch15Heading: 'lesson-course-flutter-sidekick-1-b23',
  ch15Guide: 'lesson-course-flutter-sidekick-1-b24',
  ch15ProjectCode: 'lesson-course-flutter-sidekick-1-b25',
  ch16To18Practice: 'lesson-course-flutter-sidekick-1-b26',
  exercise: 'lesson-course-flutter-sidekick-1-b27',
  quiz: 'lesson-course-flutter-sidekick-1-b28',
} as const;

export const FLUTTER_SIDEKICK_LESSON: Lesson = {
  id: 'lesson-course-flutter-sidekick-1',
  courseId: 'course-flutter-sidekick',
  orderIndex: 1,
  title: 'Flutter Sidekick & FVM Complete Guide (Chapters 1–18)',
  description:
    'Complete 18-chapter Flutter Sidekick curriculum: Sidekick GUI vs FVM vs Dart vs Flutter SDK, Release Channels (Stable/Beta/Main), Installation (Windows/macOS/Linux), UI Views, FVM Cache & Version Switching, Project Management, Full FVM CLI Commands, VS Code & Android Studio SDK Setup, Compatibility Matrix, Team .fvmrc Workflows, Troubleshooting, Best Practices, 3-Project Capstone, 15 Theory Qs & 10 Exercises.',
  durationMinutes: 150,
  published: true,
  objectives: [
    'Understand how Flutter Sidekick wraps FVM to manage multiple Flutter SDK versions cleanly across Windows, macOS, and Linux',
    'Differentiate Dart, Flutter, Flutter SDK, FVM, and Sidekick, plus Stable, Beta, and Main release channels',
    'Manage per-project and global Flutter SDKs with Sidekick UI and FVM CLI (install, use, list, global, doctor, pub get, run, build apk)',
    'Configure VS Code (dart.flutterSdkPath) and Android Studio to resolve .fvm/flutter_sdk accurately',
    'Standardize team environments via .fvmrc, resolve Dart/Gradle compatibility conflicts, and complete the 3-project Sidekick capstone',
  ],
  expectedOutput: 'Sidekick Ready | project_one=3.19.6 | project_two=3.24.5 | project_three=3.27.4',
  commonMistakes: [
    'Assuming Sidekick replaces the Flutter SDK—Sidekick is a GUI over FVM that installs and switches real Flutter SDK directories',
    'Using the unstable main channel for production builds instead of pinning a verified stable release',
    'Forgetting to set dart.flutterSdkPath to ".fvm/flutter_sdk" in .vscode/settings.json, causing VS Code to run the wrong global SDK',
    'Committing the heavy .fvm/flutter_sdk symlink/cache directory to Git instead of tracking only .fvmrc or .fvm/fvm_config.json',
    'Deleting a cached Flutter version in Sidekick without checking whether active projects still reference that version',
  ],
  summary:
    'Across all 18 chapters you mastered Flutter Sidekick and FVM from architecture and release channels through installation, UI navigation, FVM CLI commands, VS Code & Android Studio setup, compatibility checks, team onboarding with .fvmrc, troubleshooting, and the multi-project workspace capstone.',
  blocks: [
    {
      id: B.overview,
      type: 'info',
      title: 'Flutter Sidekick Complete Roadmap (Chapters 1–18) & Live Execution',
      content: `- **18-Chapter Scope:** Covers every concept from Sidekick fundamentals and Flutter SDK release channels to FVM CLI mastery, IDE integration (VS Code & Android Studio), Dart/Gradle compatibility, team \`.fvmrc\` Git workflows, troubleshooting, best practices, the 3-project hands-on capstone, 15 theory questions, 10 exercises, and a 4-stage learning plan.
- **Live Dart 3 & Workspace Testing:** Run every interactive code simulation right here on the **Dart 3 Sandbox VM**, test the **Flutter Sidekick & FVM** preset in the **Playground**, and run real \`fvm\`, \`flutter\`, \`sidekick\`, and \`dart\` CLI commands inside the **VS Code Workspace** terminal.`,
    },
    {
      id: B.ch1To2Heading,
      type: 'heading',
      title: 'Chapters 1–2: Introduction to Flutter Sidekick & Flutter SDK Fundamentals',
    },
    {
      id: B.ch1To2Guide,
      type: 'paragraph',
      title: '1.1–2.4 Why Sidekick Exists, Ecosystem Roles, Architecture & Release Channels',
      content: `### Chapter 1: What Is Flutter Sidekick?
Flutter Sidekick is a cross-platform Desktop GUI application (**Windows**, **macOS**, **Linux**) built to simplify Flutter SDK and project management without needing command-line guesswork on every switch.

Sidekick helps you: install and search Flutter SDKs, switch per-project or global versions, explore official releases, open projects directly in VS Code or Android Studio, test features in Version Playground, and maintain a clean development environment.

| Technology | Role in Ecosystem | Example Responsibility |
|---|---|---|
| **Dart** | Programming Language | Business logic, async Futures/Streams, models |
| **Flutter** | UI Framework | Widgets, layout tree, animations |
| **Flutter SDK** | Complete Toolchain | Framework + Engine + Dart SDK + CLI + Build Tools |
| **FVM** | Flutter Version Manager | Caches & switches SDK versions per project via CLI |
| **Sidekick** | Desktop GUI Manager | Visual dashboard controlling FVM, releases, and projects |

**Sidekick Architecture Flow:**
\`\`\`text
Developer -> Flutter Sidekick (GUI) -> FVM -> Cached Flutter SDK Versions -> Flutter Projects -> Android / iOS / Web / Desktop
\`\`\`

### Chapter 2: Flutter SDK Basics & Release Channels
A Flutter SDK includes the Framework, Engine, CLI tools, bundled Dart SDK, and platform build utilities. Each release version (\`Flutter 3.x.x\`) bundles bug fixes, performance upgrades, new APIs, or occasional breaking changes alongside a matching Dart SDK version.

- **Stable Channel:** Recommended for production apps; thoroughly tested with predictable upgrades.
- **Beta Channel:** Pre-release features for early testing before Stable promotion; avoid shipping mission-critical production releases here.
- **Main Channel (Master):** Latest daily commits; highest breaking-change risk, used mainly for contributor experiments.`,
    },
    {
      id: B.ch1To2Code,
      type: 'code',
      title: 'Chapters 1–2 Live Example: Sidekick Ecosystem & Channel Model in Dart 3',
      language: 'dart',
      content: `enum ReleaseChannel {
  stable('Production Ready'),
  beta('Pre-Release Testing'),
  main('Cutting Edge Dev');

  final String purpose;
  const ReleaseChannel(this.purpose);
}

class FlutterSdkRelease {
  final String flutterVersion;
  final String dartVersion;
  final ReleaseChannel channel;

  FlutterSdkRelease({
    required this.flutterVersion,
    required this.dartVersion,
    required this.channel,
  });

  String describe() =>
      'Flutter $flutterVersion (Dart $dartVersion) [\${channel.name}] -> \${channel.purpose}';
}

void main() {
  var catalog = [
    FlutterSdkRelease(flutterVersion: '3.27.4', dartVersion: '3.6.2', channel: ReleaseChannel.stable),
    FlutterSdkRelease(flutterVersion: '3.29.0-beta', dartVersion: '3.7.0', channel: ReleaseChannel.beta),
    FlutterSdkRelease(flutterVersion: '3.24.5', dartVersion: '3.5.4', channel: ReleaseChannel.stable),
  ];

  print('Architecture: Developer -> Sidekick GUI -> FVM -> Flutter SDK -> Target Apps');
  for (var sdk in catalog) {
    print(sdk.describe());
  }
}`,
    },
    {
      id: B.ch3To4Heading,
      type: 'heading',
      title: 'Chapters 3–4: Installing Flutter Sidekick & Understanding the UI',
    },
    {
      id: B.ch3To4Guide,
      type: 'paragraph',
      title: '3.1–4.6 Prerequisites, OS Installers & Sidekick Core Workspace Views',
      content: `### Chapter 3: Installing Flutter Sidekick
- **Prerequisites:** Windows 10+, macOS, or Linux; active internet connection; **Git** installed; VS Code or Android Studio installed for coding.
- **Official Source:** \`https://github.com/leoafarias/sidekick\` (GitHub Releases).
  - **Windows:** Download the \`.exe\` / ZIP installer, extract or run setup, and launch Sidekick from the Start Menu.
  - **macOS:** Download the \`.dmg\`, drag **Sidekick** into **Applications** (or install via Homebrew cask), and allow first launch in Security settings if prompted.
  - **Linux:** Download the AppImage or compressed tarball, grant executable permission (\`chmod +x Sidekick*.AppImage\`), and run.

### Chapter 4: Navigating the Sidekick User Interface
1. **Dashboard:** Quick overview of cached SDKs, active Global SDK, and recent projects.
2. **Flutter Version Management:** Browse installed versions, inspect sizes, pin Global SDK, or remove unused caches.
3. **Release Explorer:** Browse official Flutter releases filtered by **Stable** and **Beta** channels with changelog details and 1-click download.
4. **Project Manager:** Register local Flutter project folders, view which Flutter version each project uses, switch versions via dropdown, and launch VS Code or Android Studio.
5. **Version Playground:** Test Flutter/Dart snippets safely across different installed SDK versions.`,
    },
    {
      id: B.ch3To4Code,
      type: 'code',
      title: 'Chapters 3–4 Live Example: Sidekick Dashboard & Release Explorer State',
      language: 'dart',
      content: `class SidekickUiState {
  String activeTab = 'Dashboard';
  String? globalSdk = '3.27.4';
  final List<String> installedSdks = ['3.19.6', '3.24.5', '3.27.4'];
  final Map<String, String> projectPins = {
    'legacy_pos_app': '3.19.6',
    'customer_portal': '3.24.5',
    'ai_companion': '3.27.4',
  };

  void switchTab(String tab) {
    activeTab = tab;
    print('[Sidekick UI] Navigated to: $activeTab');
  }

  void renderSummary() {
    print('Global SDK: \${globalSdk ?? "none"} | Installed: \${installedSdks.join(", ")}');
    for (var entry in projectPins.entries) {
      print('  Project "\${entry.key}" -> pinned to Flutter \${entry.value}');
    }
  }
}

void main() {
  var ui = SidekickUiState();
  ui.switchTab('Release Explorer');
  ui.switchTab('Project Manager');
  ui.renderSummary();
}`,
    },
    {
      id: B.ch5To6Heading,
      type: 'heading',
      title: 'Chapters 5–6: Mastering FVM & Managing Flutter Versions',
    },
    {
      id: B.ch5To6Guide,
      type: 'paragraph',
      title: '5.1–6.5 FVM Cache Flow, Global vs Project Versions & Safe Removal',
      content: `### Chapter 5: How FVM Works Under the Hood
**FVM (Flutter Version Manager)** eliminates single-SDK conflicts by storing multiple Flutter SDK versions inside one central FVM cache folder and creating a lightweight \`.fvm/flutter_sdk\` link inside each project.

\`\`\`text
FVM Cache (~/.fvm/versions/)
   ├── Flutter 3.19.6  ---> Project A (.fvm/flutter_sdk)
   ├── Flutter 3.24.5  ---> Project B (.fvm/flutter_sdk)
   └── Flutter 3.27.4  ---> Project C (.fvm/flutter_sdk)
\`\`\`

- **Project Version:** Used strictly by one project (stored in \`.fvmrc\` / \`.fvm/\`) for team consistency.
- **Global Version:** Default system-wide Flutter SDK used for quick prototypes or new apps.

### Chapter 6: Searching, Installing, Switching & Removing Versions
1. Search available releases in **Release Explorer** (prefer **Stable** for production).
2. Download and cache a release once in FVM/Sidekick.
3. Assign the version to any project or set as Global.
4. Verify inside the project folder with \`fvm flutter --version\` (vs system \`flutter --version\`).
5. **Before deleting a version:** verify no active team project depends on it, back up if needed, and keep your current active Stable version.`,
    },
    {
      id: B.ch5To6Code,
      type: 'code',
      title: 'Chapters 5–6 Live Example: FVM Cache & Safe Version Removal Engine',
      language: 'dart',
      content: `class FvmCacheManager {
  String globalVersion = '3.27.4';
  final Set<String> cachedSdks = {'3.19.6', '3.24.5', '3.27.4'};
  final Map<String, String> projectConfigs = {
    'shop_mobile': '3.19.6',
    'delivery_driver': '3.27.4',
  };

  void install(String version) {
    if (cachedSdks.add(version)) {
      print('FVM: Downloaded & cached Flutter $version');
    } else {
      print('FVM: Flutter $version is already in cache');
    }
  }

  void useForProject(String project, String version) {
    if (!cachedSdks.contains(version)) {
      print('Error: Install $version before assigning to $project');
      return;
    }
    projectConfigs[project] = version;
    print('Pinned $project -> Flutter $version (.fvmrc updated)');
  }

  bool removeSafely(String version) {
    var dependents = projectConfigs.entries
        .where((e) => e.value == version)
        .map((e) => e.key)
        .toList();
    if (dependents.isNotEmpty || version == globalVersion) {
      print('Blocked removing $version: used by $dependents (global=$globalVersion)');
      return false;
    }
    cachedSdks.remove(version);
    print('Removed unused Flutter $version from FVM cache');
    return true;
  }
}

void main() {
  var fvm = FvmCacheManager();
  fvm.install('3.22.3');
  fvm.useForProject('shop_mobile', '3.24.5');
  fvm.removeSafely('3.19.6'); // Now unused -> safely removed
  fvm.removeSafely('3.24.5'); // Blocked because shop_mobile uses it
}`,
    },
    {
      id: B.ch7To8Heading,
      type: 'heading',
      title: 'Chapters 7–8: Project Management & Essential FVM CLI Commands',
    },
    {
      id: B.ch7To8Guide,
      type: 'paragraph',
      title: '7.1–8.8 Managing Multi-Project Workspaces & Full FVM CLI Reference',
      content: `### Chapter 7: Managing Flutter Projects in Sidekick
Create a new app with \`flutter create my_app\`, add its folder inside Sidekick's **Project Manager**, pin its Flutter version, and open it with one click (or from terminal via \`code .\` for VS Code or \`studio .\` for Android Studio). Sidekick shines when maintaining multiple apps simultaneously (e.g., an older client app on \`3.19.x\` alongside a new app on \`3.27.x\`).

### Chapter 8: Complete FVM Command Reference
| Command | Purpose |
|---|---|
| \`fvm --version\` | Check installed FVM CLI version |
| \`fvm list\` | Show all cached Flutter SDK versions |
| \`fvm install <version>\` | Download and cache a specific Flutter SDK |
| \`fvm use <version>\` | Pin a Flutter SDK version to the current project |
| \`fvm global <version>\` | Set the system-wide default Flutter SDK |
| \`fvm flutter --version\` | Verify the project-pinned Flutter & Dart version |
| \`fvm flutter doctor\` | Diagnose environment, Android toolchain & IDE setup |
| \`fvm flutter pub get\` | Resolve dependencies from \`pubspec.yaml\` |
| \`fvm flutter run\` | Launch the app using the project's pinned SDK |
| \`fvm flutter build apk\` | Compile a release Android APK using the pinned SDK |
| \`fvm flutter build appbundle\` | Build Google Play \`.aab\` bundle using the pinned SDK |`,
    },
    {
      id: B.ch7To8Code,
      type: 'code',
      title: 'Chapters 7–8 Live Example: Interactive FVM Command Runner in Dart 3',
      language: 'dart',
      content: `class FvmCliSimulator {
  String activeVersion = '3.24.5';
  final List<String> installed = ['3.19.6', '3.24.5', '3.27.4'];

  String execute(String command) {
    var parts = command.trim().split(' ');
    if (command == 'fvm --version') return '3.2.1';
    if (command == 'fvm list') return 'Cached SDKs: \${installed.join(", ")} (active: $activeVersion)';
    if (parts.length == 3 && parts[0] == 'fvm' && parts[1] == 'use') {
      var target = parts[2];
      if (!installed.contains(target)) return 'Version $target not cached. Run: fvm install $target';
      activeVersion = target;
      return 'Project now uses Flutter $activeVersion';
    }
    if (command == 'fvm flutter pub get') return '[$activeVersion] Running "flutter pub get"... Got dependencies!';
    if (command == 'fvm flutter build apk') return '[$activeVersion] Built build/app/outputs/flutter-apk/app-release.apk';
    return 'Executed: $command';
  }
}

void main() {
  var cli = FvmCliSimulator();
  for (var cmd in [
    'fvm --version',
    'fvm list',
    'fvm use 3.27.4',
    'fvm flutter pub get',
    'fvm flutter build apk',
  ]) {
    print('\$ $cmd');
    print('  => \${cli.execute(cmd)}');
  }
}`,
    },
    {
      id: B.ch9To10Heading,
      type: 'heading',
      title: 'Chapters 9–10: VS Code & Android Studio Integration',
    },
    {
      id: B.ch9To10Guide,
      type: 'paragraph',
      title: '9.1–10.5 Configuring IDE SDK Paths (.fvm/flutter_sdk) & Integrated Terminal',
      content: `### Chapter 9: Flutter Sidekick with VS Code
1. Install the **Dart** (\`Dart-Code.dart-code\`) and **Flutter** (\`Dart-Code.flutter\`) extensions.
2. Point VS Code to the project's local FVM SDK symlink inside \`.vscode/settings.json\`:
\`\`\`json
{
  "dart.flutterSdkPath": ".fvm/flutter_sdk",
  "files.watcherExclude": {
    "**/.fvm": true
  }
}
\`\`\`
3. Open the VS Code Integrated Terminal (\`Ctrl + \`\`) and run \`fvm flutter pub get\` or \`fvm flutter run\`.

### Chapter 10: Flutter Sidekick with Android Studio
1. Open **Settings / Preferences -> Languages & Frameworks -> Flutter**.
2. Set **Flutter SDK path** to \`your_project/.fvm/flutter_sdk\`.
3. Save/Apply and verify in terminal with \`fvm flutter doctor\`.`,
    },
    {
      id: B.ch9To10Code,
      type: 'code',
      title: 'Chapters 9–10 Live Example: Generate .fvmrc & .vscode/settings.json',
      language: 'dart',
      content: `import 'dart:convert' as convert;

void main() {
  var fvmrc = {
    'flutter': '3.24.5',
    'flavors': {'dev': '3.24.5', 'prod': '3.24.5'},
  };

  var vscodeSettings = {
    'dart.flutterSdkPath': '.fvm/flutter_sdk',
    'dart.sdkPaths': ['.fvm/flutter_sdk/bin/cache/dart-sdk'],
    'files.watcherExclude': {'**/.fvm': true},
  };

  print('--- .fvmrc ---');
  print(convert.jsonEncode(fvmrc));
  print('--- .vscode/settings.json ---');
  print(convert.jsonEncode(vscodeSettings));
}`,
    },
    {
      id: B.ch11To12Heading,
      type: 'heading',
      title: 'Chapters 11–12: Version Compatibility & Team Development Workflows',
    },
    {
      id: B.ch11To12Guide,
      type: 'paragraph',
      title: '11.1–12.5 Dart/Pubspec/Gradle Pairing & Team Onboarding with .fvmrc',
      content: `### Chapter 11: Version Compatibility
Every Flutter release pairs with a specific Dart SDK version. In \`pubspec.yaml\`, always verify:
\`\`\`yaml
environment:
  sdk: ^3.0.0
\`\`\`
Newer Flutter releases also update Android Gradle, AGP (Android Gradle Plugin), and JDK requirements—using Sidekick prevents breaking older projects when testing newer SDKs.

### Chapter 12: Sidekick in Team Development
Without Sidekick/FVM, teammates running different global Flutter versions produce broken builds and noisy lockfile diffs.

**Standard Git Rules:**
- **Commit:** \`.fvmrc\` (or \`.fvm/fvm_config.json\`) and \`.vscode/settings.json\`.
- **Ignore in \`.gitignore\`:** \`.fvm/flutter_sdk\` (local symlink) and cached binaries.

**Teammate Onboarding Steps:**
1. \`git clone <repo_url>\`
2. \`fvm install\` (reads \`.fvmrc\` automatically)
3. \`fvm flutter pub get\`
4. \`fvm flutter run\``,
    },
    {
      id: B.ch11To12Code,
      type: 'code',
      title: 'Chapters 11–12 Live Example: Pubspec & .fvmrc Team Onboarding Validator',
      language: 'dart',
      content: `class TeamEnvironmentCheck {
  final String teamFvmrcVersion;
  final String requiredDartMin;
  final String localFvmVersion;
  final bool ignoresSdkSymlinkInGit;

  TeamEnvironmentCheck({
    required this.teamFvmrcVersion,
    required this.requiredDartMin,
    required this.localFvmVersion,
    required this.ignoresSdkSymlinkInGit,
  });

  List<String> validate() {
    var notes = <String>[];
    if (localFvmVersion != teamFvmrcVersion) {
      notes.add('Mismatch: local=$localFvmVersion vs .fvmrc=$teamFvmrcVersion -> run "fvm install"');
    } else {
      notes.add('OK: Project SDK matches .fvmrc ($teamFvmrcVersion)');
    }
    notes.add('Required Dart SDK constraint: ^$requiredDartMin');
    notes.add(ignoresSdkSymlinkInGit
        ? 'OK: .fvm/flutter_sdk symlink excluded from Git'
        : 'Warning: Add .fvm/flutter_sdk to .gitignore');
    return notes;
  }
}

void main() {
  var check = TeamEnvironmentCheck(
    teamFvmrcVersion: '3.24.5',
    requiredDartMin: '3.5.0',
    localFvmVersion: '3.24.5',
    ignoresSdkSymlinkInGit: true,
  );
  for (var line in check.validate()) {
    print(line);
  }
}`,
    },
    {
      id: B.ch13To14Heading,
      type: 'heading',
      title: 'Chapters 13–14: Troubleshooting & Best Practices',
    },
    {
      id: B.ch13To14Guide,
      type: 'paragraph',
      title: '13.1–14.6 Common Errors, Diagnostics & Production Rules',
      content: `### Chapter 13: Troubleshooting Playbook
1. **Flutter Command Not Found:** Check System PATH or run via \`fvm flutter ...\` and restart terminal/IDE.
2. **Wrong Flutter Version Running:** Run \`fvm flutter --version\`, verify \`.fvmrc\` and \`.vscode/settings.json\` (\`"dart.flutterSdkPath": ".fvm/flutter_sdk"\`).
3. **Package Version Conflict:** Inspect \`pubspec.yaml\`, run \`fvm flutter pub outdated\`, update packages or match SDK version.
4. **Android Build Failed:** Check Gradle, AGP, JDK compatibility and run \`fvm flutter doctor -v\`.
5. **Sidekick Download Failed:** Check internet stability, proxy/Git setup, or run \`fvm install <version>\` directly.

### Chapter 14: Production Best Practices
- Always prefer the **Stable** channel for production releases.
- Pin explicit FVM versions per project—never rely solely on a mutable global SDK.
- Test upgrades in a feature branch or clone before rolling out to the whole team.
- Commit \`.fvmrc\` (never \`.fvm/flutter_sdk\`) and keep IDE SDK settings clean.
- Run \`fvm flutter doctor -v\` after every OS, Xcode, or Android Studio update.`,
    },
    {
      id: B.ch13To14Code,
      type: 'code',
      title: 'Chapters 13–14 Live Example: Sidekick Environment & Doctor Diagnostics',
      language: 'dart',
      content: `String diagnoseIssue(String symptom) => switch (symptom) {
      'command_not_found' => 'Add FVM/Flutter bin to PATH or invoke "fvm flutter ..." and restart terminal.',
      'wrong_version' => 'Verify .fvmrc and set "dart.flutterSdkPath": ".fvm/flutter_sdk" in .vscode/settings.json.',
      'pub_conflict' => 'Run "fvm flutter pub outdated" and align package constraints with Dart SDK.',
      'android_build_failed' => 'Run "fvm flutter doctor -v" and verify Gradle, AGP, and JDK compatibility.',
      _ => 'Inspect Sidekick logs and run "fvm install <version>" cleanly.',
    };

void main() {
  for (var issue in ['command_not_found', 'wrong_version', 'pub_conflict', 'android_build_failed']) {
    print('[$issue] -> \${diagnoseIssue(issue)}');
  }
}`,
    },
    {
      id: B.ch15Heading,
      type: 'heading',
      title: 'Chapter 15: Hands-On Practical Project — Multi-Project Sidekick Workspace',
    },
    {
      id: B.ch15Guide,
      type: 'paragraph',
      title: '15.1–15.6 Building project_one, project_two, and project_three with FVM Pinning',
      content: `In this capstone lab, create a multi-project workspace managing three independent Flutter apps side-by-side:
1. \`flutter create project_one\` · \`flutter create project_two\` · \`flutter create project_three\`
2. Download two or more Stable SDK versions in Sidekick / FVM (e.g., \`3.19.6\`, \`3.24.5\`, \`3.27.4\`).
3. Pin each project to its target Flutter SDK version inside Sidekick (or via \`fvm use <version>\`).
4. Configure \`.vscode/settings.json\` (\`dart.flutterSdkPath: ".fvm/flutter_sdk"\`) and open each workspace.
5. Verify dependencies and builds via \`fvm flutter pub get\`, \`fvm flutter run\`, and \`fvm flutter build apk\`.`,
    },
    {
      id: B.ch15ProjectCode,
      type: 'code',
      title: 'Chapter 15 Capstone Code: Multi-Project Sidekick Workspace Runner',
      language: 'dart',
      content: `class SidekickProject {
  final String name;
  final String pinnedFlutter;
  final String dartSdk;
  bool dependenciesReady = false;
  bool apkBuilt = false;

  SidekickProject({
    required this.name,
    required this.pinnedFlutter,
    required this.dartSdk,
  });

  void pubGet() {
    dependenciesReady = true;
    print('[$name @ $pinnedFlutter] fvm flutter pub get -> OK (Dart $dartSdk)');
  }

  void runAndBuildApk() {
    if (!dependenciesReady) pubGet();
    apkBuilt = true;
    print('[$name @ $pinnedFlutter] fvm flutter build apk -> release APK ready');
  }
}

void main() {
  var workspace = [
    SidekickProject(name: 'project_one', pinnedFlutter: '3.19.6', dartSdk: '3.3.4'),
    SidekickProject(name: 'project_two', pinnedFlutter: '3.24.5', dartSdk: '3.5.4'),
    SidekickProject(name: 'project_three', pinnedFlutter: '3.27.4', dartSdk: '3.6.2'),
  ];

  for (var proj in workspace) {
    proj.pubGet();
    proj.runAndBuildApk();
  }

  var summary = workspace.map((p) => '\${p.name}=\${p.pinnedFlutter}').join(' | ');
  print('Sidekick Ready | $summary');
}`,
    },
    {
      id: B.ch16To18Practice,
      type: 'paragraph',
      title: 'Chapters 16–18: 15 Theory Questions, 10 Practical Exercises, 4-Level Plan & Conclusion',
      content: `### Chapter 16 Part 1 — 15 Theory Review Questions
1. What is Flutter Sidekick? · 2. Why do developers need Flutter Sidekick? · 3. How do Dart, Flutter, FVM, and Sidekick differ? · 4. What is the Flutter SDK? · 5. How do Stable, Beta, and Main channels differ? · 6. What does FVM do? · 7. How do Global Version and Project Version differ? · 8. What is the purpose of \`fvm use\`? · 9. What does \`fvm list\` display? · 10. How does \`fvm flutter doctor\` help? · 11. How do you configure VS Code to use an FVM SDK? · 12. How do you point Android Studio to FVM? · 13. Why is Sidekick vital for Team Development? · 14. How do you resolve a Wrong Flutter Version issue? · 15. Which Sidekick/FVM Best Practices should every team enforce?

### Chapter 16 Part 2 — 10 Hands-On Exercises
1. Install Sidekick on your OS · 2. Inspect currently installed Flutter versions · 3. Install at least 2 Flutter SDK versions · 4. Create a new Flutter project · 5. Assign an FVM version to that project · 6. Verify with \`fvm flutter --version\` · 7. Configure \`.vscode/settings.json\` with \`.fvm/flutter_sdk\` · 8. Execute \`fvm flutter pub get\` · 9. Execute \`fvm flutter run\` · 10. Switch a project to a second Flutter version and re-verify.

### Chapter 17 — 4-Level Flutter Sidekick Learning Plan
- **Level 1 (Beginner):** Understand Flutter SDK, Channels, install Sidekick, explore the UI.
- **Level 2 (Intermediate):** Learn FVM, install multiple versions, manage projects, run FVM CLI commands.
- **Level 3 (Advanced):** Integrate VS Code & Android Studio, manage Compatibility, collaborate via \`.fvmrc\`.
- **Level 4 (Professional):** Troubleshoot complex Gradle/Pub issues, enforce team standards, maintain multi-version apps.

### Chapter 18 — Conclusion (10 Key Principles)
Sidekick simplifies Flutter SDK management; FVM isolates projects; use Stable for production; always pin per-project versions; link \`.fvm/flutter_sdk\` in your IDE; commit \`.fvmrc\` for teams; remove unused SDKs safely; diagnose environment issues early with \`fvm flutter doctor -v\`; adopt team conventions; and never hesitate to test upgrades safely.`,
    },
    {
      id: B.exercise,
      type: 'exercise',
      title: 'Live Dart Coding Exercise: Sidekick Workspace .fvmrc & Pin Verifier',
      language: 'dart',
      content:
        'Run or customize the Dart 3 SidekickWorkspace class below so project_one (3.19.6), project_two (3.24.5), and project_three (3.27.4) are pinned and printed in exact summary format.',
      starterCode: `class SidekickWorkspace {
  final Map<String, String> pins = {};

  void pinProject(String projectName, String sdkVersion) {
    pins[projectName] = sdkVersion;
  }

  String report() {
    var pairs = pins.entries.map((e) => '\${e.key}=\${e.value}').join(' | ');
    return 'Sidekick Ready | $pairs';
  }
}

void main() {
  var ws = SidekickWorkspace();
  ws.pinProject('project_one', '3.19.6');
  ws.pinProject('project_two', '3.24.5');
  ws.pinProject('project_three', '3.27.4');
  print(ws.report());
}`,
      expectedOutput: 'Sidekick Ready | project_one=3.19.6 | project_two=3.24.5 | project_three=3.27.4',
    },
    {
      id: B.quiz,
      type: 'quiz',
      title: 'Flutter Sidekick & FVM Knowledge Assessment (6 Questions)',
      questions: [
        {
          question: 'What is the exact relationship between Flutter Sidekick and FVM?',
          options: [
            'Sidekick provides a desktop GUI on top of FVM to cache and switch Flutter SDK versions per project',
            'Sidekick is a replacement compiler for Dart that removes the Flutter Engine',
            'FVM is a cloud database used only for storing Android APKs',
            'Sidekick runs exclusively inside web browsers without local SDKs',
          ],
          correctIndex: 0,
          explanation: 'Sidekick provides an intuitive desktop GUI that controls FVM and project SDK assignments.',
        },
        {
          question: 'Which Flutter release channel should be used for production applications?',
          options: ['Stable', 'Beta', 'Main', 'Experimental nightly'],
          correctIndex: 0,
          explanation: 'The Stable channel undergoes thorough QA testing and avoids unstable breaking commits.',
        },
        {
          question: 'Which command pins a specific Flutter SDK version to the current project directory?',
          options: [
            'fvm use <version>',
            'fvm delete <version>',
            'dart format .',
            'git push --force',
          ],
          correctIndex: 0,
          explanation: 'fvm use <version> writes the project config (.fvmrc) and links .fvm/flutter_sdk to that cached SDK.',
        },
        {
          question: 'Which VS Code setting ensures the editor uses the project’s pinned FVM SDK instead of the system global SDK?',
          options: [
            '"dart.flutterSdkPath": ".fvm/flutter_sdk"',
            '"editor.tabSize": 2',
            '"git.autofetch": true',
            '"files.autoSave": "off"',
          ],
          correctIndex: 0,
          explanation: 'Setting dart.flutterSdkPath to ".fvm/flutter_sdk" tells Dart/Flutter extensions to read the project SDK.',
        },
        {
          question: 'Which FVM file should be committed to Git so teammates install the exact same Flutter version?',
          options: [
            '.fvmrc (or .fvm/fvm_config.json)',
            'The entire multi-gigabyte .fvm/versions/ cache',
            'build/app/outputs/apk/release/app-release.apk',
            'All temporary OS cache files',
          ],
          correctIndex: 0,
          explanation: 'Committing .fvmrc lets every teammate run "fvm install" to fetch the exact matching Flutter SDK.',
        },
        {
          question: 'When Android builds fail due to Gradle/AGP/JDK mismatches under FVM, which diagnostic command should you run first?',
          options: [
            'fvm flutter doctor -v',
            'rm -rf lib/',
            'fvm global remove',
            'flutter channel main',
          ],
          correctIndex: 0,
          explanation: 'fvm flutter doctor -v prints detailed toolchain, Android SDK, Gradle, Java, and IDE diagnostics.',
        },
      ],
    },
  ],
};

export const FLUTTER_SIDEKICK_LESSON_KH = {
  title: 'កម្មវិធីសិក្សា Flutter Sidekick & FVM ពេញលេញ (ជំពូកទី១–១៨)',
  description:
    'មេរៀន Flutter Sidekick ពេញលេញ ១៨ ជំពូក៖ សេចក្តីផ្តើម Sidekick, Dart vs Flutter vs SDK vs FVM vs Sidekick, Stable/Beta/Main Channels, ការដំឡើងលើ Windows/macOS/Linux, ការប្រើ UI, FVM Cache & ការប្តូរ Version, ការគ្រប់គ្រង Projects, ពាក្យបញ្ជា FVM CLI ពេញលេញ, VS Code & Android Studio Setup, Version Compatibility, Team Development (.fvmrc), Troubleshooting, Best Practices, គម្រោង ៣ Projects, សំណួរ ១៥ និងលំហាត់ ១០។',
  objectives: [
    'យល់ច្បាស់ពីតួនាទី Flutter Sidekick និង FVM ក្នុងការគ្រប់គ្រង Flutter SDK ច្រើន Version លើ Windows, macOS និង Linux',
    'បែងចែកភាពខុសគ្នារវាង Dart, Flutter, Flutter SDK, FVM, Sidekick និង Release Channels (Stable/Beta/Main)',
    'ស្ទាត់ជំនាញការដំឡើង ប្តូរ និងលុប Flutter Version តាម UI និង FVM CLI (install, use, list, global, doctor, pub get, run, build apk)',
    'កំណត់រចនាសម្ព័ន្ធ VS Code (dart.flutterSdkPath) និង Android Studio អោយស្គាល់ .fvm/flutter_sdk បានត្រឹមត្រូវ',
    'អនុវត្ត Team Workflow តាម .fvmrc, ដោះស្រាយបញ្ហា Compatibility/Gradle និងសាងសង់គម្រោង Multi-Project Workspace',
  ],
  commonMistakes: [
    'គិតថា Sidekick ជំនួស Flutter SDK — Sidekick គ្រាន់តែជា GUI ជួយគ្រប់គ្រង FVM និង Flutter SDK ដែលដំឡើងលើម៉ាស៊ីនប៉ុណ្ណោះ',
    'ប្រើ Main Channel សម្រាប់កម្មវិធី Production ជំនួសអោយ Stable Channel ដែលមានស្ថិរភាព',
    'ភ្លេចកំណត់ "dart.flutterSdkPath": ".fvm/flutter_sdk" ក្នុង .vscode/settings.json ធ្វើអោយ VS Code ប្រើ Global SDK ខុស Version',
    'Commit ថត .fvm/flutter_sdk ឬ Cache ទំហំធំចូល Git ជំនួសអោយការទុកតែ .fvmrc ឬ .fvm/fvm_config.json',
    'លុប Flutter Version ចេញពី Sidekick ដោយមិនបានពិនិត្យថាតើមាន Project កំពុងប្រើ Version នោះឬអត់',
  ],
  summary:
    'ឆ្លងកាត់ទាំង ១៨ ជំពូកនេះ អ្នកបានសិក្សាពី Flutter Sidekick និង FVM ចាប់ពីស្ថាបត្យកម្ម Release Channels ការដំឡើង ការប្រើ UI ពាក្យបញ្ជា FVM CLI ការភ្ជាប់ជាមួយ VS Code និង Android Studio ការធ្វើការជាក្រុម (.fvmrc) ការដោះស្រាយបញ្ហា Best Practices រហូតដល់គម្រោង ៣ Projects ពេញលេញ។',
  blocks: {
    [B.overview]: {
      title: 'ផែនទីសិក្សា Flutter Sidekick (ជំពូកទី១–១៨) និងការតេស្តកូដ Live Run',
      content: `- **វិសាលភាពមេរៀនទាំង ១៨ ជំពូក៖** គ្របដណ្តប់គ្រប់ជំពូកទាំង ១៨ — សេចក្តីផ្តើម Sidekick, គោលការណ៍គ្រឹះ Flutter SDK & Release Channels, ការដំឡើង, UI របស់ Sidekick, ការយល់ដឹងអំពី FVM, ការគ្រប់គ្រង Versions & Projects, ពាក្យបញ្ជា FVM Commands, VS Code & Android Studio Integration, Version Compatibility, Team Development (.fvmrc), Troubleshooting, Best Practices, គម្រោងអនុវត្តជាក់ស្តែង (project_one/two/three), សំណួរទ្រឹស្តី ១៥, លំហាត់ ១០, ផែនការសិក្សា ៤ កម្រិត និងគោលការណ៍សន្និដ្ឋាន ១០ ចំណុច។
- **ការតេស្តកូដ Dart & Workspace ជាក់ស្តែង៖** គ្រប់ឧទាហរណ៍កូដក្នុងមេរៀនអាចចុច Live Run លើ **Dart 3 Sandbox VM**, សាកល្បង **Flutter Sidekick & FVM** ក្នុង Playground និងប្រើ Command \`fvm\`, \`flutter\`, \`sidekick\`, \`dart\` ផ្ទាល់ក្នុង Terminal នៃ **VS Code Workspace**។`,
    },
    [B.ch1To2Heading]: {
      title: 'ជំពូកទី១–២៖ សេចក្តីផ្តើមអំពី Flutter Sidekick និងគោលការណ៍គ្រឹះនៃ Flutter SDK',
    },
    [B.ch1To2Guide]: {
      title: '១.១–២.៤ តួនាទី Sidekick, ភាពខុសគ្នានៃបច្ចេកវិទ្យា, ស្ថាបត្យកម្ម និង Release Channels',
      content: `### ជំពូកទី១៖ តើ Flutter Sidekick ជាអ្វី?
Flutter Sidekick គឺជា Desktop Application (ដំណើរការលើ **Windows**, **macOS**, **Linux**) ដែលផ្តល់ Graphical User Interface (GUI) សម្រាប់ដំឡើង ស្វែងរក និងប្តូរ Flutter SDK Versions និងគ្រប់គ្រង Flutter Projects ដោយមិនចាំបាច់ប្រើ Command Line គ្រប់ពេល។

| បច្ចេកវិទ្យា | តួនាទី |
|---|---|
| **Dart** | Programming Language (ភាសាសរសេរកូដ) |
| **Flutter** | UI Framework (បង្កើត UI) |
| **Flutter SDK** | កញ្ចប់ឧបករណ៍ Build & Run (Framework, Engine, CLI, Dart SDK) |
| **FVM** | Flutter Version Manager (គ្រប់គ្រង Versions) |
| **Sidekick** | GUI សម្រាប់គ្រប់គ្រង Flutter Development Tools និង FVM |

**ស្ថាបត្យកម្ម Flutter Sidekick៖**
\`\`\`text
Developer -> Flutter Sidekick -> FVM -> Flutter SDK Versions -> Flutter Projects -> Android / iOS / Web / Desktop
\`\`\`

### ជំពូកទី២៖ គោលការណ៍គ្រឹះ Flutter SDK និង Release Channels
- **Flutter SDK** មាន៖ Flutter Framework, Flutter Engine, CLI Tools, Dart SDK, Build Tools និង Development Utilities។
- **Stable Channel៖** ណែនាំសម្រាប់កម្មវិធីប្រើប្រាស់ពិតប្រាកដ (មានស្ថិរភាព ឆ្លងកាត់ការតេស្តច្បាស់)។
- **Beta Channel៖** សាកល្បងមុខងារថ្មីមុនចូល Stable (មិនគួរប្រើសម្រាប់ Production)។
- **Main Channel៖** Version ថ្មីបំផុតពី Source Code (ហានិភ័យខ្ពស់នៃ Breaking Changes)។`,
    },
    [B.ch1To2Code]: {
      title: 'ឧទាហរណ៍ជំពូកទី១–២៖ គំរូស្ថាបត្យកម្ម Sidekick និង Flutter Channels ក្នុង Dart 3',
    },
    [B.ch3To4Heading]: {
      title: 'ជំពូកទី៣–៤៖ ការដំឡើង Flutter Sidekick និងការយល់ដឹងអំពី User Interface',
    },
    [B.ch3To4Guide]: {
      title: '៣.១–៤.៦ តម្រូវការមុនដំឡើង, ប្រព័ន្ធប្រតិបត្តិការ និងផ្នែកសំខាន់ៗនៃ UI',
      content: `### ជំពូកទី៣៖ ការដំឡើង Flutter Sidekick
- **តម្រូវការ៖** Windows 10+, macOS ឬ Linux · Internet · **Git** · VS Code ឬ Android Studio។
- **ប្រភពផ្លូវការ៖** \`https://github.com/leoafarias/sidekick\` (Releases)៖
  - **Windows:** ទាញយក Installer ឬ ZIP បើកដំណើរការ Setup ហើយបើកពី Start Menu។
  - **macOS:** ទាញយក \`.dmg\` ទាញ Sidekick ចូល **Applications** (ឬប្រើ Homebrew)។
  - **Linux:** ទាញយក AppImage ឬ Archive ផ្តល់សិទ្ធិ Executable (\`chmod +x\`) ហើយដំណើរការ។

### ជំពូកទី៤៖ ការយល់ដឹងអំពី User Interface របស់ Sidekick
1. **Dashboard:** ទិដ្ឋភាពទូទៅនៃ Flutter Versions, Global Version និង Projects។
2. **Flutter Version Management:** មើល ដំឡើង កំណត់ Global ឬលុប SDK ដែលមិនប្រើ។
3. **Release Explorer:** រុករក Flutter Releases (Stable/Beta) និង Release Notes។
4. **Project Manager:** បន្ថែម Projects, ប្តូរ Flutter Version តាម Project និងបើកក្នុង VS Code / Android Studio។
5. **Version Playground:** សាកល្បងកូដ Flutter ជាមួយ SDK Versions ខុសៗគ្នា។`,
    },
    [B.ch3To4Code]: {
      title: 'ឧទាហរណ៍ជំពូកទី៣–៤៖ ការគ្រប់គ្រង Sidekick Dashboard និង Release Explorer',
    },
    [B.ch5To6Heading]: {
      title: 'ជំពូកទី៥–៦៖ ការយល់ដឹងអំពី FVM និងការគ្រប់គ្រង Flutter Versions',
    },
    [B.ch5To6Guide]: {
      title: '៥.១–៦.៥ គោលការណ៍ FVM Cache, Global vs Project Version និងការលុបដោយសុវត្ថិភាព',
      content: `### ជំពូកទី៥៖ តើ FVM ជាអ្វី?
**FVM (Flutter Version Manager)** រក្សាទុក Flutter SDK ច្រើន Versions ក្នុង **FVM Cache** រួមគ្នា ហើយតភ្ជាប់ទៅ Project នីមួយៗ៖
\`\`\`text
FVM Cache (~/.fvm/versions/)
   ├── Flutter 3.19.6 ---> Project A (.fvm/flutter_sdk)
   ├── Flutter 3.24.5 ---> Project B (.fvm/flutter_sdk)
   └── Flutter 3.27.4 ---> Project C (.fvm/flutter_sdk)
\`\`\`
- **Project Version:** កំណត់សម្រាប់ Project មួយជាក់លាក់ (ការពារ Conflict ក្នុងក្រុម)។
- **Global Version:** Version លំនាំដើមសម្រាប់ប្រព័ន្ធទាំងមូល។

### ជំពូកទី៦៖ ស្វែងរក ដំឡើង ប្តូរ និងលុប Flutter Versions
1. ស្វែងរកក្នុង Release Explorer (ជ្រើស Stable សម្រាប់ការងារពិត)។
2. ទាញយក និងដំឡើងចូល FVM Cache។
3. ភ្ជាប់ទៅ Project និងផ្ទៀងផ្ទាត់ដោយ \`fvm flutter --version\` (ធៀបនឹង \`flutter --version\`)។
4. **មុនពេលលុប Version:** ពិនិត្យអោយប្រាកដថាគ្មាន Project កំពុងប្រើវា ហើយរក្សា Version ដែលកំពុងប្រើប្រាស់។`,
    },
    [B.ch5To6Code]: {
      title: 'ឧទាហរណ៍ជំពូកទី៥–៦៖ FVM Cache និងការពិនិត្យសុវត្ថិភាពមុនលុប SDK',
    },
    [B.ch7To8Heading]: {
      title: 'ជំពូកទី៧–៨៖ ការគ្រប់គ្រង Flutter Projects និងពាក្យបញ្ជា FVM Commands',
    },
    [B.ch7To8Guide]: {
      title: '៧.១–៨.៨ Multi-Project Workspace និងបញ្ជីពាក្យបញ្ជា FVM CLI ពេញលេញ',
      content: `### ជំពូកទី៧៖ ការគ្រប់គ្រង Flutter Projects
បង្កើត Project ថ្មីតាម \`flutter create my_app\` រួចបញ្ចូលទៅក្នុង Sidekick ដើម្បីកំណត់ Flutter Version និងបើកក្នុង VS Code (\`code .\`) ឬ Android Studio (\`studio .\`) យ៉ាងរហ័ស សូម្បីតែពេលគ្រប់គ្រង Project ច្រើនដែលប្រើ Version ខុសៗគ្នា។

### ជំពូកទី៨៖ ពាក្យបញ្ជា FVM សំខាន់ៗ
- \`fvm --version\` — ពិនិត្យ Version របស់ FVM
- \`fvm list\` — មើល Flutter Versions ដែលបានដំឡើងទាំងអស់
- \`fvm install <version>\` — ដំឡើង Flutter SDK Version ជាក់លាក់
- \`fvm use <version>\` — កំណត់ Version សម្រាប់ Project បច្ចុប្បន្ន
- \`fvm global <version>\` — កំណត់ Global Version លំនាំដើម
- \`fvm flutter --version\` — មើល Version ដែល Project កំពុងប្រើ
- \`fvm flutter doctor\` — ពិនិត្យសុខភាពបរិស្ថានអភិវឌ្ឍន៍
- \`fvm flutter pub get\` / \`fvm flutter run\` / \`fvm flutter build apk\` / \`fvm flutter build appbundle\``,
    },
    [B.ch7To8Code]: {
      title: 'ឧទាហរណ៍ជំពូកទី៧–៨៖ កម្មវិធីសាកល្បងពាក្យបញ្ជា FVM CLI ក្នុង Dart 3',
    },
    [B.ch9To10Heading]: {
      title: 'ជំពូកទី៩–១០៖ Flutter Sidekick ជាមួយ VS Code និង Android Studio',
    },
    [B.ch9To10Guide]: {
      title: '៩.១–១០.៥ ការកំណត់ dart.flutterSdkPath (.fvm/flutter_sdk) និង Android Studio SDK',
      content: `### ជំពូកទី៩៖ ប្រើ Sidekick ជាមួយ VS Code
1. ដំឡើង **Dart** និង **Flutter** Extensions។
2. កំណត់ \`.vscode/settings.json\` អោយស្គាល់ SDK របស់ FVM៖
\`\`\`json
{
  "dart.flutterSdkPath": ".fvm/flutter_sdk",
  "files.watcherExclude": {
    "**/.fvm": true
  }
}
\`\`\`
3. បើក Terminal (\`Ctrl + \`\`) ដើម្បីដំណើរការ \`fvm flutter pub get\` និង \`fvm flutter run\`។

### ជំពូកទី១០៖ ប្រើ Sidekick ជាមួយ Android Studio
1. ចូល **Settings / Preferences -> Languages & Frameworks -> Flutter**។
2. កំណត់ **Flutter SDK Path** ទៅ \`your_project/.fvm/flutter_sdk\`។
3. រក្សាទុក និងពិនិត្យតាម \`fvm flutter doctor\`។`,
    },
    [B.ch9To10Code]: {
      title: 'ឧទាហរណ៍ជំពូកទី៩–១០៖ បង្កើតឯកសារ .fvmrc និង .vscode/settings.json ដោយ JSON',
    },
    [B.ch11To12Heading]: {
      title: 'ជំពូកទី១១–១២៖ Version Compatibility និងការប្រើ Sidekick ក្នុង Team Development',
    },
    [B.ch11To12Guide]: {
      title: '១១.១–១២.៥ ភាពត្រូវគ្នានៃ Flutter/Dart/Gradle និងការប្រើ .fvmrc ជាមួយ Git',
      content: `### ជំពូកទី១១៖ Version Compatibility
Flutter Version នីមួយៗភ្ជាប់មកជាមួយ Dart SDK Version ត្រូវគ្នា។ ពិនិត្យក្នុង \`pubspec.yaml\`៖
\`\`\`yaml
environment:
  sdk: ^3.0.0
\`\`\`
ការប្រើ Sidekick ជួយការពារបញ្ហា Gradle, AGP (Android Gradle Plugin) និង JDK ពេលមាន Project ចាស់និងថ្មីនៅលើម៉ាស៊ីនតែមួយ។

### ជំពូកទី១២៖ Team Development
- **Commit ចូល Git:** \`.fvmrc\` (ឬ \`.fvm/fvm_config.json\`) និង \`.vscode/settings.json\`។
- **កុំ Commit (.gitignore):** \`.fvm/flutter_sdk\` ឬ Cache ទំហំធំ។
- **ជំហានសម្រាប់សមាជិកក្រុមថ្មី៖** \`git clone\` -> \`fvm install\` -> \`fvm flutter pub get\` -> \`fvm flutter run\`។`,
    },
    [B.ch11To12Code]: {
      title: 'ឧទាហរណ៍ជំពូកទី១១–១២៖ កម្មវិធីផ្ទៀងផ្ទាត់ .fvmrc និងភាពត្រូវគ្នាសម្រាប់ក្រុមការងារ',
    },
    [B.ch13To14Heading]: {
      title: 'ជំពូកទី១៣–១៤៖ ការដោះស្រាយបញ្ហា (Troubleshooting) និង Best Practices',
    },
    [B.ch13To14Guide]: {
      title: '១៣.១–១៤.៦ ដំណោះស្រាយកំហុសញឹកញាប់ និងគោលការណ៍អនុវត្តល្អបំផុត',
      content: `### ជំពូកទី១៣៖ Troubleshooting
1. **Flutter Command Not Found:** ពិនិត្យ System PATH ឬប្រើ \`fvm flutter ...\` ហើយ Restart Terminal/IDE។
2. **Wrong Flutter Version:** ពិនិត្យ \`fvm flutter --version\`, \`.fvmrc\` និង \`"dart.flutterSdkPath": ".fvm/flutter_sdk"\`។
3. **Package Version Conflict:** ពិនិត្យ \`pubspec.yaml\`, រត់ \`fvm flutter pub outdated\` ហើយ Update ឬផ្គូផ្គង Version។
4. **Android Build Failed:** ពិនិត្យ Gradle, AGP, JDK និងរត់ \`fvm flutter doctor -v\`។
5. **Sidekick Download Failed:** ពិនិត្យ Internet, Git/Proxy ឬសាកល្បង \`fvm install <version>\`។

### ជំពូកទី១៤៖ Best Practices
- ប្រើ **Stable Channel** សម្រាប់ Production។
- កំណត់ Version តាម Project ជាមួយ FVM ជានិច្ច។
- សាកល្បង Upgrade លើ Branch សាកល្បងមុនអនុវត្តលើ Project សំខាន់។
- ប្រើ \`.fvmrc\` ក្នុង Git ហើយរត់ \`fvm flutter doctor -v\` ជាប្រចាំ។`,
    },
    [B.ch13To14Code]: {
      title: 'ឧទាហរណ៍ជំពូកទី១៣–១៤៖ ប្រព័ន្ធវិភាគបញ្ហា Sidekick & FVM Doctor',
    },
    [B.ch15Heading]: {
      title: 'ជំពូកទី១៥៖ គម្រោងអនុវត្តជាក់ស្តែង — Multi-Project Sidekick Workspace',
    },
    [B.ch15Guide]: {
      title: '១៥.១–១៥.៦ បង្កើត project_one, project_two និង project_three ដោយកំណត់ Version ផ្សេងគ្នា',
      content: `អនុវត្តតាមជំហានគម្រោងជាក់ស្តែងទាំង ៦៖
1. បង្កើត Folder Workspace និងគម្រោងទាំង ៣ (\`project_one\`, \`project_two\`, \`project_three\`) តាម \`flutter create\`។
2. ដំឡើង Flutter SDK Versions យ៉ាងតិច ២–៣ Versions តាម Sidekick / FVM។
3. កំណត់ Version ខុសគ្នាអោយគម្រោងនីមួយៗ (ឧ. \`3.19.6\`, \`3.24.5\`, \`3.27.4\`)។
4. ភ្ជាប់ \`.vscode/settings.json\` (\`.fvm/flutter_sdk\`) ហើយបើកក្នុង VS Code។
5. ដំណើរការ \`fvm flutter pub get\`, \`fvm flutter run\` និង \`fvm flutter build apk\`។`,
    },
    [B.ch15ProjectCode]: {
      title: 'កូដគម្រោងជំពូកទី១៥៖ ប្រព័ន្ធគ្រប់គ្រងគម្រោងទាំង ៣ ក្នុង Sidekick Workspace',
    },
    [B.ch16To18Practice]: {
      title: 'ជំពូកទី១៦–១៨៖ សំណួរទ្រឹស្តី ១៥, លំហាត់អនុវត្ត ១០, ផែនការសិក្សា ៤ កម្រិត និងសេចក្តីសន្និដ្ឋាន',
      content: `### ជំពូកទី១៦ ផ្នែកទី១ — សំណួរទ្រឹស្តីទាំង ១៥
១. តើ Flutter Sidekick ជាអ្វី? · ២. ហេតុអ្វីត្រូវប្រើ Flutter Sidekick? · ៣. Dart, Flutter, FVM និង Sidekick ខុសគ្នាដូចម្តេច? · ៤. តើ Flutter SDK ជាអ្វី? · ៥. Stable, Beta និង Main Channel ខុសគ្នាដូចម្តេច? · ៦. តើ FVM ធ្វើការងារអ្វី? · ៧. Global Version និង Project Version ខុសគ្នាដូចម្តេច? · ៨. \`fvm use\` ប្រើសម្រាប់អ្វី? · ៩. \`fvm list\` បង្ហាញអ្វីខ្លះ? · ១០. \`fvm flutter doctor\` ជួយអ្វីខ្លះ? · ១១. តើភ្ជាប់ VS Code ជាមួយ FVM ដូចម្តេច? · ១២. តើភ្ជាប់ Android Studio ជាមួយ FVM ដូចម្តេច? · ១៣. ហេតុអ្វី Sidekick សំខាន់ក្នុង Team Development? · ១៤. ដោះស្រាយបញ្ហា Wrong Flutter Version ដូចម្តេច? · ១៥. Best Practices នៃ Sidekick/FVM មានអ្វីខ្លះ?

### ជំពូកទី១៦ ផ្នែកទី២ — លំហាត់អនុវត្តទាំង ១០
១. ដំឡើង Sidekick · ២. ពិនិត្យ Flutter Versions · ៣. ដំឡើង ២ Versions · ៤. បង្កើត Flutter Project ថ្មី · ៥. កំណត់ Version តាម FVM · ៦. ពិនិត្យ \`fvm flutter --version\` · ៧. កំណត់ VS Code \`.fvm/flutter_sdk\` · ៨. រត់ \`fvm flutter pub get\` · ៩. រត់ \`fvm flutter run\` · ១០. ប្តូរ Version ហើយពិនិត្យម្តងទៀត។

### ជំពូកទី១៧ — ផែនការសិក្សា ៤ កម្រិត
- **កម្រិតទី១ (Beginner):** យល់ពី Flutter SDK, Channels, ដំឡើង Sidekick, ស្គាល់ UI។
- **កម្រិតទី២ (Intermediate):** FVM, ដំឡើងច្រើន Versions, គ្រប់គ្រង Projects, ប្រើ FVM CLI។
- **កម្រិតទី៣ (Advanced):** ភ្ជាប់ VS Code & Android Studio, Compatibility, Team Workflow (.fvmrc)។
- **កម្រិតទី៤ (Professional):** Troubleshooting Gradle/Pub, Best Practices, គ្រប់គ្រង Multi-Version Projects។

### ជំពូកទី១៨ — សេចក្តីសន្និដ្ឋាន (គោលការណ៍ ១០ ចំណុច)
Sidekick ជួយគ្រប់គ្រង SDK ងាយស្រួល · FVM ជួយគ្រប់គ្រងច្រើន Versions · ប្រើ Stable សម្រាប់ Production · កំណត់ Version តាម Project · ភ្ជាប់ \`.fvm/flutter_sdk\` ក្នុង IDE · ប្រើ \`.fvmrc\` សម្រាប់ Team · លុប Version ចាស់ដោយប្រយ័ត្ន · រត់ \`fvm flutter doctor -v\` · អនុវត្ត Best Practices · សាកល្បងអនុវត្តជាក់ស្តែង។`,
    },
    [B.exercise]: {
      title: 'លំហាត់ Live Dart៖ ផ្ទៀងផ្ទាត់ Sidekick Workspace និងការកំណត់ Version តាម Project',
      content:
        'ដំណើរការ ឬកែសម្រួល Class SidekickWorkspace ខាងក្រោមដើម្បីភ្ជាប់ project_one (3.19.6), project_two (3.24.5) និង project_three (3.27.4) រួចបោះពុម្ពលទ្ធផលត្រឹមត្រូវ។',
    },
    [B.quiz]: {
      title: 'សំណួរវាស់ស្ទង់ចំណេះដឹង Flutter Sidekick & FVM ទាំង ៦ សំណួរ',
      questions: [
        {
          question: 'តើទំនាក់ទំនងរវាង Flutter Sidekick និង FVM គឺជាអ្វី?',
          options: [
            'Sidekick គឺជា Desktop GUI លើ FVM សម្រាប់ទាញយក និងប្តូរ Flutter SDK Versions តាម Project នីមួយៗ',
            'Sidekick ជា Compiler ជំនួស Dart ដែលលុប Flutter Engine ចោល',
            'FVM ជា Cloud Database សម្រាប់រក្សាទុក APK តែប៉ុណ្ណោះ',
            'Sidekick ដំណើរការតែលើ Browser ដោយគ្មាន SDK លើម៉ាស៊ីន',
          ],
          explanation: 'Sidekick ផ្តល់ GUI ងាយស្រួលដើម្បីគ្រប់គ្រង FVM និង Flutter SDK Versions តាម Project។',
        },
        {
          question: 'តើ Release Channel ណាដែលត្រូវបានណែនាំសម្រាប់កម្មវិធី Production?',
          options: ['Stable', 'Beta', 'Main', 'Experimental nightly'],
          explanation: 'Stable Channel មានស្ថិរភាពខ្ពស់ និងបានឆ្លងកាត់ការធ្វើតេស្តត្រឹមត្រូវសម្រាប់កម្មវិធីពិត។',
        },
        {
          question: 'តើពាក្យបញ្ជាណាប្រើដើម្បីកំណត់ Flutter SDK Version សម្រាប់ Project បច្ចុប្បន្ន?',
          options: [
            'fvm use <version>',
            'fvm delete <version>',
            'dart format .',
            'git push --force',
          ],
          explanation: 'fvm use <version> កំណត់ឯកសារ .fvmrc និងតភ្ជាប់ .fvm/flutter_sdk ទៅ SDK ដែលបានជ្រើស។',
        },
        {
          question: 'តើការកំណត់ណាក្នុង VS Code ធ្វើអោយ Editor ស្គាល់ SDK របស់ FVM ក្នុង Project?',
          options: [
            '"dart.flutterSdkPath": ".fvm/flutter_sdk"',
            '"editor.tabSize": 2',
            '"git.autofetch": true',
            '"files.autoSave": "off"',
          ],
          explanation: 'ការដាក់ "dart.flutterSdkPath": ".fvm/flutter_sdk" ប្រាប់ VS Code អោយប្រើ Flutter SDK របស់ Project។',
        },
        {
          question: 'តើឯកសារ FVM ណាដែលគួរ Commit ចូល Git សម្រាប់ក្រុមការងារ?',
          options: [
            '.fvmrc (ឬ .fvm/fvm_config.json)',
            'ថត .fvm/versions/ ទាំងមូលដែលមានទំហំធំ',
            'build/app/outputs/apk/release/app-release.apk',
            'ឯកសារ Cache បណ្តោះអាសន្នទាំងអស់',
          ],
          explanation: 'ការ Commit .fvmrc អនុញ្ញាតអោយសមាជិកក្រុមរត់ "fvm install" ដើម្បីទាញយក Version ដូចគ្នា។',
        },
        {
          question: 'ពេលជួបបញ្ហា Android Build Failed (Gradle/AGP/JDK) ក្រោម FVM តើគួររត់ពាក្យបញ្ជាណាជាមុន?',
          options: [
            'fvm flutter doctor -v',
            'rm -rf lib/',
            'fvm global remove',
            'flutter channel main',
          ],
          explanation: 'fvm flutter doctor -v បង្ហាញព័ត៌មានលម្អិតអំពី Flutter SDK, Android Toolchain, Java និង IDE។',
        },
      ],
    },
  },
};
