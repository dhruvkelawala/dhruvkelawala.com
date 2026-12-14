let context: AudioContext | undefined

// Tiny synthesized intervals. Create the audio graph only on explicit opt-in.
export function chime(notes: number[]) {
  if (!window.AudioContext) return
  const audio = context ??= new AudioContext()
  void audio.resume()
  notes.forEach((note, i) => {
    const wave = audio.createOscillator()
    const envelope = audio.createGain()
    const start = audio.currentTime + .077 * i
    wave.type = 'triangle'
    wave.frequency.value = note
    envelope.gain.setValueAtTime(.001, start)
    envelope.gain.exponentialRampToValueAtTime(.095, start + .012)
    envelope.gain.exponentialRampToValueAtTime(.001, start + .29)
    wave.connect(envelope).connect(audio.destination)
    wave.start(start)
    wave.stop(start + .3)
  })
}
