import {App, Editor, MarkdownView, Modal, Notice, Plugin, moment} from 'obsidian';
import {DEFAULT_SETTINGS, InsertDatePluginSettings as InsertDatePluginSettings, SampleSettingTab} from "./settings";

export default class InsertDatePlugin extends Plugin {
	settings: InsertDatePluginSettings;

	async onload() {
		await this.loadSettings();

		this.registerEvent(
			this.app.workspace.on('editor-menu', (menu, editor, view) => {
				menu.addItem((item) =>
					item
					.setTitle('Insert current date')
					.setIcon('calendar')
					.onClick(() => this.insert(editor))
				);
			})
		);

		this.addCommand({
			id: 'insert-current-date',
			name: 'Insert current date',
			icon: 'calendar',
			editorCallback: (editor: Editor)=>this.insert(editor)
		});
	}

	insert(editor: Editor){
		const dateStr = this.getCurrentDateString();
		editor.replaceRange(
		this.formatInsert(dateStr),
			editor.getCursor()
		);


		editor.setCursor({line: editor.getCursor().line + 1, ch: 0})

		new Notice(`Inserted date: ${dateStr}`, 2000);
	}

	getCurrentDateString(): string {
		// return moment().format('YYYY-MM-DD');              // → 2026-01-22
		// return moment().format('DD.MM.YYYY');              // → 22.01.2026
		// return moment().format('DD MMMM YYYY');            // → 22 января 2026
		// return moment().format('ddd, DD MMM YYYY');        // → чт, 22 янв 2026
		return moment().format('DD.MM.YYYY');
	}

	formatInsert(text: string): string {
		return `# ${text}\r\n`;
	}

	onunload() {
	}

	async loadSettings() {
		this.settings = Object.assign({}, DEFAULT_SETTINGS, await this.loadData() as Partial<InsertDatePluginSettings>);
	}

	async saveSettings() {
		await this.saveData(this.settings);
	}
}