import resolve from '@rollup/plugin-node-resolve';

export default [
	{
		input: 'src/esm.js',
		output: {
			file: 'dist/bootstrap-modal-extension.esm.js',
			format: 'es',
			sourcemap: true
		},
		plugins: [
			resolve()
		]
	},
	{
		input: 'src/umd.js',
		output: {
			file: 'dist/bootstrap-modal-extension.umd.js',
			format: 'umd',
			name: 'BootstrapModalExtension',
			exports: 'default',
			sourcemap: true
		},
		plugins: [
			resolve()
		]
	}
];

