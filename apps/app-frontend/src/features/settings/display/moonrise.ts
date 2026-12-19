import { reactive, watch } from 'vue'
import './moonrise.css'

const key = 'noctify.moonrise.v1'
export const defaults = { accent: '#a8afff', opacity: 85, blur: 0, motion: true, image: '' }
export const moon = reactive({ ...defaults })
export const status = reactive({ error: '' })
try {
	const saved = JSON.parse(localStorage.getItem(key) || '{}')
	for (const k of Object.keys(defaults) as (keyof typeof defaults)[]) {
		if (typeof saved?.[k] === typeof defaults[k]) Object.assign(moon, { [k]: saved[k] })
	}
} catch { status.error = 'Не удалось прочитать оформление' }

const root = document.documentElement
root.classList.add('moonrise')
watch(moon, (m) => {
	const style = root.style
	style.setProperty('--moon', /^#[0-9a-f]{6}$/i.test(m.accent) ? m.accent : defaults.accent)
	style.setProperty('--density', Math.min(100, Math.max(50, m.opacity)) + '%')
	style.setProperty('--glass', m.blur ? 'blur(' + Math.min(20, Math.max(0, m.blur)) + 'px)' : 'none')
	style.setProperty('--wall', /^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/.test(m.image) ? 'url("' + m.image + '")' : 'none')
	root.classList.toggle('still', !m.motion)
}, { immediate: true })
watch(moon, () => {
	try {
		localStorage.setItem(key, JSON.stringify(moon))
		status.error = ''
	} catch { status.error = 'Недостаточно места для сохранения. Выберите меньший фон.' }
})
