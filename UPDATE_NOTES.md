# Blind Cricket test site update (2 Jan 2027, v21)

Files: `index.html` (guest build, no sign-in, no network calls), `sw.js` (cache VERSION v20 -> v21), `UPDATE_NOTES.md`.
Commit message: "v21: richer procedural sound design".
`sounds/` folder bilkul waisa hi hai (koi nayi file nahi, kuch delete nahi); saare naye sounds pehle ki tarah Web Audio code se bante hain.

## v21 me kya badla

### 1. Ball: hawa me, pitch par, aur roll
- **Ball-in-air whoosh**: har delivery me ball ke hawa me aane ki halki whoosh ab release se bounce tak dheere-dheere upar uthti hai (gain aur filter dono rise karte hain) — jaise ball paas aa rahi ho. Iski pitch delivery ki raftaar se badalti hai: skid tez (upar pitch), loop dheema (neeche pitch), bounce/high/fulltoss beech me.
- **Pitch surface variation**: har match ko ek surface milta hai (hard batting-friendly / green / slow) match id se tay; uske hisaab se bounce ki pitch, noise aur decay thoda badalta hai, aur har ball par chhota random jitter bhi lagta hai — isliye lagatar do bounce bilkul same nahi lagte.
- **Rolling sound**: pitch par bounce ke baad ek halki rolling awaaz aati hai (wide par nahi), jo ball ke bat tak aane tak chalti hai.

### 2. Bat: shot ke hisaab se impact
- **Defensive (0 runs)** = dull tap (neeche pitch, kam high click, chhota).
- **Drive (1/2/3 runs aur off-side 4)** = crisp crack (tez blade click + high noise).
- **Pull/hook/heavy (leg-side 4, 5, 6)** = heavier thock (zyada wooden body, lamba low thump).
- Har hit ki pitch, level aur timing me halka random variation hai taaki koi do hit bilkul identical na lagein. Solo aur BBL dono me shot key pass hoti hai.

### 3. Feet: run-up aur fielder steps
- **Bowler run-up**: har delivery cue me release se pehle 4 chhote run-up footsteps hain, phir release, air whoosh, bounce, roll. (Pehle wala negative offset run-up theek hua — ab aawaz sach me release se pehle aati hai.)
- **Short fielder steps**: fielder shout se pehle 2 halke steps, aur 1-3 run ya boundary par fielder ki chhoti daud ke steps.
- Sab kuch existing **Feet** level slider se juda hai (volume 0 = chup).

### 4. Umpire: pehle whistle/tone signature, phir bol kar call
- Out / Not out / Wide / No ball / Free hit (aur third umpire call) se pehle ab ek chhota subtle signature bajta hai, har call ka apna:
  - Out: upar uthti hui whistle phir do mazboot notes
  - Not out: ek neeche wali halki whistle phir shaant falling notes
  - Wide: do chhoti high peeps
  - No ball: beech ka tone + rising step
  - Free hit: chamakti rising whistle
- Spoken TTS call signature ke khatam hone ke baad (~0.3s) bolti hai, taaki dono ek saath na milen. Signature **Umpire** level se juda hai.

### 5. Crowd: ~2 second natural roar
- Four / six / wicket par crowd roar ab dheere se upar uthta hai (build ~0.55s) aur phir ~1.4s me neeche girta hai — kul lagbhag 2 second, teen layers me (murmur, roar, low rumble). Ambience ka swell bhi wahi build-fade curve use karta hai; base level pehle jaisa hi hai (commentary se neeche).

### 6. Baaki sab waisa hi
- Saari settings waisi hi: **Sound levels** (9 sliders), **Ground sounds language**, Commentary clips English (saare 241 clips ka v20 rotation bilkul unchanged), **Commentary voice** toggle default off, background music Low/Off/On.
- Review (DRS), tournament, Top Performers, save/resume, downloads sab unchanged.
- `sw.js` VERSION v20 -> v21 (nayi cache, purani cache activate par delete).
- `index.html` v21 app se rebuild.

## Test karne ki list (v21, short)
- Match khelo, sound on rakho: har ball par pehle bowler ke run-up ke steps, phir ball ki hawa wali whoosh, pitch par bounce + halki roll — aur shot ke hisaab se bat ki awaaz (0 = halki tap, 4 = crisp, 6/leg-side 4 = bhaari thock).
- Wide/no ball/out par pehle umpire ka chhota whistle signature, phir "Wide ball!"/"Out!" bol kar aaye.
- Four ya six maro: crowd ~2 second me dheere upar uthe aur neeche gire.
- Settings -> Sound levels: Feet 0 karo to run-up/fielder steps chup; Umpire 0 karo to umpire signature chup; Crowd 0 karo to roar chup.

## Limitations (v21)
- Asli phone speaker par loudness/clarity aur TTS voice availability headless test se verify nahi hui (Web Audio stub tests).
- Surface (hard/green/slow) match id se tay hoti hai, screen par alag se nahi dikhti; har ball par thoda jitter hota hai.
- Umpire call ka spoken TTS signature ke baad ~0.3s late shuru hota hai — ye jaan-boojh kar hai taaki signature pehle sunai de.
- Rolling sound wide par nahi aati; fulltoss par bhi halki roll hai kyunki ball pitch par lagti hai.

## Tests (v21)
- `node --check`: app_v21.js, index.html ka script aur sw.js pass.
- v20 test set v21 ke liye adapted (VERSION v21, shot key wala BBL sound string, surface-varied bounce pitch range, umpire TTS delay ke liye awaited waits) aur sab pass.
- Naya `test_v21_new.mjs`: air whoosh rising freq + pace shift, surface pitch variation + per-ball jitter, roll (wide par nahi), bat profiles (tap/crack/thock) + randomness, run-up steps before release + fielder steps with Feet level, umpire signature + TTS delay, crowd swell ~2s build/fade, settings + v20 rotation unchanged, VERSION v21 aur notes.
- Real phone pe audio/TalkBack test nahi hua.

---

# Blind Cricket test site update (2 Jan 2027, v20)

Files: `index.html` (guest build, no sign-in, no network calls), `sw.js` (cache VERSION v19 -> v20), `UPDATE_NOTES.md`.
Commit message: "v20: original commentary clips back, coded ground voices".
`sounds/` folder bilkul waisa hi hai (koi nayi file nahi, kuch delete nahi); `extra/hit.mp3` aur `extra/b_g_m.mp3` code se direct pehle jaise use hote hain.

## v20 me kya badla

### 1. Commentary wapas purane recorded clips par
- v19 wali phone ki bolne wali commentary (spoken commentary voice) ab **default OFF** hai. Settings me "Commentary voice on" / advanced me "Spoken commentary voice" ka checkbox default bina tick ke aata hai; purane v19 saved profile me bhi ek baar migrate hoke OFF ho jata hai (agar aap khud v20 me on karo tabhi on rahega).
- Match me commentary ab pehle jaisi recorded clips se hi bajti hai (default pack Stadium Default English — English clips). Score/milestone/over-end wali extra lines **screen/text commentary me** dikhti rehti hain (harmless), par spoken commentary me nahi judti — audio old clip style hi rehta hai. Agar aap khud commentary voice on karo to woh sirf outcome line bolti hai, extra score/fifty lines nahi.
- **Saare clips ka rotation (`sabse bada fix`)**: default English pack me pehle sirf usi pack ke clips ghoomte the. Ab default English me har event ke liye **sounds/ ki saari English clips** ek hi rotation me aati hain — `extra/<event>` ke clips + `extra/01. MK International Stadium`, `extra/02`, `extra/03` ke stadium clips + `english/` ke Hayden aur Isa Guha packs. Har clip ek cycle me ek baar bajti hai, phir cycle dobara. Event ke hisaab se rotation itni badi hai:
  - 0 (dot): 12 clips, 1 run: 19, 2 runs: 23, 3 runs: 11, 4 (four): 29, 5 runs: 9, 6 (six): 36, out: 35, no ball: 10, fifty: 14, hundred: 5, toss: 9, win/lose: 4-4.
  - Out par dismissal type (Caught/Bowled/Run out/LBW/Stumped) ke matching English clips bhi poore sounds/ se rotate hote hain.
  - Kul 241 English clips sab rotation me aate hain; baaki bhashaon ke packs unki bhasha chunne par waisa hi rotate karte hain. Koi clip delete nahi hua, koi nayi file nahi judi.
  - Kisi aur commentator pack ko naam se chunne par (jaise Hindi One - Akash Chopra) us pack ke clips hi waise rotate hote hain jaise pehle.

### 2. Code se bante naye ground/field spoken calls (nayi file ke bina)
- v18 ke umpire/fielder calls ke saath ab kuch **chhote ground/field calls** code se bante hain aur `speechSynthesis` se hi bolte hain (koi nayi audio file nahi): "Leg side!", "Off side!", "Straight!", "Here, ball!", "Throw it in!", "Catch it!", "Well fielded!", "Run!" (aur pehle wale "Mine!", "Howzat!" wagairah).
- Ye calls **balls ke beech aur khel ke dauran** aate hain: har ball ke outcome ke baad ek short call (recorded commentary clip khatam hone ka intezaar karke taaki dono ek saath na bolein) aur match/BBL chalte hue har ~9 second me ek halka field call.
- Bhasha **Ground sounds language** setting se hi aati hai:
  - English: "Leg side!", "Off side!", "Straight!", "Here, ball!", "Throw it in!", "Catch it!", "Well fielded!", "Run!" (en-IN voice)
  - Hindi: "लेग साइड!", "ऑफ साइड!", "सीधी!", "यहाँ, गेंद!", "गेंद फेंको!", "कैच!", "बढ़िया फील्डिंग!", "दौड़ो!" (hi-IN voice)
