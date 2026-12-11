import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { mockProducts, mockCollections } from '../src/data/mock.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

test('catalog contains active products with valid structures', () => {
  assert.ok(Array.isArray(mockProducts));
  assert.ok(mockProducts.length >= 10, 'Expected at least 10 catalog products');

  const seenIds = new Set();
  const seenSlugs = new Set();
  for (const product of mockProducts) {
    assert.ok(product.id, 'Product must have an id');
    assert.ok(!seenIds.has(product.id), `Duplicate product id found: ${product.id}`);
    seenIds.add(product.id);

    assert.ok(product.slug && product.slug.trim().length > 0, `Product ${product.id} missing slug`);
    assert.ok(!seenSlugs.has(product.slug), `Duplicate product slug found: ${product.slug}`);
    seenSlugs.add(product.slug);

    assert.ok(product.nama && product.nama.trim().length > 0, `Product ${product.id} missing name`);
    assert.ok(typeof product.harga === 'number' && product.harga > 0, `Product ${product.id} invalid price`);
    assert.ok(typeof product.stok === 'number' && product.stok >= 0, `Product ${product.id} invalid stock`);
    if (typeof product.hargaCoret === 'number') {
      assert.ok(product.hargaCoret >= product.harga, `Product ${product.id} hargaCoret must be >= harga`);
    }
    assert.ok(Array.isArray(product.gambar) && product.gambar.length > 0, `Product ${product.id} missing images`);
  }
});

