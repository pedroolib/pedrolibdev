import assert from 'node:assert/strict';
import test from 'node:test';

import { watchCardActivity } from '../src/scripts/demo-video-playback.js';

// A card with one focusable child. `fire` dispatches like the browser would.
function makeCard() {
  const listeners = {};
  const child = {};
  const card = {
    child,
    addEventListener: (type, fn) => {
      (listeners[type] ||= []).push(fn);
    },
    contains: (node) => node === card || node === child,
    fire: (type, event = {}) => (listeners[type] || []).forEach((fn) => fn(event)),
  };
  return card;
}

test('a card is active while the pointer is over it', () => {
  const card = makeCard();
  const states = [];
  watchCardActivity(card, (active) => states.push(active));

  card.fire('pointerenter');
  card.fire('pointerleave');

  assert.deepEqual(states, [true, false]);
});

test('a card stays active while focus moves inside it, and ends when focus leaves', () => {
  const card = makeCard();
  const states = [];
  watchCardActivity(card, (active) => states.push(active));

  card.fire('focusin');
  card.fire('focusout', { relatedTarget: card.child });
  card.fire('focusout', { relatedTarget: null });

  assert.deepEqual(states, [true, false]);
});

test('the pointer leaving does not end the activity of a focused card', () => {
  const card = makeCard();
  const states = [];
  watchCardActivity(card, (active) => states.push(active));

  card.fire('focusin');
  card.fire('pointerenter');
  card.fire('pointerleave');
  card.fire('focusout', { relatedTarget: null });

  assert.deepEqual(states, [true, false]);
});
