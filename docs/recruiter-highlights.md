# What I built inside each app

Generated from src/data/builds.ts by `node scripts/highlights.mjs`. Edit the data, not this file.
Numbers run across all apps. Tech chips are in parentheses, evidence in brackets.

## Voicenotes · Lead mobile engineer · 2024–now

Stack: React Native, Expo, TypeScript, Kotlin

1. Background recorder that keeps going when the app is closed and survives being killed (Kotlin, Foreground Service, AudioRecord, Expo Modules) [packages/native-recorder, VNRecordingForegroundService]
2. Live transcription while recording, with speaker labels and automatic reconnect (WebSocket, OkHttp, Kotlin) [VNLiveTranscribeClient, LiveDiarizedTranscript]
3. Recordings up to 2 hours: auto-split segments, per-plan limits, recovery, pause on phone calls (Kotlin, Expo Modules, Redux Toolkit) [native-recorder segment policy, BottomBarContext]
4. Silence alerts, audio-device switching and stalled-capture detection (Kotlin, Notifee, AudioRecord) [VNRecordingForegroundService]
5. AAC encoding and a native audio-duration reader for long files (MediaCodec, MediaMuxer, Expo Modules) [packages/audio-duration, AAC encoding commit]
6. Background uploads with progress notifications, retry and an offline queue (WorkManager, Kotlin, Firebase) [packages/background-upload, uploadAudioFb]
7. Offline-first notes: local database, offline playback, re-upload of missed recordings (expo-sqlite, Redux Persist, NetInfo) [expo-sqlite, CachedRecordingsScreen]
8. Voicenotes Keyboard: a full Android keyboard with voice dictation in 100+ languages, translation and haptics (Kotlin, Android IME, HeliBoard, WebSocket) [android/heliboard-engine, packages/ime-bridge, plugins/withVoicenotesIme]
9. Android home-screen widget for quick record and search (Kotlin, App Widgets, Expo Config Plugins) [plugins/withHomeWidget]
10. Share audio, files and text into Voicenotes from any app (Kotlin, Android Intents, Expo Modules) [packages/share-receiver, SharedFilesContext]
11. Wear OS app: phone-to-watch sign-in, Tiles with play, pause, stop and record, and record complications (Wear OS, Jetpack Compose, Wear Tiles, Complications, Data Layer API) [packages/wear-token-bridge, vn-wearapp]
12. Ask AI: chat with your notes, streamed answers, history, voice questions, links to sources (React Native, Streaming API, expo-audio) [src/app/ask, AIModal]
13. AI summaries and custom prompts, with live processing status (Firebase Realtime Database, React Query) [custom-prompt, useFirebaseRecordingListener]
14. Search with history and custom ranking (React Query, Reanimated) [search, ranking utility]
15. Tags, sub-notes and related notes, with drag to reorder (Draggable FlatList, Gesture Handler) [add-tags, reorder-tags]
16. Google and Outlook calendar sync with meeting notifications (Google Calendar, Outlook, OAuth, Notifee) [ConnectCalendarSheet, calendar]
17. Import audio, PDF and Markdown; export branded PDFs (expo-print, marked, Document Picker) [expo-print, marked, import notes]
18. Moved audio off the deprecated expo-av to expo-audio and cut memory use on long notes (expo-audio) [migration commits]
19. Subscriptions: weekly and annual plans, free trials, Play upgrades with proration, restore (RevenueCat, StoreKit, Google Play Billing) [react-native-purchases, PricingComponent]
20. Sign-in with Google and WhatsApp OTP, secure token storage, session timeout (Google Sign-In, expo-secure-store, JWT) [auth, expo-secure-store]
21. Onboarding with a demo recording (Expo Router, Lottie) [onboarding]
22. Growth and product analytics (PostHog, AppsFlyer, Firebase Analytics, Facebook SDK, TikTok SDK, Apple Search Ads) [package.json]
23. Crash reporting, global error handling, ANR and crash fixes (Sentry, Kotlin) [Sentry Gradle plugin, appLogger]
24. Releases with cloud builds and over-the-air updates; native setup automated at prebuild (EAS Build, EAS Update, Expo Config Plugins) [eas.json, plugins/]
25. Expo SDK upgrades and the move to React Native’s New Architecture (Expo SDK, New Architecture, Kotlin) [package.json, app.json, plugins/]
26. Dark mode, switchable app icons, themed Android navigation bar (Expo Modules, Kotlin) [packages/theme-preference, expo-dynamic-app-icon]
27. Unit tests for audio and recording logic (Jest) [jest.utils.config.js, src/app/__tests__]

## Buy Me a Coffee · Lead mobile engineer · 2022–now

Stack: React Native, Expo, TypeScript

