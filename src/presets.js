import { combineRgb } from '@companion-module/base'

export function getPresets() {
	const preset = (name, text, actionId, options) => ({
		type: 'simple',
		name,
		style: { text, size: 18, color: combineRgb(255, 255, 255), bgcolor: combineRgb(0, 0, 0) },
		steps: [{ down: [{ actionId, options }], up: [] }],
		feedbacks: [],
	})
	return {
		structure: [
			{ id: 'route', name: 'Route', definitions: ['route', 'inputToAll'] },
			{ id: 'presets', name: 'Presets', definitions: ['recall'] },
		],
		presets: {
			route: preset('Input to output', 'Route', 'route', { input: 1, output: 1, type: '!' }),
			inputToAll: preset('Input to all outputs', 'Route all', 'inputToAll', { input: 1, type: '!' }),
			recall: preset('Recall global preset', 'Recall preset', 'recall', { preset: 1 }),
		},
	}
}
