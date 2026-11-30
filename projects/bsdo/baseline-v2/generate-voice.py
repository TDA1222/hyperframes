"""Resume local Southern Vietnamese male narration after model access is enabled.

Run with /workspace/scratch/bsdo-voice-env/bin/python generate-voice.py.
Nothing in this script renders video or spends hosted generation credits.
Inspect the downloaded model's license before use in a published commercial film.
"""
from pathlib import Path
import json, os

PROJECT = Path(__file__).resolve().parent
os.environ.setdefault('HF_HOME', '/workspace/scratch/bsdo-voice-model-cache')
os.environ.setdefault('XDG_CACHE_HOME', '/workspace/scratch/bsdo-voice-runtime-cache')

def main():
    import numpy as np
    import soundfile as sf
    from vieneu import Vieneu

    request = json.loads((PROJECT / 'narration.json').read_text())
    output = PROJECT / 'assets' / 'voice'
    output.mkdir(exist_ok=True)
    # Bundled preset metadata identifies Minh Triết as male, Southern, news style.
    tts = Vieneu(backend='onnx', precision='fp32')
    metadata = {'voice': 'Minh Triết', 'region': 'Nam', 'gender': 'male', 'scenes': []}
    absolute = 0.0
    subtitle = []
    full = []
    sample_rate = None
    for scene in request['scenes']:
        relative = float(scene['lead'])
        entry = {'id': scene['id'], 'start': absolute, 'lines': []}
        for item in scene['lines']:
            path = output / (item['id'] + '.wav')
            if not path.exists():
                audio = tts.infer(item['text'], voice='Minh Triết')
                tts.save(audio, str(path))
            audio, rate = sf.read(path)
            if audio.ndim > 1:
                audio = audio.mean(axis=1)
            sample_rate = rate if sample_rate is None else sample_rate
            if sample_rate != rate:
                raise ValueError('Narration sample rates differ')
            # Remove only excess generated silence; preserve a short natural margin.
            audible = np.flatnonzero(np.abs(audio) > 0.004)
            if len(audible):
                audio = audio[max(0, audible[0] - int(rate*.04)):min(len(audio), audible[-1]+int(rate*.12))]
            sf.write(path, audio, rate)
            duration = len(audio)/rate
            row = {'id':item['id'], 'path':str(path.relative_to(PROJECT)), 'local_start':relative,
                   'start':absolute+relative, 'duration':duration,
                   'text':item.get('display', item['text'])}
            entry['lines'].append(row)
            subtitle.append(row)
            relative += duration + float(item.get('gap_after', .15))
            print(item['id'], f'{duration:.3f}s', flush=True)
        entry['duration'] = relative
        metadata['scenes'].append(entry)
        absolute += relative
        (PROJECT/'voice-timings.json').write_text(json.dumps(metadata,ensure_ascii=False,indent=2))
    metadata['duration'] = absolute
    (PROJECT/'voice-timings.json').write_text(json.dumps(metadata,ensure_ascii=False,indent=2))
    mix = np.zeros(int(np.ceil(absolute*sample_rate)), dtype=np.float32)
    for row in subtitle:
        audio, rate = sf.read(PROJECT/row['path'])
        start = int(round(row['start']*rate))
        mix[start:start+len(audio)] += audio
    sf.write(output/'narration-full.wav', mix, sample_rate)
    def stamp(t):
        ms=round(t*1000)
        return f'{ms//3600000:02}:{ms//60000%60:02}:{ms//1000%60:02},{ms%1000:03}'
    (PROJECT/'BSDO_V2_Loi_Doc.srt').write_text('\n\n'.join(
        f'{i+1}\n{stamp(r["start"])} --> {stamp(r["start"]+r["duration"])}\n{r["text"]}'
        for i,r in enumerate(subtitle))+'\n')
    request['status']='generated_pending_animation_retiming'
    request['voice_preset']='Minh Triết'
    (PROJECT/'narration.json').write_text(json.dumps(request,ensure_ascii=False,indent=2))
    print(f'Voice generated: {absolute:.3f}s. Retime animation to voice-timings.json before rendering.')

if __name__ == '__main__':
    main()