- Awaz ka volume Sound levels menu ke **Field** (aur voice) level se juda hai; TTS ya sound off ho to ye calls chup rehte hain.

### 3. Wahi settings, wahi options
- **Ground sounds language** option (Same as commentary / English / Hindi) waisa hi hai, simple aur advanced dono Settings me.
- **Sound levels** menu (Ball, Impact, Feet, Umpire, Field, Ground, Crowd, Music, Voice — 9 sliders) waisa hi hai.
- Review (DRS), sound layers, background music, tournament, Top Performers wagairah sab pehle jaise hain.
- `sw.js` VERSION v19 -> v20 (nayi cache, purani cache activate par delete).
- `index.html` v20 app se rebuild (v19 app + v20 changes).

## Test karne ki list (v20, short)
- Settings kholo: "Commentary voice on" checkbox **bina tick** ka hona chahiye (default off).
- Match khelo: har ball par purani recorded commentary clip baje (English), phone ki lambi TTS commentary nahi. Kuch balls khelkar suno ki different clips badalte hain (four/six/out par kai alag clips).
- Screen par outcome line ke saath score/milestone text dikhega, par audio me sirf clip (aur zaroorat par purani TTS announcement) aayegi.
- Ground sounds language = Hindi karo aur ball khelo: beech-beech me "लेग साइड!", "यहाँ, गेंद!", "दौड़ो!" jaisi chhoti awaazein sunai dengi; English par "Leg side!", "Here, ball!", "Run!".
- Sound levels me Field volume 0 karo: ground calls chup ho jayengi.

## Limitations (v20)
- Asli phone speaker par loudness/clarity aur TTS voice availability headless test se verify nahi hoti.
- Hindi ground calls ke liye phone me hi-IN TTS voice chahiye; na ho to text line screen par dikhti hai.
- Recorded clips me kuch files .m4a/.aac/.wav/.3gp/.ogg hain (jo pehle se sounds/ me thin); agar phone koi format na bajaye to game us ball ke liye agla fallback clip try karta hai.
- Spoken commentary voice (phone TTS) ab bhi Settings se on ki ja sakti hai, par default off hai aur on karne par bhi extra score/milestone lines nahi bolti.

## Tests (v20)
- `node --check`: app_v20.js aur index.html ka script pass.
- v19 test set adapted (app_v20.js, VERSION v20, commentaryVoice default off, simple settings same 5 checkboxes, labels) sab pass.
- Naya `test_v20_new.mjs`: default commentaryVoice false + v19 migration off; English default rotation me saare 241 English clips (extra/ stadium folders + Hayden/Isa + extra/<event>) aur event-wise pool counts; dismissal rotation; spoken commentary me extras nahi; naye ground calls English/Hindi TTS + groundLang respect; chatter plan & tick; Ground sounds language + Sound levels retained; settings save; VERSION v20 aur notes.
- Purane regression tests (v13-v18: audio, delivery, features, review, ground language, sound levels, tournament, rewards, simple UI, loadtest) app_v20.js par sab pass.
- Real phone pe audio/TalkBack test nahi hua (headless stubs).

---

# Blind Cricket test site update (2 Jan 2027, v19)

Files: `index.html` (guest build, no sign-in, no network calls), `sw.js` (cache VERSION v18 -> v19), `UPDATE_NOTES.md`.
Commit message: "v19: spoken commentary voice and richer lines".
`sounds/` folder waisa hi hai; CricSonic ya kisi aur ki recorded clip copy nahi ki gayi — sab apna code aur phone TTS hai.

## v19 me kya badla

### 1. Commentary voice (phone ki TTS se bolne wali commentary)
- Har ball par outcome line ke saath running commentary phone ki speech engine (speechSynthesis) se bolti hai: boundary, wicket, over end, score, milestone aur death-over pressure lines.
- Bhasha: Hindi mode me `hi-IN`, English mode me `en-IN`. Voice chunne ka tareeka: pehle usi bhasha ki Indian voice (`hi-IN` / `en-IN`), phir doosri Indian voice, phir phone ki default voice; natural/neural/Google voices ko preference.
- Awaz ki loudness Voice level se judi hai: Commentary volume x Sound levels me Voice (0 se 1). Default 0.8 x 1 = 0.8.
- Recorded clip pehle chalta hai; uske khatam hone par commentary voice bolti hai taaki dono ek saath na bolein. Clip na mile to turant bolti hai.
- Settings me naye toggle:
  - **Commentary voice on** (default on) — spoken commentary lines on/off.
  - **My commentary voice** (default off) — neeche wala recorded voice pack hook.
- Toggles ka rishta: Voice announcement (TTS) off ho to commentary voice nahi bolti; Sound on off ho to commentary voice nahi bolti; Commentary voice off ho to purani TTS announcement waise hi chalti hai.

### 2. My commentary voice — apni recorded clips ka hook (sounds/voice/)
- Apni recorded commentary clips daalne ke liye folder: `sounds/voice/<lang>/<clip>.mp3`, jahan `<lang>` = `hi` ya `en`, aur `<clip>` ye naam: `dot, one, two, three, four, five, six, out, wide, noball, score, over, fifty, hundred, team50, team100, death, chase`.
- Settings me **My commentary voice** on karne par pehle yehi files bajti hain (TTS ki jagah). File na mile to ek baar koshish karke yaad rakh leta hai aur wahi line TTS se bol deta hai. Repo me abhi ye folder nahi hai, isliye default TTS hi chalti hai.
- Ek ball par ek se zyada clip ho (jaise four + score + over) to clips ek ke baad ek bajte hain.
- Kisi doosri app ke recorded voice/sound copy nahi kiye gaye.

### 3. Commentary lines — zyada variety + naye pools
- Har outcome (0-6, out, wide, no ball, bowl 0-6) ab **10 English + 10 Hindi** lines (pehle 8/6). Dono pools same keys, same count.
- Naye pools (English aur Hindi dono me):
  - **Score-aware**: "{runs} for {wkts} after {overs}" (jaise "20 for 1 after 3 overs") — boundary, wicket, wide/no-ball aur over end par.
  - **Over end**: "End of over 3. Score 20 for 1." + chase me "Need X from Y balls."
  - **Milestones**: batter fifty, hundred; team 50, team 100.
  - **Death overs pressure**: aakhri 20% overs me (T20 me 17-20, 5-over me aakhri over, 50-over me 41-50) "Death overs! Every run counts now." waise lines; over end aur boundary/wicket par.
- Ye lines match.text/s.text me bhi judti hain (text commentary aur log me dikhti hain) aur spoken commentary me bhi.

### 4. Settings / technical
- Ground sounds language option waisa hi hai (auto/English/Hindi).
- `sw.js` VERSION v18 -> v19. `index.html` v19 app se rebuild. `sounds/` untouched.
- Purane features (v13-v18: sound system, review, ground language, sound levels, tournament, Top Performers) waise hi.

## Test karne ki list (v19, short)
- Settings kholo: naye "Commentary voice on" aur "My commentary voice" dikhne chahiye; Ground sounds language waisa hi.
- Match khelo (PLAY). Four maaro: pehle clip "FOUR!" phir phone voice poori line + score bolegi.
- Ek over pura karo: "End of over 1. Score ..." sunai dega.
- Bowler bano: out/wicket par wicket line + score sunai dega.
- Commentary voice off karke dekho: sirf clip/purani TTS.
- Hindi mode me lines Hindi me (hi-IN voice), English mode me English (en-IN voice).

## Limitations (v19)
- Phone me hi-IN/en-IN voice na ho to default voice ya sirf text line milegi.
- Asli phone speaker par loudness/clarity headless test se verify nahi hoti.
- My commentary voice pack me abhi repo me koi clip nahi hai; clips daalne par hi bajega.
- Spoken lines lambi ho sakti hain (ball line + score + milestone ek saath); tez khelne par nayi line purani ko replace kar deti hai.

## Tests (v19)
- `node --check`: app_v19.js aur index.html ka script pass.
- v18 test set adapted (simple settings me ab 5 checkbox, VERSION v19) sab pass: v18_test_new, v17_test_audio, v17_test_delivery, v17_test_features, v17_test_v13_features, test_v17, test_v17_new, v15 regression (loadtest, cup, rewards, v11, simple v12).
- Naya `test_v19_new.mjs`: pools sync (10/10), score/milestone/death pools, voice choice (hi-IN > en-IN > default), volume Voice level, tts/sound/commentaryVoice gates, clip ke baad bolna, recorded clip hook + missing file TTS fallback, settings save, VERSION v19.

---

# Blind Cricket test site update (2 Jan 2027, v18)

Files: `index.html` (guest build, no sign-in, no network calls), `sw.js` (cache VERSION v17 -> v18), `UPDATE_NOTES.md`.
Commit message: "v18: field and umpire sound language option".
` sounds/` folder waisa hi hai, koi nayi sound file nahi judi; saari nayi awaazein code se banti hain.

## v18 me kya badla

### 1. Ground sounds language (commentary se alag)
- Settings (simple) me naya option **Ground sounds language**: Same as commentary (default), English, Hindi.
  "Same as commentary" ka matlab: Hindi commentary pack ho to ground/umpire ki awaaz Hindi, warna English.
- Ground/field ki awaazein apni bhasha me: umpire ki calls (Out, Not out, Wide ball, No ball, Free hit,
  third umpire ka faisla) aur fielder ki awaaz (Howzat, Run, Throw it in, Mine, Well fielded, Four, Six).
