import { reactive, watch } from 'vue'

import { defaults, MAX_IMAGE_DATA, MAX_PACK_BYTES, normalizeTheme, parsePack, type MoonTheme, validVideo } from './theme-model'
import './moonrise.css'

export { defaults, presets } from './theme-model'
const key = 'noctify.moonrise.v2'
const previousKey = 'noctify.moonrise.v1'
export const status = reactive<{ error: '' | 'storage' | 'image' | 'video' | 'import'; busy: boolean }>({ error: '', busy: false })

function initialTheme(): MoonTheme {
	try {
		return normalizeTheme(JSON.parse(localStorage.getItem(key) ?? localStorage.getItem(previousKey) ?? '{}'))
	} catch {
		status.error = 'storage'
		return { ...defaults }
	}
}

export const moon = reactive(initialTheme())
const root = document.documentElement
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)')
let gameRunning = false
let video: HTMLVideoElement | null = null
let videoUrl = ''
let activeMediaId = 0

function database(): Promise<IDBDatabase> {
	return new Promise((resolve, reject) => {
		const request = indexedDB.open('noctify-moonrise', 1)
		request.onupgradeneeded = () => request.result.createObjectStore('media')
		request.onsuccess = () => resolve(request.result)
		request.onerror = () => reject(request.error)
	})
}

async function readVideo(): Promise<Blob | null> {
	const db = await database()
	try {
		return await new Promise((resolve, reject) => {
			const tx = db.transaction('media', 'readonly')
			const request = tx.objectStore('media').get('wallpaper')
			request.onsuccess = () => resolve(request.result instanceof Blob ? request.result : null)
			request.onerror = () => reject(request.error)
			tx.onabort = () => reject(tx.error)
		})
	} finally { db.close() }
}

async function storeVideo(blob: Blob | null): Promise<void> {
	const db = await database()
	try {
		await new Promise<void>((resolve, reject) => {
			const tx = db.transaction('media', 'readwrite')
			const store = tx.objectStore('media')
			if (blob) store.put(blob, 'wallpaper')
			else store.delete('wallpaper')
			tx.oncomplete = () => resolve()
			tx.onerror = () => reject(tx.error)
			tx.onabort = () => reject(tx.error)
		})
	} finally { db.close() }
}

function syncPlayback() {
	const stopped = !moon.motion || reducedMotion.matches || gameRunning || document.hidden ||
		(moon.pauseUnfocused && !document.hasFocus())
	root.classList.toggle('still', stopped)
	if (!video) return
	if (stopped || !moon.enabled || moon.background !== 'video') video.pause()
	else void video.play().catch(() => {})
}

function removeVideo() {
	activeMediaId++
	root.classList.remove('moonrise-video')
	if (video) {
		video.pause()
		video.removeAttribute('src')
		video.load()
		video.remove()
		video = null
	}
	if (videoUrl) URL.revokeObjectURL(videoUrl)
	videoUrl = ''
}

async function mountVideo() {
	removeVideo()
	if (!moon.enabled || moon.background !== 'video') return
	const requestId = activeMediaId
	try {
		const blob = await readVideo()
		if (requestId !== activeMediaId) return
		if (!blob || !validVideo(blob)) throw new Error('video')
		videoUrl = URL.createObjectURL(blob)
		const element = document.createElement('video')
		element.className = 'noctify-wallpaper-video'
		element.muted = true
		element.defaultMuted = true
		element.loop = true
		element.playsInline = true
		element.preload = 'metadata'
		element.setAttribute('aria-hidden', 'true')
		element.addEventListener('loadeddata', () => {
			if (video !== element) return
			root.classList.add('moonrise-video')
			syncPlayback()
		})
		element.addEventListener('error', () => {
			if (video !== element) return
			removeVideo()
			status.error = 'video'
		})
		video = element
		element.src = videoUrl
		document.body.prepend(element)
		syncPlayback()
	} catch {
		if (requestId === activeMediaId) status.error = 'video'
	}
}

