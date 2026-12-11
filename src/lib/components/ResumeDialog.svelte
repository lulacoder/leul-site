<script lang="ts">
	import { onMount } from 'svelte';
	import { Download, ExternalLink, FileText, Minus, Plus, X } from '@lucide/svelte';
	import { Dialog, DialogBackdrop, DialogContent, DialogTitle, DialogDescription, DialogClose } from '@ui-sdk/svelte/dialog';
	import { OPEN_RESUME_EVENT, type ResumeOpenDetail } from '#lib/resume.js';
	import ResumePreview from './ResumePreview.svelte';

	let open = $state(false);
	let animate = $state(false);
	let zoom = $state(100);
	let trigger: HTMLElement | undefined;
	let viewport: HTMLDivElement;

	function show(event: Event) {
		const detail = (event as CustomEvent<ResumeOpenDetail>).detail;
		trigger = detail.trigger;
		animate = detail.animate;
		zoom = 100;
		open = true;
	}

	onMount(() => {
		window.addEventListener(OPEN_RESUME_EVENT, show);
		return () => window.removeEventListener(OPEN_RESUME_EVENT, show);
	});
</script>

<Dialog bind:open presentation="dialog" onOpenChange={(_, details) => { if (details.reason === 'escape-key') animate = false; }}>
	<DialogBackdrop class="resume-backdrop" data-animate={animate} />
	<DialogContent class="resume-dialog" data-animate={animate} initialFocus="content" finalFocus={() => trigger}>
		<header class="resume-header">
			<div class="resume-heading">
				<span class="resume-icon" aria-hidden="true"><FileText size={20} /></span>
				<div><DialogTitle class="resume-title">Leul Tesfaye</DialogTitle><DialogDescription class="resume-description">Résumé · PDF</DialogDescription></div>
			</div>
			<DialogClose class="resume-close icon-action" aria-label="Close résumé preview"><X size={20} aria-hidden="true" /></DialogClose>
		</header>

		<!-- svelte-ignore a11y_no_noninteractive_tabindex (Keyboard users need to focus this region to scroll the PDF.) -->
		<div bind:this={viewport} class="resume-viewport" role="region" aria-label="Résumé preview" tabindex="0">
			<ResumePreview {zoom} />
		</div>

		<footer class="resume-footer">
			<div class="resume-tools" role="group" aria-label="Preview zoom">
				<button type="button" class="zoom-button icon-action" aria-label="Zoom out" disabled={zoom === 100} onclick={() => zoom -= 25}><Minus size={15} aria-hidden="true" /></button>
				<button type="button" class="zoom-reset" aria-label="Fit résumé to width" onclick={() => { zoom = 100; viewport.scrollTo(0, 0); }}>{zoom}%</button>
				<button type="button" class="zoom-button icon-action" aria-label="Zoom in" disabled={zoom === 200} onclick={() => zoom += 25}><Plus size={15} aria-hidden="true" /></button>
			</div>
			<div class="resume-actions">
				<a href="/resume.pdf" target="_blank" rel="noopener noreferrer" class="open-pdf" aria-label="Open résumé PDF in a new tab"><ExternalLink size={15} aria-hidden="true" /><span>Open PDF</span></a>
				<a href="/resume.pdf" download="Leul_Tesfaye_Resume.pdf" class="btn btn-primary resume-download"><Download size={16} aria-hidden="true" /> Download PDF</a>
			</div>
		</footer>
	</DialogContent>
</Dialog>

<style>
	:global(.resume-backdrop) { position: fixed; inset: 0; background: #09090bd9; }
	:global(.resume-dialog) { position: fixed; inset: 0; display: flex; flex-direction: column; width: min(960px, calc(100% - 48px)); height: min(1000px, calc(100dvh - 48px)); max-height: none; margin: auto; padding: 0; overflow: hidden; border: 1px solid var(--color-line); border-radius: 20px; background: var(--color-panel); color: var(--color-ink); box-shadow: 0 24px 100px #0006; outline: none; }
	.resume-header, .resume-footer { display: flex; flex: none; align-items: center; justify-content: space-between; gap: 16px; padding: 16px 20px; }
	.resume-header { border-bottom: 1px solid var(--color-line); }
	.resume-heading, .resume-actions, .resume-tools { display: flex; align-items: center; }
	.resume-heading { gap: 12px; }
	.resume-icon { display: grid; width: 42px; height: 42px; flex: none; place-items: center; border: 1px solid color-mix(in srgb, var(--color-accent) 24%, transparent); border-radius: 12px; background: color-mix(in srgb, var(--color-accent) 8%, transparent); color: var(--color-accent); }
	:global(.resume-title) { font-family: var(--font-display); font-size: 18px; font-weight: 600; letter-spacing: -.025em; }
	:global(.resume-description) { margin-top: 2px; font-size: 12px; color: var(--color-muted); }
	:global(.resume-close) { width: 44px; height: 44px; flex: none; border: 1px solid var(--color-line); color: var(--color-muted); }
	.resume-viewport { min-height: 0; flex: 1; overflow: auto; overscroll-behavior: contain; padding: 24px; background: var(--color-canvas); }
	.resume-viewport:focus-visible { outline: 2px solid var(--color-accent); outline-offset: -2px; }
	.resume-footer { border-top: 1px solid var(--color-line); }
	.resume-tools { gap: 2px; }
	.zoom-button, .zoom-reset { min-width: 44px; height: 44px; color: var(--color-muted); cursor: pointer; }
	.zoom-button:disabled { opacity: .35; cursor: default; }
	.zoom-reset { font: 11px var(--font-mono); border-radius: 8px; }
	.resume-actions { gap: 20px; }
	.open-pdf { display: inline-flex; min-height: 44px; align-items: center; justify-content: center; gap: 7px; color: var(--color-muted); font-size: 12px; }
	.resume-download { padding: 10px 16px; white-space: nowrap; }
	.zoom-reset:active, .zoom-button:active:not(:disabled), :global(.resume-close:active) { transform: scale(.97); }
	@media (hover: hover) and (pointer: fine) { .open-pdf:hover, .zoom-reset:hover { color: var(--color-ink); } }
	@media (prefers-reduced-motion: no-preference) {
		:global(.resume-backdrop[data-animate='true']) { transition: opacity 180ms ease; }
		:global(.resume-dialog[data-animate='true']) { transition: opacity 220ms var(--motion-ease-out), transform 220ms var(--motion-ease-out); }
		:global(.resume-backdrop[data-animate='true']:is([data-starting-style], [data-ending-style])) { opacity: 0; }
		:global(.resume-dialog[data-animate='true']:is([data-starting-style], [data-ending-style])) { opacity: 0; transform: translateY(8px) scale(.98); }
	}
	@media (max-width: 640px) {
		:global(.resume-dialog) { width: 100%; height: 100dvh; border: none; border-radius: 0; }
		.resume-header { padding: max(12px, env(safe-area-inset-top)) 16px 12px; }
		.resume-viewport { padding: 16px; }
		.resume-footer { flex-wrap: wrap; gap: 8px; padding: 10px max(12px, env(safe-area-inset-right)) max(10px, env(safe-area-inset-bottom)) max(12px, env(safe-area-inset-left)); }
		.resume-actions { flex: 1; justify-content: flex-end; gap: 12px; }
		.open-pdf { min-width: 36px; }
		.open-pdf span { display: none; }
		.resume-download { padding-inline: 12px; font-size: 12px; }
	}
</style>
