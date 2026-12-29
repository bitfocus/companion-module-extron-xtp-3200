import { InstanceBase } from '@companion-module/base'
import { getActions } from './actions.js'
import { getConfigFields } from './config.js'
import { getPresets } from './presets.js'
import { UpgradeScripts } from './upgrades.js'
import { Xtp } from './xtp.js'

export { UpgradeScripts }

export default class XtpInstance extends InstanceBase {
	/** @type {Xtp | undefined} */
	device

	async init(config, _isFirstInit, secrets) {
		this.setActionDefinitions(getActions(this))
		const { structure, presets } = getPresets()
		this.setPresetDefinitions(structure, presets)
		await this.configUpdated(config, secrets)
	}

	async configUpdated(config, secrets) {
		await this.destroy()
		this.device = new Xtp(
			{ host: config.host, password: secrets?.password },
			{
				onStatus: (status, message) => this.updateStatus(status, message),
				onLog: (level, message) => this.log(level, message),
			},
		)
	}

	async destroy() {
		this.device?.destroy()
		this.device = undefined
	}

	getConfigFields() {
		return getConfigFields()
	}
}