function applyTheme() {
	const m = normalizeTheme(moon)
	root.classList.toggle('moonrise', m.enabled)
	const style = root.style
	style.setProperty('--moon', m.accent)
	style.setProperty('--moon-surface', m.surface)
	style.setProperty('--moon-text', m.text)
	style.setProperty('--density', m.opacity + '%')
	style.setProperty('--glass', m.blur && !gameRunning ? 'blur(' + m.blur + 'px)' : 'none')
	style.setProperty('--moon-radius', m.radius + 'px')
	style.setProperty('--moon-shade', m.shade / 100 + '')
	style.setProperty('--moon-font', m.font === 'mono' ? 'Consolas, monospace' : m.font === 'segoe' ? 'Segoe UI, sans-serif' : 'system-ui, sans-serif')
	style.setProperty('--wall', m.background !== 'stars' && m.image ? 'url("' + m.image + '")' : 'none')
	syncPlayback()
}

export function setGameRunning(running: boolean) {
	gameRunning = running
	applyTheme()
}

document.addEventListener('visibilitychange', syncPlayback)
window.addEventListener('focus', syncPlayback)
window.addEventListener('blur', syncPlayback)
reducedMotion.addEventListener('change', syncPlayback)

watch(moon, () => {
	applyTheme()
	try { localStorage.setItem(key, JSON.stringify(normalizeTheme(moon))) }
	catch { status.error = 'storage' }
}, { immediate: true })
watch(() => [moon.enabled, moon.background], () => void mountVideo(), { immediate: true })

async function imageData(file: Blob): Promise<string> {
	if (file.size > 20_000_000 || !['image/png', 'image/jpeg', 'image/webp'].includes(file.type)) throw new Error('image')
	const src = URL.createObjectURL(file)
	try {
		const img = new Image()
		img.src = src
		await img.decode()
		const scale = Math.min(1, 2560 / img.width, 1440 / img.height)
		const canvas = document.createElement('canvas')
		canvas.width = Math.max(1, Math.round(img.width * scale))
		canvas.height = Math.max(1, Math.round(img.height * scale))
		const ctx = canvas.getContext('2d')
		if (!ctx) throw new Error('image')
		ctx.drawImage(img, 0, 0, canvas.width, canvas.height)
		for (const quality of [.91, .8, .68, .5]) {
			const value = canvas.toDataURL('image/jpeg', quality)
			if (value.length < MAX_IMAGE_DATA) return value
		}
		throw new Error('image')
	} finally { URL.revokeObjectURL(src) }
}

function dataUrl(blob: Blob): Promise<string> {
	return new Promise((resolve, reject) => {
		const reader = new FileReader()
		reader.onload = () => typeof reader.result === 'string' ? resolve(reader.result) : reject(new Error('file'))
		reader.onerror = () => reject(reader.error)
		reader.readAsDataURL(blob)
	})
}

async function operation(error: typeof status.error, action: () => Promise<void>) {
	if (status.busy) return
	status.busy = true
	status.error = ''
	try { await action() }
	catch { status.error = error }
	finally { status.busy = false }
}

export function selectImage(file: File) {
	return operation('image', async () => {
		const image = await imageData(file)
		moon.image = image
		moon.background = 'image'
	})
}

export function selectVideo(file: File) {
	return operation('video', async () => {
		if (!validVideo(file)) throw new Error('video')
		await storeVideo(file)
		moon.background = 'video'
		await mountVideo()
	})
}

export function resetTheme() {
	return operation('storage', async () => {
		Object.assign(moon, defaults)
		await storeVideo(null)
	})
}

export function exportTheme() {
	return operation('storage', async () => {
		const theme = normalizeTheme(moon)
		const media = theme.background === 'video' ? await readVideo() : null
		if (theme.background === 'video' && (!media || !validVideo(media))) throw new Error('video')
		const pack = JSON.stringify({ format: 'noctify.moonrise', version: 2, theme, video: media ? await dataUrl(media) : null })
		const url = URL.createObjectURL(new Blob([pack], { type: 'application/json' }))
		const anchor = document.createElement('a')
		anchor.href = url
		anchor.download = 'Noctify-Moonrise.json'
		document.body.append(anchor)
		anchor.click()
		anchor.remove()
		setTimeout(() => URL.revokeObjectURL(url), 1000)
	})
}

export function importTheme(file: File) {
	return operation('import', async () => {
		if (file.size > MAX_PACK_BYTES) throw new Error('size')
		const pack = parsePack(await file.text())
		await storeVideo(pack.video)
		Object.assign(moon, pack.theme)
		await mountVideo()
	})
}
