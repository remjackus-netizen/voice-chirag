export interface Clip { id: string; url: string; srtUrl: string | null; certificateUrl: string; ext: 'mp3' | 'wav'; seconds: number; chars: number; billedChars: number; remainingChars: number; paidFrom: 'credits' | 'plan'; creditLineRequired: boolean }
export interface TtsOptions { text: string; lang?: string; voice?: string; speed?: number; emotion?: number }
export class VoiceChiragError extends Error { status: number; body: unknown }
export class VoiceChirag {
  constructor(opts?: { apiKey?: string; baseUrl?: string });
  tts(opts: TtsOptions): Promise<Clip>;
  voices(lang?: string): Promise<{ voices: Array<{ id: string; lang: string; name: string; style: string; category: string; premium: boolean; minutesMultiplier: number; gender: 'f' | 'm' | null }> }>;
  usage(): Promise<Record<string, unknown> & { credits: number }>;
  speak(opts: TtsOptions): Promise<{ clip: Clip; audio: Uint8Array; srt: string | null }>;
}
export default VoiceChirag;
