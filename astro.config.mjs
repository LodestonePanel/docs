// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

// https://astro.build/config
export default defineConfig({
	integrations: [
		starlight({
			title: 'Lodestone',
			social: [{ icon: 'github', label: 'GitHub', href: 'https://github.com/LodestonePanel/docs' }],
			sidebar: [
				{
					label: 'Setup Lodestone',
					items: [
						// Each item here is one entry in the navigation menu.
            { label: 'System Requirements', slug: 'guides/setup/requirements' },
						{ label: 'Installation', slug: 'guides/setup/installation' },
					],
				},
/*				{
					label: 'Reference',
					items: [{ autogenerate: { directory: 'reference' } }],
				}, */
			],
		}),
	],
});
