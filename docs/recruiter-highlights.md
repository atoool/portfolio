# What I built inside each app (draft for review)

A draft list for a recruiter-facing section. Numbers run across all apps, so you can say which to drop.
Evidence is in brackets. For Voicenotes, Buy Me a Coffee and Biolink, items come only from commits under
your own names (athul, athulmohan1, atoool, Athul Mohan), not teammates'. PairPlay and WinDock have no git
history, so they are read from their code and docs. The last group is guesswork and marked so.

Nothing here is on the site yet.

## Voicenotes (React Native, Expo, Kotlin) · 2024–2026

1. Native Android recorder: an Expo module running a foreground service (AudioRecord, 48 kHz WAV) that keeps recording in the background and keeps the audio if the app is killed [packages/native-recorder, VNRecordingForegroundService]
2. Live transcription while recording, streamed over WebSocket, with speaker-labelled (diarized) text and automatic reconnect [VNLiveTranscribeClient, LiveDiarizedTranscript]
3. Recordings of up to 2 hours: auto-split segments, limits per plan, recovery of interrupted sessions and pause during phone calls [native-recorder segment policy, BottomBarContext]
4. Silence detection with notifications, audio-device switching and capture-stall detection on Android [VNRecordingForegroundService]
5. AAC encoding plus a native audio-duration module for faster handling of long files [packages/audio-duration]
6. Background uploads through a native module, with progress and completion notifications, retry and an offline queue [packages/background-upload, uploadAudioFb]
7. Offline-first storage: recordings in SQLite, a slimmed persisted Redux store, offline playback, and a cache screen to re-upload missed recordings [expo-sqlite, CachedRecordingsScreen]
8. Voicenotes Keyboard: a full Android keyboard (IME) with voice dictation, 100+ languages, remembered words, translation, Gboard-style haptics and a live waveform [android/heliboard-engine, packages/ime-bridge, plugins/withVoicenotesIme]
9. Android home-screen widget for quick record and search [plugins/withHomeWidget]
10. Share into Voicenotes from other apps (audio, files, text), including large-file native copy [packages/share-receiver, SharedFilesContext]
11. Wear OS sign-in handoff from phone to watch [packages/wear-token-bridge]
12. Apple Watch "Start recording" complications and Siri commands that add text notes [commits: watch complications, "siri commands working now"]
13. Ask AI: chat with your notes, with streamed answers, chat history, voice questions and links back to source notes [src/app/ask, AIModal]
14. AI creations: summaries, custom prompts and regenerating titles and transcripts, driven by a realtime Firebase status listener [custom-prompt, useFirebaseRecordingListener]
15. Search with history and custom local ranking, in a full-screen search view [search, ranking utility]
16. Tags, sub-notes and related notes, with drag-to-reorder [add-tags, reorder-tags, edit-tag]
17. Google and Outlook calendar integration: meetings, attendees and upcoming-meeting notifications [ConnectCalendarSheet, calendar]
18. Import audio, PDF and Markdown notes; export summaries and transcripts as branded PDFs [expo-print, marked, import notes]
19. Subscriptions with RevenueCat: weekly and annual plans, free trials, Google Play plan upgrades with proration, restore, and free-tier limits [react-native-purchases, PricingComponent]
20. Sign-in with Google and WhatsApp OTP (with country codes), secure token storage and session timeout [expo-secure-store, auth]
21. Onboarding with a demo recording and a new sign-up flow [onboarding]
22. Growth and analytics: PostHog, AppsFlyer, Facebook and TikTok SDKs, Apple Search Ads and Firebase Analytics [package.json]
23. Crash reporting with Sentry (including Android symbol upload), a global JS error handler, and fixes for ANRs and Android 12/13 splash crashes [Sentry Gradle plugin, appLogger]
24. Releases with EAS Build, Submit and OTA updates, plus config plugins that automate native setup at prebuild; shipped versions 1.6 to 1.10 [eas.json, plugins/]
25. Dark mode, switchable app icons and themed Android navigation bar [packages/theme-preference, expo-dynamic-app-icon]
26. Migrated playback from expo-av to expo-audio and cut memory use on long notes [commits]
27. Jest tests for audio and recording utilities [jest.utils.config.js, src/app/__tests__]