28. Creator posts: galleries, audio posts, polls with live results, scheduled and members-only posts (React Native, React Query, FlashList) [posts, gallery, polls]
29. Audio posts with an editor and a background player, mini player and queue (react-native-track-player, React Context) [AudioEditorScreen, PlayerContext]
30. Video replies in comments (60 s, 200 MB) with upload progress, cancel and HEIC/WebM conversion (ffmpeg-kit, expo-video, Axios) [HomeCoffeeComments, FullScreenVideoPlayer]
31. Realtime messaging with unread counts, read receipts and search (FlashList, React Query) [message screens]
32. Creator dashboard: earnings, recent supporters, filters (React Query, UIMenu) [HomeScreen]
33. Follow and followers, explore and search creators (React Query, Reanimated) [follow feature, ExploreCreatorsScreen]
34. Monthly support and subscription products (Recurring payments, React Query) [recurring_donation, subscription id]
35. Email OTP with reCAPTCHA, Google Sign-In, 2FA and OTP autofill (reCAPTCHA, Google Sign-In, Firebase App Check) [LoginScreen, SignUpOtpScreen]
36. Device fingerprinting for fraud and account security (Fingerprint Pro) [sealed fingerprint integration]
37. Push notifications with custom sounds and deep links (Expo Notifications, Deep links) [notification commits]
38. English and Spanish localisation (i18n-js, expo-localization) [localisation strings]
39. Moved to the New Architecture and Expo SDK 54: native iOS menus, edge-to-edge Android (New Architecture, Expo SDK, react-native-menu) [Podfile, app.json, @react-native-menu/menu]
40. Faster lists and lighter assets (FlashList, FastImage, Firebase Performance) [FlatList to FlashList commits]
41. Likes, comment editing, emoji picker, post and creator reporting (React Native, React Query) [CommentScreen, PostReportScreen]
42. Share cards with link previews for creator pages (Open Graph, react-native-share) [CoffeeShareScreen]
43. App Store privacy manifest, permissions and store releases (EAS Build, EAS Submit, Privacy Manifest) [PrivacyInfo.xcprivacy, eas.json]

## Buy Me a Coffee web · Web engineer · 2022–2023

Stack: PHP, CodeIgniter, Tailwind CSS, jQuery

44. Lifetime membership: levels, payment modal, dashboard card, sold-out handling (PHP, CodeIgniter, Tailwind CSS) [membership/levels.php, lifetime commits]
45. Pause membership: pause periods for creators and paused-level views for supporters (PHP, jQuery) [membership/settings.php, pause commits]
46. Extras shop: create digital products with image sliders, listings, sold-out states (PHP, Tailwind CSS, Summernote) [creator-dashboard/extras]
47. Orders and claims: search, filters, CSV download, refunds including multiple refunds (PHP, jQuery) [claims-in-listing.php, refund commits]
48. Webhooks v2 for developers: secrets, send-test events, event log and resend (Webhooks, REST, PHP) [dashboard_webhook_settings_v2.php, Webhooks.php]
49. Creator page: post and album gallery redesign, likes, comment replies, top supporters (Tailwind CSS, jQuery) [creator-page/index.php, gallery]
50. Wishlist: featured items and reordering (PHP, jQuery) [wishlist-featured.php]
51. Create button and post editor for posts, audio and galleries, with drafts (Summernote, jQuery) [create commits, gallery/new/create.php]
52. Payouts, saved cards and blocked-supporter management (Payoneer, PHP, jQuery) [settings/payout.php, save card commits]
53. Accessible support payment modal and cross-browser fixes (Accessibility, Tailwind CSS) [payment modal commits]

## Biolink · Mobile engineer · 2022–now

Stack: React Native, Expo, TypeScript, MobX

54. Onboarding with username check; sign-in with Google, Apple and Facebook (Google Sign-In, Sign in with Apple, Facebook SDK, App Tracking Transparency, reCAPTCHA) [signup flow, onboardv2]
55. Add, edit and drag-to-reorder links and social links (TikTok, Pinterest, Reddit) (Draggable FlatList, React Hook Form, Yup) [links, social modules]
56. Page blocks: embeds, articles with a rich-text editor, contact, stories (TipTap, WebView) [embed, article modules]
57. Themes: custom themes, animated gradients, video backgrounds, colour picker (Reanimated, Linear Gradient, Coverr API) [themes, coverr integration]
58. Profile QR codes: generate, download, save, share (react-native-qrcode-svg, Media Library) [QR commits]
59. Stats charts and a visitor-region map (Chart Kit, WebView) [stats screen]
60. Subscribers list and email to subscribers (React Query) [subscribers feature]
61. Pro plan upgrade and pricing (WebBrowser, React Query) [price plan commits]
62. Push notifications that open the right screen (Expo Notifications, Deep links) [notification API]
63. Version check, soft updates, OTA updates, in-app review, remote config (EAS Update, Firebase Remote Config, Store Review) [version check, expo-updates]
64. Error boundary and offline handling (NetInfo) [error boundary commit]
65. Expo SDK upgrades and the move to React Native’s New Architecture, with pinned cloud build images (Expo SDK, New Architecture, EAS Build) [eas.json, SDK 57 commits]

## PairPlay · Solo · iOS, Android, backend · 2026 · In progress

Stack: Swift, SwiftUI, Kotlin, Node.js

