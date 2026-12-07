import test from 'node:test';
import assert from 'node:assert/strict';
import {
  formatIDR,
  formatDate,
  formatWeight,
  getRemainingTime,
  getStatusBadge
} from '../src/utils/format.js';

test('formatIDR formats Indonesian Rupiah without decimals', () => {
  const formatted = formatIDR(275000);
  assert.ok(formatted.includes('Rp'));
  assert.ok(formatted.includes('275.000'));
  assert.ok(formatIDR(0).includes('0'));
});

test('formatDate handles empty, invalid, and valid ISO dates safely', () => {
  assert.strictEqual(formatDate(''), '-');
  assert.strictEqual(formatDate(null), '-');
  assert.strictEqual(formatDate('not-a-date'), '-');
  const valid = formatDate('2026-11-17T07:15:00Z');
  assert.ok(typeof valid === 'string' && valid !== '-' && valid.includes('2026'));
});

test('formatWeight switches cleanly between gram and kilogram labels', () => {
  assert.strictEqual(formatWeight(50), '50 gram');
  assert.strictEqual(formatWeight(1000), '1 kg');
  assert.strictEqual(formatWeight(1850), '1.9 kg');
});

test('getRemainingTime handles null, expired, and future deadlines', () => {
  assert.strictEqual(getRemainingTime(null), null);

  const past = new Date(Date.now() - 5000).toISOString();
  const expiredRes = getRemainingTime(past);
  assert.strictEqual(expiredRes.expired, true);
  assert.strictEqual(expiredRes.text, 'Batas waktu habis');

  const future = new Date(Date.now() + 3665 * 1000).toISOString();
  const activeRes = getRemainingTime(future);
  assert.strictEqual(activeRes.expired, false);
  assert.ok(activeRes.hours >= 1);
  assert.match(activeRes.text, /^\d{2}:\d{2}:\d{2}$/);
});

test('getStatusBadge returns Indonesian labels for all order states and fallback', () => {
  for (const status of [
    'pending',
    'awaiting_verification',
    'paid',
    'processing',
    'shipped',
    'completed',
    'rejected',
    'cancelled'
  ]) {
    const badge = getStatusBadge(status);
    assert.ok(badge.label && badge.bg);
  }
  assert.strictEqual(getStatusBadge('').label, 'Diproses');
});