- Har awaaz ke saath phone voice (TTS) us bhasha me bolti hai: Hindi me hi-IN awaz aur Devanagari line,
  English me en-IN awaz aur English line. Match screen par neeche ek line me wahi text bhi dikhta hai.
- Commentary languages (English, Hindi, Urdu, Telugu, Tamil, Kannada, Bengali) pehle jaise kaam karte hain.

### 2. Review (DRS jaisa) main match me
- Har side ko ek review milta hai per innings (Test me 2). Match screen par "Reviews left: N" dikhta hai.
- Batter out hone par (Caught, Bowled, LBW, Run out, Stumped) ek **Review** box aata hai: bade
  **Review (1 left)** aur **Accept decision** buttons. Agli ball khelne se pehle Review dabao.
- Bowler ke roop me dot ball par kabhi umpire "not out" deta hai (LBW / Caught behind appeal) to bhi
  Review box aata hai.
- Review ka result: third umpire ka faisla. Out wala review 35% baar palat sakta hai (not out, dot ball),
  not-out appeal 50% baar out ho sakta hai. Review dono tarah se kharch hota hai.
- Review box screen reader se aasan hai: heading, decision text, button ka poora label (kitne review bache).
- Review sirf normal match (PLAY quick match / saved match) me hai; tournament ka ball-by-ball (BBL) screen
  me abhi nahi.

### 3. CricSonic jaisa fuller sound system (sab code se)
- Nayi sound layers: **Feet** (bowler run-up ki footsteps, ball release se pehle), **Umpire** (out/not out/
  wide/no ball/free hit ke apne tones + voice), **Field** (fielder shouts ke tones + voice), **Ground**
  (maidan ki halki hawa/ambience, crowd se alag), aur pehle se maujood Ball, Impact, Crowd, Music, Voice.
- Settings me naya **Sound levels** menu (Settings screen par "Sound levels" button): har category ka apna
  volume slider (0 se 1): Ball, Impact, Feet, Umpire, Field, Ground, Crowd, Music, Voice. Advanced settings
  me bhi Sound levels ka link hai.
- Har volume uska hi hissa kam/karta hai: Ball = ball ki hawa/bounce, Impact = bat aur stumps, Feet =
  footsteps, Umpire = umpire calls, Field = fielder awaaz, Ground = ground ambience, Crowd = crowd murmur,
  Music = background music, Voice = TTS/voice lines. Default sab 1 (v17 jaisi loudness).
- Wide par "Wide ball!", no ball par "No ball!" aur ~1 second baad "Free hit!", out par "Out!" + Howzat,
  four/six par "Four!"/"Six!" aur crowd swell.

## Test karne ki list (v18, short)
- Settings -> Ground sounds language = Hindi rakho, Commentary language English rakho, Save. Match khelo:
  wide/no ball/out par umpire ki awaaz Hindi me aani chahiye (phone me Hindi TTS voice ho to).
- Wahi match me Ground sounds language = English karo: wahi awaazein English me.
- Batting me out hone par Review box dikhega: Review dabao (third umpire kuch cases me not out de dega),
  ya Accept decision dabao. Bowling me dot ball par kabhi LBW appeal ka Review aayega.
- Settings -> Sound levels -> Crowd 0.3, Music 0.2, Umpire 1 karke Save: crowd/music halka, umpire saaf.
- Screen reader (TalkBack): Review button ka label "Review the umpire decision, 1 review left" padhta hai.

## Limitations (v18)
- Ground/umpire voice phone ke TTS par hai; phone me Hindi voice na ho to Hindi line sirf text me dikhegi.
- Review sirf main match me hai, BBL (tournament ball by ball) me nahi.
- Ground ambience/Dolby 3D jaisa spatial placement nahi, simple stereo hai (jo v14 se hai).
- Asli phone speaker par loudness Pally check nahi kar sakta (headless tests).

---

# Blind Cricket test site update (2 Jan 2027, v17)

Files: `index.html` (guest build, no sign-in, no network calls), `sw.js` (cache VERSION v16 -> v17), `UPDATE_NOTES.md`.
Commit message: "v17: softer background music and crowd under commentary".

## v17 me kya badla

### 1. Background music — v16 ka lagbhag ek tihai
- Procedural music: `PALLY_MUSIC_SCALE` 0.8 -> 0.25, master gain cap 0.3 -> 0.1 (`pallyMusicGain()`).
  - Low (bgmVolume 0.2): 0.16 -> 0.05
  - Medium (0.4): 0.3 -> 0.1
  - Default (0.35): 0.28 -> 0.0875
  - Cap (1.0): 0.3 -> 0.1
- Purana `extra/b_g_m.mp3` layer: `pallyBgmFileGain()` ab v16 ka ek tihai, cap 0.083.
  - Low: 0.1 -> 0.0333, Medium: 0.2 -> 0.0667, Default: 0.175 -> 0.0583.
- Settings: Simple Settings me "Background music (Off / Low / On)" select hai (Medium option ka label ab "On"); Low 0.2, On 0.4, Off music band. Advanced Settings me bhi "Background music level" select (Off/Low/On) + checkbox + slider hai.

### 2. Crowd ambience — v16 ka lagbhag aadha, commentary se neeche
- `pallyCrowdBaseLevel()`: 0.16 x sfx -> 0.08 x sfx (default sfx 0.8 par 0.128 -> 0.064), floor 0.03 -> 0.015.
- Boundary/wicket swell ka multiplier (1 + 2.6 x strength) waise hi hai, isliye swell peak bhi aadha: four/six par 0.461 -> 0.230, wicket par 0.278 -> 0.139. Commentary (0.8) se kaafi neeche, murmur se saaf upar.

### 3. Commentary voice aur baaki levels — unchanged
- Commentary clip volume 0.8, TTS volume, ball/bat/wicket/line call ke base sfx levels, delivery cue (ek ball par ek baar), pan, Top Performers data aur UI sab v16 jaisa hai.

### 4. Ball sounds clearer / more natural
- Bounce: har pitch contact par ek chhota surface click (bandpass noise) juda, taaki ball ka thud saaf sunai de; high bounce ke second contact par bhi halka click.
- Bat: blade ka crisp click (3100 Hz bandpass) aur warm wooden body tone (190 -> 110 Hz) juda; crack pehle se sharp.
- Wicket: pehle ke musical beeps ki jagah wooden stump knock (1150 Hz) + bail clatter (2400 Hz) + do short wood tones — zyada natural stumps sound.
- Delivery cue (release whoosh 700 Hz + 110 Hz thump) waise hi ek baar per ball.

### 5. Spoken lines/sounds language-appropriate (English / Hindi)
- Simple Settings me "Commentary language" select (English / Hindi) aaya; advanced Settings me pehle se maujood "Commentary language" waise hi hai.
- English mode (default, `extra_default`): text commentary aur "Line: leg side (left)." waise hi English.
- Hindi pack select hone par: text commentary ab Hindi me (`COMMENTARY_VARIANTS_HI`, har outcome ke 6 variants), line suffix "लाइन: लेग साइड (बाएँ)।" Hindi me, score "स्कोर X पर Y।", batter out line "X आउट!", B1 note Hindi me; TTS utterance ka `lang` "hi-IN" aur matching voice chuna jata hai. English mode me `en-IN`.
- Baaki language packs (Urdu, Telugu, Tamil, Kannada, Bengali) abhi English text/TTS use karte hain (unke clips pehle jaisi apni bhasha me hi hain).
- Sound clips pehle jaise selected commentary pack ki bhasha se hi aate hain.

### 6. Technical
- `sw.js` VERSION v16 -> v17. `index.html` naye v17 app se rebuild. `sounds/` folder untouched.

### Limitations
- Real phone speaker par loudness/clarity headless test se verify nahi hoti; phone ka media volume bhi farak karta hai.
- Hindi text commentary aur TTS lines translate ki gayi hain; audio commentary clips wahi original Hindi pack clips hain.
- Urdu/Telugu/Tamil/Kannada/Bengali modes ke TTS/text lines abhi English hi rahenge.

### Tests
- `node --check`: app_v17.js, index.html se nikala script, sw.js pass.
- v16 test set par v17 app: purane v16 level/version assertions (music 0.8/0.16/0.3/0.28, crowd 0.128, VERSION v16) expected fail hue; baaki saare checks pass.
- v17 adapted tests: test_v17, v17_test_new, v17_test_audio, v17_test_delivery, v17_test_features, v17_test_v13_features, v15 regression (loadtest, cup, rewards, v11, simple v12) sab pass.

# Blind Cricket test site update (1 Jan 2027, v16)

Files: `index.html` (guest build, no sign-in, no network calls), `sw.js` (cache VERSION v15 -> v16), `UPDATE_NOTES.md`.
Commit message: "v16: Top Performers team fix, softer background music".

## v16 me kya badla

### 1. Top Performers me sahi team naam
- Wajah: performers ledger har row ko sirf player ke naam se key karta tha, isliye ek hi naam wale do team ke players ek hi row me jud jate the aur usme pehli team ka naam chipak jata tha. Doosri galti: scorecard ki har innings ke bowlers ko usi innings ki batting team ka naam de diya jata tha, jabki bowler asal me dusri team ka hota hai.
- Fix: ab row ka key player + team hai (purane saves ke plain-name rows chalte rehte hain; kisi naam ka naya team aaye to alag row `Name||Team` banti hai). Scorecard ke bowlers ko `perfOppTeam()` se doosri innings/team ka sahi naam milta hai.
- Purani galat-team rows ke liye `perfRepairTeams()`: squad registry (aur current tournament scorecards) se un players ki team theek karta hai jinka naam sirf ek team me hai. "You", "My XI" jaise custom labels aur do team wale ambiguous naam nahi chhede jate.
- Solo PLAY me player "You" aur computer "Computer XI" ke under hi rehta hai, tournament ya team match ke same-naam players se alag.
- Tournament simulated scorecards, BBL scorecards, team match aur solo quick match — sab check kiye.

