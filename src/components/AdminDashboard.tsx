import React, { useState } from 'react';
import {
  Product,
  Announcement,
  OrderInquiry,
  ShopSettings,
  CategoryId,
  StockStatus,
  Language
} from '../types';
import { CATEGORIES } from '../data/categories';
import { TRANSLATIONS } from '../data/translations';
import {
  Package,
  Megaphone,
  ShoppingBag,
  Settings,
  Plus,
  Trash2,
  Edit2,
  Upload,
  Check,
  X,
  LogOut,
  LayoutDashboard,
  Tag,
  DollarSign,
  Image as ImageIcon
} from 'lucide-react';

interface AdminDashboardProps {
  products: Product[];
  onSaveProduct: (prod: Partial<Product>) => Promise<void>;
  onDeleteProduct: (id: string) => Promise<void>;
  announcements: Announcement[];
  onSaveAnnouncement: (ann: Partial<Announcement>) => Promise<void>;
  onDeleteAnnouncement: (id: string) => Promise<void>;
  inquiries: OrderInquiry[];
  settings: ShopSettings;
  onSaveSettings: (setts: ShopSettings) => Promise<void>;
  onLogout: () => void;
  lang: Language;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({
  products,
  onSaveProduct,
  onDeleteProduct,
  announcements,
  onSaveAnnouncement,
  onDeleteAnnouncement,
  inquiries,
  settings,
  onSaveSettings,
  onLogout,
  lang
}) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'products' | 'announcements' | 'inquiries' | 'settings'>('products');
  const t = TRANSLATIONS[lang];

  // --- Product Form State ---
  const [editingProduct, setEditingProduct] = useState<Partial<Product> | null>(null);
  const [productName, setProductName] = useState('');
  const [shortDesc, setShortDesc] = useState('');
  const [fullDetails, setFullDetails] = useState('');
  const [price, setPrice] = useState<number | ''>('');
  const [category, setCategory] = useState<CategoryId>('seat-covers');
  const [stockStatus, setStockStatus] = useState<StockStatus>('In Stock');
  const [isFeatured, setIsFeatured] = useState(false);
  const [discountPercent, setDiscountPercent] = useState<number | ''>('');
  const [images, setImages] = useState<string[]>([]);
  const [specKey, setSpecKey] = useState('');
  const [specValue, setSpecValue] = useState('');
  const [specifications, setSpecifications] = useState<Record<string, string>>({});
  const [saving, setSaving] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');

  // --- Announcement Form State ---
  const [annTitle, setAnnTitle] = useState('');
  const [annDesc, setAnnDesc] = useState('');
  const [annImage, setAnnImage] = useState('');
  const [annCtaText, setAnnCtaText] = useState('');

  // --- Settings Form State ---
  const [waNum, setWaNum] = useState(settings.whatsappNumber);
  const [phoneNum, setPhoneNum] = useState(settings.phoneNumber);
  const [address, setAddress] = useState(settings.shopAddress);

  // Open Edit Product Modal / Form
  const startEditProduct = (p: Product) => {
    setEditingProduct(p);
    setProductName(p.name);
    setShortDesc(p.shortDescription);
    setFullDetails(p.fullDetails);
    setPrice(p.price);
    setCategory(p.category);
    setStockStatus(p.stockStatus);
    setIsFeatured(p.isFeatured);
    setDiscountPercent(p.discountPercent || '');
    setImages(p.images || []);
    setSpecifications(p.specifications || {});
  };

  const resetProductForm = () => {
    setEditingProduct(null);
    setProductName('');
    setShortDesc('');
    setFullDetails('');
    setPrice('');
    setCategory('seat-covers');
    setStockStatus('In Stock');
    setIsFeatured(false);
    setDiscountPercent('');
    setImages([]);
    setSpecifications({});
  };

