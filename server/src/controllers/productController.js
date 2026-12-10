const { pool } = require('../config/db');
const { sanitizeText } = require('../middleware/security');

/**
 * Safely parse a JSON string into an array or object, returning fallback on error.
 */
function safeJsonParse(value, fallback = []) {
  if (value === null || value === undefined) return fallback;
  if (typeof value !== 'string') return value;
  try {
    return JSON.parse(value);
  } catch {
    return fallback;
  }
}

/**
 * Normalize a MySQL product row to include both Indonesian frontend fields
 * (nama, stok, harga, gambar, etc.) and original English DB columns.
 */
function mapProductRow(item) {
  const features = safeJsonParse(item.features, []);
  const gallery = safeJsonParse(item.gallery_urls, []);
  const meta = safeJsonParse(item.meta, {});
  const price = Number(item.price || 0);
  const originalPrice = item.original_price ? Number(item.original_price) : null;
  const stock = Number(item.stock ?? 0);

  return {
    ...item,
    features: Array.isArray(features) ? features : [],
    gallery_urls: Array.isArray(gallery) ? gallery : [],
    price,
    original_price: originalPrice,
    stock,
    // Indonesian frontend fields (matching mockProducts)
    nama: item.name,
    harga: price,
    hargaCoret: originalPrice,
    diskonPersen: Number(item.discount_percentage || 0),
    stok: stock,
    beratGram: Number(item.weight_gram || 1000),
    koleksi: item.collection_name || '',
    koleksiSlug: item.collection_slug || '',
    gambar: Array.isArray(gallery) && gallery.length > 0 ? gallery : (item.image_url ? [item.image_url] : []),
    deskripsi: item.description || '',
    fitur: Array.isArray(features) ? features : [],
    isBestseller: Boolean(item.is_bestseller),
    kondisi: meta.kondisi || 'Bekas Berkualitas • Lulus 32 Titik QC',
    garansi: meta.garansi || 'Garansi Toko 60 Hari',
    qcSummary: meta.qcSummary || 'Lulus 32 Titik QC',
    varianWarna: Array.isArray(meta.varianWarna) ? meta.varianWarna : [],
    specOptions: meta.specOptions ?? null,
    specRangeLabel: meta.specRangeLabel || null,
    rating: meta.rating || 4.9,
    ulasan: meta.ulasan || 24
  };
}

exports.getAllProducts = async (req, res) => {
  try {
    const { collection, search, bestseller, sort } = req.query;

    let query = `
      SELECT p.*, c.name AS collection_name, c.slug AS collection_slug
      FROM products p
      LEFT JOIN collections c ON p.collection_id = c.id
      WHERE p.is_active = TRUE
    `;
    const params = [];

    if (collection) {
      query += ` AND c.slug = ?`;
      params.push(sanitizeText(collection, 100));
    }

    if (search) {
      const q = `%${sanitizeText(search, 100)}%`;
      query += ` AND (p.name LIKE ? OR p.brand LIKE ? OR p.description LIKE ? OR p.tagline LIKE ? OR c.name LIKE ?)`;
      params.push(q, q, q, q, q);
    }

    if (bestseller === 'true' || bestseller === '1') {
      query += ` AND p.is_bestseller = TRUE`;
    }

    if (sort === 'price_asc') {
      query += ` ORDER BY p.price ASC`;
    } else if (sort === 'price_desc') {
      query += ` ORDER BY p.price DESC`;
    } else {
      query += ` ORDER BY p.is_bestseller DESC, p.id ASC`;
    }

    const [products] = await pool.query(query, params);
    const formatted = products.map(mapProductRow);

    return res.json({ success: true, count: formatted.length, products: formatted });
  } catch (error) {
    console.error('getAllProducts error:', error);
    return res.status(500).json({ success: false, message: 'Gagal memuat daftar produk.' });
  }
};

exports.getProductBySlug = async (req, res) => {
  try {
    const slug = sanitizeText(req.params.slug, 150);

    const [rows] = await pool.query(
      `
      SELECT p.*, c.name AS collection_name, c.slug AS collection_slug
      FROM products p
      LEFT JOIN collections c ON p.collection_id = c.id
      WHERE p.slug = ? AND p.is_active = TRUE
    `,
      [slug]
    );

    if (rows.length === 0) {
      return res.status(404).json({ success: false, message: 'Produk tidak ditemukan.' });
    }

    const product = mapProductRow(rows[0]);
    return res.json({ success: true, product });
  } catch (error) {
    console.error('getProductBySlug error:', error);
    return res.status(500).json({ success: false, message: 'Gagal memuat detail produk.' });
  }
};

exports.getCollections = async (req, res) => {
  try {
    const [collections] = await pool.query(`
      SELECT c.*, COUNT(p.id) AS product_count
      FROM collections c
      LEFT JOIN products p ON p.collection_id = c.id AND p.is_active = TRUE
      GROUP BY c.id
      ORDER BY c.id ASC
    `);

    const formatted = collections.map((c) => ({
      ...c,
      nama: c.name,
      deskripsi: c.description,
      gambar: c.image_url,
      productCount: Number(c.product_count || 0)
    }));

    return res.json({ success: true, collections: formatted });
  } catch (error) {
    console.error('getCollections error:', error);
    return res.status(500).json({ success: false, message: 'Gagal memuat kategori/koleksi.' });
  }
};
