import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { createServer as createViteServer } from 'vite';
import { INITIAL_PRODUCTS, INITIAL_ANNOUNCEMENTS } from './src/data/initialProducts.js';
import { Product, Announcement, OrderInquiry, ShopSettings } from './src/types.js';

const _dirname = typeof __dirname !== 'undefined' ? __dirname : process.cwd();

// In-memory data store with default seed products
let products: Product[] = [...INITIAL_PRODUCTS];
let announcements: Announcement[] = [...INITIAL_ANNOUNCEMENTS];
let orderInquiries: OrderInquiry[] = [];
let shopSettings: ShopSettings = {
  whatsappNumber: '03007418315',
  phoneNumber: '03007418315',
  shopAddress: 'Baloch Decor Auto Plaza, Main Auto Market, Pakistan',
  email: 'info@balochdecor.com',
  businessHours: 'Monday - Saturday: 10:00 AM - 10:00 PM'
};

const ADMIN_PASSCODE = process.env.ADMIN_PASSCODE || 'hamza';

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json({ limit: '25mb' }));
  app.use(express.urlencoded({ extended: true, limit: '25mb' }));

  // --- API ROUTES ---

  // Health check
  app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', brand: 'Baloch Decor' });
  });

  // Admin login route
  app.post('/api/admin/login', (req, res) => {
    const { passcode } = req.body;
    if (passcode === ADMIN_PASSCODE) {
      res.json({ success: true, token: 'baloch-admin-secret-token' });
    } else {
      res.status(401).json({ success: false, message: 'Invalid admin code' });
    }
  });

  // Get all products
  app.get('/api/products', (req, res) => {
    const { category, search, featured } = req.query;
    let result = [...products];

    if (category && category !== 'all') {
      result = result.filter(p => p.category === category);
    }

    if (featured === 'true') {
      result = result.filter(p => p.isFeatured);
    }

    if (search) {
      const q = String(search).toLowerCase();
      result = result.filter(
        p =>
          p.name.toLowerCase().includes(q) ||
          p.shortDescription.toLowerCase().includes(q) ||
          p.fullDetails.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q)
      );
    }

    res.json(result);
  });

  // Get product by ID
  app.get('/api/products/:id', (req, res) => {
    const product = products.find(p => p.id === req.params.id);
    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }
    res.json(product);
  });

  // Add new product
  app.post('/api/products', (req, res) => {
    try {
      const newProductData = req.body as Partial<Product>;

      if (!newProductData.name || !newProductData.price || !newProductData.category) {
        return res.status(400).json({ message: 'Product name, price and category are required' });
      }

      const newProduct: Product = {
        id: `prod-${Date.now()}`,
        name: newProductData.name,
        shortDescription: newProductData.shortDescription || '',
        fullDetails: newProductData.fullDetails || '',
        price: Number(newProductData.price),
        category: newProductData.category,
        images: newProductData.images && newProductData.images.length > 0
          ? newProductData.images
          : ['https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&q=80&w=800'],
        stockStatus: newProductData.stockStatus || 'In Stock',
        isFeatured: Boolean(newProductData.isFeatured),
        discountPercent: newProductData.discountPercent ? Number(newProductData.discountPercent) : 0,
        specifications: newProductData.specifications || {},
        createdAt: new Date().toISOString()
      };

      products.unshift(newProduct);
      res.status(201).json(newProduct);
    } catch (err) {
      res.status(500).json({ message: 'Failed to create product' });
    }
  });

  // Edit product
  app.put('/api/products/:id', (req, res) => {
    const index = products.findIndex(p => p.id === req.params.id);
    if (index === -1) {
      return res.status(404).json({ message: 'Product not found' });
    }

    const updated = {
      ...products[index],
      ...req.body,
      price: Number(req.body.price ?? products[index].price)
    };

    products[index] = updated;
    res.json(updated);
  });

  // Delete product
  app.delete('/api/products/:id', (req, res) => {
    const initialLen = products.length;
    products = products.filter(p => p.id !== req.params.id);
    if (products.length === initialLen) {
      return res.status(404).json({ message: 'Product not found' });
    }
    res.json({ success: true, id: req.params.id });
  });

  // Announcements CRUD
  app.get('/api/announcements', (req, res) => {
    res.json(announcements);
  });

  app.post('/api/announcements', (req, res) => {
    const newAnn: Announcement = {
      id: `ann-${Date.now()}`,
      title: req.body.title || 'Baloch Decor Announcement',
      description: req.body.description || '',
      image: req.body.image || '',
      date: req.body.date || new Date().toISOString().split('T')[0],
      ctaText: req.body.ctaText || '',
      ctaLink: req.body.ctaLink || '',
      active: true
    };
    announcements.unshift(newAnn);
    res.status(201).json(newAnn);
  });

  app.delete('/api/announcements/:id', (req, res) => {
    announcements = announcements.filter(a => a.id !== req.params.id);
    res.json({ success: true });
  });

  // Order Inquiries
  app.get('/api/inquiries', (req, res) => {
    res.json(orderInquiries);
  });

  app.post('/api/inquiries', (req, res) => {
    const newInquiry: OrderInquiry = {
      id: `inq-${Date.now()}`,
      customerName: req.body.customerName || 'WhatsApp Customer',
      customerPhone: req.body.customerPhone || '',
      items: req.body.items || [],
      totalAmount: req.body.totalAmount || 0,
      notes: req.body.notes || '',
      createdAt: new Date().toISOString(),
      status: 'Pending'
    };
    orderInquiries.unshift(newInquiry);
    res.status(201).json(newInquiry);
  });

  // Shop Settings
  app.get('/api/settings', (req, res) => {
    res.json(shopSettings);
  });

  app.put('/api/settings', (req, res) => {
    shopSettings = { ...shopSettings, ...req.body };
    res.json(shopSettings);
  });

  // SEO Robots.txt
  app.get('/robots.txt', (req, res) => {
    res.type('text/plain');
    res.send(`User-agent: *
Allow: /
Disallow: /admin
Sitemap: ${req.protocol}://${req.get('host')}/sitemap.xml`);
  });

  // SEO Sitemap.xml
  app.get('/sitemap.xml', (req, res) => {
    res.type('application/xml');
    const baseUrl = `${req.protocol}://${req.get('host')}`;
    let xml = `<?xml version="1.0" encoding="UTF-8"?>\n`;
    xml += `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n`;

    // Static pages
    const pages = ['', 'products', 'categories', 'about', 'contact', 'announcements'];
    pages.forEach(p => {
      xml += `  <url>\n    <loc>${baseUrl}/${p}</loc>\n    <changefreq>daily</changefreq>\n    <priority>${p === '' ? '1.0' : '0.8'}</priority>\n  </url>\n`;
    });

    // Product pages
    products.forEach(prod => {
      xml += `  <url>\n    <loc>${baseUrl}/product/${prod.id}</loc>\n    <changefreq>weekly</changefreq>\n    <priority>0.9</priority>\n  </url>\n`;
    });

    xml += `</urlset>`;
    res.send(xml);
  });

  // --- VITE / STATIC SERVING ---
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa'
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`[Baloch Decor] Server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();