### 2. Background music clips/crowd se dheemi
- Music master gain aadha: `PALLY_MUSIC_SCALE` 1.6 -> 0.8 aur cap 0.6 -> 0.3. Low (bgmVolume 0.2) ka master 0.16, Medium (0.4) ka 0.3, default (0.35) ka 0.28 (pehle 0.32 / 0.6 / 0.56).
- Purana b_g_m.mp3 layer bhi aadha: `pallyBgmFileGain()` = bgmVolume x 0.5 (max 0.25). Low 0.1, Medium 0.2, default 0.175.
- Medium ab clip volume (0.8) ke saaf neeche hai, Low usse bhi dheema. Music ka sabse loud voice (kick 0.45 x 0.3 = 0.135) default bounce peak (0.62 x 0.8 = 0.496) aur clip sounds se kaafi neeche.
- Crowd ambience louder allowed: base 0.09 x sfx -> 0.16 x sfx (default 0.072 -> 0.128), boundary/wicket par swell pehle jaisa 3.6x tak. Sirf music off ho to crowd chalta rehta hai.

### 3. Ball delivery cue — ek ball par ek hi baar
- Har ball ki apni awaaz: release par halka air whoosh (bandpass 700 Hz + 110 -> 64 Hz tone) aur pitch par ek bounce (length ke hisaab se sound). Pehle wale do-bounce design (pitch + second approach bounce) me se extra bounce hata diya, taaki ek ball = ek saaf cue.
- Solo aur BBL dono: batter ke liye ball screen par aate hi ek baar cue bajta hai (key: match + innings + ball count; re-render par repeat nahi). Shot par sirf bat crack / wicket / line call bajta hai, ball dobara nahi.
- Bowler jab delivery button dabata hai tab release + bounce + (0.34s baad) bat/wicket/line call ek hi baar chalte hain; render se duplicate nahi hota.
- Illegal delivery (wide / full toss / high to B1) par bhi ek delivery cue + line call.
- Naya sound off ho to delivery cue bilkul band.

### 4. Technical
- `sw.js` VERSION v15 -> v16. `index.html` naye v16 app se rebuild (729,597 bytes). `sounds/` folder bilkul untouched.
- Visible UI, settings aur toggles waise hi.

### Limitations
- Purani merged rows jinke do alag team ke same-naam players ek hi row me jud chuke hain, unko alag karna possible nahi kyunki data mila hua hai; unke naye records alag sahi-team rows me aayenge. Unique naam wali purani wrong-team rows migration se theek ho jati hain.
- Real phone speaker par loudness/clipping headless test se verify nahi hota; phone ka media volume bhi matter karta hai.
- Crowd ambience synthetic brown noise hai, asli recording nahi.

### Tests
- node --check app_v16.js, index.html se nikala script, sw.js: pass
- v16_test_audio.mjs (v15 audio tests adapted): 71 checks ALL PASS
- v16_test_delivery.mjs (v15 delivery tests adapted, single bounce per ball): 23 checks ALL PASS
- v16_test_features.mjs (v15 feature tests adapted): 73 checks ALL PASS
- test_v16.mjs (naya): 78 checks ALL PASS — team labels (tournament/BBL/cup scorecard, solo PLAY, team match, same-name two teams, screen display, legacy repair), delivery once per ball + no re-render repeat (solo aur BBL), music/crowd volume balance.
- Purane v15 tests (bina badle) expected fail: audio 2 (music gain > 0.5, sw v15), delivery 4 (purane 2-bounce expectations), features 6 (scale 1.6 / cap 0.6 / purani crowd base / sw v15) — kyunki ye purani loudness/2-bounce/sw v15 values check karte hain.
- Regressions: v11 tests, cup v11 (fails 0), rewards v11, loadtest v11 (LOAD OK + flow), simple v12, v13 features: sab pass. (loadtest ek run me toss-loss random flake hua, phir 5/5 pass.)

---

# Blind Cricket test site update (1 Jan 2027, v15)

Files: `index.html` (guest build, no sign-in, no network calls), `sw.js` (cache VERSION v14 -> v15), `UPDATE_NOTES.md`.
Commit message: "v15: crowd ambience, clearer ball sounds, louder background music".

## v15 me kya badla

### 1. Naya background music tune (v14 wala loop hataya, naya tune)
- Purana C - Am - F - G pad + tune hata diya. Naya tune: G - Em - C - D, 120 bpm, 8 second loop.
- Naya beat: kick (beats 1 aur 3), clap (beats 2 aur 4), hat (off-beats) + bass line + nayi melody (G4 A4 B4 D5 ... E4 E5).
- Volume ab clearly audible hai: master gain `bgmVolume` ko 1.6x kastra hai (max 0.6), note peaks bhi badhe (pad 0.14, melody 0.26, bass 0.22, kick 0.45, clap 0.18, hat 0.07). Purane v14 se lagbhag 6-7 guna loud, par clipping ke liye jagah bachi hai.
- Default `bgmVolume` 0.25 se 0.35 (medium) kiya; purane saved 0.25 wale users ko low (master 0.4) milega jo phir bhi v14 se kaafi loud hai.
- Background music match/BBL live hone par chalta hai, result/quit/sound off par ruk jata hai (v14 jaisa hi; purana b_g_m.mp3 layer waise hi hai, kuch remove nahi kiya).

### 2. Continuous crowd ambience
- Match/BBL chalte waqt hamesha ek halki crowd murmur: do bandpass-shped brown-noise layers (420 Hz Q 0.6 + 1150 Hz Q 0.8), looped 2.5s buffer, master ~0.09 * sfx level.
- Slow swells: har 1.8s par gain 0.55x se 1.45x ke beech dheere (1.6s ramp) hilti hai, to crowd "saans" leti dikhti hai.
- Boundary (4/6) aur wicket par ambience turant upar (base x (1 + 2.6 x strength), 0.18s ramp) aur ~1.5s me wapas neeche. Illegal delivery par halka swell.
- Match end / quit / BBL result / sound off / Naya sound off par crowd band; sirf music off ho to crowd chalta rehta hai.

### 3. Clearer, length-based ball bounce
- Bounce ab ~3x loud (peak 0.55-0.62 vs v14 0.26) aur length ke hisaab se alag: do-layer thud (sine sweep + triangle body + lowpass noise).
- Length profiles (`PALLY_BOUNCE_LENGTHS`):
  - bounce / good length: 175 -> 80 Hz, 0.20s, noise 360 Hz (default)
  - skid (low fast): 235 -> 105 Hz, 0.13s, noise 900 Hz (sharp click-thud)
  - loop (flighted): 128 -> 62 Hz, 0.26s, noise 230 Hz, 0.05s delay (soft bhoom)
  - high bounce: 205 -> 92 Hz + 0.095s baad dusra uchhal (dobara thud, upar pan)
  - fulltoss / wide: halka scuff
- Bat crack pehle jaisa (bandpass 2300 + highpass 3800 + triangle 430), line pan leg=left / straight=centre / off=right waise hi.
- Solo bowling aur BBL bowling me `pallyBallSounds` ab `length: deliveryKey` bhejta hai; batting shots default "bounce" use karte hain.

### 4. Simple Settings me background music volume
- Naya dropdown `s_bgmlevel`: Off / Low / Medium (default medium).
  - Off -> bgm false
  - Low -> bgm true, bgmVolume 0.2 (master 0.32)
  - Medium -> bgm true, bgmVolume 0.4 (master 0.6 cap)
- "Sound on" off karne par music bhi off (pehle jaisa). "Naya sound" toggle waise hi hai; advanced Settings ka bgm volume slider bhi waise hi kaam karta hai.
- Save par announcement: "Settings saved. Sound on, Naya sound on, background music medium, voice announcement ...".

### 5. Technical
- `sw.js` VERSION v14 -> v15. `index.html` app_v15 build se rebuild (723,633 bytes).
- `sounds/` folder bilkul untouched; saare purane clips/playClip/playImpact/result sounds waise hi.

### Limitations
- Real phone speaker par loudness/clipping headless test se verify nahi hota; volume phone ke media volume par bhi depend karta hai.
- Crowd ambience synthetic brown noise hai, asli crowd recording nahi.
- Batting shots me delivery length nahi hota, to wahan bounce default "bounce" profile use karta hai.
- Music ke saath purana b_g_m.mp3 layer bhi chalta hai (v14 jaisa).

### Tests
- node --check app_v15.js pass; index.html se nikala script bhi pass
- test_v15_audio.mjs (adapted v14 audio tests): 70 checks ALL PASS
- test_v15_features.mjs (naya): 72 checks ALL PASS — length bounce pitches/loudness, crowd start/swell/stop/restart, nayi tune + beat nodes, music gain mapping, simple settings off/low/medium, sw v15, index rebuild
- v15_test_simple_v12.mjs, v15_test_v13_features.mjs, v15_reg_test_v11.mjs, v15_reg_test_cup_v11.mjs (fails 0), v15_reg_test_rewards_v11.mjs, v15_reg_loadtest_v11.mjs (LOAD OK + flow) sab pass

---

# Blind Cricket test site update (1 Jan 2027, v14)