  // Image File Upload Handler (Converts file to Base64 image data URL)
  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files) return;

    Array.from(files).forEach((file: File) => {
      const reader = new FileReader();
      reader.onloadend = () => {
        if (typeof reader.result === 'string') {
          setImages(prev => [...prev, reader.result as string]);
        }
      };
      reader.readAsDataURL(file);
    });
  };

  const removeImage = (index: number) => {
    setImages(prev => prev.filter((_, i) => i !== index));
  };

  const addSpec = () => {
    if (!specKey || !specValue) return;
    setSpecifications(prev => ({ ...prev, [specKey]: specValue }));
    setSpecKey('');
    setSpecValue('');
  };

  const removeSpec = (k: string) => {
    setSpecifications(prev => {
      const copy = { ...prev };
      delete copy[k];
      return copy;
    });
  };

  const handleProductSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!productName || !price) return;
    setSaving(true);

    const payload: Partial<Product> = {
      id: editingProduct?.id,
      name: productName,
      shortDescription: shortDesc,
      fullDetails,
      price: Number(price),
      category,
      stockStatus,
      isFeatured,
      discountPercent: discountPercent ? Number(discountPercent) : 0,
      images: images.length > 0 ? images : ['https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&q=80&w=800'],
      specifications
    };

    await onSaveProduct(payload);
    setSaving(false);
    setSuccessMsg(t.productSaved);
    setTimeout(() => setSuccessMsg(''), 3000);
    resetProductForm();
  };

  const handleAnnSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!annTitle) return;
    await onSaveAnnouncement({
      title: annTitle,
      description: annDesc,
      image: annImage,
      ctaText: annCtaText,
      date: new Date().toISOString().split('T')[0],
      active: true
    });
    setAnnTitle('');
    setAnnDesc('');
    setAnnImage('');
    setAnnCtaText('');
    setSuccessMsg('Announcement created successfully!');
    setTimeout(() => setSuccessMsg(''), 3000);
  };

  const handleSettingsSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await onSaveSettings({
      ...settings,
      whatsappNumber: waNum,
      phoneNumber: phoneNum,
      shopAddress: address
    });
    setSuccessMsg('Shop settings updated!');
    setTimeout(() => setSuccessMsg(''), 3000);
  };

  return (
    <div className="min-h-screen bg-black text-white p-4 sm:p-6 lg:p-8 space-y-8 text-left">
      {/* Top Admin Header Bar */}
      <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-neutral-800">
        <div>
          <span className="text-xs font-mono uppercase tracking-widest text-emerald-400 bg-neutral-900 px-3 py-1 rounded-full border border-neutral-800">
            PROTECTED MANAGEMENT CONSOLE
          </span>
          <h1 className="text-2xl sm:text-3xl font-black uppercase tracking-tight text-white mt-1">
            Baloch Decor Admin Dashboard
          </h1>
        </div>

        <button
          onClick={onLogout}
          className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-neutral-800 hover:bg-rose-900/80 text-rose-200 text-xs font-extrabold uppercase tracking-wider transition border border-neutral-700"
        >
          <LogOut className="w-4 h-4" />
          <span>{t.logout}</span>
        </button>
      </div>

      {/* Admin Nav Tabs */}
      <div className="max-w-7xl mx-auto flex flex-wrap items-center gap-2 border-b border-neutral-800 pb-2">
        {[
          { id: 'products', label: t.addProduct + ' / Products', icon: Package },
          { id: 'announcements', label: t.announcements, icon: Megaphone },
          { id: 'inquiries', label: t.recentOrders, icon: ShoppingBag },
          { id: 'settings', label: t.shopSettings, icon: Settings }
        ].map(tab => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-bold text-xs uppercase tracking-wider transition ${
                isActive
                  ? 'bg-white text-black shadow-lg'
                  : 'bg-neutral-900 text-neutral-400 hover:text-white border border-neutral-800'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Global Success Notification */}
      {successMsg && (
        <div className="max-w-7xl mx-auto p-4 bg-emerald-950 border border-emerald-700 rounded-2xl text-emerald-300 text-sm font-bold flex items-center gap-2">
          <Check className="w-5 h-5 text-emerald-400" />
          <span>{successMsg}</span>
        </div>
      )}

      {/* Main Content Area */}
      <div className="max-w-7xl mx-auto">
        {/* --- PRODUCTS TAB --- */}
        {activeTab === 'products' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Add / Edit Product Form */}
            <div className="lg:col-span-6 bg-neutral-900 rounded-3xl border border-neutral-800 p-6 space-y-6">
              <div className="flex items-center justify-between border-b border-neutral-800 pb-4">
                <h3 className="text-base font-black uppercase tracking-wider text-white">
                  {editingProduct ? t.editProduct : t.addProduct}
                </h3>
                {editingProduct && (
                  <button
                    onClick={resetProductForm}
                    className="text-xs text-neutral-400 hover:text-white"
                  >
                    Cancel Edit
                  </button>
                )}
              </div>

              <form onSubmit={handleProductSubmit} className="space-y-4">
                {/* Product Name */}
                <div>
                  <label className="text-xs font-bold text-neutral-300 uppercase tracking-wider block mb-1">
                    {t.productName} *:
                  </label>
                  <input
                    type="text"
                    required
                    value={productName}
                    onChange={e => setProductName(e.target.value)}
                    placeholder="e.g. Luxury Car Seat Cover"
                    className="w-full px-4 py-3 bg-neutral-950 border border-neutral-700 rounded-xl text-white text-sm focus:outline-none focus:border-white transition"
                  />
                </div>

                {/* Price & Discount Row */}
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-bold text-neutral-300 uppercase tracking-wider block mb-1">
                      {t.pricePKR} *:
                    </label>
                    <input
                      type="number"
                      required
                      value={price}
                      onChange={e => setPrice(e.target.value ? Number(e.target.value) : '')}
                      placeholder="e.g. 18500"
                      className="w-full px-4 py-3 bg-neutral-950 border border-neutral-700 rounded-xl text-white text-sm font-mono focus:outline-none focus:border-white transition"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-bold text-neutral-300 uppercase tracking-wider block mb-1">
                      {t.discountPercent}:
                    </label>
                    <input
                      type="number"
                      value={discountPercent}
                      onChange={e => setDiscountPercent(e.target.value ? Number(e.target.value) : '')}
                      placeholder="e.g. 10"
                      className="w-full px-4 py-3 bg-neutral-950 border border-neutral-700 rounded-xl text-white text-sm font-mono focus:outline-none focus:border-white transition"
                    />
                  </div>
                </div>

                {/* Category & Stock Availability */}
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-bold text-neutral-300 uppercase tracking-wider block mb-1">
                      {t.category} *:
                    </label>
                    <select
                      value={category}
                      onChange={e => setCategory(e.target.value as CategoryId)}
                      className="w-full px-4 py-3 bg-neutral-950 border border-neutral-700 rounded-xl text-white text-xs font-bold focus:outline-none focus:border-white transition"
                    >
                      {CATEGORIES.map(cat => (
                        <option key={cat.id} value={cat.id}>
                          {cat.nameEn}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="text-xs font-bold text-neutral-300 uppercase tracking-wider block mb-1">
                      {t.stockStatus}:
                    </label>
                    <select
                      value={stockStatus}
                      onChange={e => setStockStatus(e.target.value as StockStatus)}
                      className="w-full px-4 py-3 bg-neutral-950 border border-neutral-700 rounded-xl text-white text-xs font-bold focus:outline-none focus:border-white transition"
                    >
                      <option value="In Stock">In Stock</option>
                      <option value="Low Stock">Low Stock</option>
                      <option value="Out of Stock">Out of Stock</option>
                      <option value="Custom Order">Custom Order</option>
                    </select>
                  </div>
                </div>

                {/* Short Description */}
                <div>
                  <label className="text-xs font-bold text-neutral-300 uppercase tracking-wider block mb-1">
                    {t.shortDescription}:
                  </label>
                  <input
                    type="text"
                    value={shortDesc}
                    onChange={e => setShortDesc(e.target.value)}
                    placeholder="Short highlight for product card..."
                    className="w-full px-4 py-2.5 bg-neutral-950 border border-neutral-700 rounded-xl text-white text-sm focus:outline-none focus:border-white transition"
                  />
                </div>

                {/* Full Details */}
                <div>
                  <label className="text-xs font-bold text-neutral-300 uppercase tracking-wider block mb-1">
                    {t.fullDetails}:
                  </label>
                  <textarea
                    rows={3}
                    value={fullDetails}
                    onChange={e => setFullDetails(e.target.value)}
                    placeholder="Detailed specifications, compatibility, and fitting information..."
                    className="w-full px-4 py-2.5 bg-neutral-950 border border-neutral-700 rounded-xl text-white text-sm focus:outline-none focus:border-white transition"
                  />
                </div>

                {/* Image Upload Box */}
                <div>
                  <label className="text-xs font-bold text-neutral-300 uppercase tracking-wider block mb-1">
                    {t.uploadImages}:
                  </label>
                  <div className="border-2 border-dashed border-neutral-700 hover:border-white rounded-2xl p-4 text-center bg-neutral-950 transition cursor-pointer relative">
                    <input
                      type="file"
                      multiple
                      accept="image/*"
                      onChange={handleImageUpload}
                      className="absolute inset-0 opacity-0 cursor-pointer w-full h-full"
                    />
                    <Upload className="w-8 h-8 mx-auto text-neutral-400 mb-2" />
                    <p className="text-xs font-bold text-white">
                      Click or Drag & Drop Product Images
                    </p>
                    <p className="text-[10px] text-neutral-400 mt-1">{t.uploadNote}</p>
                  </div>

                  {/* Uploaded Image Previews */}
                  {images.length > 0 && (
                    <div className="flex items-center gap-3 overflow-x-auto pt-3">
                      {images.map((img, idx) => (
                        <div
                          key={idx}
                          className="relative w-16 h-16 rounded-xl overflow-hidden border border-neutral-700 shrink-0 group"
                        >
                          <img src={img} alt="Preview" className="w-full h-full object-cover" />
                          <button
                            type="button"
                            onClick={() => removeImage(idx)}
                            className="absolute top-1 right-1 p-1 rounded-full bg-rose-600 text-white opacity-90 hover:opacity-100"
                          >
                            <X className="w-3 h-3" />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Featured Status Checkbox */}
                <div className="flex items-center gap-2 pt-2">
                  <input
                    type="checkbox"
                    id="featured"
                    checked={isFeatured}
                    onChange={e => setIsFeatured(e.target.checked)}
                    className="w-4 h-4 rounded border-neutral-700 bg-neutral-950 text-white"
                  />
                  <label htmlFor="featured" className="text-xs font-bold text-neutral-300">
                    {t.featuredStatus}
                  </label>
                </div>

                {/* Submit Product Button */}
                <button
                  type="submit"
                  disabled={saving}
                  className="w-full py-4 px-6 rounded-xl bg-white text-black font-extrabold text-xs uppercase tracking-wider hover:bg-neutral-200 transition shadow-lg flex items-center justify-center gap-2"
                >
                  <Check className="w-4 h-4" />
                  <span>{saving ? 'Saving...' : t.saveProduct}</span>
                </button>
              </form>
            </div>

            {/* Product List Table */}
            <div className="lg:col-span-6 bg-neutral-900 rounded-3xl border border-neutral-800 p-6 space-y-4">
              <div className="flex items-center justify-between border-b border-neutral-800 pb-4">
                <h3 className="text-base font-black uppercase tracking-wider text-white">
                  {t.totalProducts} ({products.length})
                </h3>
              </div>

              <div className="space-y-3 max-h-[700px] overflow-y-auto pr-1">
                {products.map(p => (
                  <div
                    key={p.id}
                    className="p-3.5 bg-neutral-950 rounded-2xl border border-neutral-800 flex items-center justify-between gap-4 hover:border-neutral-700 transition"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <img
                        src={p.images[0]}
                        alt={p.name}
                        className="w-14 h-14 object-cover rounded-xl border border-neutral-800 shrink-0"
                      />
                      <div className="min-w-0">
                        <h4 className="text-xs font-bold text-white truncate">{p.name}</h4>
                        <p className="text-[11px] text-neutral-400 font-mono mt-0.5">
                          {p.category} • {p.price} PKR
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        onClick={() => startEditProduct(p)}
                        className="p-2 rounded-lg bg-neutral-800 hover:bg-neutral-700 text-white transition"
                        title="Edit product"
                      >
                        <Edit2 className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => onDeleteProduct(p.id)}
                        className="p-2 rounded-lg bg-rose-950 hover:bg-rose-900 text-rose-300 transition"
                        title="Delete product"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* --- ANNOUNCEMENTS TAB --- */}
        {activeTab === 'announcements' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-6 bg-neutral-900 rounded-3xl border border-neutral-800 p-6 space-y-6">
              <h3 className="text-base font-black uppercase tracking-wider text-white border-b border-neutral-800 pb-4">
                {t.newAnnouncement}
              </h3>

              <form onSubmit={handleAnnSubmit} className="space-y-4">
                <div>
                  <label className="text-xs font-bold text-neutral-300 uppercase tracking-wider block mb-1">
                    {t.announcementTitle} *:
                  </label>
                  <input
                    type="text"
                    required
                    value={annTitle}
                    onChange={e => setAnnTitle(e.target.value)}
                    placeholder="e.g. Grand Baloch Decor Customization Season Sale"
                    className="w-full px-4 py-3 bg-neutral-950 border border-neutral-700 rounded-xl text-white text-sm focus:outline-none focus:border-white transition"
                  />
                </div>

                <div>
                  <label className="text-xs font-bold text-neutral-300 uppercase tracking-wider block mb-1">
                    {t.announcementDesc}:
                  </label>
                  <textarea
                    rows={4}
                    value={annDesc}
                    onChange={e => setAnnDesc(e.target.value)}
                    placeholder="Announcement details..."
                    className="w-full px-4 py-3 bg-neutral-950 border border-neutral-700 rounded-xl text-white text-sm focus:outline-none focus:border-white transition"
                  />
                </div>

                <div>
                  <label className="text-xs font-bold text-neutral-300 uppercase tracking-wider block mb-1">
                    Optional Banner Image URL:
                  </label>
                  <input
                    type="text"
                    value={annImage}
                    onChange={e => setAnnImage(e.target.value)}
                    placeholder="https://..."
                    className="w-full px-4 py-3 bg-neutral-950 border border-neutral-700 rounded-xl text-white text-sm focus:outline-none focus:border-white transition"
                  />
                </div>

                <div>
                  <label className="text-xs font-bold text-neutral-300 uppercase tracking-wider block mb-1">
                    {t.ctaText}:
                  </label>
                  <input
                    type="text"
                    value={annCtaText}
                    onChange={e => setAnnCtaText(e.target.value)}
                    placeholder="e.g. Order on WhatsApp"
                    className="w-full px-4 py-3 bg-neutral-950 border border-neutral-700 rounded-xl text-white text-sm focus:outline-none focus:border-white transition"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-4 px-6 rounded-xl bg-white text-black font-extrabold text-xs uppercase tracking-wider hover:bg-neutral-200 transition shadow-lg"
                >
                  {t.saveAnnouncement}
                </button>
              </form>
            </div>

            <div className="lg:col-span-6 bg-neutral-900 rounded-3xl border border-neutral-800 p-6 space-y-4">
              <h3 className="text-base font-black uppercase tracking-wider text-white border-b border-neutral-800 pb-4">
                Active Announcements ({announcements.length})
              </h3>

              <div className="space-y-4">
                {announcements.map(a => (
                  <div
                    key={a.id}
                    className="p-4 bg-neutral-950 rounded-2xl border border-neutral-800 flex items-start justify-between gap-4"
                  >
                    <div className="space-y-1">
                      <h4 className="text-sm font-bold text-white">{a.title}</h4>
                      <p className="text-xs text-neutral-400">{a.description}</p>
                      <span className="text-[10px] font-mono text-neutral-500">{a.date}</span>
                    </div>

                    <button
                      onClick={() => onDeleteAnnouncement(a.id)}
                      className="p-2 rounded-lg bg-rose-950 hover:bg-rose-900 text-rose-300 transition"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* --- INQUIRIES TAB --- */}
        {activeTab === 'inquiries' && (
          <div className="bg-neutral-900 rounded-3xl border border-neutral-800 p-6 space-y-4">
            <h3 className="text-base font-black uppercase tracking-wider text-white border-b border-neutral-800 pb-4">
              {t.recentOrders} ({inquiries.length})
            </h3>

            {inquiries.length === 0 ? (
              <p className="text-xs text-neutral-400 py-8 text-center">
                No inquiry logs recorded yet. Order inquiries generated via WhatsApp checkout will appear here.
              </p>
            ) : (
              <div className="space-y-4">
                {inquiries.map(inq => (
                  <div key={inq.id} className="p-4 bg-neutral-950 rounded-2xl border border-neutral-800 space-y-2">
                    <div className="flex items-center justify-between text-xs font-mono">
                      <span className="font-bold text-white">{inq.id}</span>
                      <span className="text-neutral-400">{inq.createdAt}</span>
                    </div>
                    <p className="text-xs text-neutral-300">
                      Total: <strong>{inq.totalAmount} PKR</strong>
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* --- SETTINGS TAB --- */}
        {activeTab === 'settings' && (
          <div className="max-w-xl bg-neutral-900 rounded-3xl border border-neutral-800 p-6 space-y-6">
            <h3 className="text-base font-black uppercase tracking-wider text-white border-b border-neutral-800 pb-4">
              {t.shopSettings}
            </h3>

            <form onSubmit={handleSettingsSubmit} className="space-y-4">
              <div>
                <label className="text-xs font-bold text-neutral-300 uppercase tracking-wider block mb-1">
                  {t.whatsappNumber}:
                </label>
                <input
                  type="text"
                  required
                  value={waNum}
                  onChange={e => setWaNum(e.target.value)}
                  className="w-full px-4 py-3 bg-neutral-950 border border-neutral-700 rounded-xl text-white text-sm font-mono focus:outline-none focus:border-white transition"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-neutral-300 uppercase tracking-wider block mb-1">
                  {t.phoneNumber}:
                </label>
                <input
                  type="text"
                  required
                  value={phoneNum}
                  onChange={e => setPhoneNum(e.target.value)}
                  className="w-full px-4 py-3 bg-neutral-950 border border-neutral-700 rounded-xl text-white text-sm font-mono focus:outline-none focus:border-white transition"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-neutral-300 uppercase tracking-wider block mb-1">
                  {t.shopAddress}:
                </label>
                <input
                  type="text"
                  required
                  value={address}
                  onChange={e => setAddress(e.target.value)}
                  className="w-full px-4 py-3 bg-neutral-950 border border-neutral-700 rounded-xl text-white text-sm focus:outline-none focus:border-white transition"
                />
              </div>

              <button
                type="submit"
                className="w-full py-4 px-6 rounded-xl bg-white text-black font-extrabold text-xs uppercase tracking-wider hover:bg-neutral-200 transition shadow-lg"
              >
                Save Settings
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};
