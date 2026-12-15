# Verify a narrated video

## Probe the rendered file itself

- Inspect the final rendered file with `ffprobe` through `muse.exec` before delivering it, and confirm it carries an audio stream beside the video stream with a duration that matches the picture. A template demo, a muted export and a failed mux all render a valid looking file with no voice in it.

- Check the audio that is actually in the file, not the voice file you meant to mux in. Every check below runs on the rendered output the user will open.

## Check the voice is audible and complete

- Measure silence in the rendered audio, covering the opening seconds and the whole track, with the `silencedetect` filter in `ffmpeg` through `muse.exec`. The first line must be audible near the start, not swallowed by a lead in, a fade or a misaligned segment.

- Transcribe the rendered audio and compare it with the script line by line. A missing, duplicated or garbled line shows in the transcript even when the track sounds present.

- Listen to a sample when delivery quality is the point of the piece, such as a cloned voice or expressive narration, and judge pauses, stutter and emphasis there. A transcript cannot show a voice reading without feeling, so settle voice choice on a short sample before rendering the full piece when the voice is unproven.

## Check voice against scene and subtitles

- Lay the narration segments beside the shot list with their timestamps, and confirm each line plays over the scene it describes. Cutting scenes to equal lengths while lines run to their own lengths guarantees drift.

- Extract a frame from the middle of each narration segment and check it shows the subject that line names. The frame check catches a mismatch that timestamps alone can hide.

- Confirm subtitle timing follows the narration segments in the rendered file, so the words on screen are the words being spoken at that moment.

## Report the result

- Name the checks you ran on the rendered file, covering the audio stream, the first line, the transcript comparison and the scene alignment. Keep the claim exactly as wide as those checks.

- Say plainly which quality judgment still needs the user's ears, such as whether a voice carries enough feeling. Deliver that as an open question, not inside a claim that the video is finished.

## Available connectors

- Use `muse.connector_search` to find other connectors and `muse.skill_search` to find related skills.

- If nothing here fits, look on the web for a maintained API or MCP server and set it up with [Custom Connectors and MCPs](/opt/muse/skills/custom-connector-setup/SKILL.md), or build a custom connector.

## Alternatives for better results

- Build the edit from the narration timing outward, placing scene cuts on segment boundaries, instead of fitting voice into a fixed scene grid afterward.

- Keep the script, segment timestamps and shot list in one small table while editing, so alignment is checked as you cut rather than reconstructed at the end.

- Render a short sample with the first two lines before the full piece when the voice, template or mux path is new. A silent or mismatched sample costs seconds to fix.
