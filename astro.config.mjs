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
						{ label: 'System Requirements', slug: 'guides/setup/requirements' },
						{ label: 'Installation', slug: 'guides/setup/installation' },
					],
				},
				{
					label: 'Guides',
					items: [
						{ label: 'Application Hosting', slug: 'guides/application-hosting' },
						{ label: 'Minecraft Hosting', slug: 'guides/minecraft-hosting' },
						{ label: 'Configuration', slug: 'guides/configuration' },
						{ label: 'Troubleshooting', slug: 'guides/troubleshooting' },
					],
				},
				{
					label: 'Open Source',
					items: [
						{
							label: 'Lodestone Repository',
							link: 'https://github.com/LodestonePanel/lodestone',
						},
						{
							label: 'Documentation Repository',
							link: 'https://github.com/LodestonePanel/docs',
						},
					],
				},
			],
		}),
	],
});
