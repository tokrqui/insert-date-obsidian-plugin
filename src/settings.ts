import {App, PluginSettingTab, Setting} from "obsidian";
import InsertDatePlugin from "./main";

export interface InsertDatePluginSettings {
	mySetting: string;
}

export const DEFAULT_SETTINGS: InsertDatePluginSettings = {
	mySetting: 'default'
}

export class SampleSettingTab extends PluginSettingTab {
	plugin: InsertDatePlugin;

	constructor(app: App, plugin: InsertDatePlugin) {
		super(app, plugin);
		this.plugin = plugin;
	}

	display(): void {
		// empty
	}
}