66. Native iOS app (about 42,000 lines), Android app and backend, all built by me (SwiftUI, Kotlin, Jetpack Compose, Node.js) [pairplay-swift, pairplay-android, pairplay-backend]
67. Synced play, pause and seek for everyone in a room (WebSocket, Swift, Node.js) [WebSocketManager, sync events]
68. Watch YouTube, HLS and DASH links, or local files streamed peer-to-peer (WebRTC, AVFoundation, HLS) [RoomMediaWebRTCSession]
69. Decoder for video formats the system player cannot open (MobileVLCKit, Objective-C) [PPVLCMediaDecoder]
70. In-room video calls and a Hold to Talk design (Agora, AVFoundation) [NativeAgoraVideoCallView]
71. Live emoji reactions with animations (SwiftUI, Lottie) [ReactionBurstView]
72. Public and private rooms, invite links, room codes, device pairing (Deep links, SwiftUI) [RoomInviteLink, PairingFlow]
73. Share Extension to send a video into a room (Share Extension, App Groups) [PairPlayShareExtension]
74. Jellyfin and Jellyseerr libraries inside the app (REST, Keychain) [JellyfinAPIClient, SeerrStore]
75. Sign in with Apple, Google and email, with hashed passwords (Sign in with Apple, Google Sign-In, scrypt) [pairplay-backend/API.md]
76. Paywalls and subscriptions (RevenueCat, StoreKit, Superwall) [MonetizationManager, SuperwallManager]
77. Android: encrypted sessions and local history (Kotlin, Room, Jetpack Compose) [pairplay-android/README.md]
78. Unit, UI and integration tests, plus an accessibility audit (XCTest, XCUITest, Accessibility) [PairPlayTests, PairPlayUITests]

## WinDock · Solo · macOS · 2026 · In progress

Stack: Swift, SwiftUI, Wine, Metal

79. Mac app that installs and runs Windows programs on Apple Silicon (Swift, SwiftUI, Wine, Rosetta) [Sources/WinDockApp, WinDockCore]
80. Installs EXE, MSI, BAT and portable apps, each in its own virtual drive (Swift, Wine) [Library.swift, WineSession.swift]
81. Verified downloads of runtimes and graphics layers (SHA-256, Swift) [Runtime.swift, LegacyDirectX.swift]
82. Direct3D 10/11 games on Metal, proven with C test programs (DXVK, MoltenVK, Metal, C) [feasibility/d3d11_probe.c]
83. Fixed .NET apps failing to start under Wine (Wine Mono, C) [PROGRESS.md, mono_probe.c]
84. Activity, cancel, session logs, save backup and restore (Swift, SwiftUI) [Saves.swift, WineSession.swift]
85. Tests that run real Windows programs and drive the real file picker (XCTest, XCUITest, LLVM MinGW) [Tests/WinDockCoreTests, WinDockUITests]

## Wellness suite · Mobile engineer · Riafy · Riafy

Stack: React Native, Android TV

86. One codebase behind several branded wellness apps (React Native)
87. Fasting timer with plans, history and reminders (React Native, Local notifications)
88. Workout and course players with video lessons and progress (react-native-video)
89. Subscriptions and paywalls on Android and iOS (In-app purchases)
90. Android TV versions with remote-control navigation (Android TV, D-pad focus)

## VCare Car Wash · Mobile engineer · Riafy · Riafy

Stack: React Native

91. Booking flow: car, package, add-ons, time slot, confirm (React Native, React Navigation)
92. Booking status updates through push notifications (Firebase Cloud Messaging)
93. Online payment at checkout (Payment gateway)

## Nesto Dubai · Mobile engineer · Riafy · Riafy

Stack: React Native

94. Product catalogue with categories, search and offers (React Native, FlatList)
95. Cart, checkout, payment and delivery slots (React Native, Payment gateway)
96. Order tracking with push notifications (Firebase Cloud Messaging)
97. Staff apps for store pickers (barcode scanning) and workers (shifts) (Barcode scanning, React Native)

## NaviGO · Engineer · AR + web

Stack: AR, React

98. AR arrows that guide you to a chosen shop (ARCore, ARKit)
99. Web dashboard to map floors and see visitor stats (React, Maps)

## App listing console · Engineer · Riafy · Riafy

Stack: React

100. Internal console to manage the company’s app listings and content (React, Admin console)

## Beyond code

101. Platform upgrades: Expo SDK upgrades and the move from the old React Native architecture to the New Architecture, across Voicenotes, Buy Me a Coffee and Biolink. (Expo SDK, New Architecture)
102. Store ownership: Full App Store and Google Play ownership: releases, review, store listings and ongoing maintenance. (App Store Connect, Google Play Console)
103. Analytics follow-up: Reading release analytics and crash data after every launch, and following up on what they show. (Firebase Analytics, PostHog, Sentry)
104. Team leadership: Leading the team on Voicenotes maintenance and feature work. (Leadership)
105. Mentoring: Mentoring interns through their first production features. (Mentoring)
106. AI-assisted workflow: Codex, Claude and Cursor in daily use, with review on everything they write. (Codex, Claude, Cursor)
