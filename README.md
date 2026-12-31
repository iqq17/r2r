# Welcome Home: Expo Go app

## Run it on your phone
1. Install **Expo Go** (App Store / Google Play).
2. Install Node.js 22.13+.
3. In this project directory, install dependencies and start Expo:

```
npm install
npm start
```
4. Scan the QR code with your phone (Camera on iOS, Expo Go on Android). Phone and computer must be on the same Wi-Fi; if not, use `npx expo start --tunnel`.

Using `expo install` picks package versions that match the current Expo Go, so it won't break on SDK updates.

For a browser preview, run `npm run web`.

## What's live (nothing hardcoded)
- Prayer times, current/next prayer, countdown ring: `lib/core.js`, calculated from GPS (MWL 18°/17°, standard Asr).
- Qibla: bearing and distance from GPS, live compass via `Location.watchHeadingAsync`.
- Adhan reminders: real scheduled notifications for the next 4 days, work with the app closed. (Expo Go on Android can't show push, but local reminders work.)
- Progress, name, "I've prayed", RSVPs: saved on-device (AsyncStorage).
- Common questions: shared Supabase Q&A, with new questions held for review before publishing.
- Salah guide: 14 illustrated stages, including a replayable raised-to-folded-hands motion for the opening takbir.
- Wudhu guide: 8 illustrated stages using the supplied step-by-step photos.
- Home welcome-pack image: supplied by the user and optimized for mobile as `assets/home-welcome-pack-mobile.jpg`.
- Learn tab: modular progress, resumable next lesson, and the supplied sunlit Qur’an reading-corner image.
- Quran tab: verse-by-verse Al-Fātiḥah reading, saved verse position and bookmarks, a shareable ayah, story cards, and spoken beginner-friendly reflections.

## Set up the shared questions community
1. Create a project at [supabase.com](https://supabase.com/). In **Authentication → Providers**, enable **Anonymous Sign-Ins** so visitors can submit without creating a named account.
2. In your project's **SQL Editor**, run the contents of [`supabase/setup.sql`](./supabase/setup.sql). It creates the question and answer tables, read/submit policies, and a few reviewed starter questions with answers.
3. Copy `.env.example` to `.env`. In your Supabase project's **Project Settings → API**, copy the **Project URL** and the **anon/public key** into `EXPO_PUBLIC_SUPABASE_URL` and `EXPO_PUBLIC_SUPABASE_ANON_KEY`. These Expo public variables are bundled into the app; use only the public key here. Never put a `service_role` or secret key in the app or commit it.
4. Restart Expo (`npm start`) after saving `.env`. The Questions tab will show the shared published questions and allow visitors to submit new ones.

### Review and answer questions
- In **Table Editor → community_questions**, review submissions with `status = pending`. Change an appropriate row to `published` to make it public, or `rejected` to keep it hidden.
- To answer, add a row in **community_answers** with the question's `question_id`, your answer in `body`, a public `display_name`, and `is_published = true`. Answers are only visible for published questions.
- The public app can read published questions and submit pending questions only. Keep moderation and publishing in the Supabase dashboard.

## Still to connect
- The welcome-pack form is a local placeholder; connect `Sheets` in App.js to a trusted order and payment backend before accepting orders.
- For the App Store/Play Store, later run `eas build`. Expo Go is for testing.

## Where the words live
- `lib/journeys.js`: the four paths (exploring, new, growing, supporting) and what Today says for each. Also "Something to try today".
- `lib/community.js`: R2R's WhatsApp, charity details and Ramadan dates. **Confirm these with the team before launch.**
- `lib/fiqh.js`, `lib/ramadan.js`, `lib/starterQuestions.js`: lessons and answers. **Have a qualified teacher review them before launch.**
- `lib/recite.js`: listening speeds. Add `audio:'https://…mp3'` to a dua to use a real recording.
- Run with `EXPO_PUBLIC_PREVIEW=1` to add a "See another day" switch in Your space (Friday, Ramadan, iftar, suhoor). Leave it off for release builds.

## Prayer times and Qibla

- `lib/prayer.js` works out times with the Adhan library. The method is picked by country (UK and Ireland: Moonsighting Committee, USA and Canada: ISNA, and so on). People can change it, choose the Asr school or nudge each time by a minute in Worship > Match my mosque.
- `lib/cities.js` lists about 7,300 cities. Until someone shares a location or picks a city, the app guesses the biggest city in the phone's time zone and says it is a guess.
- `lib/north.js` corrects the compass from magnetic to true north. The World Magnetic Model it uses covers 2025 to 2030, so update `geomagnetism` before then.
- Checked against the London Unified Prayer Timetable (Dec 2026 to Jan 2027): Fajr within 5 minutes, Dhuhr, Asr and Maghrib within 1. Isha is up to 10 minutes earlier in late January.
