import { onScopeDispose } from 'vue'

import { setGameRunning } from '@/features/settings/display/moonrise'
import type { AppEvents } from '@/providers/app-events'

export function useMoonriseProcesses(events: AppEvents) {
	const running = new Set<string>()
	const unsubscribe = events.on('process', (event) => {
		if (event.event === 'launched') running.add(event.uuid)
		else if (event.event === 'finished') running.delete(event.uuid)
		setGameRunning(running.size > 0)
	})
	onScopeDispose(() => {
		unsubscribe()
		setGameRunning(false)
	})
}
