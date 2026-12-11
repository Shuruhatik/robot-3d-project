# 3D Robot

> 🎓 **University project** — Borg El Arab Technological University · *جامعة برج العرب التكنولوجية*

**[▶ Play it live](https://robot-3d-project.vercel.app/)**

An interactive 3D robot built with [Three.js](https://threejs.org/): a robot made of separate parts that walks, sprints, jumps over parkour obstacles, changes skins, and dances to a song. No build step — open `index.html`.

<p align="center">
  <img src="docs/screenshots/01-hero.jpg" alt="The robot in the arena" width="49%">
  <img src="docs/screenshots/04-dance-taqib.jpg" alt="Egyptian street-dance move (taqib)" width="49%">
  <img src="docs/screenshots/03-parkour-course.jpg" alt="Parkour course" width="49%">
  <img src="docs/screenshots/06-customize.jpg" alt="Skin customizer" width="49%">
  <img src="docs/screenshots/07-explode.jpg" alt="Exploded parts view" width="49%">
  <img src="docs/screenshots/05-dance-kick.jpg" alt="Dance finale pose" width="49%">
</p>

## Features

- Articulated robot (head, torso, arms, legs) with real joints; click any part to learn what it does
- Virtual joystick + keyboard, sprint, physics jump, vault and climb
- Parkour course (stairs, box climb, vault walls, sprint hops) with a minimap
- Skin customizer: colors, outfits, presets, skins saved in `localStorage`
- Egyptian street-dance (mahraganat) choreography synced to the song's detected beat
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

**١٣. إيه اللي ممكن نطوّره؟**
لعب جماعي أونلاين، شخصيات وحركات أكتر، أماكن باركور جديدة، ونقاط ومراحل.

**١٤. استعنتوا بأدوات ذكاء اصطناعي؟** *(إجابة مقترحة — عدّلوها حسب الحقيقة)*
أيوه، استعنّا بأداة ذكاء اصطناعي (Claude Code) في كتابة الكود. إحنا اللي حددنا الفكرة والحركات والتصميم، وراجعنا وجرّبنا وعدّلنا لحد ما وصلنا للنتيجة، وفاهمين طريقة عمل كل جزء.

</div>
