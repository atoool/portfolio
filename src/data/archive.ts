// Generated from the previous site's project archive. Screens come from scripts/mockups (see src/data/screens.ts).
import { screens } from './screens';
export type ArchiveProject = { id: string; name: string; images: string[] };
export type ArchiveCategory = { id: string; name: string; items: ArchiveProject[] };

export const archive: ArchiveCategory[] = [
  {
    "id": "mob-apps",
    "name": "Mobile App",
    "items": [
      {
        "id": "vcare-app-car-wash",
        "name": "VCare app car wash",
        "images": screens["vcare-app-car-wash"] ?? []
      },
      {
        "id": "intermittent-fasting-app",
        "name": "Intermittent Fasting App",
        "images": screens["intermittent-fasting-app"] ?? []
      },
      {
        "id": "nesto-pick-and-pack-app",
        "name": "Nesto: Pick and pack app",
        "images": screens["nesto-pick-and-pack-app"] ?? []
      },
      {
        "id": "nesto-special-worker-app",
        "name": "Nesto: Special worker app",
        "images": screens["nesto-special-worker-app"] ?? []
      },
      {
        "id": "buy-me-a-coffee",
        "name": "Buy Me a Coffee",
        "images": screens["buy-me-a-coffee"] ?? []
      },
      {
        "id": "voicenotes-ai",
        "name": "Voicenotes:AI",
        "images": screens["voicenotes-ai"] ?? []
      },
      {
        "id": "learn-piano-beginner-tutorial",
        "name": "Learn Piano: Beginner Tutorial",
        "images": screens["learn-piano-beginner-tutorial"] ?? []
      },
      {
        "id": "relax-meditation-sleep-coach",
        "name": "Relax Meditation: Sleep Coach",
        "images": screens["relax-meditation-sleep-coach"] ?? []
      },
      {
        "id": "fasting-tracker",
        "name": "Fasting Tracker",
        "images": screens["fasting-tracker"] ?? []
      },
      {
        "id": "30-day-fitness-workout-ios",
        "name": "30 Day fitness workout iOS",
        "images": screens["30-day-fitness-workout-ios"] ?? []
      },
      {
        "id": "mindfulness-coach-relax-calm",
        "name": "Mindfulness Coach: Relax, Calm",
        "images": screens["mindfulness-coach-relax-calm"] ?? []
      },
      {
        "id": "quit-smoking",
        "name": "Quit smoking",
        "images": screens["quit-smoking"] ?? []
      },
      {
        "id": "diy-art-and-craft-course",
        "name": "DIY Art and Craft Course",
        "images": screens["diy-art-and-craft-course"] ?? []
      },
      {
        "id": "nursery-rhymes",
        "name": "Nursery rhymes",
        "images": screens["nursery-rhymes"] ?? []
      },
      {
        "id": "workout-for-weight-loss",
        "name": "Workout for weight-loss",
        "images": screens["workout-for-weight-loss"] ?? []
      },
      {
        "id": "meditation-for-sleep",
        "name": "Meditation for Sleep",
        "images": screens["meditation-for-sleep"] ?? []
      },
      {
        "id": "ar-indoor-navigation",
        "name": "AR indoor navigation",
        "images": screens["ar-indoor-navigation"] ?? []
      },
      {
        "id": "bio-link-app",
        "name": "Bio Link app",
        "images": screens["bio-link-app"] ?? []
      }
    ]
  },
  {
    "id": "web-apps",
    "name": "Web App",
    "items": [
      {
        "id": "uniqueautocorp-user-web-app",
        "name": "UniqueAutoCorp: User web app",
        "images": screens["uniqueautocorp-user-web-app"] ?? []
      },
      {
        "id": "uniqueautocorp-admin-console",
        "name": "UniqueAutoCorp: admin console",
        "images": screens["uniqueautocorp-admin-console"] ?? []
      },
      {
        "id": "app-listing-console",
        "name": "App listing console",
        "images": screens["app-listing-console"] ?? []
      },
      {
        "id": "pharma-app",
        "name": "Pharma app",
        "images": screens["pharma-app"] ?? []
      },
      {
        "id": "link-tree-like-web-app",
        "name": "Link tree like web app",
        "images": screens["link-tree-like-web-app"] ?? []
      },
      {
        "id": "indoor-map-dashboard",
        "name": "Indoor map dashboard",
        "images": screens["indoor-map-dashboard"] ?? []
      }
    ]
  },
  {
    "id": "backend",
    "name": "Backend",
    "items": [
      {
        "id": "web-scraping-with-node-js-python",
        "name": "Web scraping with Node.js/Python",
        "images": screens["web-scraping-with-node-js-python"] ?? []
      },
      {
        "id": "translator-nodejs",
        "name": "Translator nodeJs",
        "images": screens["translator-nodejs"] ?? []
      }
    ]
  },
  {
    "id": "tv-apps",
    "name": "TV App",
    "items": [
      {
        "id": "learn-piano",
        "name": "Learn piano",
        "images": screens["learn-piano"] ?? []
      },
      {
        "id": "learn-craft",
        "name": "Learn craft",
        "images": screens["learn-craft"] ?? []
      },
      {
        "id": "learn-nursery-rhymes",
        "name": "Learn nursery rhymes",
        "images": screens["learn-nursery-rhymes"] ?? []
      },
      {
        "id": "learn-mindfulness",
        "name": "Learn mindfulness",
        "images": screens["learn-mindfulness"] ?? []
      },
      {
        "id": "craft",
        "name": "Craft",
        "images": screens["craft"] ?? []
      },
      {
        "id": "piano",
        "name": "Piano",
        "images": screens["piano"] ?? []
      },
      {
        "id": "yoga",
        "name": "Yoga",
        "images": screens["yoga"] ?? []
      },
      {
        "id": "kids-craft",
        "name": "Kids craft",
        "images": screens["kids-craft"] ?? []
      },
      {
        "id": "paper-craft",
        "name": "Paper craft",
        "images": screens["paper-craft"] ?? []
      },
      {
        "id": "health-recipes",
        "name": "Health recipes",
        "images": screens["health-recipes"] ?? []
      },
      {
        "id": "drawing",
        "name": "Drawing",
        "images": screens["drawing"] ?? []
      },
      {
        "id": "keto",
        "name": "Keto",
        "images": screens["keto"] ?? []
      }
    ]
  },
  {
    "id": "desktop-apps",
    "name": "Desktop App",
    "items": [
      {
        "id": "invoice-app-using-electronjs",
        "name": "Invoice app using electronJs",
        "images": screens["invoice-app-using-electronjs"] ?? []
      },
      {
        "id": "trading-app-like-forex-basic-desktop-app",
        "name": "Trading app like forex basic desktop app",
        "images": screens["trading-app-like-forex-basic-desktop-app"] ?? []
      }
    ]
  },
  {
    "id": "games",
    "name": "Game",
    "items": [
      {
        "id": "laser-defender",
        "name": "Laser defender",
        "images": screens["laser-defender"] ?? []
      },
      {
        "id": "3d-runner-game",
        "name": "3D runner game",
        "images": screens["3d-runner-game"] ?? []
      },
      {
        "id": "basic-tutorial-apps-in-unity",
        "name": "Basic tutorial apps in unity",
        "images": screens["basic-tutorial-apps-in-unity"] ?? []
      }
    ]
  },
  {
    "id": "hosting",
    "name": "Hosting",
    "items": [
      {
        "id": "aws-s3-ec2-amplify",
        "name": "AWS - s3, ec2, amplify",
        "images": screens["aws-s3-ec2-amplify"] ?? []
      },
      {
        "id": "firebase",
        "name": "Firebase",
        "images": screens["firebase"] ?? []
      },
      {
        "id": "heroku",
        "name": "Heroku",
        "images": screens["heroku"] ?? []
      },
      {
        "id": "github",
        "name": "GitHub",
        "images": screens["github"] ?? []
      },
      {
        "id": "netlify",
        "name": "Netlify",
        "images": screens["netlify"] ?? []
      },
      {
        "id": "tried-free-hosting-sites",
        "name": "Tried free hosting sites",
        "images": screens["tried-free-hosting-sites"] ?? []
      },
      {
        "id": "wordpress",
        "name": "Wordpress",
        "images": screens["wordpress"] ?? []
      },
      {
        "id": "appcenter-by-microsoft",
        "name": "AppCenter by Microsoft",
        "images": screens["appcenter-by-microsoft"] ?? []
      },
      {
        "id": "godaddy-domain-purchases-and-redirecting",
        "name": "GoDaddy - domain purchases and redirecting",
        "images": screens["godaddy-domain-purchases-and-redirecting"] ?? []
      }
    ]
  },
  {
    "id": "more",
    "name": "Miscellaneous",
    "items": [
      {
        "id": "scripts-automation-for-phone-connecting-to-react-native",
        "name": "Scripts - automation for phone connecting to react native",
        "images": screens["scripts-automation-for-phone-connecting-to-react-native"] ?? []
      },
      {
        "id": "script-automation-for-build-apps-from-moulds",
        "name": "Script - automation for build apps from moulds",
        "images": screens["script-automation-for-build-apps-from-moulds"] ?? []
      },
      {
        "id": "streamy-app-watch-party",
        "name": "Streamy app - watch party",
        "images": screens["streamy-app-watch-party"] ?? []
      },
      {
        "id": "food-delivery-app",
        "name": "Food delivery app",
        "images": screens["food-delivery-app"] ?? []
      },
      {
        "id": "traveling-app",
        "name": "Traveling app",
        "images": screens["traveling-app"] ?? []
      },
      {
        "id": "random-reels-like-app-content-from-youtube",
        "name": "Random reels like app content from YouTube",
        "images": screens["random-reels-like-app-content-from-youtube"] ?? []
      },
      {
        "id": "iframe-custom-player",
        "name": "Iframe custom player",
        "images": screens["iframe-custom-player"] ?? []
      },
      {
        "id": "rn-wear-token-bridge",
        "name": "Wear token bridge: React Native to WearOS native module",
        "images": screens["rn-wear-token-bridge"] ?? []
      },
      {
        "id": "rn-background-upload",
        "name": "Background upload: Android native module for recordings",
        "images": screens["rn-background-upload"] ?? []
      },
      {
        "id": "rn-theme-preference",
        "name": "Theme preference: native theme and nav-bar module",
        "images": screens["rn-theme-preference"] ?? []
      },
      {
        "id": "rn-ime-bridge",
        "name": "IME bridge: React Native to Android dictation keyboard",
        "images": screens["rn-ime-bridge"] ?? []
      },
      {
        "id": "rn-share-receiver",
        "name": "Share receiver: Android share-intent native module",
        "images": screens["rn-share-receiver"] ?? []
      },
      {
        "id": "rn-mic-availability",
        "name": "Mic availability: Android microphone state module",
        "images": screens["rn-mic-availability"] ?? []
      },
      {
        "id": "rn-audio-duration",
        "name": "Audio duration: native Android audio length module",
        "images": screens["rn-audio-duration"] ?? []
      },
      {
        "id": "rn-native-recorder",
        "name": "Native recorder: Android foreground-service WAV recorder",
        "images": screens["rn-native-recorder"] ?? []
      },
      {
        "id": "react-native-ftp-connection-library",
        "name": "React native ftp connection library",
        "images": screens["react-native-ftp-connection-library"] ?? []
      },
      {
        "id": "react-native-media-list-for-gallery-fetching-from-devices",
        "name": "React native media list for gallery fetching from devices",
        "images": screens["react-native-media-list-for-gallery-fetching-from-devices"] ?? []
      },
      {
        "id": "react-native-net-connectivity-plugin",
        "name": "React native net connectivity plugin",
        "images": screens["react-native-net-connectivity-plugin"] ?? []
      },
      {
        "id": "react-native-vlc-player-modified-plugin",
        "name": "React native vlc player modified plugin",
        "images": screens["react-native-vlc-player-modified-plugin"] ?? []
      },
      {
        "id": "webrtc-integrations",
        "name": "WebRTC integrations",
        "images": screens["webrtc-integrations"] ?? []
      },
      {
        "id": "socket-io-integrations",
        "name": "Socket.IO integrations",
        "images": screens["socket-io-integrations"] ?? []
      }
    ]
  }
];
