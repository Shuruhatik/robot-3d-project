# 3D model credits

All car models in `cars/` come from Sketchfab. Each one is used under the licence its author chose, listed below.
Several are **NC (non-commercial)**: fine for this university project, not for selling.

Changes made for this project:
- converted to a single `.glb` with Draco mesh compression
- textures resized to 1024 px
- meshes simplified by about 50%
- body paint recoloured in the game (the paint colour can be changed while driving)
- each model scaled uniformly to the real car's length (1.9 world units per metre)

| File | Model | Author | Licence |
|---|---|---|---|
| `cars/xiaomi-su7.glb` | [Xiaomi SU7 Max (2024)](https://sketchfab.com/3d-models/db30dd1e254243b4ba002c6ce65df052) | ddiaz-design | [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/) |
| `cars/byd-seal.glb` | [BYD Seal (2024)](https://sketchfab.com/3d-models/2e82d2aaaa3d47debf39b1160d3fe376) | ddiaz-design | CC BY-NC-SA 4.0 |
| `cars/porsche-taycan.glb` | [Porsche Taycan Turbo GT (2025)](https://sketchfab.com/3d-models/4e1abafe7cf5413587a421377624ba08) | ddiaz-design | CC BY-NC-SA 4.0 |
| `cars/byd-atto3.glb` | [BYD Atto 3 (2024)](https://sketchfab.com/3d-models/f7ef899186d445d48e4781ddfc84fddc) | ddiaz-design | CC BY-NC-SA 4.0 |
| `cars/byd-u8.glb` | [BYD Yangwang U8 (2023)](https://sketchfab.com/3d-models/a4990ac098274cb0ae1bc4ddcb977950) | ddiaz-design | CC BY-NC-SA 4.0 |
| `cars/hyundai-elantra.glb` | [Hyundai Elantra N (2024)](https://sketchfab.com/3d-models/4ba1b1b0eb844e318cc708ada1f2f51f) | ddiaz-design | CC BY-NC-SA 4.0 |
| `cars/hyundai-ioniq5.glb` | [Hyundai Ioniq 5 N (2024)](https://sketchfab.com/3d-models/8d16325eb7974a948627b3cd77f30f52) | ddiaz-design | [CC BY-NC 4.0](https://creativecommons.org/licenses/by-nc/4.0/) |
| `cars/toyota-fortuner.glb` | [Toyota Fortuner (2015)](https://sketchfab.com/3d-models/663a6ab1ca4248acb3d0468cb23ad52b) | BHP3D | [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) |
| `cars/tuk-tuk.glb` | [Tuk Tuk Rikshaw](https://sketchfab.com/3d-models/0bdfdf97a0f248008806840f7188367c) | alnmathew | CC BY 4.0 |

Under the ShareAlike (SA) licences, these modified models are shared under the same CC BY-NC-SA 4.0 licence.
Car brand names and designs belong to their makers. This project is not affiliated with them.

The loaders in `lib/` are from three.js r128 (MIT). That covers GLTFLoader, DRACOLoader and the Draco decoder.
