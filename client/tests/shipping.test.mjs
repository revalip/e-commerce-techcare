import test from 'node:test';
import assert from 'node:assert/strict';
import {
  SHIPPING_ZONES,
  COURIERS,
  FREE_SHIPPING_THRESHOLD,
  calculateCartWeightGram,
  getBillableWeightKg,
  calculateShippingCost,
  getShippingOptions
} from '../src/data/shipping.js';

test('shipping data provides 8 Indonesian zones and 5 courier options', () => {
  assert.strictEqual(SHIPPING_ZONES.length, 8);
  assert.strictEqual(COURIERS.length, 5);
  assert.strictEqual(FREE_SHIPPING_THRESHOLD, 5000000);
});

test('calculateCartWeightGram and getBillableWeightKg round up to minimum 1kg', () => {
  const gram = calculateCartWeightGram([
    { beratGram: 50, jumlah: 2 },
    { beratGram: 1800, jumlah: 1 }
  ]);
  assert.strictEqual(gram, 1900);
  assert.strictEqual(getBillableWeightKg(gram), 2);
  assert.strictEqual(getBillableWeightKg(50), 1);
});

test('calculateShippingCost handles workshop pickup, zone multipliers, and free Jabodetabek promo', () => {
  const pickup = calculateShippingCost({
    courierId: 'workshop',
    zoneId: 'jabodetabek',
    totalWeightGram: 2000,
    subtotal: 275000
  });
  assert.strictEqual(pickup.cost, 0);
  assert.strictEqual(pickup.isFreePromo, false);

  const freeJne = calculateShippingCost({
    courierId: 'jne_reg',
    zoneId: 'jabodetabek',
    totalWeightGram: 1000,
    subtotal: FREE_SHIPPING_THRESHOLD
  });
  assert.strictEqual(freeJne.cost, 0);
  assert.strictEqual(freeJne.isFreePromo, true);

  const papua = calculateShippingCost({
    courierId: 'jne_reg',
    zoneId: 'sulawesi_papua',
    totalWeightGram: 1000,
    subtotal: 1000000
  });
  assert.ok(papua.cost > 12000);
});

test('getShippingOptions returns calculated pricing for every courier', () => {
  const options = getShippingOptions({
    zoneId: 'jatim',
    totalWeightGram: 1800,
    subtotal: 3200000
  });
  assert.strictEqual(options.length, COURIERS.length);
  for (const opt of options) {
    assert.strictEqual(opt.weightKg, 2);
    assert.ok(typeof opt.cost === 'number' && opt.cost >= 0);
  }
});

test('shipping helpers fallback gracefully for missing weight or unknown courier/zone', () => {
  assert.strictEqual(calculateCartWeightGram([{ jumlah: 2 }]), 2000);
  const fallback = calculateShippingCost({
    courierId: 'unknown_courier',
    zoneId: 'unknown_zone',
    totalWeightGram: 500,
    subtotal: 200000
  });
  assert.strictEqual(fallback.courier.id, 'jne_reg');
  assert.strictEqual(fallback.zone.id, 'jabodetabek');
  assert.strictEqual(fallback.weightKg, 1);
  assert.strictEqual(fallback.cost, 12000);
});
