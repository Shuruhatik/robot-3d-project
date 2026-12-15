# Radio audio

The in-game car radio plays **Quran recitations only** (no songs). The short surahs
(Al-Fatiha, Ad-Duha, Ash-Sharh, Al-Asr, Al-Kawthar, Al-Ikhlas, Al-Falaq, An-Nas)
were downloaded from the free recitation library at [mp3quran.net](https://mp3quran.net)
and re-encoded to small mono files so the project works fully offline.

| Folder | Reciter |
|---|---|
| `quran/afs` | Mishary Alafasy |
| `quran/basit` | Abdulbasit Abdulsamad |
| `quran/minsh` | Muhammad Siddiq Al-Minshawi |
| `quran/husr` | Mahmoud Khalil Al-Husary |
| `quran/s_gmd` | Saad Al-Ghamdi |
| `quran/maher` | Maher Al-Muaiqly |
| `quran/sds` | Abdulrahman As-Sudais |
| `quran/shur` | Saud Ash-Shuraim |
| `quran/mrifai` | Mahmoud Rifai |

All rights to the recordings remain with the reciters and their publishers; they are
used here for a non-commercial university project.

To add your own audio, put mp3 files in this folder and list their names in
`playlist.json` (for example `["my-track.mp3"]`); a "My playlist" station appears.
