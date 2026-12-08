# Recorded wooden chess pieces

Chess and xiangqi use separate sound sets. Both are bundled locally and contain
real recorded impacts rather than synthesized tones.

## Xiangqi — original set

These are recordings by **el_boss**, from the **Chess Puzzle Blitz SFX** pack on
Freesound, published November 25, 2020 under **CC0 1.0 Universal**:
https://creativecommons.org/publicdomain/zero/1.0/

| Local file | Original recording | Source |
| --- | --- | --- |
| `move.wav` | Piece Placement.mp3 — recorded on a wooden board | https://freesound.org/people/el_boss/sounds/546119/ |
| `capture.wav` | Piece Capture.mp3 — recorded on a wooden board | https://freesound.org/people/el_boss/sounds/546120/ |
| `slide.wav` | Piece Slide.mp3 — a chess piece sliding on a board | https://freesound.org/people/el_boss/sounds/546118/ |

Downloaded December 8, 2026 from Freesound's public high-quality MP3 previews:

- https://cdn.freesound.org/previews/546/546119_9129912-hq.mp3
- https://cdn.freesound.org/previews/546/546120_9129912-hq.mp3
- https://cdn.freesound.org/previews/546/546118_9129912-hq.mp3

Processing: decoded to mono 44.1 kHz, 16-bit PCM WAV for reliable short-sample
playback across browsers. Applied gain of 2.5 (move), 0.85 (capture), and 2.5
(slide), with a 1 ms fade-in. No synthesized tones or added reverb.

Reproduce from each downloaded source using FFmpeg (substitute NAME and GAIN):

```sh
ffmpeg -i NAME-hq.mp3 -ac 1 -ar 44100 -af 'volume=GAIN,afade=t=in:d=0.001' -c:a pcm_s16le NAME.wav
```

The three xiangqi files total about 61 KB. They ship with the application; playback
does not contact Freesound, Chess.com, or Lichess. Runtime gain/rate variation
adds a small natural difference between contacts. All end/error feedback is
composed from these recordings as well.

## Chess — deep wooden contacts

The five recordings in `chess/` are isolated contacts from **Chess_foley.mp3**
by **Amatsuuu**, published April 22, 2022 under **CC0 1.0 Universal**.
The author describes recording chess pieces hitting a wooden table and board.

- Source: https://freesound.org/people/Amatsuuu/sounds/629181/
- License: https://creativecommons.org/publicdomain/zero/1.0/
- Downloaded December 8, 2026:
  https://cdn.freesound.org/previews/629/629181_13772767-hq.mp3

Selected isolated, unclipped contacts with a deep wooden body. Processing:
mono 44.1 kHz; 65 Hz high-pass to remove low rumble; 2.8 kHz low-pass to soften
sharp clicks; 0.5 ms fade-in; peak normalization; PCM16 WAV.
The latest revision preserves the initial impact, then damps the wooden decay
to make each contact short and firm: hold the first 22 ms (move) / 25 ms
(capture), multiply the remaining waveform by `exp(-(t - hold) / decay)` with
18 ms / 22 ms decay constants, and finish with an 8 ms half-cosine fade to zero.
This changes the duration/envelope only; the initial impact and low wooden
pitch remain intact. Xiangqi files and playback settings are unchanged.
No generated bass, oscillators, pitch shifting, or artificial reverberation.

| File | Start in source (s) | Duration (s) | Gain after filtering | Peak |
| --- | ---: | ---: | ---: | ---: |
| `chess/move-1.wav` | 3.133408 | 0.095 | 1.595126 | 0.74 |
| `chess/move-2.wav` | 9.025472 | 0.095 | 0.878588 | 0.74 |
| `chess/move-3.wav` | 18.363839 | 0.095 | 1.280173 | 0.74 |
| `chess/capture-1.wav` | 12.415993 | 0.110 | 1.138331 | 0.82 |
| `chess/capture-2.wav` | 23.562093 | 0.110 | 0.955054 | 0.82 |

There are three different move contacts and two firmer capture contacts.
Selection avoids repeating the same contact consecutively. Check and end
feedback use the capture recordings; error feedback uses a quieter placement.
Xiangqi continues using the original three files, including all local/online
game and puzzle feedback. The five chess WAVs total about 45 KB.