Files: `index.html` (guest build, no sign-in, no network calls), `sw.js` (cache VERSION v13 -> v14), `UPDATE_NOTES.md`.
Commit message: "v14: procedural stereo ball sounds and background music".

## v14 me kya badla

### 1. Naya procedural sound layer (Web Audio, bina kisi file ke)
- Ball bounce on pitch: soft thud (low sine + lowpass noise).
- Bat hit: crack (bandpass/highpass noise + short wooden tone).
- Stumps/wicket: teen chhote wooden clicks + thud.
- Crowd cheer swell: boundary (4/6), wicket aur result par halki noise swell.
- Line call cue: do-note chime jo leg/straight/off side batata hai.
- AudioContext pehle tap ya pehle sound par lazy banta hai; AudioContext na ho to sab calls chup-chaap purane clip sounds par chale jate hain.

### 2. Stereo positioning + commentary line
- Leg side = left (-0.65 pan), straight = centre (0), off side = right (+0.65).
- StereoPannerNode use hota hai; na ho to equal-power fallback (do gain + channel merger).
- Shot mapping: single/three/five leg, double/four off, zero/six straight.
- Delivery mapping: bounce/loop/fulltoss straight, skid off, high/wide leg.
- Commentary me line judti hai, jaise "Line: off side (right)." Solo match aur BBL dono me, live region me bhi.

### 3. Purane sounds + naya toggle
- Saare purane `playClip` / `playImpact` / result sound calls waise hi hain; naya sound unke saath halka layer hota hai.
- Settings me naya toggle "Naya sound" (default on) simple aur advanced dono settings me. Off karte hi procedural ball sounds aur naya music band.

### 4. Web Audio background music loop
- Soft pad chords (C - Am - F - G) + simple pentatonic tune, ~8 second loop, Web Audio se banta hai, koi external file nahi.
- Volume bgmVolume se juda hai (low volume), match/BBL live hone par chalta hai, result/quit/sound off par ruk jata hai.

### 5. Technical
- `sw.js` VERSION v13 -> v14. `index.html` app_v14 build se rebuild (714,486 bytes).
- `sounds/` folder bilkul untouched.

### Limitations
- Real phone par audio/TalkBack behaviour headless test se verify nahi hota; browser ka Web Audio support depend karta hai.
- Naya music purane b_g_m.mp3 ke neeche halka layer hota hai (newSound on hone par).
- Ringtone/line cues bahut halke rakhe gaye hain; volume phone ke media volume se control hoga.

### Tests
- node --check app_v14.js pass; extracted index script node --check pass
- test_v14_audio.mjs 69 checks ALL PASS (stubbed AudioContext, stereo + equal-power + no-context fallback, music lifecycle)
- v14_test_simple_v12.mjs ALL PASS (settings ab 3 inputs: Sound, Naya sound, TTS)
- v14_test_v13_features.mjs ALL PASS (VERSION check v14 updated)
- v14_reg_test_v11.mjs ALL PASS; v14_reg_test_cup_v11.mjs fails 0; v14_reg_test_rewards_v11.mjs ALL PASS; v14_reg_loadtest_v11.mjs LOAD OK + flow pass
- Purani unmodified copies me sirf 2 expected assertions fail karti hain: settings input count (2 -> 3) aur sw.js VERSION v13 check.

---

# Blind Cricket test site update (1 Jan 2027, v13)

Files: `index.html` (guest build, no sign-in, no network calls), `sw.js` (cache VERSION v12 -> v13), `UPDATE_NOTES.md`.
Commit message: "v13: solo match figures in Top Performers, varied commentary, result fix, accessibility".

## v13 me kya badla

### 1. Solo PLAY ab Top Performers me judta hai
- Quick PLAY (computer ke saath) ka har match ab player figures record karta hai: aapke aur computer ke
  runs, balls, 4s, 6s; bowler ke wickets, runs diye aur balls. 5-over match T20 bucket me, 40/50-over match
  One Day bucket me.
- Top Performers screen me ab "X runs in Y balls, Z four", aur wicket-taker ke saath balls bhi dikhta hai.

### 2. Commentary me variety
- Har outcome (dot, 1-6, out, wide, no ball, aapki bowling) ke liye 8-8 alag lines ka pool; line kabhi
  lagatar repeat nahi hoti. Saare purane sound clip names/paths waise hi hain.

### 3. Result sound pakka
- Win/lose sound solo aur tournament dono me commentary khatam hone ke baad bhi bajta hai; agar pehle tap
  par sound block ho jaye to agle tap pe retry hota hai.

### 4. Result screen ke number theek
- Result ab sahi score dikhata hai: "You 100/3 · Computer 90/5", "You won by 10 runs / 3 wickets"
  (pehle wickets ki jagah total runs aa raha tha).
- Tournament margin theek: 100 ka target 101 pe "won by 0 wickets" jaisa galat message band; tie pe galat
  win sound band.

### 5. Accessibility
- Screen badalne pe focus main heading pe jata hai.
- Har shot/delivery ke baad score live region me bolta hai.
- Fixture buttons ke naam me match number aur dono teams.
- Result pe personal figures saaf: "Your figures: X runs scored · Y wickets taken".

### 6. Chhote fix
- Wizard me Next/submit do baar chalne ka guard.
- Purane "Quick 3-match tournaments" simple UI se hata (wo simple mode se bahar le jate the).
- Settings me sound off karte hi background music bhi band.
- Tournament khatam pe audio stop.
- Reload-resume ab saved overs/mode pakka restore karta hai.

### Limitations
- Solo match ke figures "Guest Player" naam se judte hain (simple UI me profile screen chhupi hai).
- Real phone pe audio/TalkBack ka behaviour headless test se check nahi hota; sounds/ folder untouched.

### Tests
- node --check pass
- test_v13_features.mjs ALL PASS
- v13_test_simple_v12.mjs PASS
- v13_reg_test_v11.mjs ALL PASS · v13_reg_test_cup_v11.mjs fails 0 · v13_reg_test_rewards_v11.mjs ALL PASS
- v13_reg_loadtest_v11.mjs LOAD OK, flow pass

---

# Blind Cricket test site update (30 Dec 2026, v12)

Files: `index.html` (guest build, no sign-in, no network calls), `sw.js` (cache VERSION v11 -> v12), `manifest.json` (naya) aur 4 PNG icons (root me).
Commit message: "Simple APK-ready UI".

## v12 me kya badla

### 1. Simple mode (APK-ready UI)
- `SIMPLE_UI = true`: game ab sirf khelne wali cheezein dikhata hai. Poora purana code, rules aur tests
  waise hi file me hain, bas UI me unka link nahi hai.
- **Home screen:** sirf 3 bade buttons - **PLAY** (seedha quick match vs computer: 5 overs, 5 wickets,
  T20), **TOURNAMENT** (wahi 4-step wizard), **TOP PERFORMERS** - aur neeche chhota **Settings** button.
  Agar adhura tournament ya saved match ho to ek chhota secondary "Resume Tournament — ..." ya
  "Resume Saved Match" button dikhta hai (v11 wala resume feature barkarar).
- **Hide kiye gaye:** More, My Squad, Team Vs Computer, Leagues, Daily Challenge, Career, Virtual Life,
  Shop, My Collection, XI Records, Team Create, Squad Data Pack, Coach Profile, Coach/Owner Dashboard,
  IBPL Auction, Notifications, Data & Sources, Feedback, Profile, Match Setup (format/overs/toss pills),
  Leaderboard/Friends (pehle se hi bina link). Topbar se shop/notification/tournament/menu icons hata diye;
  menu overlay simple mode me band hai. In pages par seedha jaane par home par wapas aa jata hai.
- **Match screen simple:** bada score (64px), ek line over/target, ek line commentary, bade shot buttons
  (0-6, waise hi data-shot wale) ya bade delivery buttons (6), ek line ka hint, neeche chhota Quit Match.
  Background music controls, keyboard help panel, sim panel, log list, quota card, extra cards hata diye.
- **Toss screen simple:** sirf Bat first / Bowl first bade buttons.
- **Result simple:** You Won!/You Lost + runs/wickets + reward money/XP + Continue + Download scorecard.
- **Tournament hub simple:** team/format line, next match, bade Play / Resume match / Change XI /
  Simulate buttons, Points table aur Match list collapsed details me, Home.
- **Ball-by-ball (BBL) match simple:** wahi bada score + ek line commentary + bade shot/delivery buttons;
  toss, striker/non-striker, bowler, batter, innings break screens chhote text ke saath; quota card aur
  log list hata diye. Toss/striker/bowler/batter ke saare IDs aur rules waise hi hain.
- **Settings simple:** sirf 2 toggle - **Sound on (commentary and effects)** aur **Voice announcement
  (TTS) on** - plus Save aur Home. Volume, language, BGM, privacy/reset advanced options hide.
- Text kam, heading 26px, buttons bade (88px home buttons, 74px shots), aria live regions
  (live-gentle / live-urgent) aur announcements barkarar.

### 2. PWA basics
- Naya `manifest.json`: name "Blind Cricket", standalone, portrait, start_url "./", theme #09241f,
  background #1a0840, icons 192/512 + maskable 512.
- Naye icons (repo root me): `icon-180.png`, `icon-192.png`, `icon-512.png`, `icon-maskable-512.png`
  (purple background, gold ball, "BC").
- `index.html` me manifest link, favicon, apple-touch-icon, aur service worker registration
  (`./sw.js`, sirf load par, error silent). `sw.js` ka SHELL pehle se inhi paths ko maangta tha, ab
  wo file maujood hain - PWA install + offline dono ke liye. `sw.js` VERSION v11 -> v12.

