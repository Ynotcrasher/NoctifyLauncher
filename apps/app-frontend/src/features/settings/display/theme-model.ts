export type BackgroundKind = 'stars' | 'image' | 'video'
export type ThemeFont = 'system' | 'segoe' | 'mono'

export interface MoonTheme {
	enabled: boolean
	accent: string
	surface: string
	text: string
	opacity: number
	blur: number
	radius: number
	shade: number
	motion: boolean
	pauseUnfocused: boolean
	font: ThemeFont
	background: BackgroundKind
	image: string
}

export const MAX_IMAGE_DATA = 2_500_000
export const MAX_VIDEO_BYTES = 24 * 1024 * 1024
export const MAX_PACK_BYTES = 36 * 1024 * 1024
export const defaults: MoonTheme = {
	enabled: true, accent: '#a8afff', surface: '#161823', text: '#eef0ff',
	opacity: 85, blur: 0, radius: 14, shade: 22, motion: true, pauseUnfocused: true,
	font: 'system', background: 'stars', image: '',
}

export const presets = {
	angel: { accent: '#91baff', surface: '#081221', text: '#eef5ff', opacity: 77, blur: 0, radius: 16, shade: 26 },
	obsidian: { accent: '#d3d7e3', surface: '#101116', text: '#f5f6fa', opacity: 88, blur: 0, radius: 12, shade: 35 },
	afterlife: { accent: '#91c5ff', surface: '#071a2c', text: '#e9f4ff', opacity: 80, blur: 0, radius: 18, shade: 28 },
} satisfies Record<string, Partial<MoonTheme>>

const color = /^#[0-9a-f]{6}$/i
const jpeg = /^data:image\/jpeg;base64,[A-Za-z0-9+/]+={0,2}$/
export const videoTypes = ['video/mp4', 'video/webm'] as const
const number = (v: unknown, fallback: number, min: number, max: number) =>
	typeof v === 'number' && Number.isFinite(v) ? Math.min(max, Math.max(min, Math.round(v))) : fallback
const hex = (v: unknown, fallback: string) => typeof v === 'string' && color.test(v) ? v : fallback
const bool = (v: unknown, fallback: boolean) => typeof v === 'boolean' ? v : fallback

export function normalizeTheme(input: unknown): MoonTheme {
	const v = input && typeof input === 'object' ? input as Record<string, unknown> : {}
	const image = typeof v.image === 'string' && v.image.length <= MAX_IMAGE_DATA && jpeg.test(v.image) ? v.image : ''
	const background = v.background === 'video' ? 'video' : v.background === 'stars' ? 'stars' : image ? 'image' : 'stars'
	return {
		enabled: bool(v.enabled, defaults.enabled), accent: hex(v.accent, defaults.accent),
		surface: hex(v.surface, defaults.surface), text: hex(v.text, defaults.text),
		opacity: number(v.opacity, defaults.opacity, 50, 100), blur: number(v.blur, defaults.blur, 0, 20),
		radius: number(v.radius, defaults.radius, 4, 24), shade: number(v.shade, defaults.shade, 0, 80),
		motion: bool(v.motion, defaults.motion), pauseUnfocused: bool(v.pauseUnfocused, defaults.pauseUnfocused),
		font: v.font === 'segoe' || v.font === 'mono' ? v.font : 'system', background, image,
	}
}

export function validVideo(blob: Blob): boolean {
	return blob.size > 0 && blob.size <= MAX_VIDEO_BYTES && videoTypes.some(type => blob.type === type)
}

export function parsePack(raw: string): { theme: MoonTheme; video: Blob | null } {
	if (raw.length > MAX_PACK_BYTES) throw new Error('size')
	const pack = JSON.parse(raw)
	if (!pack || pack.format !== 'noctify.moonrise' || pack.version !== 2 || !pack.theme || typeof pack.theme !== 'object') throw new Error('format')
	const theme = normalizeTheme(pack.theme)
	let video: Blob | null = null
	if (theme.background === 'video') {
		if (typeof pack.video !== 'string') throw new Error('video')
		const match = /^data:(video\/(?:mp4|webm));base64,([A-Za-z0-9+/]+={0,2})$/.exec(pack.video)
		if (!match || match[2].length > Math.ceil(MAX_VIDEO_BYTES / 3) * 4) throw new Error('video')
		const decoded = atob(match[2])
		const data = Uint8Array.from(decoded, c => c.charCodeAt(0))
		video = new Blob([data], { type: match[1] })
		if (!validVideo(video)) throw new Error('video')
	}
	return { theme, video }
}
