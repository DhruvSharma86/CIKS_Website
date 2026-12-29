/**
 * Modular client-side content protection.
 * Blocks copy, cut, selectstart, right-click context menus, image dragging,
 * and common copy/save/source keyboard shortcuts outside form inputs.
 *
 * Returns a cleanup function suitable for React useEffect / StrictMode.
 */

const BLOCKED_KEYS = new Set(["c", "x", "u", "s", "a"]);

function isEditableTarget(target: EventTarget | null): boolean {
  if (!(target instanceof Element)) return false;
  if (
    target instanceof HTMLInputElement ||
    target instanceof HTMLTextAreaElement ||
    target instanceof HTMLSelectElement
  ) {
    return true;
  }
  const editable = target.closest('[contenteditable="true"], [contenteditable=""]');
  return editable !== null;
}

function isMediaOrBackgroundTarget(target: EventTarget | null): boolean {
  if (!(target instanceof Element)) return false;
  if (
    target.closest("img, picture, svg, canvas, .protected-media") !== null
  ) {
    return true;
  }
  const bg = window.getComputedStyle(target).backgroundImage;
  return Boolean(bg && bg !== "none");
}

function markImagesNonDraggable(root: ParentNode) {
  root.querySelectorAll("img").forEach((img) => {
    img.setAttribute("draggable", "false");
  });
}

export function startContentProtection(): () => void {
  const controller = new AbortController();
  const opts: AddEventListenerOptions = {
    signal: controller.signal,
    capture: true,
  };

  // Mark existing images non-draggable immediately
  markImagesNonDraggable(document);

  // Keep dynamically mounted images (dialogs, event albums, lazy views) non-draggable
  const observer = new MutationObserver((mutations) => {
    for (const mutation of mutations) {
      mutation.addedNodes.forEach((node) => {
        if (node instanceof HTMLImageElement) {
          node.setAttribute("draggable", "false");
        } else if (node instanceof Element) {
          markImagesNonDraggable(node);
        }
      });
    }
  });
  observer.observe(document.body, { childList: true, subtree: true });

  // Block copy, cut, and text selection outside editable form inputs
  for (const eventName of ["copy", "cut", "selectstart"] as const) {
    document.addEventListener(
      eventName,
      (event) => {
        if (isEditableTarget(event.target)) return;
        event.preventDefault();
      },
      opts,
    );
  }

  // Block context menu (right-click) globally outside editable form inputs
  document.addEventListener(
    "contextmenu",
    (event) => {
      if (isEditableTarget(event.target)) return;
      event.preventDefault();
    },
    opts,
  );

  // Block dragstart on images, SVG, canvas, and background-image elements
  document.addEventListener(
    "dragstart",
    (event) => {
      if (isMediaOrBackgroundTarget(event.target)) {
        event.preventDefault();
      }
    },
    opts,
  );

  // Intercept Ctrl/Cmd + C, X, U, S, A outside editable inputs
  document.addEventListener(
    "keydown",
    (event) => {
      if (!(event.ctrlKey || event.metaKey)) return;
      if (isEditableTarget(event.target)) return;
      if (BLOCKED_KEYS.has(event.key.toLowerCase())) {
        event.preventDefault();
      }
    },
    opts,
  );

  return () => {
    observer.disconnect();
    controller.abort();
  };
}
