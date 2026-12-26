# Backlog

## 1. Progress tracker
- On opening, shows whether each lift is going up, not moving or stagnating
- Maybe also flag too few sets per muscle group
- Base the rules (stagnation, sets per muscle group, etc.) on current research

## 2. Preset workouts
- Many variations per type with different titles, e.g. Push A, Push B, Push C, Push (chest focused), Push (Jeff Nippard), plus Arnold, PPL and so on
- Only shown under "add new routine": pick one or make your own
- Main screen shows only routines I made or chose

## 3. Timer settings
- Setting to turn off the timer sound
- Separate setting to turn off the timer entirely, so none starts after checking off a set

## 4. Custom split cycle
- Define a cycle, e.g. upper, lower, rest, arnold, rest
- Work out what's next from the last workout
- Only a suggestion, since the order within a split varies. My Arnold order: chest/back, arms/shoulders, legs

## 5. Voice / AI workout logging
Say or type a workout in plain language and have it turned into sets, reps, weights, RPE and notes.

**First version**
- "Talk" box in the active workout, using the phone keyboard's mic for speech to text
- Send the text and the exercise list to the Claude API; get structured sets and notes back
- Preview before saving: confirm, edit, or correct ("no, the second set was 9")
- No signal: keep the text and process it once back online

**Later**
- In-app mic button
- Spoken replies

**Notes**
- The API key must never be in this repo. Personal use: enter it in Settings, store it on the device only, and leave it out of backups/exports. Other users: needs a small server to hold the key.
- Needs prepaid API credit. Test Haiku 5.5 first, since it is the cheapest.
- Everything else in the app stays offline.

**To decide**
- Personal use only, or other users too?
