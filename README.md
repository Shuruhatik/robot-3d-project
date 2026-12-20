# 3D Robot

> 🎓 **University project** — Borg El Arab Technological University · *جامعة برج العرب التكنولوجية*

**[▶ Play it live](https://robot-3d-project.vercel.app/)**

An interactive 3D robot built with [Three.js](https://threejs.org/): a robot made of separate parts that walks, sprints, explores a seaside city, changes skins, and dances to a song.

**Final project:** the same robot now runs a **parking garage simulation** — you walk the robot to a car or a three-wheel tuk-tuk, get in, drive it through the entry gate, park it, and later drive it out through the exit gate, where the fee is charged. No build step — open `index.html`.

<p align="center">
  <img src="docs/screenshots/01-hero.jpg" alt="The robot in the arena" width="49%">
  <img src="docs/screenshots/04-dance-taqib.jpg" alt="Egyptian street-dance move (taqib)" width="49%">
  <img src="docs/screenshots/03-parkour-course.jpg" alt="Parkour course" width="49%">
  <img src="docs/screenshots/06-customize.jpg" alt="Skin customizer" width="49%">
  <img src="docs/screenshots/07-explode.jpg" alt="Exploded parts view" width="49%">
  <img src="docs/screenshots/05-dance-kick.jpg" alt="Dance finale pose" width="49%">
  <img src="docs/screenshots/08-garage.jpg" alt="Driving a tuk-tuk into the garage" width="49%">
  <img src="docs/screenshots/10-vehicles.jpg" alt="Sedan, SUV and hatchback parked next to the robot" width="49%">
  <img src="docs/screenshots/11-vehicles-close.jpg" alt="Three-wheel tuk-tuk" width="49%">
  <img src="docs/screenshots/13-tuk-front.jpg" alt="Egyptian tuk-tuk with a banner over the windshield" width="49%">
  <img src="docs/screenshots/50-real-cars.jpg" alt="Real 3D car models in the game" width="49%">
  <img src="docs/screenshots/51-seated-ferrari.jpg" alt="Robot driving a supercar" width="49%">
  <img src="docs/screenshots/31-plaza-wide.jpg" alt="The square tiled plaza with the parkour course and garage" width="49%">
  <img src="docs/screenshots/32-driving-hud.jpg" alt="Driving HUD with speed and RPM gauges" width="49%">
  <img src="docs/screenshots/33-auto-garage.jpg" alt="Auto garage mode" width="49%">
  <img src="docs/screenshots/20-meadow.jpg" alt="Green meadow with trees, the highway and Garage B" width="49%">
  <img src="docs/screenshots/22-desert.jpg" alt="Desert with palms and cacti" width="49%">
  <img src="docs/screenshots/25-seated-super.jpg" alt="Robot seated in the open-cockpit supercar" width="49%">
  <img src="docs/screenshots/14-seated-tuk.jpg" alt="The robot seated inside the tuk-tuk, legs and hands visible" width="49%">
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
  - **Wheels:** they spin and steer.
  - **Paint:** press **C** or the Paint button while driving to change the colour.
  - **Sound:** each car has its own. Electric cars use a motor whine and inverter tone that rise with speed (no gear shifts); the Taycan gets a fuller, sci-fi sound. Petrol and diesel cars have a geared engine, and the tuk-tuk putters.
- **Day / night** lighting (button or key `N`) and a **Volume** panel with separate sliders for sound effects and radio/music (saved in the browser).
- **A city world**: a road grid with avenues, crossings, buildings and glass towers, palm parks, Robo Square with its fountain, the covered parking garage, and Coral Beach by the ocean
- **Quran radio** (no songs): one mixed station plus one station per reciter (Alafasy, Abdulbasit, Minshawi, Husary, Al-Ghamdi, Al-Muaiqly, As-Sudais, Ash-Shuraim, Rifai), bundled offline in `radio/quran/`. Plays by default when you get in; add your own files via `radio/playlist.json`
- Each vehicle has its own engine (gears and revs), horn, door, start and crash sound — the tuk-tuk putters, the pickup clatters like a diesel
- Engine sound that follows your speed (tuk-tuk putters), tyre screech, reverse beep, crash sound with sparks, smoke and camera shake, headlights
- The robot climbs in with an animation and sits visibly inside the (see-through) vehicle
- **Auto garage** (`G` or the AUTO button): vehicles arrive, park, and leave on their own, one after another — ideal for demoing to an examiner
- **Driving mode UI**: while driving, the robot buttons give way to Exit / Brake / Horn and a dashboard (speed, RPM, gear) appears in the top corner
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
| `Space` | Jump |
| `E` / `R` / `T` | Wave / Dance / Spin |
| `M` / `F` | Mute / Fullscreen |
| `Enter` (or `P`) | Get in / out of the nearest vehicle |
| `W` `S` `A` `D` / joystick (while driving) | Gas, brake / reverse, steer |
| `H` | Horn |
| `R` / `[` `]` | Car radio on/off / change station |
| Mouse | Drag = orbit, wheel = zoom, click = inspect a part |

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
