"""Build the editable Hyperframes root and motion clock from measured V4 voice cues."""

import json
import math
from pathlib import Path

ROOT = Path(__file__).resolve().parent
FPS = 30
TITLE_FRAMES = 30


def seconds(frames):
    return frames / FPS


def number(value):
    return f"{value:.6f}".rstrip("0").rstrip(".")


def start_and_duration(start, duration):
    return f'data-start="{number(start)}" data-duration="{number(duration)}"'


def audio(id_, path, start, duration, track, role, volume=1):
    timing = start_and_duration(start, duration)
    return (
        f'    <audio id="{id_}" class="clip" src="{path}" {timing} data-track-index="{track}" '
        f'data-track-kind="audio" data-audio-role="{role}" data-volume="{volume}"></audio>'
    )


def main():
    voice = json.loads((ROOT / "voice-timings.json").read_text())
    clips, effects, scenes = [], [], {}
    at_frame = 0
    for voice_scene in voice["scenes"]:
        scene = voice_scene["id"]
        name = f"scene-{scene:02}"
        title_frames = 0 if scene == 10 else TITLE_FRAMES
        preroll_frames = {6: 20, 10: 11}.get(scene, 4)
        tail_frames = {9: 20, 10: 54}.get(scene, 11)
        voice_in = seconds(title_frames + preroll_frames)
        length = voice_scene["duration"]
        frames = title_frames + preroll_frames + math.ceil(length * FPS) + tail_frames
        start, duration = seconds(at_frame), seconds(frames)
        timing = start_and_duration(start, duration)
        source = f"compositions/{name}.html"
        if not (ROOT / source).is_file() or not (ROOT / voice_scene["path"]).is_file():
            raise FileNotFoundError(f"Missing picture or voice for {name}")
        clips.append(
            f'    <div id="{name}" class="clip" data-composition-id="{name}" '
            f'data-composition-src="{source}" data-width="640" data-height="360" {timing} '
            'data-track-index="0" data-track-kind="graphics"></div>'
        )
        clips.append(audio(f"voice-{scene:02}", voice_scene["path"], start + voice_in, length, 1, "voice"))
        cues = {
            key: {"at": round(voice_in + cue["offset"], 6), "duration": cue["duration"]}
            for key, cue in voice_scene["cues"].items()
        }
        scenes[scene] = {"start": start, "duration": duration, "cut": seconds(title_frames),
                         "voice_start": voice_in, "voice_end": round(voice_in + length, 6), "cues": cues}
        if scene in (4, 6, 10):
            cue, offset, filename, effect_length = {
                4: ("volume", 0, "pop", 0.25),
                6: ("details", -0.25, "click-soft", 0.20),
                10: ("tagline", 0, "chime", 1.15),
            }[scene]
            effects.append(audio(f"sfx-{scene:02}", f"assets/{filename}.mp3",
                                 start + cues[cue]["at"] + offset, effect_length, 2, "sfx", 0.10))
        at_frame += frames

    duration = seconds(at_frame)
    (ROOT / "timeline.json").write_text(
        json.dumps({"fps": FPS, "frames": at_frame, "duration": duration, "scenes": scenes}, indent=2) + "\n"
    )
    (ROOT / "assets/cues.js").write_text("window.bsdoCues = " + json.dumps(scenes, indent=2) + ";\n")
    (ROOT / "index.html").write_text(
        '<!doctype html>\n<html lang="vi">\n<head>\n'
        '  <meta charset="utf-8">\n'
        '  <meta name="viewport" content="width=640, height=360">\n'
        '  <title>BSDO Business Platform · Nháp V4</title>\n'
        '  <link rel="stylesheet" href="assets/style.css">\n'
        '  <script src="assets/gsap.min.js"></script>\n'
        '  <script src="assets/cues.js"></script>\n'
        '  <script src="assets/motion.js"></script>\n'
        '</head>\n<body>\n'
        f'  <div id="main" data-composition-id="main" data-width="640" data-height="360" '
        f'data-start="0" data-duration="{number(duration)}" data-fps="{FPS}">\n'
        + "\n".join(clips + effects) + "\n"
        '  </div>\n'
        f'  <script>window.bsdo.root({number(duration)});</script>\n'
        '</body>\n</html>\n', encoding="utf-8"
    )
    print(f"BSDO V4 · {at_frame} frames at {FPS} fps · {duration:.3f} s")


if __name__ == "__main__":
    main()