### 3. Tests (tmp/v12)
- `node --check app_v12.js` pass.
- `test_simple_v12.mjs`: fresh home pe 4 buttons (3 big + Settings); koi hidden route link nahi;
  hidden pages redirect to home; settings me sirf 2 inputs; quick play -> toss -> match me 7 shot
  buttons + big score + 1 commentary block; result simple; wizard step 1-4; simple hub; simple BBL
  play; Top Performers render; manifest/icons/SW registration maujood; koi external network URL nahi.
- v11 regression (`test_v11`, `test_cup_v11`, `test_rewards_v11`, `loadtest_v11`) app_v12.js par
  sab pass. Note: v11 ke jo safety guards app_v11.js me the par committed index.html me nahi the
  (cupSquadFilter/cupXiFilter typeof guard, cupXiPick fallback, perfRecordTeamMatch isTest guard),
  wo v12 me daal diye.

### Limitations
- Solo PLAY me named player figures nahi (Top Performers me nahi judta) - pehle jaisa.
- Hidden screens ka code hai par UI se reach nahi; future me simple/advanced toggle ek line se ho sakta hai.
- Player ka naam badalne ka screen (Profile) hide hai, isliye guest "Guest Player" hi rahega.
- Icons simple generated PNG hain, koi design file nahi.

# Blind Cricket test site update (30 Dec 2026, v11)

Files: `index.html` (guest build, no sign-in, no network calls) aur `sw.js` (cache VERSION v10 -> v11).
Commit message: "Resume unfinished tournament".

## v11 me kya badla

### 1. Resume Tournament (adhura tournament wapas)
- Tournament ka poora state local save me rehta hai: league, aapki team, squad XI, fixtures, results aur
  scorecards, stage, points table, champion, prize aur rewards. Page reload ya tab band hone ke baad bhi
  wapas milta hai.
- Home screen pe naya button: **"Resume Tournament — <league name>, Match N of M"**. Agar us tournament ka
  koi ball-by-ball match beech me chhoot gaya ho to label me "(match in progress)" aata hai.
- "More" screen me **RESUME TOURNAMENT** big button; Menu > Resume Match / Tournament me bhi.
- Resume karne pe wahi tournament hub khulta hai: points table, fixtures, next match. Adhura ball-by-ball
  match ho to seedha usi ball/over par khulta hai (score, striker, bowler, quotas sab wahi).
- Hub pe **"Resume match ball by ball (Match N)"** button aata hai. "Play this match ball by ball" bhi ab
  chalu match ko reset nahi karta, wahi se resume karta hai. Doosra match start karte waqt confirm poochhta hai.
