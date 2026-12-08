// Plays a card video while it is shown (not a hidden slide) and on screen.
export function syncDemoVideoPlayback(video, onScreen) {
  if (onScreen && !video.hasAttribute('hidden')) return video.play().catch(() => {});

  video.pause();
  return Promise.resolve();
}

// Calls onChange(true) when the pointer or keyboard focus enters the card,
// and onChange(false) once neither is inside it. Repeats are not reported.
export function watchCardActivity(card, onChange) {
  let hovered = false;
  let focused = false;
  let active = false;
  const update = () => {
    const next = hovered || focused;
    if (next !== active) {
      active = next;
      onChange(active);
    }
  };
  card.addEventListener('pointerenter', () => {
    hovered = true;
    update();
  });
  card.addEventListener('pointerleave', () => {
    hovered = false;
    update();
  });
  card.addEventListener('focusin', () => {
    focused = true;
    update();
  });
  card.addEventListener('focusout', (e) => {
    if (e.relatedTarget && card.contains(e.relatedTarget)) return;
    focused = false;
    update();
  });
}
