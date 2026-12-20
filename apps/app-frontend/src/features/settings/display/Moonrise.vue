<script setup lang="ts">
import { defineMessages, useVIntl } from '@modrinth/ui'

import { exportTheme, importTheme, moon, presets, resetTheme, selectImage, selectVideo, status } from './moonrise'

const { formatMessage } = useVIntl()
const messages = defineMessages({
	title: { id: 'noctify.moonrise.title', defaultMessage: 'Moonrise Studio' },
	description: { id: 'noctify.moonrise.description', defaultMessage: 'Personalize the launcher. Every change previews instantly.' },
	enabled: { id: 'noctify.moonrise.enabled', defaultMessage: 'Custom appearance' },
	angel: { id: 'noctify.moonrise.preset.angel', defaultMessage: 'Angel' },
	obsidian: { id: 'noctify.moonrise.preset.obsidian', defaultMessage: 'Obsidian' },
	afterlife: { id: 'noctify.moonrise.preset.afterlife', defaultMessage: 'Afterlife' },
	background: { id: 'noctify.moonrise.background', defaultMessage: 'Background' },
	stars: { id: 'noctify.moonrise.stars', defaultMessage: 'Starfield' },
	image: { id: 'noctify.moonrise.image', defaultMessage: 'Choose image' },
	video: { id: 'noctify.moonrise.video', defaultMessage: 'Choose video' },
	mediaHint: { id: 'noctify.moonrise.media-hint', defaultMessage: 'JPG, PNG, WebP up to 20 MB · MP4, WebM up to 24 MiB. Videos play muted.' },
	accent: { id: 'noctify.moonrise.accent', defaultMessage: 'Accent' },
	surface: { id: 'noctify.moonrise.surface', defaultMessage: 'Panel color' },
	text: { id: 'noctify.moonrise.text', defaultMessage: 'Text color' },
	opacity: { id: 'noctify.moonrise.opacity', defaultMessage: 'Panel opacity' },
	blur: { id: 'noctify.moonrise.blur', defaultMessage: 'Glass blur' },
	radius: { id: 'noctify.moonrise.radius', defaultMessage: 'Corner radius' },
	shade: { id: 'noctify.moonrise.shade', defaultMessage: 'Background dimming' },
	font: { id: 'noctify.moonrise.font', defaultMessage: 'Font' },
	system: { id: 'noctify.moonrise.font.system', defaultMessage: 'System' },
	mono: { id: 'noctify.moonrise.font.mono', defaultMessage: 'Monospace' },
	motion: { id: 'noctify.moonrise.motion', defaultMessage: 'Animations' },
	pause: { id: 'noctify.moonrise.pause', defaultMessage: 'Pause when launcher loses focus' },
	performance: { id: 'noctify.moonrise.performance', defaultMessage: 'Video and decorative animations pause while Minecraft runs. Keep blur at zero for best performance.' },
	import: { id: 'noctify.moonrise.import', defaultMessage: 'Import theme' },
	export: { id: 'noctify.moonrise.export', defaultMessage: 'Export theme' },
	reset: { id: 'noctify.moonrise.reset', defaultMessage: 'Reset' },
	working: { id: 'noctify.moonrise.working', defaultMessage: 'Working…' },
	storageError: { id: 'noctify.moonrise.error.storage', defaultMessage: 'Could not save or export the theme. Check available storage.' },
	imageError: { id: 'noctify.moonrise.error.image', defaultMessage: 'Image could not be opened. Try a smaller JPG, PNG or WebP.' },
	videoError: { id: 'noctify.moonrise.error.video', defaultMessage: 'Video could not be opened. Try H.264 MP4 or WebM, up to 24 MiB.' },
	importError: { id: 'noctify.moonrise.error.import', defaultMessage: 'Invalid theme file or insufficient storage.' },
})

const errors = { storage: messages.storageError, image: messages.imageError, video: messages.videoError, import: messages.importError }
const choose = (event: Event, action: (file: File) => Promise<void>) => {
	const input = event.target as HTMLInputElement
	const file = input.files?.[0]
	input.value = ''
	if (file) void action(file)
}
</script>

