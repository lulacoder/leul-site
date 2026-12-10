export const OPEN_RESUME_EVENT = 'leul:open-resume';

export interface ResumeOpenDetail {
	trigger: HTMLElement;
	animate: boolean;
}

/** Keep the PDF link usable with modifiers and before the app hydrates. */
export function openResume(event: MouseEvent, returnFocus?: HTMLElement | null) {
	if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return false;
	event.preventDefault();
	window.dispatchEvent(new CustomEvent<ResumeOpenDetail>(OPEN_RESUME_EVENT, {
		detail: { trigger: returnFocus ?? event.currentTarget as HTMLElement, animate: event.detail > 0 }
	}));
	return true;
}