## Buy Me a Coffee (React Native, Expo) · lead mobile engineer, 2022–2026

28. Creator posts: text, image gallery and audio posts, polls with live results, scheduled posts and members-only posts that lead to payment [posts, gallery, polls]
29. Audio posts with an editor and a background player: mini player, queue and ordered playback commands [AudioEditorScreen, PlayerContext]
30. Comments and replies with video replies (up to 60 s, 200 MB), upload progress and cancel, HEIC-to-JPG and WebM-to-MP4 conversion [HomeCoffeeComments, FullScreenVideoPlayer]
31. Realtime messaging between creators and supporters: unread counts, read receipts, search, file opening [message screens]
32. Creator dashboard: earnings, recent supporters and filters by transaction type and period [HomeScreen]
33. Follow and followers, explore creators and creator search [follow feature, ExploreCreatorsScreen]
34. Monthly support (recurring donation) option and subscription products [commits: "recurring_donation", subscription id]
35. Sign-in with email OTP and reCAPTCHA, Google Sign-In, 2FA, OTP autofill and Firebase App Check [LoginScreen, SignUpOtpScreen]
36. Device fingerprinting for fraud and account security [Fingerprint "sealed" integration]
37. Push notifications with custom sounds and deep links into the right screen [notification commits]
38. Localisation in English and Spanish [localisation strings]
39. Moved the app to React Native's New Architecture and Expo SDK 54: native iOS menus, replaced sheets and menus that broke, edge-to-edge Android [@react-native-menu/menu, Podfile, app.json]
40. Performance: FlatList to FlashList (including v2), smaller fonts, image caching [flashlist commits]
41. Likes, comment editing and deleting, emoji picker, and reporting of posts and creators [CommentScreen, PostReportScreen, CreatorReportScreen]
42. Share cards with Open Graph previews for creator pages [CoffeeShareScreen]
43. App Store privacy manifest and permission texts, with EAS Build and Submit releases [PrivacyInfo.xcprivacy, eas.json]

## Biolink (React Native, Expo) · 2022–2026

44. Sign-up and onboarding with username check and celebration animation; sign-in with Google, Apple and Facebook (with App Tracking Transparency) and reCAPTCHA [signup flow, onboardv2]
45. Link management: add, edit and drag-to-reorder links and social links, including TikTok, Pinterest and Reddit [links, social modules]
46. Page modules: embeds, articles with a rich-text editor, contact and story blocks [embed, article modules, TipTap]
47. Themes: preset and custom themes, animated gradients, custom backgrounds, stock video backgrounds via Coverr, seasonal themes and a colour picker [themes, coverr integration]
48. QR codes for the profile: generate, download, save to Photos and share [react-native-qrcode-svg, QR commits]
49. Stats: analytics charts with lazy loading and a visitor-region map, with memory leaks fixed [stats screen]
50. Subscribers: list subscribers and send them email [subscribers feature]
51. Pro plan upgrade and pricing [price plan, upgrade commits]
52. Push notifications that open the right screen [notification API and redirect]
53. Version check with soft updates, OTA updates, in-app review and Remote Config [version check, expo-updates, store review]
54. Error boundary and offline handling [error boundary, network snackbar]
55. Expo SDK upgrades with pinned EAS build images [eas.json, SDK 57]

## PairPlay (Swift, Kotlin, Node.js) · watch-together app, 2026, in progress

