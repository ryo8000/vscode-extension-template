import { defineConfig } from '@vscode/test-cli';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

export default defineConfig({
	files: 'out/test/**/*.test.js',
	// Default path exceeds macOS's 103-char IPC socket limit on CI.
	launchArgs: [`--user-data-dir=${join(tmpdir(), 'vscode-test-user-data')}`],
});
