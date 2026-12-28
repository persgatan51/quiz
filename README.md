# Quiz

Quiz för jobbet, publicerade med GitHub Pages och med svar i Supabase.

## Struktur

- `index.html` – huvudmenyn med alla quiz. Klicka på ett quiz för att starta tv-läget eller öppna svarssidan.
- `quizzes.js` – listan över quiz som visas i menyn.
- `shared/` – gemensam stil (`quiz.css`) och koppling till Supabase (`api.js`).
- `julquiz/` – Stora julquizet 2026.
  - `index.html` – svarssidan som lagen öppnar via QR-koden.
  - `tv.html` – tv-läget för quizledaren: frågor, nedräkning, rättning och poängtavla (kräver PIN).
  - `questions.js` – frågorna utan facit. Facit ligger i `tv.html`.
- `familjequiz/` och `mellandagsquiz/` – samma uppbyggnad, men med en spelare per telefon i stället för lag.
- `nyarsquiz/` – Nyårsquizet 2026: nyår och 80-tal, för lag, med egna färger i sidornas `<style>`.

## Databas (Supabase)

Tabellerna `quiz_games` och `quiz_answers` har RLS utan policyer, så ingen kommer åt dem direkt.
All åtkomst går via funktionerna `quiz_state`, `quiz_submit`, `quiz_team_answers` (för lagen) och
`quiz_host_set`, `quiz_host_answers`, `quiz_host_reset` (för quizledaren, kräver PIN).

## Nytt quiz

1. Kopiera mappen `julquiz/` till en ny mapp och byt frågor, lag och facit.
2. Ge quizet ett nytt `id` i `questions.js`.
3. Lägg till en rad i Supabase: `insert into quiz_games(quiz, host_pin) values ('<id>', '<pin>');`
4. Lägg till quizet i `quizzes.js` så syns det i huvudmenyn.