56. Native iOS app in SwiftUI (about 42,000 lines), plus a Kotlin and Jetpack Compose Android version and a Node.js backend [pairplay-swift, pairplay-android, pairplay-backend]
57. Synced playback for everyone in a room: play, pause and seek over WebSockets [WebSocketManager, sync events]
58. Watch YouTube, direct, HLS and DASH links, plus local files streamed peer-to-peer over WebRTC [RoomMediaWebRTCSession]
59. VLC-based decoder for video formats the system player can't open [PPVLCMediaDecoder, MobileVLCKit]
60. In-room video calls with Agora, and a Hold to Talk design with a server-side speaking lease [NativeAgoraVideoCallView, PUSH_TO_TALK_UX_V1]
61. Live emoji reactions with burst and Lottie animations [ReactionBurstView, PremiumReactionLottie]
62. Public and private rooms, invite links, room codes and device pairing [RoomInviteLink, PairingFlow, LobbyLane]
63. iOS Share Extension to send a video into PairPlay [PairPlayShareExtension]
64. Jellyfin and Jellyseerr integration for personal media libraries, with Keychain storage [JellyfinAPIClient, SeerrStore]
65. Backend auth: Sign in with Apple (with nonce check), Google, and email with scrypt-hashed passwords and reset codes [pairplay-backend/API.md]
66. Monetisation with RevenueCat, StoreKit and Superwall paywalls [MonetizationManager, SuperwallManager]
67. Android: encrypted session storage and Room-backed history [pairplay-android/README.md]
68. Unit, UI and integration tests, an accessibility audit, and architecture, UX and pricing docs [PairPlayTests, PairPlayUITests, docs/product]

## WinDock (Swift, macOS) · Windows apps on Apple Silicon, 2026, local build

69. Native macOS app (SwiftUI, Swift 6) that installs and runs Windows x86 and x64 programs on Apple Silicon through Wine and Rosetta [Sources/WinDockApp, WinDockCore]
70. Installs EXE, MSI, BAT and multi-file installers and portable apps, each in its own virtual C: drive [Library.swift, WineSession.swift]
71. Downloads Wine, DXVK and the DirectX helper with SHA-256 checks [Runtime.swift, LegacyDirectX.swift]
72. Direct3D 10/11 support through DXVK on MoltenVK and Metal, proven with C probe programs that check rendered pixels [feasibility/d3d11_probe.c]
73. Fixed .NET apps failing to start by making Wine Mono available inside locked-down drives [PROGRESS.md, mono_probe.c]
74. Running-job activity, cancellation, session logs and save backup and restore per title [Saves.swift, WineSession.swift]
75. Tests: Swift core tests including live Wine runs, and XCUITest runs through the real macOS file picker [Tests/WinDockCoreTests, WinDockUITests]
76. Product, design and feasibility docs that compare CrossOver, Whisky and Porting Kit [PRODUCT.md, DESIGN.md, PROGRESS.md]

## Other apps: my guesses (please confirm or strike)

These are guesses from each app's name, the site descriptions and the old screenshots. I found no code for them.

Wellness suite (Riafy: fasting, fitness, mindfulness, sleep)
77. One shared React Native codebase powering several branded wellness apps
78. Fasting timer with plans, progress history and reminders
79. Workout and course players with video lessons and progress tracking
80. Subscriptions and paywalls on Android and iOS
81. Android TV versions with remote-control (D-pad) navigation

VCare Car Wash
82. Booking flow: choose car, package and add-ons, pick a slot, confirm
83. Booking history and status updates through push notifications
84. Online payment at checkout

Nesto Dubai (grocery e-commerce)
85. Product catalogue with categories, search and offers
86. Cart, checkout and payment, with delivery slots
87. Order tracking with push notifications
88. Staff apps for store pickers (pick lists, barcode scanning) and workers (shifts and tasks)

NaviGO (AR indoor navigation)
89. AR wayfinding on the camera view, with arrows to a chosen shop
90. Web dashboard to map floors, place destinations and see visitor stats

UniqueAutoCorp
91. Customer site to browse cars, compare them and book test drives
92. Admin console to manage cars, leads and bookings

App listing console (Riafy)
93. Internal web console to manage the company's app listings and content
