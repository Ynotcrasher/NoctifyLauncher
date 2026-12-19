<script setup lang="ts">
import { defaults, moon, status } from './moonrise'

async function background(event: Event) {
	const input = event.target as HTMLInputElement
	const file = input.files?.[0]
	input.value = ''
	if (!file) return
	const src = URL.createObjectURL(file)
	try {
		if (file.size > 20000000) throw Error()
		const img = new Image()
		img.src = src
		await img.decode()
		const ratio = Math.min(1, 1920 / img.width, 1200 / img.height)
		const c = document.createElement('canvas')
		c.width = Math.max(1, Math.round(img.width * ratio))
		c.height = Math.max(1, Math.round(img.height * ratio))
		c.getContext('2d')!.drawImage(img, 0, 0, c.width, c.height)
		moon.image = c.toDataURL('image/jpeg', 0.84)
	} catch { status.error = 'Выберите изображение JPG, PNG или WebP до 20 МБ' }
	finally { URL.revokeObjectURL(src) }
}
</script>

<template>
	<section class="lunar">
		<strong>☾　Noctify Launcher　·　Moonrise</strong>
		<label>Фон<input type="file" accept="image/png,image/jpeg,image/webp" @change="background" /></label>
		<button v-if="moon.image" @click="moon.image = ''">Вернуть звёздное небо</button>
		<label>Акцент<input v-model="moon.accent" type="color" /></label>
		<label>Прозрачность панелей · {{ 100 - moon.opacity }} %<input :value="100 - moon.opacity" type="range" min="0" max="50" @input="moon.opacity = 100 - ($event.target as HTMLInputElement).valueAsNumber" /></label>
		<label>Размытие · {{ moon.blur }} px<input v-model.number="moon.blur" type="range" min="0" max="20" /></label>
		<label>Анимации<input v-model="moon.motion" type="checkbox" /></label>
		<button @click="Object.assign(moon, defaults)">Сбросить оформление</button>
		<p v-if="status.error" role="alert">{{ status.error }}</p>
	</section>
</template>

<style scoped>
.lunar { margin: 0 0 1.5rem; padding: 1.4rem; border-radius: 18px; background: #191b28eb; color: #eef0ff; border: 1px solid #ffffff20; accent-color: var(--moon); }
.lunar label { display: flex; align-items: center; justify-content: space-between; gap: 1rem; margin: 1rem 0; flex-wrap: wrap; }
.lunar strong, .lunar button { color: var(--moon); }
.lunar button { cursor: pointer; margin-right: 1rem; }
</style>
