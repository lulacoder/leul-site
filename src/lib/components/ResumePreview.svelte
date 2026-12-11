<script lang="ts">
	import { onMount } from 'svelte';
	import { FileWarning, LoaderCircle } from '@lucide/svelte';
	import type { PDFDocumentLoadingTask } from 'pdfjs-dist';

	let { zoom }: { zoom: number } = $props();
	let pages: HTMLDivElement;
	let loading = $state(true);
	let failed = $state(false);

	onMount(() => {
		let disposed = false;
		let task: PDFDocumentLoadingTask | undefined;

		async function render() {
			try {
				// Load the renderer and its local worker only when the résumé is opened.
				const [pdfjs, { default: workerSrc }] = await Promise.all([
					import('pdfjs-dist'),
					import('pdfjs-dist/build/pdf.worker.min.mjs?url')
				]);
				if (disposed) return;
				pdfjs.GlobalWorkerOptions.workerSrc = workerSrc;
				task = pdfjs.getDocument({ url: '/resume.pdf' });
				const pdf = await task.promise;

				for (let number = 1; number <= pdf.numPages; number++) {
					const page = await pdf.getPage(number);
					if (disposed) return;
					const viewport = page.getViewport({ scale: 2.5 });
					const canvas = document.createElement('canvas');
					canvas.width = Math.ceil(viewport.width);
					canvas.height = Math.ceil(viewport.height);
					canvas.setAttribute('aria-hidden', 'true');
					await page.render({ canvas, viewport }).promise;
					const content = await page.getTextContent();
					if (disposed) return;

					const sheet = document.createElement('div');
					sheet.className = 'resume-pdf-page';
					const text = document.createElement('p');
					text.className = 'sr-only';
					text.textContent = content.items.map((item) => 'str' in item ? item.str : '').join(' ');
					sheet.append(canvas, text);
					pages.append(sheet);
				}
			} catch {
				if (!disposed) failed = true;
			} finally {
				if (!disposed) loading = false;
			}
		}

		void render();
		return () => {
			disposed = true;
			void task?.destroy();
		};
	});
</script>

{#if loading}
	<div class="preview-status" role="status"><LoaderCircle size={22} class="preview-spinner" aria-hidden="true" /><p>Loading résumé…</p></div>
{:else if failed}
	<div class="preview-status" role="alert"><FileWarning size={26} aria-hidden="true" /><p>The preview couldn’t load.</p><p>You can still open or download the PDF below.</p></div>
{/if}
<div bind:this={pages} class="pdf-pages" class:pending={loading || failed} style:width="{zoom}%" style:max-width="{52 * zoom / 100}rem" aria-busy={loading}></div>

<style>
	.pdf-pages { margin-inline: auto; }
	.pending { display: none; }
	.pdf-pages :global(.resume-pdf-page) { margin-bottom: 20px; background: white; color: #171717; box-shadow: 0 4px 24px #0003; }
	.pdf-pages :global(.resume-pdf-page:last-child) { margin-bottom: 0; }
	.pdf-pages :global(canvas) { display: block; width: 100%; height: auto; }
	.preview-status { display: flex; min-height: 100%; flex-direction: column; align-items: center; justify-content: center; gap: 12px; padding: 28px; color: var(--color-muted); text-align: center; font-size: 13px; }
	:global(.preview-spinner) { animation: preview-spin 750ms linear infinite; }
	@keyframes preview-spin { to { transform: rotate(360deg); } }
	@media (prefers-reduced-motion: reduce) { :global(.preview-spinner) { animation: none; } }
</style>