- Naya tournament start karte waqt agar purana adhura ho to confirm poochhta hai ("Starting a new
  tournament will replace it..."). Cancel karne par purana tournament safe rehta hai.
- Champion banne ya tournament close hone par resume save clear ho jata hai (adhura bbl save bhi hat jata
  hai); final table, champion aur prize readable rehte hain.
- "Start a new tournament" (finished tournament ke baad) bhi ab bbl save clear karta hai.

### 2. Tournament wizard simple
- Sab kuch **Tournament** option ke andar hi hai; har screen pe chhota heading + "Step X of 4".
- **Step 1 - Choose tournament:** International / Indian League aur saal ke groups (bade buttons, chhota text
  "N teams · M overs"). Tournament button pe ek tap -> seedha team choice. Quick 3-match tournaments ek
  collapsed "Quick 3-match tournaments" section me.
- **Step 2 - Choose your team:** team dropdown + Next (team chune bina disabled) + bada Back button.
- **Step 3 - Choose your squad:** checkboxes **khali** aate hain (koi pehle se tick nahi); player khud 11 tick
  kar sakta hai, ya **Auto pick 11** button dabaye. Category filter **All / B1 / B2 / B3** (count ke saath).
- **Step 4 - Start the tournament:** ek line ka rules summary (team · overs · teams · format · matches) +
  **Start** button + collapsed "Bowling rules". Bada Back button.
- Har step pe bade Back/Home buttons; purane lambe explanation paragraphs hata diye.

### 3. Next match se pehle XI badalna + tournament stats
- Tournament hub pe **"Change XI for next match"** button (jab koi ball-by-ball match live na ho).
- Har player ke saamne is tournament ke stats: **kitne runs, kitne wickets** (simulated aur ball-by-ball
  scorecards se).
- Category filter **All / B1 / B2 / B3**; filter sirf dikhne wale players badalta hai, aapki chuni hui XI safe
  rehti hai. Save sirf legal XI (11 players: min 4 B1, min 3 B2, max 4 B3) par hota hai.
- Agla match (ball by ball) nayi XI ke saath khela jata hai.

### 4. Top Performers (naya home option)
- Home screen pe naya big button **TOP PERFORMERS** (ab home pe 5 big options: PLAY, TOURNAMENT, MY SQUAD,
  TOP PERFORMERS, MORE).
- Format filter: **T20 / One Day / Tournament**; Category filter: **All / B1 / B2 / B3**.
- **Top run-scorers** (top 10): naam, team, category, runs (aur balls).
- **Top wicket-takers** (top 10): naam, team, category, wickets (aur runs conceded).
- Data kahan se: Team Vs Computer/team matches (40-over = One Day, baaki T20) aur tournament ke
  simulated + ball-by-ball matches ke player scorecards se. Performer ledger local save me rehta hai.
- Purane saved cup ke scorecards ek baar automatically backfill ho jate hain.

## Test karne ki list (v11)
1. Tournament start karo -> kuch matches simulate karo -> page reload karo: Home pe "Resume Tournament —
   <league>, Match N of M" dikhna chahiye; dabao to wahi points table/fixtures/next match wapas aaye.
2. Next match "Play ball by ball" se shuru karke 2-3 ball khelo -> tab band/reload karo: Home ka button
   "(match in progress)" dikhaye; dabao to wahi score/ball/step par match khule.
3. Ball-by-ball match ke beech hub pe "Resume match ball by ball (Match N)" dikhna chahiye; "Play this match
   ball by ball" bhi reset na kare.
4. Tournament hub pe "Change XI for next match" dabao: har player ke saamne tournament ke runs/wickets dikhein;
   B1/B2/B3 filter se list badle; XI badal kar Save karo -> agle match me nayi XI khule.
5. Adhura tournament chhod kar naya start karne ki koshish karo: confirm poochhna chahiye; Cancel pe purana
   tournament waisa hi rahe.
6. Tournament jeet/complete hone ke baad: Home se "Resume Tournament" gayab ho jaye; final champion/table
   phir bhi dikhe.
7. Naya wizard: Step 1 pe bade tournament buttons; Step 2 team dropdown; Step 3 checkboxes khali + Auto pick
   11 + category filter; Step 4 ek line rules + Start; har jagah bada Back button.
8. Home pe TOP PERFORMERS kholo: T20 / One Day / Tournament tabs aur All/B1/B2/B3 filter; top run-scorers
   aur top wicket-takers naam ke saath dikhein. Team match ya tournament khelne ke baad list bharti hai.

## Limitations (v11)
- Solo "PLAY" match (vs computer) me sirf team totals hote hain, named players ke figures nahi. Isliye solo
  match Top Performers me nahi judta; team matches aur tournaments se judta hai.
- Bahut purane saved team results jinme player scorecard nahi tha, unke figures banaye nahi ja sakte; naye
  matches se stats judte hain. Current cup ke scorecards backfill ho jate hain.
- Top Performers har list me top 10 dikhata hai; khaali format/category pe "No entries yet" message aata hai.
- Format buckets: 40-over match = One Day, baaki limited-overs = T20; Test match Top Performers me nahi judta.
- Ball-by-ball match chalte waqt XI change block rehta hai (pehle match khatam karo ya resume karke finish).
- XI chooser me team ke poore squad se 11 chune ja sakte hain (wizard Step 3 jaisa).

## Tests (v11)
- `node --check` app + sw.js pass.
- `tmp/v11/test_v11.mjs`: fresh home (5 big buttons + Top Performers), simple wizard (empty checkboxes,
  Auto pick 11, category filters, one-line rules), start -> save -> reload -> resume hub, bbl resume exact
  state, resume label, confirm overwrite guard, champion clear, XI chooser stats + filter + save, Top
  Performers formats/categories/team-match ledger/persistence: ALL PASS (multiple runs).
- Regression: test_home_v11 (5 big buttons, routes), test_cup_v11 (tree, team dropdown, squad, rules,
  tournament flow, bbl steps, downloads, scorecards), test_rewards_v11 (rewards/streaks/trophies),
  loadtest_v11 (full script load + flow): ALL PASS.

# Blind Cricket test site update (29 Dec 2026, v10)

Files: `index.html` (guest build, no sign-in, no network calls) aur `sw.js` (cache VERSION v9 -> v10).
Commit message: "Match and tournament win rewards".

## v10 me kya badla (match aur tournament jeetne ke rewards)
1. **Match jeetne ka reward saaf dikhta hai:** har jeete match me game money (wallet) + XP milte hain.
   Result screen par bold line: **"You won: +₹XXX and +XX XP."** aur uske neeche breakdown (match reward,
   win bonus, streak bonus). Screen reader announcement bhi: "You won the match! +₹XXX and +XX XP."
   Har mode me: solo vs computer, Team Vs Computer, League match, Tournament match (ball by ball),
   aur tournament ka apna simulated match (doosri teams ke simulated match par koi reward nahi).
   Simulated apna match = aadha reward (50%), taaki baar baar simulate karke paisa na banaya ja sake.
2. **Tournament jeetne par bada prize:** champion banne par existing prize + 25% champion bonus,
   +300 XP, aur ek trophy Trophy Cabinet me. Special announcement: "🏆 Tournament champion! You won
   <tournament>. Prize ₹X (includes ₹Y champion bonus), +300 XP and a trophy for your cabinet."
   Runner-up (final haarne par) ko chhota reward: champion base prize ka 30% + 100 XP (sirf ek baar).
   Ye teeno tournament systems me: naya Tournament wizard (cup), League season final, aur purana
   quick 3-match tournament.
3. **Win streak bonus:** lagatar jeetne par bonus. 3rd win se: streak bonus = level ke win reward ka
   10% × tier (3 wins = 1x, 4 = 2x, 5 = 3x ... max 5x) aur +10 XP per tier. Har match ke baad
   streak dikhta hai. Haar ya quit par streak 0 ho jata hai; best streak yaad rehta hai.
   (Level 1, 5-over match: 3rd win par +₹30 aur +10 XP, 5th win par +₹150 aur +50 XP.)
4. **Reward summary aur history:** Profile aur Career screen me naya Rewards section:
   total rewards (₹ + XP), matches/wins rewarded, streak bonus total, tournament prizes total,
   current aur best win streak, trophies; Trophy Cabinet (last 10); Reward History (last 8, last 30 save).
   Match result popup me bhi "Win streak: X in a row. Best: Y."
5. **Balance:** shop prices ke hisaab se rakha gaya (Starter Bat ₹100, Premium Bat ₹1000, Team Bus ₹5000,
   Champion Bike ₹8000, Champion Car ₹15000). Ek 5-over match jeet = ₹300 + win bonus ₹40 (+ salary ₹100).
6. **Accessibility:** reward lines `role="status"` me hain aur announce() aria-live se bolta hai.
   Koi network call nahi; purane features waise hi.

## Test karne ki list (v10, short)
- Solo 5-over match jeeto: result screen par "You won: +₹..." aur "+... XP" dikhna chahiye; announce bhi.
- Lagatar 2-3 match jeeto: 3rd win par "Streak bonus" line aur "Win streak 3 in a row" announcement.
- Ek match haaro: koi win bonus/streak bonus nahi, streak 0; result screen par streak 0.
- New Tournament (cup) kholo: apna match "Play ball by ball" se jeeto -> commentary/result me reward;
  match list me "You won: +₹... and +... XP."; final jeetkar champion bano -> prize + 25% bonus +
  300 XP + "Trophy Cabinet" me trophy (Profile/Career me dikhega).
- Final haarke runner-up bano -> chhota prize + 100 XP dikhna chahiye.
- Kisi doosri team ka match "Simulate this match" karo -> wallet/XP nahi badhna chahiye.
- Apna match simulate karo -> aadha reward mile ("simulated match: half reward" likha aayega).
- Profile ya Career kholo -> Rewards card, Trophy Cabinet aur Reward History dikhni chahiye.
- Settings se reset ke baad bhi purane features (Leagues, BBL, Shop, My Squad) waise hi chalein.

# Blind Cricket test site update (29 Dec 2026, v9)

Files: `index.html` (guest build, no sign-in, no network calls) aur `sw.js` (cache VERSION v8 -> v9).
Commit message: "Simple home screen with four options".

## v9 me kya badla (simple home screen)
1. **Home screen pe sirf 4 bade buttons (bigbtn):**
   - **PLAY** -> Match Setup (versus computer, waise hi jaise pehle "PLAY VERSUS COMPUTER").
   - **TOURNAMENT** -> Tournament wizard (league tree, team, squad, rules, match list).
   - **MY SQUAD** -> My Squad screen (squad, playing XI, team matches).
   - **MORE** -> naya "More" screen, jisme baaki saare options hain.
   - Logo (BLIND CRICKET) aur chhoti badge line (Team XI B1/B2/B3 rule) waise hi hain.
   - Privacy notice card pehle jaise hi aata hai jab tak player agree na kare.
   - Agar koi saved match chal raha hai to home pe chhota "Resume Saved Match" button bhi
     dikhta hai (bade 4 buttons ke alawa, secondary style).
2. **"More" screen (naya):**
   - Match: Team Versus Computer, Leagues and Points Table, Daily Challenge, Resume Saved
     Match, My Collection, XI Records, Team Create, Squad Data Pack, Coach/Owner Dashboard
     (aur level 4+ pe Coach Profile, level 6+ pe IBPL Auction / Owner Mode - menu wale gate).
   - Career and life: Career, Shop, Virtual Life, Profile.
   - Settings and help: Settings, Notifications, Data & Sources, Feedback / Query.
   - Upar wahi nav bar (Home, Career, Profile, Shop, Virtual Life, Settings) aur neeche
     "Back to home" button. Har option bada bigbtn (min-height 64px, screen reader friendly).
3. **Sign-in wale buttons home se hataye:** "Top 10 leaderboard (needs sign in)" aur
   "Friend challenges (needs sign in)" ab home screen par nahi hain (guest build me ye
   bekaar the). Baaki screens/features waise hi kaam karte hain.
4. **Chhota navigation fix:** My Squad screen ke neeche "Home" button add kiya (pehle wahan
   se seedha ghar wapas jaane ka button nahi tha).
5. **Accessibility:** home ke 4 buttons ek `role="group" aria-label="Main options"` me hain,
   More screen me section headings (Match, Career and life, Settings and help), sab bade
   tap targets (64px+), keyboard/TalkBack se seedha focus aur Enter/Space se khulte hain.

## Test karne ki list (v9, short)
- Site kholo: https://mysterious-world-internet.github.io/blind-cricket-test/
- Home pe sirf 4 bade buttons dikhne chahiye: PLAY, TOURNAMENT, MY SQUAD, MORE.
- PLAY -> Match Setup khulta hai -> toss chuno -> Start Match.
- TOURNAMENT -> league tree (International / Indian League) -> team dropdown -> squad -> rules.
- MY SQUAD -> squad screen, neeche Home button.
- MORE -> saare options: Team Vs Computer, Leagues, Daily Challenge, Resume Saved Match,
  Career, Shop, Virtual Life, Profile, Settings, Data & Sources, Feedback. Har ek khulna chahiye.
- Home pe "Top 10 leaderboard" / "Friend challenges" wale buttons nahi hone chahiye.

## Limitations (v9)
- Top 10 leaderboard aur Friend challenges ke screens code me hain par home se link nahi
  hain (guest build me ye kaam ke hi nahi the). Sign-in wale build me inhe wapas link
  karna ho to Home ke "More" me add ho sakte hain.
- `sw.js` abhi bhi page me register nahi hota, sirf VERSION v8 -> v9 bump kiya gaya hai.
- Sounds aur baaki features v8 jaise hi hain, kuch aur nahi badla.

# Blind Cricket test site update (29 Dec 2026, v8)

Files: `index.html` (guest build, no sign-in, no network calls) aur `sw.js` (cache VERSION v7 -> v8).
Commit message: "Fix sound playback".

## v8 me kya badla (sound fix)
1. **Tournament / league "Play ball by ball" me sound ab aata hai:**
   - Pehle sirf "PLAY VERSUS COMPUTER" / Team Vs Computer wale normal match me commentary
     aur hit sound bajta tha. Tournament ka ball-by-ball match (BBL screen) me koi bhi audio
     call hi nahi thi - toss, shot, wicket, no-ball, result, kuch bhi nahi bajta tha.
     Isi wajah se tournament me "sound hi nahi bajta" lagta tha.
   - Ab BBL me bhi: toss pe coin sound, har shot pe hit sound + shot commentary (0-6),
     wicket pe out commentary (dismissal type ke hisaab se), no-ball pe no-ball clip,
     innings break aur match result pe win/lose sound (aakhri commentary khatam hone ke baad).
     Commentary band ho to TTS text bolta hai (jaisa normal match me).
2. **Phone ka pehla tap audio unlock karta hai:**
   - Pehle page par pehla tap hone se pehle agar koi sound play() hota tha to phone use
     block kar deta tha aur us ball ki commentary chup rehti thi. Ab pehle tap
     (pointerdown/touchstart/click/keydown) par ek chhoti silent clip baj kar audio channel
     khol deti hai, aur AudioContext suspended ho to resume hota hai.
   - Agar phir bhi kisi play() ko phone "NotAllowedError" se block kare, to game ab
     "Sound is waiting for a tap" bolta hai aur wahi clip agle tap par dobara try karta hai
     (impact sound bhi). Pehle wo ball hamesha chup reh jaati thi.
   - `beep()` (runner cue, win/lose chime) ab suspended AudioContext ko resume karta hai.
3. **Do chhote audio bugs fix:**
   - Naya commentary clip start karte waqt purane clip ka `pause` event baad me aata tha aur
     naye clip ka "talking" state reset kar deta tha (is se TTS aur agla commentary galat
     behave karte the). Ab late pause event ignore hota hai.
   - `speak()` (TTS) ab try/catch me hai, to jis browser me speech synthesis na ho wahan
     bhi ball ka flow nahi rukega.
   - Simulate ke baad `SIM_QUIET` agar kisi wajah se set reh jaye to sound hamesha band ho
     jata tha; ab match/BBL start aur page load par `SIM_QUIET` reset hota hai.
   - `playClip` ka "match done" check sirf match screen par lagta hai, to purane finished
     match ke baad BBL me sound block nahi hota.

## Test karne ki list (v8, short)
- Site kholo: https://mysterious-world-internet.github.io/blind-cricket-test/ (ek baar tap
  karo, phir sound on ho jayega). Phone ka media volume on rakho.
