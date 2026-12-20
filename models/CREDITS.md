# 3D model credits

All car and auto-rickshaw models in `cars/` come from the **mint.gg free 3D models** collection
(<https://github.com/mintdotgg/free-3d-models>), released under **CC0 1.0 (public domain)**, so no attribution is required (given here anyway).

Processing done for this project: wheels split out of the body mesh (so they spin and steer), textures resized to 1024 px, Draco mesh compression.
The supercars and the auto-rickshaw are single meshes in the source, so their wheels do not rotate.

| File | Model |
|---|---|
| `cars/black-sedan-car`, `silver-sedan-car`, `red-sedan-car`, `navy-blue-sedan-car`, `gold-hatchback-car`, `blue-electric-hatchback` | sedans / hatchbacks |
| `cars/black-suv`, `white-crossover-suv`, `blue-crossover-suv`, `silver-luxury-suv`, `yellow-taxi-van` | SUVs / crossovers / taxi van |
| `cars/single-cab-pickup-truck`, `electric-pickup-truck` | pickups |
| `cars/grand-tourer-coupe`, `luxury-coupe` | grand-tourer coupes |
| `cars/supercar`, `widebody-supercar` | supercars |
| `cars/auto-rickshaw` | Egyptian-style tuk-tuk |

The loaders in `lib/` (GLTFLoader, DRACOLoader and the Draco decoder) are from three.js r128 (MIT).