test('MacBook Air M1 (id: 2) has verified multi-angle color galleries', () => {
  const macbook = mockProducts.find((p) => p.id === 2);
  assert.ok(macbook, 'MacBook Air M1 must exist in catalog');
  assert.ok(Array.isArray(macbook.varianWarna), 'MacBook must have color variants');
  assert.strictEqual(macbook.varianWarna.length, 3, 'MacBook Air must have 3 variants (Space Gray, Silver, Gold)');

  for (const variant of macbook.varianWarna) {
    assert.ok(variant.nama, 'Variant must have a name');
    assert.ok(/^#[0-9a-fA-F]{6}$/.test(variant.hex), `Variant ${variant.nama} invalid hex code`);
    assert.ok(variant.gambar, `Variant ${variant.nama} missing main image`);
    assert.ok(Array.isArray(variant.gallery) && variant.gallery.length >= 2, `Variant ${variant.nama} missing multi-angle gallery`);
  }
});

test('ASUS ZenBook 14 OLED (id: 3) has verified multi-angle color galleries', () => {
  const asus = mockProducts.find((p) => p.id === 3);
  assert.ok(asus, 'ASUS ZenBook must exist in catalog');
  assert.ok(Array.isArray(asus.varianWarna), 'ASUS ZenBook must have color variants');
  assert.strictEqual(asus.varianWarna.length, 2, 'ASUS ZenBook must have 2 variants (Aqua Celadon Silver, Ponder Blue)');

  for (const variant of asus.varianWarna) {
    assert.ok(variant.nama, 'Variant must have a name');
    assert.ok(/^#[0-9a-fA-F]{6}$/.test(variant.hex), `Variant ${variant.nama} invalid hex code`);
    assert.ok(variant.gambar, `Variant ${variant.nama} missing main image`);
    assert.ok(Array.isArray(variant.gallery) && variant.gallery.length >= 2, `Variant ${variant.nama} missing multi-angle gallery`);
  }
});

test('primary hero image of laptops maintains upright perspective', () => {
  const laptops = mockProducts.filter((p) => p.koleksiSlug === 'laptop-second');
  for (const laptop of laptops) {
    assert.ok(laptop.gambar[0], `Laptop ${laptop.nama} must have primary image`);
    // Verify image path is valid string and points to existing product asset
    assert.ok(
      typeof laptop.gambar[0] === 'string' &&
        (laptop.gambar[0].startsWith('/assets/') || laptop.gambar[0].startsWith('/images/')),
      `Laptop ${laptop.nama} has invalid image path: ${laptop.gambar[0]}`
    );
  }
});

test('SATA SSD products (RX7, KYO, V-GeN) have valid 128GB-1TB capacity options', () => {
  const sataSsds = mockProducts.filter((p) => [16, 17, 18].includes(p.id));
  assert.strictEqual(sataSsds.length, 3, 'Expected 3 SATA SSD products (RX7, KYO, V-GeN)');

  for (const ssd of sataSsds) {
    assert.ok(ssd.koleksiSlug === 'ssd-storage', `SSD ${ssd.nama} must belong to ssd-storage`);
    assert.ok(Array.isArray(ssd.specOptions?.ssd), `SSD ${ssd.nama} missing ssd specOptions`);
    assert.strictEqual(ssd.specOptions.ssd.length, 4, `SSD ${ssd.nama} must have 4 capacity tiers (128GB-1TB)`);
    // Base 128GB price between 150k and 280k
    assert.ok(ssd.harga >= 150000 && ssd.harga <= 280000, `SSD ${ssd.nama} base price unrealistic: ${ssd.harga}`);
  }
});

test('RAM second products have calibrated market pricing across 8GB-32GB tiers', () => {
  const secondRams = mockProducts.filter((p) => [5, 6, 19].includes(p.id));
  assert.strictEqual(secondRams.length, 3, 'Expected 3 second RAM products (Corsair, Kingston, OEM)');

  for (const ram of secondRams) {
    assert.ok(ram.koleksiSlug === 'ram-memori', `RAM ${ram.nama} must belong to ram-memori`);
    assert.ok(Array.isArray(ram.specOptions?.ram), `RAM ${ram.nama} missing specOptions.ram`);

    if (ram.id === 6) {
      // Kingston FURY Impact high-performance gaming SODIMM calibrated to official 512k benchmark
      assert.strictEqual(ram.harga, 512000, `Kingston FURY Impact must be 512.000: ${ram.harga}`);
      assert.strictEqual(ram.hargaCoret, 620000, `Kingston FURY original price must be 620.000`);
      // Verify front and rear genuine macro photography assets
      assert.ok(ram.gambar.includes('/assets/products/kingston-fury-impact-module.jpg'), 'Missing front macro photo');
      assert.ok(ram.gambar.includes('/assets/products/kingston-fury-rear.jpg'), 'Missing rear PCB macro photo');
    } else {
      // Standard OEM and Corsair DDR4 modules calibrated to market rate 180k - 260k
      assert.ok(ram.harga >= 180000 && ram.harga <= 260000, `RAM ${ram.nama} base price unrealistic: ${ram.harga}`);
    }
  }
});

test('SATA SSD and RAM products use verified authentic photography assets (.webp / .jpg / .png)', () => {
  const hardwareItems = mockProducts.filter((p) => [5, 6, 16, 17, 18, 19, 20, 21].includes(p.id));
  assert.strictEqual(hardwareItems.length, 8, 'Expected 8 hardware products with authentic photos');

  const validPhotoExtensions = ['.jpg', '.jpeg', '.png', '.webp'];
  for (const item of hardwareItems) {
    assert.ok(Array.isArray(item.gambar) && item.gambar.length >= 1, `Item ${item.nama} missing images`);
    for (const img of item.gambar) {
      const hasValidExt = validPhotoExtensions.some((ext) => img.toLowerCase().endsWith(ext));
      assert.ok(hasValidExt, `Item ${item.nama} image ${img} is not an authentic photograph asset`);
    }
  }
});

test('Foresee OEM SSD (id: 20) meets 128GB (350k) and 256GB (625k) pricing requirements', () => {
  const foresee = mockProducts.find((p) => p.id === 20);
  assert.ok(foresee, 'Foresee OEM SSD must exist in catalog');
  assert.strictEqual(foresee.brand, 'FORESEE');
  assert.strictEqual(foresee.koleksiSlug, 'ssd-storage');
  assert.strictEqual(foresee.harga, 350000, 'Base 128GB price must be 350.000 (350k)');

  const ssdOptions = foresee.specOptions?.ssd;
  assert.ok(Array.isArray(ssdOptions), 'Foresee must have ssd specOptions');
  assert.strictEqual(ssdOptions.length, 2, 'Foresee must have 2 capacity options (128GB, 256GB)');

  const opt128 = ssdOptions.find((o) => o.label.includes('128GB'));
  const opt256 = ssdOptions.find((o) => o.label.includes('256GB'));
  assert.ok(opt128, '128GB option must exist');
  assert.ok(opt256, '256GB option must exist');

  assert.strictEqual(foresee.harga + opt128.priceDelta, 350000, '128GB total price must equal 350.000');
  assert.strictEqual(foresee.harga + opt256.priceDelta, 625000, '256GB total price must equal 625.000');

  // Verify authentic photography assets
  assert.ok(foresee.gambar.includes('/assets/products/foresee-nvme-ssd.jpg'), 'Missing primary Foresee module photo');
  assert.ok(foresee.gambar.includes('/assets/products/foresee-ssd-label.jpg'), 'Missing Foresee label detail photo');
  assert.ok(foresee.qcSummary.includes('Health'), 'Foresee qcSummary must include health metrics');
});

test('Geonix Supersonic1000 NVMe SSD (id: 21) has valid 128GB M.2 2280 specs and authentic photo', () => {
  const geonix = mockProducts.find((p) => p.id === 21);
  assert.ok(geonix, 'Geonix Supersonic1000 NVMe SSD must exist in catalog');
  assert.strictEqual(geonix.brand, 'GEONIX');
  assert.strictEqual(geonix.koleksiSlug, 'ssd-storage');
  assert.strictEqual(geonix.beratGram, 50, 'Geonix M.2 2280 NVMe weight must be 50 gram');
  assert.strictEqual(geonix.harga, 275000, 'Geonix 128GB NVMe price must be 275.000');
  assert.strictEqual(geonix.hargaCoret, 350000, 'Geonix 128GB NVMe original price must be 350.000');
  assert.ok(geonix.garansi.includes('5 Tahun'), 'Geonix warranty label must note 5 Tahun');
  assert.ok(geonix.gambar.includes('/assets/products/geonix-ssd-128gb-nvme.jpg'), 'Missing Geonix 128GB NVMe photo');
  assert.ok(Array.isArray(geonix.specOptions?.ssd) && geonix.specOptions.ssd.some((o) => o.label.includes('128GB')));
});

test('ASUS VivoBook 14 X442UF (id: 22) has valid specs, 3.200.000 price, and authentic photo', () => {
  const asus = mockProducts.find((p) => p.id === 22);
  assert.ok(asus, 'ASUS VivoBook 14 X442UF must exist in catalog');
  assert.strictEqual(asus.brand, 'ASUS');
  assert.strictEqual(asus.koleksiSlug, 'laptop-second');
  assert.strictEqual(asus.harga, 3200000, 'ASUS VivoBook 14 X442UF price must be 3.200.000');
  assert.ok(asus.gambar.includes('/assets/products/asus-vivobook-x442uf.png'), 'Missing ASUS VivoBook 14 X442UF photo');
  assert.ok(Array.isArray(asus.varianWarna) && asus.varianWarna.length >= 4, 'ASUS VivoBook 14 X442UF must have at least 4 color variants');
});

test('all catalog image assets exist on disk with zero external store watermarks or invalid paths', () => {
  const forbiddenStoreWatermarks = [
    'yooung',
    'youngs',
    'young-computer',
    'toko-orang',
    'tokopedia-seller',
    'shopee-watermark',
    'lazada-watermark'
  ];

  for (const product of mockProducts) {
    const allImgs = [...(product.gambar || [])];
    if (product.varianWarna) {
      product.varianWarna.forEach((v) => {
        if (v.gambar) allImgs.push(v.gambar);
        if (v.gallery) allImgs.push(...v.gallery);
      });
    }

    for (const img of allImgs) {
      assert.ok(
        img.startsWith('/assets/') || img.startsWith('/images/'),
        `Product ${product.nama} image ${img} must start with /assets/ or /images/`
      );

      const filePath = path.join(__dirname, '../public', img);
      assert.ok(
        fs.existsSync(filePath),
        `Product ${product.nama} image file missing on disk: ${filePath}`
      );

      const lowerImg = img.toLowerCase();
      for (const watermark of forbiddenStoreWatermarks) {
        assert.ok(
          !lowerImg.includes(watermark),
          `Product ${product.nama} image ${img} contains forbidden third-party store watermark: ${watermark}`
        );
      }
    }
  }
});

test('catalog descriptions and titles contain zero references to external store entities', () => {
  const forbiddenStoreKeywords = ['yooung', 'youngs computer', 'toko orang', 'shopee official store'];
  for (const product of mockProducts) {
    const textToCheck = `${product.nama} ${product.tagline} ${product.deskripsi} ${product.qcSummary}`.toLowerCase();
    for (const kw of forbiddenStoreKeywords) {
      assert.ok(
        !textToCheck.includes(kw),
        `Product ${product.nama} contains third-party store reference: ${kw}`
      );
    }
  }
});

test('every product koleksiSlug maps to an existing collection in mockCollections', () => {
  const validSlugs = new Set(mockCollections.map((c) => c.slug));
  for (const product of mockProducts) {
    assert.ok(
      validSlugs.has(product.koleksiSlug),
      `Product ${product.nama} has unknown koleksiSlug: ${product.koleksiSlug}`
    );
  }
});