<template>
	<section class="studio">
		<header class="studio-head">
			<div>
				<h2>{{ formatMessage(messages.title) }}</h2>
				<p>{{ formatMessage(messages.description) }}</p>
			</div>
			<label class="toggle"><input v-model="moon.enabled" type="checkbox" />{{ formatMessage(messages.enabled) }}</label>
		</header>
		<fieldset :disabled="status.busy" class="studio-body">
			<div class="preset-grid">
				<button v-for="(preset, name) in presets" :key="name" type="button" class="preset" :style="{ backgroundColor: preset.surface, color: preset.text, borderColor: preset.accent }" @click="Object.assign(moon, preset, { enabled: true })">
					<span class="sample" :style="{ backgroundColor: preset.accent }"></span>
					{{ formatMessage(messages[name]) }}
				</button>
			</div>
			<div class="setting-section">
				<h3>{{ formatMessage(messages.background) }}</h3>
				<div class="button-row">
					<button type="button" :aria-pressed="moon.background === 'stars'" @click="moon.background = 'stars'">{{ formatMessage(messages.stars) }}</button>
					<label class="file-button" :class="{ selected: moon.background === 'image' }">{{ formatMessage(messages.image) }}<input type="file" accept="image/png,image/jpeg,image/webp" @change="choose($event, selectImage)" /></label>
					<label class="file-button" :class="{ selected: moon.background === 'video' }">{{ formatMessage(messages.video) }}<input type="file" accept="video/mp4,video/webm" @change="choose($event, selectVideo)" /></label>
				</div>
				<p class="hint">{{ formatMessage(messages.mediaHint) }}</p>
			</div>
			<div class="color-grid">
				<label>{{ formatMessage(messages.accent) }}<input v-model="moon.accent" type="color" /></label>
				<label>{{ formatMessage(messages.surface) }}<input v-model="moon.surface" type="color" /></label>
				<label>{{ formatMessage(messages.text) }}<input v-model="moon.text" type="color" /></label>
			</div>
			<div class="range-grid">
				<label>{{ formatMessage(messages.opacity) }} <output>{{ moon.opacity }}%</output><input v-model.number="moon.opacity" type="range" min="50" max="100" /></label>
				<label>{{ formatMessage(messages.blur) }} <output>{{ moon.blur }}px</output><input v-model.number="moon.blur" type="range" min="0" max="20" /></label>
				<label>{{ formatMessage(messages.radius) }} <output>{{ moon.radius }}px</output><input v-model.number="moon.radius" type="range" min="4" max="24" /></label>
				<label>{{ formatMessage(messages.shade) }} <output>{{ moon.shade }}%</output><input v-model.number="moon.shade" type="range" min="0" max="80" /></label>
			</div>
			<label class="font-row">{{ formatMessage(messages.font) }}
				<select v-model="moon.font">
					<option value="system">{{ formatMessage(messages.system) }}</option>
					<option value="segoe">Segoe UI</option>
					<option value="mono">{{ formatMessage(messages.mono) }}</option>
				</select>
			</label>
			<label class="toggle"><input v-model="moon.motion" type="checkbox" />{{ formatMessage(messages.motion) }}</label>
			<label class="toggle"><input v-model="moon.pauseUnfocused" type="checkbox" />{{ formatMessage(messages.pause) }}</label>
			<p class="hint">{{ formatMessage(messages.performance) }}</p>
			<div class="button-row footer">
				<label class="file-button">{{ formatMessage(messages.import) }}<input type="file" accept=".json,application/json" @change="choose($event, importTheme)" /></label>
				<button type="button" @click="exportTheme">{{ formatMessage(messages.export) }}</button>
				<button type="button" @click="resetTheme">{{ formatMessage(messages.reset) }}</button>
			</div>
		</fieldset>
		<p v-if="status.busy" role="status">{{ formatMessage(messages.working) }}</p>
		<p v-if="status.error" role="alert" class="error">{{ formatMessage(errors[status.error]) }}</p>
	</section>
</template>

<style scoped>
.studio { margin: 0 0 1.5rem; padding: 1.35rem; border: 1px solid #ffffff24; border-radius: 18px; background: #101520f5; color: #eef5ff; accent-color: var(--moon); }
.studio-head { display: flex; justify-content: space-between; align-items: flex-start; gap: .75rem; flex-wrap: wrap; }
.studio h2 { margin: 0; font-size: 1.3rem; font-weight: 650; color: #fff; }
.studio p { margin: .35rem 0 0; color: #b6c4d9; font-size: .85rem; }
.studio-body { display: grid; gap: 1rem; border: 0; padding: 0; margin: 1rem 0 0; min-width: 0; }
.studio-body:disabled { opacity: .6; }
.preset-grid, .color-grid, .range-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(135px, 1fr)); gap: .6rem; }
.preset { display: flex; align-items: center; gap: .55rem; min-height: 48px; text-align: left; }
.sample { width: .75rem; height: .75rem; border-radius: 50%; flex-shrink: 0; }
.studio button,.file-button, .studio select { position: relative; border: 1px solid #ffffff26; background: #252e40; color: #f0f5ff; border-radius: 9px; padding: .6rem .8rem; cursor: pointer; font-weight: 550; font-size: .85rem; }
.studio button:hover,.file-button:hover { border-color: var(--moon); }
.studio button[aria-pressed='true'],.file-button.selected { border-color: var(--moon); color: var(--moon); }
.studio :is(button,input,select):focus-visible,.file-button:focus-within { outline: 2px solid var(--moon); outline-offset: 3px; }
.file-button { overflow: hidden; }
.file-button input { position: absolute; inset: 0; opacity: 0; padding: 0; width: 100%; cursor: pointer; }
.button-row { display: flex; flex-wrap: wrap; gap: .5rem; }
.setting-section h3 { margin: 0 0 .45rem; font-size: .95rem; }
.color-grid label { display: flex; justify-content: space-between; align-items: center; gap: .4rem; background: #1c2535; border-radius: 9px; padding: .35rem .55rem; font-size: .8rem; }
.color-grid input { padding: 0; width: 32px; min-height: 26px; height: 26px; cursor: pointer; }
.range-grid label { display: grid; grid-template-columns: 1fr auto; gap: .35rem; font-size: .82rem; }
.range-grid output { color: #b4c4e0; }
.range-grid input { grid-column: span 2; padding: 0; min-height: 22px; background: transparent; appearance: auto !important; }
.toggle, .font-row { display: flex; align-items: center; gap: .5rem; font-size: .85rem; }
.toggle input { appearance: auto !important; min-height: 16px; height: 16px; width: 16px; margin: 0; }
.font-row { justify-content: space-between; }
.footer { border-top: 1px solid #ffffff1a; padding-top: 1rem; }
.studio .error { color: #ffb4bc; }
</style>
