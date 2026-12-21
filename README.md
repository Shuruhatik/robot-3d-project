# 3D Robot

> 🎓 **University project** — Borg El Arab Technological University · *جامعة برج العرب التكنولوجية*

**[▶ Play it live](https://robot-3d-project.vercel.app/)**

An interactive 3D robot built with [Three.js](https://threejs.org/): a robot made of separate parts that walks, sprints, explores a seaside city, changes skins, and dances to a song.

**Final project:** the same robot now runs a **parking garage simulation** — you walk the robot to a car or a three-wheel tuk-tuk, get in, drive it through the entry gate, park it, and later drive it out through the exit gate, where the fee is charged. No build step — open `index.html`.

<p align="center">
  <img src="docs/screenshots/city-01-hero.jpg" alt="The robot in Robo Square, the city square with its fountain" width="49%">
  <img src="docs/screenshots/city-02-city-aerial.jpg" alt="The seaside city from above: road grid, towers, palm trees and Robo Square" width="49%">
  <img src="docs/screenshots/city-03-street.jpg" alt="Walking down a palm-lined street" width="49%">
  <img src="docs/screenshots/city-04-dance.jpg" alt="Egyptian street-dance moves in the square" width="49%">
  <img src="docs/screenshots/city-05-explode.jpg" alt="Exploded parts view" width="49%">
  <img src="docs/screenshots/city-06-customize.jpg" alt="Skin customizer" width="49%">
  <img src="docs/screenshots/city-07-garage.jpg" alt="The open-air parking lot on Garage Lane, a side street off the main roads" width="49%">
  <img src="docs/screenshots/city-08-lineup.jpg" alt="All nine real car models lined up in the square" width="49%">
  <img src="docs/screenshots/city-09-driving.jpg" alt="Driving the Taycan with the speed and RPM gauges" width="49%">
  <img src="docs/screenshots/city-10-tuk.jpg" alt="Driving the tuk-tuk through a crossing" width="49%">
  <img src="docs/screenshots/city-11-beach.jpg" alt="Coral Beach and the ocean" width="49%">
  <img src="docs/screenshots/city-12-night.jpg" alt="The city at night: lit windows and street lamps" width="49%">
  <img src="docs/screenshots/city-14-map.jpg" alt="Full city map in the pause menu (click to set a waypoint)" width="49%">
  <img src="docs/screenshots/city-15-menu.jpg" alt="Main menu" width="49%">
</p>

## Features

- Articulated robot (head, torso, arms, legs) with real joints; click any part to learn what it does
- Virtual joystick + keyboard, sprint, physics jump, vault and climb
- A seaside city (roads, buildings, glass towers, parks, beach) with a rotating minimap and a full map in the Esc menu (click to set a waypoint)
- Skin customizer: colors, outfits, presets, skins saved in `localStorage`
- Egyptian street-dance (mahraganat) choreography synced to the song's detected beat
- **Parking garage (final project):** entry / exit barriers, 8 slots, queue of arriving vehicles, drive-it-yourself physics, parking detection, fees, minimap and a live HUD
- **Loading screen and menu**:
  - **Loading screen:** cinematic, with slow-moving key art rendered from the game itself, tips, and a real download progress bar for the car models.
  - **Main menu:** Free Roam, Garage Shift and Night Drive.
  - **Pause menu:** press **Esc**. It has Settings, Controls and Credits tabs; use **Q**/**E** to switch tabs.
  - The loading screen can be turned off in Settings.
- **Real 3D car models** (glTF from Sketchfab; authors and licences are in `models/CREDITS.md`): Hyundai Elantra N, BYD Seal, BYD Atto 3, BYD Yangwang U8, Toyota Fortuner, Hyundai Ioniq 5 N, Porsche Taycan Turbo GT, Xiaomi SU7 Max and a tuk-tuk.
  - **Scale:** every car is its real length, on one shared scale with the 1.7 m robot. The garage bays (2.6 × 5.6 m) and the 6 m aisle are sized from the cars.
  - **Wheels:** every wheel spins about its own hub in step with the distance rolled (forward and reverse), only the front wheels steer, and the tyres sit exactly on the road. The wheels hang off the car, not the sprung body, so they stay planted while the body pitches and rolls. `tools/wheel-check.js` verifies all 9 cars automatically.
  - **Handling:** each car has its own mass, grip, braking and suspension. Steering lock shrinks with speed (understeer), corners are capped by tyre grip, braking distances grow with speed and weight, coasting slows you through drag and engine braking, and the body dives, squats and leans. The tuk-tuk is light and slow, the U8 and Fortuner feel heavy.
  - **Brake:** `Space` (or the on-screen Brake button) brakes hard; steer while holding it at speed and the rear slides like a handbrake turn. Brake lights come on for you and for AI cars.
  - **Chase camera:** behind and slightly above the car, looking ahead of it, with smooth lag in position and turning. It pulls back and widens the view with speed, never clips into buildings, and swings back behind the car a moment after you drag to look around. It fits the tall U8 and the small tuk-tuk alike.
  - **Paint:** press **C** or the Paint button while driving to change the colour.
  - **Sound:** each car has its own. Electric cars use a motor whine and inverter tone that rise with speed (no gear shifts); the Taycan gets a fuller, sci-fi sound. Petrol and diesel cars have a geared engine, and the tuk-tuk putters.
- **Day / night** lighting (button or key `N`) and a **Volume** panel with separate sliders for sound effects and radio/music (saved in the browser).
- **A city world**: a road grid with avenues, crossings, buildings and glass towers, palm parks, Robo Square with its fountain, an open-air parking lot on its own side street (Garage Lane), and Coral Beach by the ocean
- **Every car is different**: real top speeds (up to 305 km/h for the Taycan) and 0–100 times, a per-car **speed limiter** (Settings, or `-` / `=` while driving), its own engine sound (turbo petrol with blow-off and pops, diesel clatter, single-cylinder tuk-tuk, electric whines), and exhaust smoke only from combustion engines
- **Quran radio** (no songs): one mixed station plus one station per reciter (Alafasy, Abdulbasit, Minshawi, Husary, Al-Ghamdi, Al-Muaiqly, As-Sudais, Ash-Shuraim, Rifai), bundled offline in `radio/quran/`. Plays by default when you get in; add your own files via `radio/playlist.json`
- Each vehicle has its own engine (gears and revs), horn, door, start and crash sound — the tuk-tuk putters, the pickup clatters like a diesel
- Engine sound that follows your speed (tuk-tuk putters), tyre screech, reverse beep, crash sound with sparks, smoke and camera shake, headlights
- The robot climbs in with an animation and sits visibly inside the (see-through) vehicle
- **Auto garage** (`G` or the AUTO button): vehicles arrive, park, and leave on their own, one after another — ideal for demoing to an examiner
- **Driving mode UI**: while driving, the robot buttons give way to Exit / Brake (Space) / Horn and a dashboard (speed, RPM, gear) appears in the top corner
- Optional **Auto valet**: the robot parks and retrieves vehicles by itself
- Synthesized sound effects (Web Audio), fullscreen mode

## Run

```bash
python3 -m http.server 8765
```

Open <http://localhost:8765>.

## Controls

| Input | Action |
|---|---|
| Joystick / `WASD` / arrows | Move |
| `Shift` | Sprint (sprint into a wall to vault/climb) |
| `Space` | Jump (on foot) · brake / handbrake (while driving) |
| `E` / `R` / `T` | Wave / Dance / Spin |
| `M` / `F` | Mute / Fullscreen |
| `Enter` (or `P`) | Get in / out of the nearest vehicle |
| `W` `S` `A` `D` / joystick (while driving) | Gas, brake / reverse, steer |
| `H` | Horn |
| `R` / `[` `]` | Car radio on/off / change station |
| `-` / `=` (while driving) | Speed limiter down / up |
| Mouse | Drag = orbit (while driving it eases back behind the car), wheel = zoom, click = inspect a part |

`dance.mp3` is the default dance song; replace the file or pick another in the Customize panel.

## Team

- محمد عبدالكريم محمد عباس — 2421052
- محمد عبدالله علي حسن — 2421059
- محمد عمر محمد — 2421071
- محمد فتحي مصطفي — 2421080
- محمد عثمان محمد عثمان — 2421061

## Credits

Built with [Three.js](https://threejs.org/) r128 (MIT).

---

<div dir="rtl" align="right">

## ❓ أسئلة وأجوبة للمناقشة

**١. إيه فكرة المشروع؟**
روبوت ثلاثي الأبعاد (3D) مكوّن من أجزاء منفصلة (رأس، جسم، ذراعين، رجلين) بيتحرك في كل الاتجاهات، وبيجري ويقفز ويعمل باركور ويرقص على أغنية، وتقدر تغيّر شكله وهدومه.

**٢. استخدمتوا إيه من تقنيات؟ وليه؟**
HTML وCSS وJavaScript ومكتبة **Three.js** (فوق WebGL) لعرض الـ 3D. اخترناها لأنها بتشتغل في أي متصفح من غير تثبيت أو سيرفر معقّد.

**٣. إزاي اتبنى الروبوت؟**
كل جزء مجسّم بسيط (مكعبات وأسطوانات وكرات)، ووصلناهم ببعض عن طريق **مفاصل**: كل جزء متحرك جوه "مجموعة" نقطتها هي المفصل نفسه، فلما المجموعة تلف الجزء يلف حول المفصل (زي الكوع والركبة)، وأي جزء جواه يتحرك معاه.

**٤. إزاي الروبوت بيمشي؟**
بنستخدم موجة (sin) بتحرّك الرجلين عكس بعض، والركبة بتتني وقت رفع الرجل، والإيدين بتتحرك عكس الرجل اللي قدامها عشان التوازن. والروبوت بيلف ناحية الاتجاه الأول وبعدين يمشي.

**٥. التحكم بيشتغل إزاي؟**
جويستيك على الشاشة (بيدّي سرعة حسب قد إيه بتزقّه) أو لوحة المفاتيح، والاتجاه بيتحسب نسبةً لزاوية الكاميرا.

**٦. الباركور والتصادم؟**
الموانع عبارة عن صناديق، والروبوت بيطلع عليها لو ارتفاعها صغير، ولو أعلى لازم يقفز. فيه **جاذبية** حقيقية للقفز، وزر **Sprint** بيخلّيه أسرع وأعلى قفزة، ولو جري في حيطة قصيرة بيتخطاها أو بيتسلقها لوحده (Vault).

**٧. الرقص متزامن مع الأغنية إزاي؟**
الصفحة بتحلّل الأغنية وبتطلّع **الإيقاع (BPM)** وأماكن الضربات، والحركات كلها متربطة بالضربة. ومدة الرقص = مدة الأغنية بالظبط، وفي الآخر لفّة ووقفة نهاية.

**٨. حركة "التعقيب" عملتوها إزاي؟**
درسنا فيديو لراقص بيعمل الحركة، ولاحظنا إنه بينزل للأرض (squat، وركبة على الأرض، وlunge على الجنبين) وبعدين يطلع. حوّلنا ده لسلسلة وضعيات في الروبوت، وحسبنا زوايا الرجلين رياضيًا عشان رجله تفضل لازقة بالأرض وهو بينزل ويطلع.

**٩. تغيير الشكل (Skins) وحفظه؟**
من لوحة التخصيص تغيّر ألوان الأجزاء وتلبّسه (جاكيت، بنطلون، كاب، شنطة، جزمة...). الشكل بيتحفظ في **localStorage** في المتصفح، وتقدر تحفظ أكتر من شكل بأسماء وترجع تحمّلهم.

**١٠. المؤثرات الصوتية جت منين؟**
اتولّدت بالكود بتقنية **Web Audio** (خطوات، قفز، هبوط...) من غير أي ملفات صوت. الأغنية الوحيدة اللي ملف جاهز هي `dance.mp3`.

**١١. اتنشر إزاي؟**
الكود على **GitHub**، واللعبة منشورة على **Vercel** بلينك مباشر تتجرّب منه فورًا.

**١٢. أصعب التحديات؟**
(١) مزامنة الحركة مع إيقاع الأغنية، (٢) إن الروبوت ما يخترقش الأرض وهو بينزل في الحركات الواطية، (٣) ربط الحركات ببعض من غير ما تتعارض (مشي وقفز ورقص).

**١٢-أ. إيه هو المشروع النهائي (الجراج)؟**
دمجنا الروبوت مع محاكاة جراج سيارات بدخول وخروج: الروبوت هو السواق، بيمشي لعربية (أو توك توك) واقفة قدام بوابة الدخول، يركبها (زر Enter)، يسوقها بنفسه بالكيبورد أو الجويستيك، يدخلها البوابة ويركنها في موقف، وبعدين لما صاحبها يرجع يطلّعها من بوابة الخروج ويتحسب الحساب.

**١٢-ب. السواقة والتصادم اتعملوا إزاي؟**
نموذج بسيط للسيارة: سرعة + زاوية توجيه + طول الشاسيه (bicycle model)، وبنكتشف التصادم مع الأسوار والعربيات التانية بمستطيلات مائلة (SAT). والبوابة بتفتح لما العربية تقرّب وبتقفل بعدها، ولو العربية خبطت في بوابة مقفولة أو رصيف بتقف.

**١٢-ج. الموقف بيتعرف إزاي والأجرة بتتحسب إزاي؟**
لما تنزل من العربية بنشوف هل مركزها وزاويتها جوه موقف فاضي (والـ HUD بيقولك aligned ✓). كل ثانية حقيقية = 10 دقايق محاكاة، والأجرة 10 جنيه لكل ساعة بدأت، وبتتحسب لحظة عبور بوابة الخروج.

**١٢-د. العربيات والتوك توك اتعملوا إزاي؟**
من غير ملفات جاهزة: بنرسم الشكل الجانبي للعربية (سيدان، هاتشباك، SUV، بيك أب) ونعمل له extrude بحواف مدوّرة، ونضيف زجاج وأنوار ولوحة أرقام وعجلات بتلف. التوك توك بثلاث عجلات (واحدة قدام واتنين ورا) وسقف وجوانب مفتوحة. وكلهم بحجم واقعي نسبةً لحجم الروبوت.

**١٣. إيه اللي ممكن نطوّره؟**
لعب جماعي أونلاين، شخصيات وحركات أكتر، أماكن باركور جديدة، ونقاط ومراحل.

**١٤. استعنتوا بأدوات ذكاء اصطناعي؟** *(إجابة مقترحة — عدّلوها حسب الحقيقة)*
أيوه، استعنّا بأداة ذكاء اصطناعي (Claude Code) في كتابة الكود. إحنا اللي حددنا الفكرة والحركات والتصميم، وراجعنا وجرّبنا وعدّلنا لحد ما وصلنا للنتيجة، وفاهمين طريقة عمل كل جزء.

</div>
