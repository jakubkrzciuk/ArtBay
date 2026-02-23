# ArtBay

Ekskluzywna, kuratorowana platforma mobilna łącząca mistrzów rzemiosła z kolekcjonerami.

**Stack:** React Native + Expo SDK 54 · Supabase · Zustand · TypeScript

---

## Wymagania

- Node.js 18+
- Expo Go na telefonie (iOS lub Android)
- Konto Supabase (bezpłatne: supabase.com)

---

## Setup – Pierwsze Uruchomienie

### 1. Sklonuj i zainstaluj zależności

```bash
cd /Users/jakubkrzciuk/Desktop/ArtBay
npm install --legacy-peer-deps
```

### 2. Stwórz projekt Supabase

1. Wejdź na [supabase.com](https://supabase.com) → **New Project**
2. Zapamiętaj URL i `anon` key z Settings → API
3. Skopiuj `.env.local` i uzupełnij:

```bash
cp .env.local .env.local   # już istnieje
```

Edytuj `.env.local`:
```env
EXPO_PUBLIC_SUPABASE_URL=https://twoj-projekt.supabase.co
EXPO_PUBLIC_SUPABASE_ANON_KEY=twój-anon-key
```

### 3. Utwórz tabele w Supabase

W Supabase Dashboard → **SQL Editor** uruchom kolejno:

```bash
# Skopiuj i wklej zawartość tych plików:
supabase/migrations/001_initial_schema.sql
supabase/migrations/002_rls_policies.sql
```

### 4. Wygeneruj typy TypeScript (po podpięciu Supabase)

```bash
npx supabase gen types typescript \
  --project-id TWOJ_PROJECT_ID \
  > src/types/supabase.ts
```

### 5. Uruchom aplikację

```bash
npm start
```

Następnie:
- **iOS / Android**: Skanuj QR kod aplikacją **Expo Go**
- **Web (podgląd)**: Naciśnij `w` lub otwórz `http://localhost:8081`

---

## Struktura Projektu

```
ArtBay/
├── app/                        # Expo Router – ekrany (file-based routing)
│   ├── index.tsx               # Root redirect → /(tabs)/feed
│   ├── _layout.tsx             # Root layout + Auth listener + Route guard
│   ├── (auth)/                 # Ekrany logowania / rejestracji
│   │   ├── login.tsx
│   │   ├── register.tsx
│   │   └── artist-apply.tsx    # Formularz zgłoszenia artysty
│   ├── (tabs)/                 # Główna nawigacja zakładkowa
│   │   ├── feed/
│   │   │   ├── index.tsx       # Feed główny (Infinite Scroll)
│   │   │   └── [artworkId].tsx # Karta Dzieła
│   │   ├── moodboards/         # Tablice Inspiracji
│   │   └── profile/            # Profil użytkownika
│   ├── artist/                 # Panel Artysty (rola: artist, admin)
│   │   ├── dashboard.tsx
│   │   └── add-artwork.tsx     # Formularz blokowy dodawania dzieła
│   └── admin/                  # Panel Admina (rola: admin)
│       └── index.tsx
│
├── src/
│   ├── components/             # Komponenty UI
│   │   ├── feed/               # ArtworkCard, SmartFilters, FeedOverlay
│   │   ├── artwork/            # TitleEngine, DimensionDisplay, CreatorTrail, AR
│   │   ├── forms/              # BlockField, MediaUpload, AIWatermark
│   │   ├── ui/                 # Button, Badge, Avatar, BottomSheet
│   │   └── browser/            # InAppBrowser (Etsy/Shopify overlay)
│   ├── hooks/                  # useFeed, useArtwork, useMoodboard, useAR...
│   ├── lib/
│   │   ├── supabase.ts         # Klient Supabase
│   │   └── colors.ts           # Design tokens (kolory, typografia, spacing)
│   ├── stores/
│   │   └── authStore.ts        # Zustand – Auth state + role helpers
│   ├── types/
│   │   ├── artwork.ts          # Artwork, ArtCategory, FrameType...
│   │   ├── user.ts             # Profile, UserRole, ArtistApplication
│   │   └── supabase.ts         # Auto-generowane typy DB (po setup Supabase)
│   └── utils/
│       ├── titleEngine.ts      # Silnik tytułu (140 znaków, reguły ArtBay)
│       └── dimensionConverter.ts # cm → in (zaokrąglanie, format wyświetlania)
│
├── supabase/
│   └── migrations/
│       ├── 001_initial_schema.sql   # Tabele + trigger auto-create profilu
│       └── 002_rls_policies.sql     # Row Level Security dla wszystkich tabel
│
├── .env.local            # ⚠️ NIE commituj – klucze Supabase
├── app.json              # Konfiguracja Expo (iOS + Android bundleId, permissions)
├── tsconfig.json         # TypeScript strict + path aliases (@/* → src/*)
└── package.json
```

---

## Komendy

| Komenda | Opis |
|---|---|
| `npm start` | Uruchom dev server (Expo Go) |
| `npm run typecheck` | Sprawdź TypeScript (0 błędów) |
| `npm run android` | Uruchom na emulatorze Android |
| `npm run ios` | Uruchom na symulatorze iOS |
| `npm run web` | Uruchom na przeglądarce |

---

## Role Użytkowników

| Rola | Dostęp |
|---|---|
| **Gość** | Feed (zdjęcia główne), podstawowe opisy |
| **Kolekcjoner** | + Ślad Twórcy, Moodboardy, przycisk Kup |
| **Artysta** | + Panel dodawania dzieł (formularz blokowy) |
| **Admin** | + Panel weryfikacji zgłoszeń artystów |

---

## Bezpieczeństwo

- **Row Level Security** jest włączone na wszystkich tabelach Supabase
- Ślad Twórcy jest chroniony na poziomie bazy (nie tylko UI)
- Klucze API nigdy nie trafiają do kodu – tylko przez `EXPO_PUBLIC_*` env vars
- `.env.local` jest w `.gitignore`

---

## Następne Kroki

- [ ] Podłączyć projekt Supabase i uruchomić migracje SQL
- [ ] Wygenerować typy TS z Supabase (`supabase gen types`)
- [ ] Zaimplementować `ArtworkCard` z overlayami (serce, zakładka, lupa)
- [ ] Zaimplementować `SmartFilters` (kategoria, rozmiar, kolor, oprawa)
- [ ] Zaimplementować pełny formularz blokowy artysty z `TitleEngine`
- [ ] Zaimplementować `InAppBrowser` (nakładka Etsy/Shopify)
- [ ] Zaimplementować `CreatorTrail` (wideo + zdjęcia procesu)
- [ ] Zaimplementować `ARViewer` (wirtualna ściana 1:1)
- [ ] Skonfigurować EAS Build dla App Store + Google Play
