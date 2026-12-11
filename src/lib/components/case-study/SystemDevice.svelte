<script lang="ts">
	import type { Component } from 'svelte';

	let { id, Icon }: { id: string; Icon: Component<{ size: number; strokeWidth: number }> } = $props();

	// Each silhouette describes the component's role. The face carries its individual symbol.
	const forms: Record<string, string> = {
		web: 'screen', site: 'screen', admin: 'screen', editor: 'screen', editors: 'screen',
		other: 'screen', player: 'screen', discover: 'screen', crews: 'screen',
		geo: 'map', tickets: 'ticket', notify: 'letter',
		mobile: 'phone', phone: 'phone', chapa: 'terminal', checkout: 'terminal',
		db: 'store', cms: 'store', journal: 'store', history: 'store', redis: 'store'
	};
	const form = $derived(forms[id] ?? 'server');
</script>

<svg class="device" viewBox="0 0 100 76" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">
	<ellipse cx="50" cy="66" rx="33" ry="5" fill="currentColor" stroke="none" opacity=".09"/>
	{#if form === 'screen'}
		<path class="side" d="m47 53 10-4 1 10 9 4-12 5-20-8 10-4z"/>
		<path class="top" d="m16 10 9-4 55 19-9 5z"/>
		<path class="side" d="m71 30 9-5v29l-9 6z"/>
		<path class="face" d="m16 10 55 20v30L16 40z"/>
		<g transform="matrix(1 .36 0 1 21 17)">
			<rect class="glass" width="45" height="20" rx="1"/>
			<path d="M4 4h6m3 0h1" opacity=".55"/>
			<g transform="translate(16 3)"><Icon size={15} strokeWidth={1.8}/></g>
		</g>
	{:else if form === 'phone' || form === 'terminal'}
		<path class="top" d="m31 7 7-3 32 12-6 4z"/>
		<path class="side" d="m64 20 6-4-4 42-7 6z"/>
		<path class="face" d="m31 7 33 13-5 44-33-14z"/>
		<g transform="matrix(1 .39 -.11 1 34 14)">
			<rect class="glass" width="25" height={form === 'phone' ? 30 : 18} rx="1"/>
			<g transform={form === 'phone' ? 'translate(5 8)' : 'translate(6 2)'}><Icon size={14} strokeWidth={1.8}/></g>
			{#if form === 'terminal'}
				<path d="M2 24h4m5 0h4m5 0h3M2 29h4m5 0h4m5 0h3"/>
			{/if}
			<path d="M9 35h7"/>
		</g>
	{:else if form === 'map'}
		<path class="face" d="m12 29 24-13 4 34-24 13z"/>
		<path class="side" d="m36 16 22 9 4 34-22-9z"/>
		<path class="top" d="m58 25 22-13 5 34-23 13z"/>
		<path d="m17 49 12-13 10 1 12 8 10-2 18-16" stroke-dasharray="3 3"/>
		<path class="glass" d="M60 17a8 8 0 1 0-16 0c0 6 8 15 8 15s8-9 8-15z"/>
		<circle cx="52" cy="17" r="2.5"/>
	{:else if form === 'ticket' || form === 'letter'}
		<g transform="matrix(1 .34 0 1 17 13)">
			<path class="side" d="m0 4 6-5h59v35l-6 5H0z"/>
			{#if form === 'letter'}
				<path class="face" d="M0 4h59v35H0z"/>
				<path class="top" d="m0 4 29 21L59 4z"/>
			{:else}
				<path class="face" d="M0 4h59v12a5 5 0 0 0 0 10v13H0V26a5 5 0 0 0 0-10z"/>
				<path d="M43 7v28" stroke-dasharray="2 3"/>
				<path d="M10 13h22m-22 5h13m-13 9h16"/>
			{/if}
		</g>
	{:else if form === 'store'}
		{#each [42, 29, 16] as y (y)}
			<path class="side" d={'M22 '+y+'a28 10 0 0 0 56 0v10a28 10 0 0 1-56 0z'}/>
			<ellipse class="top" cx="50" cy={y} rx="28" ry="10"/>
			<path d={'M30 '+(y + 10)+'l5 1.7'} opacity=".75"/>
		{/each}
		<ellipse class="glass" cx="50" cy="16" rx="16" ry="5"/>
	{:else}
		{#each [42, 27, 12] as y (y)}
			<g transform={'translate(0 '+y+')'}>
				<path class="top" d="m18 9 27-11 37 13-27 12z"/>
				<path class="face" d="m18 9 37 14v11L18 20z"/>
				<path class="side" d="m55 23 27-12v11L55 34z"/>
				<path d="m24 17 11 4m28 3 9-4"/>
				<circle class="indicator" cx="47" cy="25" r="1.4" stroke="none"/>
			</g>
		{/each}
		<g transform="matrix(.76 .27 -.67 .28 46 13)"><Icon size={19} strokeWidth={2.5}/></g>
	{/if}
</svg>

<style>
	.device { display: block; width: var(--device-size, 4.75rem); height: auto; overflow: visible; }
	.top { fill: color-mix(in srgb, currentColor 10%, var(--color-canvas)); }
	.face { fill: var(--color-canvas); }
	.side { fill: color-mix(in srgb, currentColor 26%, var(--color-panel)); }
	.glass { fill: color-mix(in srgb, currentColor 16%, var(--color-panel)); }
	.indicator { fill: currentColor; }
</style>