- Normal match: PLAY VERSUS COMPUTER -> Start Match -> toss pe coin sound -> shot pe hit +
  commentary.
- Tournament ball by ball: Menu -> Tournaments -> koi league -> team -> squad -> Start ->
  "Play this match ball by ball" -> toss pe coin sound -> shot pe hit + commentary ->
  wicket pe out sound -> match end pe win/lose sound.
- Settings -> "Test Commentary Play" button se bhi ek clip bajni chahiye.
- Agar kuch na baje: Settings me "Match commentary audio" aur "Sound effects" tick hain
  check karo, aur volume sliders 0 na hon.

## Limitations (v8)
- Phone ke browser/OS ki autoplay policy game control nahi kar sakta; ek tap ke baad hi
  sound chalta hai (ab pehla tap unlock kar deta hai).
- `sw.js` abhi bhi page me register nahi hota (jaisa pehle tha), sirf version bump kiya gaya
  hai taaki cache purana na rahe.
- Sounds GitHub Pages se aate hain; pehli baar clip load hone me net speed ke hisaab se
  thoda time lag sakta hai.

# Blind Cricket test site update (29 Dec 2026, v7)

Files: `index.html` (guest build, no sign-in, no network calls) aur `sw.js` (cache VERSION v6 -> v7).

## v7 me kya badla
1. **Simulated tournament matches ka poora player-level scorecard:**
   - Pehle simulate karne par sirf team totals (score/overs) bante the. Ab har simulated match
     (Simulate this match, Simulate up to my match, Simulate all remaining, Simulate remaining)
     ka full scorecard khud ban jaata hai aur match result ke saath save rehta hai.
   - **Batting:** khele hue XI ke har batter ka naam, category/role, runs, balls, fours, sixes,
     out/not out, dismissal (b Bowler, c Fielder b Bowler, lbw b Bowler, st WK b Bowler, run out)
     aur "did not bat" bhi saaf dikhta hai. B1 batter ka double-run rule respect hota hai
     (B1 batter ek ball pe 12 runs tak, baaki 6 tak).
   - **Bowling:** har bowler ke overs, runs, wickets, no-balls, wides. Bowling rules wahi jo ball
     by ball me hain: ek bowler max 20% overs (T20 me 4, 40-over me 8), lagatar 2 over nahi,
     kam se kam 40% overs B1 bowlers se (T20 me 8, 40-over me 16). Bowler/All-rounder ko
     pehle mauka milta hai; quota ke liye zaroorat pade to XI ka B1 player bhi bowling karta hai.
   - **Team total se match:** har innings me batters ke runs + extras = team total, batters ke
     balls = innings balls = bowlers ke balls, bowlers ke runs = team total, wickets <= 10,
     extra sirf wides/no-balls (1 run each). Toss aur result bhi generate hote hain
     ("Team won by N runs / N wickets").
   - **Scorecard file me dikhta hai:** "Download scorecard", "Download all match scorecards"
     aur tournament hub ke har match card ka download ab simulated matches me bhi poore figures
     dete hain. Note: "Simulated match: player figures are generated automatically by the game."
   - **Purane saved tournaments:** pehle jo simulated matches sirf totals ke saath save hue the,
     unka bhi scorecard ab totals se automatically bana kar dikhaya/download kiya jaata hai.
   - Koi network call nahi, sab offline aur deterministic (ek hi fixture ka scorecard hamesha same).
2. **Sounds verify kiye:** repo ke `sounds/` folder me pehle se maujood 461 sound files check
   kiye — MANIFEST ke saare 459 paths maujood hain, baaki 2 files (extra/hit.mp3 aur
   extra/b_g_m.mp3) code me direct use hote hain. Koi sound missing ya hataya nahi gaya.

## Test karne ki list (v7, short)
- Tournaments -> koi league -> team -> Auto pick 11 -> Start -> "Simulate up to my match" ya
  "Simulate all remaining matches" dabao.
- Kisi bhi simulated match pe **Download scorecard** dabao -> file me dono innings ke saare
  batters ke runs/balls/fours/sixes aur out/not out/did not bat dikhne chahiye, dono taraf ke
  bowlers ke overs/runs/wickets, toss aur result ("won by ...").
- Hub pe **Download all match scorecards** -> har match ka poora player-wise scorecard aana chahiye.
- Match list me result line "Team won" ke saath simulated dikhti hai; totals pehle jaise hi hain.
- Screen reader: scorecard text plain lines me hai, har line "Name (B1, Batter): 25 runs, 31 balls..." aise padhi ja sakti hai.
- Check karo: kisi simulated match me kisi bowler ke 4 se zyada overs na hon (T20), B1 overs
  kam se kam 8 hon (jab innings 20 overs chali ho), aur team total hamesha players ke runs + extras ke barabar ho.

## Limitations (v7)
- Simulated match ke figures automatic generate hote hain (ball-by-ball commentary nahi hoti),
  isliye koi fall of wickets ya partnership detail nahi hai; dismissal type shortcut se chuni jaati hai.
- "did not bat" batters scorecard me 0 runs, 0 balls ke saath alag se dikhte hain.
- Bahut chhoti innings (jaldi all out) me B1 overs ka 40% quota poora na ho to game quota force nahi karta,
  kyunki innings hi chhoti reh gayi.

---

# Blind Cricket test site update (29 Dec 2026, v6)

Files: `index.html` (guest build, no sign-in, no network calls) aur `sw.js` (cache VERSION v5 -> v6).

## v6 me kya badla
1. **Download summary / scorecard / all (offline, client-side):**
   - Match result screen (normal match) pe 3 buttons: **Download summary** (short summary: teams, toss, result, scores, top scorer/bowler, reward), **Download scorecard** (full scorecard: dono innings, batting aur bowling figures, extras, toss, result), **Download all** (agar tournament chal raha hai to uske saare matches, warna is match ka summary + scorecard ek file me). Sab Blob + download link se, koi network call nahi.
   - Ball-by-ball tournament match ke result screen pe bhi: Download summary, Download scorecard, Download all. BBL match me dono innings ka poora batting/bowling data ab save hota hai (batRuns, batBalls, bowler balls/runs/wickets/no-balls/wides, extras, toss).
   - Tournament match list (hub) me **"Download all match scorecards"** button (saare matches ek text file me, har match apne number ke saath), aur har finished match ke card pe **"Download scorecard"** button. Har match pe "Match 1, Match 2..." number pehle se dikhta hai.
   - Simulated matches me sirf team totals hote hain, file me saaf likha aata hai "Simulated match: only team totals are recorded". Jo match ball by ball khela gaya usme full scorecard aata hai.
   - Saare download buttons accessible (screen reader friendly text buttons). Files: blind-cricket-match-N-summary.txt, blind-cricket-match-N-scorecard.txt, blind-cricket-tournament-...-all-scorecards.txt.
2. **Bowling options ab asli blind cricket ke rules pe (WBCC):**
   - Purane Straight / Yorker / Bouncer / Spin hataye gaye. Naye delivery buttons: **Underarm bounce** (good length), **Low skid** (fast underarm), **Flighted loop** (slow underarm), **High bounce** (B1 batter ke liye no ball), **Full toss** (no ball), **Wide**.
   - Rules (WBCC Core Document se verify kiye): sab bowling underarm (arm shoulder se neeche); ball batting crease se pehle kam se kam ek baar bounce honi chahiye; bina bounce wali full toss = no ball (1 extra run, ball dobara); B1 (totally blind) batter ke upar red line se upar high bounce = no ball; blind cricket me bouncer hota hi nahi; wide = 1 extra run, ball dobara.
   - Game me har delivery ke saath chhota rule note dikhta hai (main match aur BBL dono me).
   - Wide/no-ball bowler ke figures me count hote hain (no-balls, wides) aur scorecard me dikhte hain.
   - Keyboard shortcuts: Alt+1..6 = underarm bounce, low skid, flighted loop, high bounce, full toss, wide. Sim Over/Innings me bhi sirf legal blind cricket deliveries use hoti hain.

## Test karne ki list (v6, short)
- Normal match khatam karo -> result popup me teen buttons: Download summary, Download scorecard, Download all. Files phone ke Downloads me aani chahiye (koi internet nahi chahiye).
- Tournaments -> koi league -> team -> Auto pick 11 -> Start -> "Simulate up to my match" -> match list me har finished match pe "Download scorecard" button, aur upar "Download all match scorecards". File me har "Match N" ka section hona chahiye.
- "Play ball by ball" -> toss -> apne match me bowling karte waqt 6 delivery buttons dikhne chahiye (Underarm bounce, Low skid, Flighted loop, High bounce, Full toss, Wide) aur neeche rule note. Full toss / Wide dabao: 1 extra run, ball dobara, ball count nahi badhta. B1 batter ke saamne High bounce dabao: no ball. Match khatam hone par teen download buttons.
- Screen reader (TalkBack/NVDA): har delivery button ka apna label hai; rule note pada ja sakta hai.
- Note: sound/commentary files waise hi hain, kuch nahi hataya.

## Limitations
- Simulated tournament matches ka sirf team total scorecard hota hai (individual batting/bowling figures simulate nahi hote). Full scorecard sirf ball by ball khele gaye match ka.
- Normal non-team (solo) matches me sirf aapke aggregate figures hote hain, poori XI scorecard Team / tournament ball-by-ball matches me.
- Free hit sirf foot-fault no ball par hota hai (WBCC); is game me foot-fault delivery option nahi hai, isliye full toss/high bounce par sirf 1 extra run milta hai, free hit nahi.

---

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
