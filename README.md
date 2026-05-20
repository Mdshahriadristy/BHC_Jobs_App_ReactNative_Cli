# BHCJobs – React Native App

A complete job-seeking mobile application built with **React Native CLI** and **TypeScript**.

---

## 📱 Features

### Screen 1 – Landing Page
- **Hero Banner** with stats and CTA buttons
- **Popular Industries** (2-column grid, live API data)
- **Recommended Jobs** (horizontal scroll, live API data)
- **Popular Companies** (2-column grid, live API data)
- Pull-to-refresh support
- Error handling with retry

### Screen 2 – Login
- Phone + Password form
- Real-time validation (Bangladeshi phone number format)
- Password visibility toggle
- Loading indicator during API call
- Navigate to Register

### Screen 3 – Registration
- Full name, phone, password, confirm password
- Password strength meter
- Real-time field validation
- Loading indicator during API call
- Navigate to OTP verification

### Screen 4 – OTP Verification
- 6-box OTP input with auto-focus
- 60-second countdown timer with resend
- API integration with `/api/job_seeker/phone_verify`

---

## 🗂️ Folder Structure

```
BhcJobs/
├── App.tsx                          # Root entry point
├── package.json
├── tsconfig.json
├── babel.config.js
├── metro.config.js
└── src/
    ├── api/
    │   └── apiService.ts            # All API calls (fetch wrapper)
    ├── assets/
    │   └── placeholder.png          # Fallback image (add manually)
    ├── components/
    │   ├── CompanyCard.tsx
    │   ├── HeroBanner.tsx
    │   ├── IndustryCard.tsx
    │   ├── InputField.tsx
    │   ├── JobCard.tsx
    │   ├── Loader.tsx
    │   └── SectionHeader.tsx
    ├── constants/
    │   ├── api.ts                   # API URLs, endpoints, image helpers
    │   └── theme.ts                 # Colors, spacing, fonts, shadows
    ├── hooks/
    │   └── useLandingData.ts        # Custom hook for landing page data
    ├── navigation/
    │   └── AppNavigator.tsx         # Stack navigator
    ├── screens/
    │   ├── LandingScreen.tsx
    │   ├── LoginScreen.tsx
    │   ├── OtpVerifyScreen.tsx
    │   └── RegisterScreen.tsx
    ├── styles/
    │   ├── LandingStyles.ts
    │   ├── LoginStyles.ts
    │   ├── OtpStyles.ts
    │   ├── RegisterStyles.ts
    │   └── components/
    │       ├── CompanyCardStyles.ts
    │       ├── HeroBannerStyles.ts
    │       ├── IndustryCardStyles.ts
    │       ├── InputFieldStyles.ts
    │       ├── JobCardStyles.ts
    │       ├── LoaderStyles.ts
    │       └── SectionHeaderStyles.ts
    └── types/
        └── index.ts                 # All TypeScript interfaces
```

---

## ⚙️ Setup Instructions

### Prerequisites

| Tool | Version |
|------|---------|
| Node.js | ≥ 18 |
| React Native CLI | latest |
| JDK | 17 (for Android) |
| Android Studio | latest |
| Xcode | 14+ (for iOS, macOS only) |

### Step 1 – Clone & Install

```bash
git clone <your-repo-url>
cd BhcJobs
npm install
```

### Step 2 – Add Placeholder Image

Place a `placeholder.png` image (any 100×100 gray image) at:
```
src/assets/placeholder.png
```

### Step 3 – Android Setup

```bash
# Start Metro
npm start

# In a new terminal, run on Android
npm run android
```

### Step 4 – iOS Setup (macOS only)

```bash
cd ios && pod install && cd ..
npm run ios
```

---

## 🔌 API Configuration

All API settings are in `src/constants/api.ts`:

```typescript
export const BASE_URL = 'https://dev.bhcjobs.com';
export const STORAGE_URL = 'https://dev.bhcjobs.com/storage';
```

### Endpoints Used

| Method | Endpoint | Purpose |
|--------|----------|---------|
| GET | `/api/industry/get` | Fetch industries |
| GET | `/api/job/get` | Fetch jobs |
| GET | `/api/company/get` | Fetch companies |
| POST | `/api/job_seeker/register` | Register user (returns OTP) |
| POST | `/api/job_seeker/phone_verify` | Verify OTP |
| POST | `/api/job_seeker/login` | Login user |

### Image URL Format

```
https://dev.bhcjobs.com/storage/{folder}/{image_filename}

Industry:  /storage/industry-image/{image}
Job/Company: /storage/company-image/{image}
```

---

## 🎨 Design System

Defined in `src/constants/theme.ts`:

- **Primary**: `#0057B8` (Blue)
- **Secondary**: `#FF6B2C` (Orange)
- **Accent**: `#00C9A7` (Teal – used for OTP screen)
- **Background**: `#F7F9FC`

---

## 📦 Key Dependencies

```json
{
  "@react-navigation/native": "^6.x",
  "@react-navigation/native-stack": "^6.x",
  "react-native-screens": "^4.x",
  "react-native-safe-area-context": "^4.x"
}
```

---

## ✅ Checklist

- [x] Landing Page with Hero, Industries, Jobs, Companies
- [x] API integration for all 3 GET endpoints
- [x] Login screen with validation
- [x] Register screen with validation + password strength
- [x] OTP verification screen with countdown timer
- [x] Navigation between all screens
- [x] Loading indicators on all API calls
- [x] Error handling and retry support
- [x] Pull-to-refresh on Landing
- [x] TypeScript throughout (.tsx screens, .ts styles)
- [x] Separate style files per screen/component
- [x] Reusable components (InputField, Loader, SectionHeader, Cards)
- [x] Clean code structure with hooks and service layer

---

## 🚀 Build APK (Debug)

```bash
cd android
./gradlew assembleDebug

# APK location:
# android/app/build/outputs/apk/debug/app-debug.apk
```

## 🚀 Build APK (Release)

```bash
cd android
./gradlew assembleRelease

# APK location:
# android/app/build/outputs/apk/release/app-release.apk
```

---

*Built for BHCJobs Technical Assessment*
