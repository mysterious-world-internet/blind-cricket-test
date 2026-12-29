# Blind Cricket test site update (29 Dec 2026, v5)

Files: `index.html` (guest build, no sign-in, no network calls) aur `sw.js` (cache VERSION v4 -> v5).

## v5 me kya badla (Tournament wizard)
1. **Step 1 Choose your league ab collapsible tree menu hai** (pehle flat buttons the):
   - **International** details: tap karke khulta/band hota hai; andar 7 international tournaments
     (World Cup 2024, Asia Cup 2026, Women's T20 World Cup 2025, Aus vs Pak women 2025,
     Blind Ashes 2024, IBSA 2023, World Cup 2018 ODI). Saal ke hisaab se newest pehle.
   - **Indian League** details: khulne pe saal ke sub-groups (details) — **2027, 2026, 2025, 2024,
     2020, 2019** (jo saal data me hain, descending). Har saal ke andar us saal ke tournaments
     (Nagesh Trophy editions, Women's National T20 editions, Samarthanam Cup, Saradiya East Zone,
     11th State Championship). Season wale saal (2026-27) apne end year (2027) ke group me hain;
     card pe poora label (2026-27) dikhta hai.
   - Dono group aur har saal ka group expand/collapse hota hai (native details/summary, screen
     reader friendly). Khula/band state yaad rehta hai (jab league choose karke screen dobara
     render hoti hai to group wahi khula rehta hai).
   - "Fewer than two teams" wala list pehle jaisa alag details me hai.
2. **Step 2 team ab dropdown (select) me hai** — buttons ki jagah: "Choose your team" dropdown
   me us league ki saari teams, "-- Select a team --" default. Choose karte hi captain,
   wicketkeeper aur squad size neeche dikhte hain; team choose hone tak Next disabled.
3. Baaki flow waisa hi: squad checkboxes (11 players, B1/B2/B3 rule, Auto pick 11) -> rules ->
   Start -> match list -> ball by ball.

## Test karne ki list (v5)
- Menu (✉️) -> Tournaments -> Step 1 me "International" pe tap karo: khule/band ho.
- "Indian League" kholo -> saal ke groups dikhein (2027, 2026, 2025...) -> koi saal kholo ->
  us saal ke tournaments dikhein -> koi league choose karo -> Next.
- Step 2 me dropdown kholo, team choose karo (captain/WK/squad info dikhe), Next -> squad ->
  Auto pick 11 -> Next -> Start.
- "Back to leagues" se wapas jao: pehle khula group wahi khula mile.

# Blind Cricket test site update (29 Dec 2026, v4)

Files to upload to `mysterious-world-internet/blind-cricket-test` (branch main):
- `index.html` (guest build, ~599 KB, no sign-in, no network calls)
- `sw.js` (cache VERSION v3 -> v4, so phones pick up the new build)

## Kya add hua (is update me)

1. **Tournament wizard (naya flow)** – Tournaments screen pe 4 steps:
   - Step 1: Choose your league (tap buttons, dropdown nahi) – sheet ke saare 19 playable
     editions (World Cup 2024, Asia Cup 2026, Women's T20 WC 2025, IBSA 2023, Blind Ashes,
     Nagesh Trophy 1st/2nd/6th/7th/8th/9th, Women's National T20 5th/6th/7th, Samarthanam Cup,
     Saradiya East Zone, 11th State Championship...). Next dabao.
   - Step 2: us league ki teams (buttons). Next dabao.
   - Step 3: **Choose your squad** – checkboxes, up to 11 players, live B1/B2/B3 counter
     (min 4 B1, min 3 B2, max 4 B3). "Auto pick 11" button bhi hai.
   - Step 4: tournament rules automatically (group/round robin, semi-final, quarter-final,
     final, kitne matches, kitne overs, bowling quota). Start the tournament.
2. **Match list** – tournament screen pe har match ka list: har match pe "Simulate this match",
   upar "Simulate up to my match", aur aapke match pe "Play ball by ball". Points table bhi.
   T20 = 20 overs, ODI/40-over events (2018 World Cup, Samarthanam Cup) = 40 overs.
3. **Ball by ball match** – pehle toss (Heads/Tails call), toss jeetne wala batting/bowling
   choose karta hai (aap jeeto to buttons, opponent jeete to wo khud choose karta hai).
   Phir dropdown se: choose striker, choose non-striker, wicket pe next batter (out hue player
   dobara nahi aate), aur bowling me har over choose bowler (dropdown).
   **Bowler quotas hamesha dikhte hain**: B1 bowlers ke kitne overs ho gaye (kam se kam 40%:
   T20 me 8, 40-over me 16), B2/B3 ke overs, aur har bowler ke kitne overs (max 20%: T20 me 4,
   40-over me 8). Bowler do over lagatar nahi daal sakta. B1 batter ke runs double.
4. **Saara sheet data game ke andar** – sheet ke saare 218 teams aur 3062 players (2961 sheet
   rows + 101 reserve jin squads me 11 se kam the). Jinki B1/B2/B3 category sheet me blank thi
   (845 players) unko squad ke andar fixed random category di gayi hai aur UI me
   "(category assumed)" likha aata hai. Teams tab ke captain/wicketkeeper bhi dikhte hain.
5. **Team Vs Team** me bhi ab ye saare squads (218) dropdown me aate hain, purane 29 IDs waise
   hi hain. Leagues screen bhi naye LEAGUE_DATA se chalti hai.

## Kya nahi badla
- Sign-in wala build test repo me nahi daala (jaisa kaha tha). Purane modes (Team Vs Team,
  Leagues, Sim Over/Innings, My Squad, Shop, etc.) waise hi hain.
- Australia Women 2025 squad me sheet me sirf 3 B1 hain, to unka XI 4 B1 rule pura nahi kar
  sakta – wahan game warning dikhata hai aur best 11 se khelne deta hai.

## Test karne ki list (short)
- Menu (✉️) -> Tournaments -> koi league choose karo -> Next -> team choose karo -> Next ->
  checkbox se 11 players tick karo (ya Auto pick 11) -> Next -> rules dikhenge -> Start.
- Match list me "Simulate up to my match" dabao -> aapke match se pehle ke saare matches sim ho
  jayenge, aapka match ready.
- "Play ball by ball" -> toss call -> bat/bowl choose -> dropdown se striker, non-striker ->
  shot buttons se ball khelo (0-6) -> out hone pe next batter dropdown.
- Bowler choose karte waqt aur har over ke baad quota card dekho: B1 overs X of 8 (T20),
  har bowler X of 4 overs.
- Doosri innings start karo -> match result -> "Back to the tournament" -> points table aur
  knockout rounds (semi-final, final) apne aap banenge.
- 40-over event (Blind Cricket World Cup 2018 ya Samarthanam Cup 2026) choose karke dekho:
  overs 40, B1 quota 16, bowler max 8 overs.
