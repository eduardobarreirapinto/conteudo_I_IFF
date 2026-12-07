const interactiveControl = [
    'a[href]', 'button', 'input', 'textarea', 'select', 'summary', 'audio[controls]',
    'video[controls]', 'iframe', '[tabindex]:not([tabindex^="-"])',
    '[role~="button"]', '[role~="link"]', '[role~="tab"]', '[role~="slider"]',
    '[role~="textbox"]', '[role~="combobox"]', '[role~="listbox"]',
].join(', ');

export function getLessonArrowDirection(event) {
    if (event.defaultPrevented || event.isComposing || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return 0;
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return 0;

    const target = event.target;
    if (target instanceof Element && (target.isContentEditable || target.closest(interactiveControl))) return 0;
    return event.key === 'ArrowLeft' ? -1 : 1;
}
