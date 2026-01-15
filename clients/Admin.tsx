
import React, { useState, useEffect, useRef } from 'react';
import { Product, Category, Order, User } from './types';
import { formatCurrency } from './utils';

declare global {
  interface Window {
    L: any;
  }
}

const ProductFormModal = ({
    isOpen,
    onClose,
    product,
    onSave,
    categories,
    subCategories
}: {
    isOpen: boolean;
    onClose: () => void;
    product: Product | null;
    onSave: (p: Product) => void;
    categories: Category[];
    subCategories: Record<string, string[]>;
}) => {
    const defaultProduct: Partial<Product> = {
        title: '',
        category: categories[1] || 'Phones', // Default to first available category
        subCategory: '',
        price: 0,
        image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&q=80&w=500',
        rating: 5,
        reviews: 0,
        description: '',
        discount: 0,
        isFlashSale: false,
        soldCount: 0,
        totalStock: 100,
        gallery: [],
        videos: []
    };

    const [formData, setFormData] = useState<Partial<Product>>(product || defaultProduct);
    const [hasInstallment, setHasInstallment] = useState(!!product?.installment);

    React.useEffect(() => {
        setFormData(product || defaultProduct);
        setHasInstallment(!!product?.installment);
    }, [product]);

    const handleCategoryChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        const newCat = e.target.value;
        setFormData({ ...formData, category: newCat, subCategory: '' });
    };

    if (!isOpen) return null;

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const finalProduct = { ...formData };
        
        if (!hasInstallment) {
            delete finalProduct.installment;
        } else if (!finalProduct.installment) {
            finalProduct.installment = { deposit: 0, daily: 0, durationDays: 365 };
        }

        onSave(finalProduct as Product);
        onClose();
    };

    const handleArrayChange = (field: 'gallery' | 'videos', index: number, value: string) => {
        const currentArray = formData[field] || [];
        const newArray = [...currentArray];
        newArray[index] = value;
        setFormData({ ...formData, [field]: newArray });
    };

    const addArrayItem = (field: 'gallery' | 'videos') => {
        const currentArray = formData[field] || [];
        setFormData({ ...formData, [field]: [...currentArray, ''] });
    };

    const removeArrayItem = (field: 'gallery' | 'videos', index: number) => {
        const currentArray = formData[field] || [];
        setFormData({ ...formData, [field]: currentArray.filter((_, i) => i !== index) });
    };

    const availableSubCategories = formData.category ? subCategories[formData.category] || [] : [];

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose}></div>
            <div className="bg-white rounded-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto relative z-10 p-6 shadow-2xl animate-fadeIn">
                <div className="flex justify-between items-center mb-6">
                    <h2 className="text-xl font-bold text-sky-800">{product ? 'Edit Product' : 'Add New Product'}</h2>
                    <button onClick={onClose}><i className="fa-solid fa-xmark text-xl text-gray-500"></i></button>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="md:col-span-2">
                            <label className="block text-sm font-bold mb-1 text-gray-700">Title</label>
                            <input type="text" required className="w-full border p-2 rounded focus:ring-sky-500 focus:border-sky-500 outline-none" 
                                value={formData.title} onChange={e => setFormData({...formData, title: e.target.value})} />
                        </div>
                        <div>
                            <label className="block text-sm font-bold mb-1 text-gray-700">Category</label>
                            <select className="w-full border p-2 rounded focus:ring-sky-500 focus:border-sky-500 outline-none"
                                value={formData.category} onChange={handleCategoryChange}
                            >
                                {categories.filter(c => c !== 'All').map(c => <option key={c} value={c}>{c}</option>)}
                            </select>
                        </div>
                        <div>
                            <label className="block text-sm font-bold mb-1 text-gray-700">Sub Category</label>
                            <select 
                                className="w-full border p-2 rounded focus:ring-sky-500 focus:border-sky-500 outline-none"
                                value={formData.subCategory || ''} 
                                onChange={e => setFormData({...formData, subCategory: e.target.value})}
                                disabled={availableSubCategories.length === 0}
                            >
                                <option value="">Select Sub Category...</option>
                                {availableSubCategories.map(sub => <option key={sub} value={sub}>{sub}</option>)}
                            </select>
                        </div>
                        <div>
                            <label className="block text-sm font-bold mb-1 text-gray-700">Price</label>
                            <input type="number" required className="w-full border p-2 rounded focus:ring-sky-500 focus:border-sky-500 outline-none" 
                                value={formData.price} onChange={e => setFormData({...formData, price: Number(e.target.value)})} />
                        </div>
                        <div>
                            <label className="block text-sm font-bold mb-1 text-gray-700">Discount %</label>
                            <input type="number" className="w-full border p-2 rounded focus:ring-sky-500 focus:border-sky-500 outline-none" 
                                value={formData.discount || 0} onChange={e => setFormData({...formData, discount: Number(e.target.value)})} />
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-bold mb-1 text-gray-700">Main Image URL</label>
                        <input type="text" required className="w-full border p-2 rounded focus:ring-sky-500 focus:border-sky-500 outline-none" 
                            value={formData.image} onChange={e => setFormData({...formData, image: e.target.value})} />
                        {formData.image && <img src={formData.image} alt="Preview" className="h-20 w-20 object-cover mt-2 rounded border" />}
                    </div>

                    {/* Gallery Images */}
                    <div className="border p-4 rounded-lg bg-gray-50">
                        <label className="block text-sm font-bold mb-2 text-gray-700">Additional Gallery Images</label>
                        <div className="space-y-2">
                            {(formData.gallery || []).map((url, idx) => (
                                <div key={idx} className="flex gap-2">
                                    <input 
                                        type="text" 
                                        className="flex-1 border p-2 rounded text-sm focus:ring-sky-500 focus:border-sky-500 outline-none"
                                        placeholder="Image URL"
                                        value={url}
                                        onChange={e => handleArrayChange('gallery', idx, e.target.value)}
                                    />
                                    <button type="button" onClick={() => removeArrayItem('gallery', idx)} className="text-red-500 hover:bg-red-50 px-2 rounded">
                                        <i className="fa-solid fa-trash"></i>
                                    </button>
                                </div>
                            ))}
                            <button type="button" onClick={() => addArrayItem('gallery')} className="text-sm text-sky-600 font-bold hover:underline flex items-center gap-1">
                                <i className="fa-solid fa-plus"></i> Add Image URL
                            </button>
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-bold mb-1 text-gray-700">Description</label>
                        <textarea className="w-full border p-2 rounded focus:ring-sky-500 focus:border-sky-500 outline-none" rows={3}
                            value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})} />
                    </div>

                    <div className="border p-4 rounded-lg bg-gray-50">
                        <label className="flex items-center gap-2 font-bold mb-2 cursor-pointer text-gray-700">
                            <input type="checkbox" checked={hasInstallment} onChange={e => setHasInstallment(e.target.checked)} className="accent-sky-500" />
                            Enable Lipa Mdogo Mdogo
                        </label>
                        {hasInstallment && (
                            <div className="grid grid-cols-3 gap-4">
                                <div>
                                    <label className="text-xs text-gray-600">Deposit</label>
                                    <input type="number" className="w-full border p-2 rounded focus:ring-sky-500 outline-none" 
                                        value={formData.installment?.deposit || 0}
                                        onChange={e => setFormData({...formData, installment: { ...(formData.installment || {daily: 0, durationDays: 365}), deposit: Number(e.target.value) }})} />
                                </div>
                                <div>
                                    <label className="text-xs text-gray-600">Daily Rate</label>
                                    <input type="number" className="w-full border p-2 rounded focus:ring-sky-500 outline-none" 
                                        value={formData.installment?.daily || 0}
                                        onChange={e => setFormData({...formData, installment: { ...(formData.installment || {deposit: 0, durationDays: 365}), daily: Number(e.target.value) }})} />
                                </div>
                                <div>
                                    <label className="text-xs text-gray-600">Duration (Days)</label>
                                    <input type="number" className="w-full border p-2 rounded focus:ring-sky-500 outline-none" 
                                        value={formData.installment?.durationDays || 365}
                                        onChange={e => setFormData({...formData, installment: { ...(formData.installment || {deposit: 0, daily: 0}), durationDays: Number(e.target.value) }})} />
                                </div>
                            </div>
                        )}
                    </div>

                    <div className="border p-4 rounded-lg bg-orange-50 border-orange-100">
                        <label className="flex items-center gap-2 font-bold mb-2 cursor-pointer text-orange-700">
                            <input type="checkbox" checked={formData.isFlashSale} onChange={e => setFormData({...formData, isFlashSale: e.target.checked})} className="accent-orange-500" />
                            Enable Flash Sale
                        </label>
                        {formData.isFlashSale && (
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="text-xs text-orange-700">Items Sold</label>
                                    <input type="number" className="w-full border border-orange-200 p-2 rounded focus:ring-orange-500 outline-none" 
                                        value={formData.soldCount || 0}
                                        onChange={e => setFormData({...formData, soldCount: Number(e.target.value)})} />
                                </div>
                                <div>
                                    <label className="text-xs text-orange-700">Total Stock</label>
                                    <input type="number" className="w-full border border-orange-200 p-2 rounded focus:ring-orange-500 outline-none" 
                                        value={formData.totalStock || 100}
                                        onChange={e => setFormData({...formData, totalStock: Number(e.target.value)})} />
                                </div>
                            </div>
                        )}
                    </div>

                    <button type="submit" className="w-full bg-sky-600 text-white font-bold py-3 rounded-lg hover:bg-sky-700 shadow-md">
                        {product ? 'Update Product' : 'Create Product'}
                    </button>
                </form>
            </div>
        </div>
    );
};

const OrderLocationModal = ({ 
    order, 
    onClose 
}: { 
    order: Order; 
    onClose: () => void; 
}) => {
    const mapRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (!order.location) return;
        
        // Slight delay to ensure DOM is ready
        const timer = setTimeout(() => {
            if (window.L && mapRef.current) {
                const map = window.L.map(mapRef.current).setView([order.location!.lat, order.location!.lng], 15);
                
                window.L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
                    attribution: '© OpenStreetMap contributors'
                }).addTo(map);

                const marker = window.L.marker([order.location!.lat, order.location!.lng]).addTo(map);
                
                marker.bindPopup(`
                    <div style="text-align:center;">
                        <strong>${order.customerName}</strong><br/>
                        ${order.location!.address}<br/>
                        <span style="font-size: 10px; color: #666;">${order.location!.city}</span>
                    </div>
                `).openPopup();
            }
        }, 100);

        return () => clearTimeout(timer);
    }, [order]);

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose}></div>
            <div className="bg-white rounded-xl w-full max-w-2xl relative z-10 overflow-hidden shadow-2xl animate-fadeIn">
                <div className="bg-sky-600 p-4 text-white flex justify-between items-center">
                    <h3 className="font-bold flex items-center gap-2">
                        <i className="fa-solid fa-map-location-dot"></i> Customer Location
                    </h3>
                    <button onClick={onClose}><i className="fa-solid fa-xmark text-xl"></i></button>
                </div>
                <div className="h-80 w-full bg-gray-100" ref={mapRef}></div>
                <div className="p-4 bg-white border-t">
                     <div className="flex items-start gap-3">
                         <div className="w-10 h-10 rounded-full bg-sky-100 flex items-center justify-center text-sky-600 font-bold shrink-0">
                             {order.customerName.charAt(0).toUpperCase()}
                         </div>
                         <div>
                             <p className="font-bold text-gray-800">{order.customerName}</p>
                             <p className="text-gray-600 text-sm">{order.location?.address}</p>
                             <p className="text-xs text-gray-400 mt-1">Lat: {order.location?.lat.toFixed(4)}, Lng: {order.location?.lng.toFixed(4)}</p>
                         </div>
                     </div>
                </div>
            </div>
        </div>
    );
};

export const AdminDashboard = ({ 
    products,
    categories,
    subCategories,
    orders,
    users,
    onLogout,
    onAddProduct,
    onUpdateProduct,
    onDeleteProduct,
    onAddCategory,
    onDeleteCategory,
    onEditCategory,
    onAddSubCategory,
    onDeleteSubCategory,
    onAddAdmin
}: { 
    products: Product[];
    categories: Category[];
    subCategories: Record<string, string[]>;
    orders: Order[];
    users: User[];
    onLogout: () => void;
    onAddProduct: (p: Product) => void;
    onUpdateProduct: (p: Product) => void;
    onDeleteProduct: (id: number) => void;
    onAddCategory: (c: Category) => void;
    onDeleteCategory: (c: Category) => void;
    onEditCategory: (oldName: Category, newName: Category) => void;
    onAddSubCategory: (cat: string, sub: string) => void;
    onDeleteSubCategory: (cat: string, sub: string) => void;
    onAddAdmin: (email: string, name: string) => void;
}) => {
    const [activeTab, setActiveTab] = useState<'inventory' | 'orders' | 'users'>('inventory');
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingProduct, setEditingProduct] = useState<Product | null>(null);
    const [newCategory, setNewCategory] = useState('');
    const [selectedOrderLocation, setSelectedOrderLocation] = useState<Order | null>(null);
    
    // Admin Management State
    const [newAdminEmail, setNewAdminEmail] = useState('');
    const [newAdminName, setNewAdminName] = useState('');

    // Category Management State
    const [editingCategory, setEditingCategory] = useState<string | null>(null);
    const [editCategoryName, setEditCategoryName] = useState('');
    const [expandedCategory, setExpandedCategory] = useState<string | null>(null);
    const [newSubCategory, setNewSubCategory] = useState<Record<string, string>>({});

    const handleEdit = (product: Product) => {
        setEditingProduct(product);
        setIsModalOpen(true);
    };

    const handleAddNew = () => {
        setEditingProduct(null);
        setIsModalOpen(true);
    };

    const handleSave = (product: Product) => {
        if (editingProduct) {
            onUpdateProduct(product);
        } else {
            onAddProduct(product);
        }
    };

    const handleAddCategoryClick = () => {
        if (newCategory.trim()) {
            onAddCategory(newCategory.trim());
            setNewCategory('');
        }
    };

    const startEditingCategory = (cat: string) => {
        setEditingCategory(cat);
        setEditCategoryName(cat);
    };

    const saveCategoryEdit = () => {
        if (editingCategory && editCategoryName.trim() && editCategoryName !== editingCategory) {
            onEditCategory(editingCategory, editCategoryName.trim());
        }
        setEditingCategory(null);
        setEditCategoryName('');
    };
    
    const handleAddSubCategoryClick = (cat: string) => {
        const sub = newSubCategory[cat]?.trim();
        if (sub) {
            onAddSubCategory(cat, sub);
            setNewSubCategory(prev => ({...prev, [cat]: ''}));
        }
    };

    const handleCreateAdmin = (e: React.FormEvent) => {
        e.preventDefault();
        if (newAdminEmail && newAdminName) {
            onAddAdmin(newAdminEmail, newAdminName);
            setNewAdminEmail('');
            setNewAdminName('');
            alert(`Admin ${newAdminName} created successfully.`);
        }
    };

    return (
        <div className="min-h-screen bg-sky-50 pb-20 font-sans">
            {/* Top Navigation */}
            <nav className="bg-sky-600 text-white px-6 py-4 flex justify-between items-center shadow-lg sticky top-0 z-40">
                <div className="font-bold text-xl flex items-center gap-2">
                     <div className="bg-white text-sky-600 p-1.5 rounded-lg shadow-sm">
                         <i className="fa-solid fa-gauge-high text-sm"></i>
                     </div>
                     <span>ShopMall Admin</span>
                </div>
                <div className="flex gap-4">
                     <div className="flex bg-sky-700 rounded-lg p-1">
                        <button 
                            onClick={() => setActiveTab('inventory')}
                            className={`px-4 py-1.5 rounded-md text-sm font-medium transition-colors ${activeTab === 'inventory' ? 'bg-white text-sky-700 shadow-sm' : 'text-sky-100 hover:bg-sky-600'}`}
                        >
                            Inventory
                        </button>
                        <button 
                            onClick={() => setActiveTab('orders')}
                            className={`px-4 py-1.5 rounded-md text-sm font-medium transition-colors ${activeTab === 'orders' ? 'bg-white text-sky-700 shadow-sm' : 'text-sky-100 hover:bg-sky-600'}`}
                        >
                            Orders
                        </button>
                        <button 
                            onClick={() => setActiveTab('users')}
                            className={`px-4 py-1.5 rounded-md text-sm font-medium transition-colors ${activeTab === 'users' ? 'bg-white text-sky-700 shadow-sm' : 'text-sky-100 hover:bg-sky-600'}`}
                        >
                            Admins & Users
                        </button>
                     </div>
                     <button onClick={onLogout} className="bg-sky-700 hover:bg-sky-800 px-4 py-2 rounded-lg text-sm transition-colors border border-sky-600 shadow-sm">
                        Logout
                    </button>
                </div>
            </nav>

            <div className="container mx-auto px-4 py-8">
                {/* Stats */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
                    <div className="bg-white p-6 rounded-xl shadow-sm border border-sky-100 hover:shadow-md transition-shadow">
                        <div className="text-sky-500 text-xs font-bold uppercase mb-1">Total Products</div>
                        <div className="text-3xl font-bold text-gray-800">{products.length}</div>
                    </div>
                    <div className="bg-white p-6 rounded-xl shadow-sm border border-sky-100 hover:shadow-md transition-shadow">
                        <div className="text-sky-500 text-xs font-bold uppercase mb-1">Pending Orders</div>
                        <div className="text-3xl font-bold text-gray-800">{orders.filter(o => o.status === 'Pending' || o.status === 'Processing').length}</div>
                    </div>
                    <div className="bg-white p-6 rounded-xl shadow-sm border border-sky-100 hover:shadow-md transition-shadow">
                        <div className="text-sky-500 text-xs font-bold uppercase mb-1">Total Users</div>
                        <div className="text-3xl font-bold text-gray-800">{users.length}</div>
                    </div>
                    <div className="bg-white p-6 rounded-xl shadow-sm border border-sky-100 hover:shadow-md transition-shadow">
                        <div className="text-sky-500 text-xs font-bold uppercase mb-1">Revenue (Est)</div>
                        <div className="text-3xl font-bold text-green-600">KES 4.5M</div>
                    </div>
                </div>

                {activeTab === 'inventory' && (
                    <>
                        {/* Category Management */}
                        <div className="bg-white p-6 rounded-xl shadow-sm border border-sky-100 mb-8">
                            <h3 className="font-bold text-lg text-gray-800 mb-4 flex items-center gap-2">
                                <i className="fa-solid fa-list text-sky-500"></i> Manage Categories
                            </h3>
                            
                            <div className="flex gap-2 max-w-md mb-6">
                                <input 
                                    type="text" 
                                    placeholder="New Main Category" 
                                    className="flex-1 border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-sky-500 focus:ring-1 focus:ring-sky-500"
                                    value={newCategory}
                                    onChange={(e) => setNewCategory(e.target.value)}
                                    onKeyDown={(e) => e.key === 'Enter' && handleAddCategoryClick()}
                                />
                                <button 
                                    onClick={handleAddCategoryClick}
                                    disabled={!newCategory.trim()}
                                    className="bg-green-600 text-white px-4 py-2 rounded-lg text-sm font-bold hover:bg-green-700 disabled:opacity-50 transition-colors"
                                >
                                    <i className="fa-solid fa-plus mr-1"></i> Add
                                </button>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                                {categories.filter(c => c !== 'All').map(cat => (
                                    <div key={cat} className="border border-gray-200 rounded-lg overflow-hidden bg-white">
                                        <div className="bg-sky-50 p-3 flex justify-between items-center border-b border-gray-100">
                                            {editingCategory === cat ? (
                                                <div className="flex items-center gap-1 w-full">
                                                     <input 
                                                        type="text" 
                                                        value={editCategoryName}
                                                        onChange={(e) => setEditCategoryName(e.target.value)}
                                                        className="flex-1 border rounded px-2 py-1 text-sm focus:ring-1 focus:ring-sky-500 outline-none"
                                                        autoFocus
                                                        onKeyDown={(e) => {
                                                            if(e.key === 'Enter') saveCategoryEdit();
                                                            if(e.key === 'Escape') setEditingCategory(null);
                                                        }}
                                                    />
                                                    <button onClick={saveCategoryEdit} className="text-green-600 w-6 h-6 flex items-center justify-center"><i className="fa-solid fa-check"></i></button>
                                                    <button onClick={() => setEditingCategory(null)} className="text-gray-500 w-6 h-6 flex items-center justify-center"><i className="fa-solid fa-xmark"></i></button>
                                                </div>
                                            ) : (
                                                <div className="flex items-center justify-between w-full">
                                                    <span className="font-bold text-gray-700">{cat}</span>
                                                    <div className="flex items-center gap-1">
                                                        <button 
                                                            onClick={() => startEditingCategory(cat)} 
                                                            className="text-gray-400 hover:text-sky-600 p-1"
                                                        >
                                                            <i className="fa-solid fa-pen text-xs"></i>
                                                        </button>
                                                        <button 
                                                            onClick={() => {
                                                                if(confirm(`Delete category "${cat}"? Products in this category may become uncategorized.`)) onDeleteCategory(cat);
                                                            }} 
                                                            className="text-gray-400 hover:text-red-600 p-1"
                                                        >
                                                            <i className="fa-solid fa-trash text-xs"></i>
                                                        </button>
                                                        <button 
                                                            onClick={() => setExpandedCategory(expandedCategory === cat ? null : cat)}
                                                            className={`text-gray-400 hover:text-gray-800 p-1 transition-transform ${expandedCategory === cat ? 'rotate-180' : ''}`}
                                                        >
                                                            <i className="fa-solid fa-chevron-down text-xs"></i>
                                                        </button>
                                                    </div>
                                                </div>
                                            )}
                                        </div>
                                        
                                        {(expandedCategory === cat) && (
                                            <div className="p-3 bg-white animate-fadeIn">
                                                <div className="text-xs font-bold text-gray-400 uppercase mb-2">Sub-Categories</div>
                                                <div className="space-y-2 mb-3">
                                                    {(subCategories[cat] || []).length === 0 ? (
                                                        <div className="text-xs text-gray-400 italic">No sub-categories yet</div>
                                                    ) : (
                                                        (subCategories[cat] || []).map(sub => (
                                                            <div key={sub} className="flex justify-between items-center group">
                                                                <span className="text-sm text-gray-600">{sub}</span>
                                                                <button 
                                                                    onClick={() => {
                                                                        if(confirm(`Delete sub-category "${sub}" from ${cat}?`)) onDeleteSubCategory(cat, sub);
                                                                    }}
                                                                    className="text-gray-300 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity"
                                                                >
                                                                    <i className="fa-solid fa-xmark"></i>
                                                                </button>
                                                            </div>
                                                        ))
                                                    )}
                                                </div>
                                                <div className="flex gap-2">
                                                    <input 
                                                        type="text"
                                                        placeholder="Add sub-category"
                                                        className="flex-1 border rounded px-2 py-1 text-xs focus:border-sky-500 outline-none"
                                                        value={newSubCategory[cat] || ''}
                                                        onChange={(e) => setNewSubCategory({...newSubCategory, [cat]: e.target.value})}
                                                        onKeyDown={(e) => e.key === 'Enter' && handleAddSubCategoryClick(cat)}
                                                    />
                                                    <button 
                                                        onClick={() => handleAddSubCategoryClick(cat)}
                                                        disabled={!newSubCategory[cat]?.trim()}
                                                        className="bg-sky-100 text-sky-600 px-2 py-1 rounded text-xs font-bold hover:bg-sky-200 disabled:opacity-50"
                                                    >
                                                        Add
                                                    </button>
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Product Inventory */}
                        <div className="bg-white rounded-xl shadow-sm border border-sky-100 overflow-hidden">
                            <div className="p-6 border-b flex flex-col sm:flex-row justify-between items-center gap-4 bg-sky-50/50">
                                <h3 className="font-bold text-lg text-gray-800 flex items-center gap-2">
                                    <i className="fa-solid fa-boxes-stacked text-sky-500"></i> Inventory Management
                                </h3>
                                <button 
                                    onClick={handleAddNew}
                                    className="bg-sky-500 text-white px-4 py-2 rounded-lg text-sm font-bold hover:bg-sky-600 transition-colors flex items-center gap-2 shadow-sm"
                                >
                                    <i className="fa-solid fa-plus"></i> Add Product
                                </button>
                            </div>
                            <div className="overflow-x-auto">
                                <table className="w-full text-sm text-left text-gray-600">
                                    <thead className="bg-gray-50 text-gray-700 uppercase">
                                        <tr>
                                            <th className="px-6 py-3">Product</th>
                                            <th className="px-6 py-3">Category</th>
                                            <th className="px-6 py-3">Price</th>
                                            <th className="px-6 py-3">Rating</th>
                                            <th className="px-6 py-3 text-right">Actions</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {products.map(product => (
                                            <tr key={product.id} className="border-b hover:bg-sky-50/30 transition-colors">
                                                <td className="px-6 py-4 font-medium text-gray-900 flex items-center gap-3 min-w-[250px]">
                                                    <img src={product.image} className="w-10 h-10 rounded object-cover border" alt="" />
                                                    <div>
                                                        <div className="line-clamp-1">{product.title}</div>
                                                        {product.isFlashSale && <span className="text-[10px] bg-red-100 text-red-600 px-1 rounded font-bold">FLASH</span>}
                                                    </div>
                                                </td>
                                                <td className="px-6 py-4">
                                                    <div className="flex flex-col items-start gap-1">
                                                        <span className="bg-gray-100 text-gray-800 px-2 py-1 rounded text-xs font-medium">
                                                            {product.category}
                                                        </span>
                                                        {product.subCategory && (
                                                            <span className="text-xs text-gray-500 ml-1 border-l-2 border-gray-300 pl-1">
                                                                {product.subCategory}
                                                            </span>
                                                        )}
                                                    </div>
                                                </td>
                                                <td className="px-6 py-4">{formatCurrency(product.price)}</td>
                                                <td className="px-6 py-4">{product.rating} <i className="fa-solid fa-star text-yellow-400 text-xs"></i></td>
                                                <td className="px-6 py-4 text-right whitespace-nowrap">
                                                    <button onClick={() => handleEdit(product)} className="text-sky-600 hover:text-sky-800 font-medium mr-4 inline-flex items-center gap-1">
                                                        <i className="fa-regular fa-pen-to-square"></i> Edit
                                                    </button>
                                                    <button 
                                                        onClick={() => {
                                                            if (confirm('Are you sure you want to delete this product?')) {
                                                                onDeleteProduct(product.id);
                                                            }
                                                        }} 
                                                        className="text-red-600 hover:text-red-800 font-medium inline-flex items-center gap-1"
                                                    >
                                                        <i className="fa-regular fa-trash-can"></i> Delete
                                                    </button>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </>
                )}

                {activeTab === 'orders' && (
                    <div className="bg-white rounded-xl shadow-sm border border-sky-100 overflow-hidden">
                        <div className="p-6 border-b bg-sky-50/50">
                            <h3 className="font-bold text-lg text-gray-800 flex items-center gap-2">
                                <i className="fa-solid fa-truck-fast text-sky-500"></i> Customer Orders
                            </h3>
                        </div>
                        <div className="overflow-x-auto">
                            <table className="w-full text-sm text-left text-gray-600">
                                <thead className="bg-gray-50 text-gray-700 uppercase">
                                    <tr>
                                        <th className="px-6 py-3">Order ID</th>
                                        <th className="px-6 py-3">Customer</th>
                                        <th className="px-6 py-3">Total</th>
                                        <th className="px-6 py-3">Status</th>
                                        <th className="px-6 py-3">Location</th>
                                        <th className="px-6 py-3 text-right">Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {orders.length === 0 ? (
                                        <tr>
                                            <td colSpan={6} className="px-6 py-10 text-center text-gray-500 italic">No orders yet.</td>
                                        </tr>
                                    ) : (
                                        orders.map(order => (
                                            <tr key={order.id} className="border-b hover:bg-sky-50/30 transition-colors">
                                                <td className="px-6 py-4 font-mono font-medium text-gray-800">
                                                    {order.id}
                                                    <div className="text-xs text-gray-400">{order.date}</div>
                                                </td>
                                                <td className="px-6 py-4">
                                                    <div className="font-bold text-gray-900">{order.customerName}</div>
                                                    <div className="text-xs text-gray-500">{order.items.length} Items</div>
                                                </td>
                                                <td className="px-6 py-4 font-bold text-gray-900">{formatCurrency(order.total)}</td>
                                                <td className="px-6 py-4">
                                                    <span className={`px-2 py-1 rounded text-xs font-bold ${
                                                        order.status === 'Delivered' ? 'bg-green-100 text-green-700' :
                                                        order.status === 'Pending' ? 'bg-yellow-100 text-yellow-700' :
                                                        order.status === 'Cancelled' ? 'bg-red-100 text-red-700' :
                                                        'bg-blue-100 text-blue-700'
                                                    }`}>
                                                        {order.status}
                                                    </span>
                                                </td>
                                                <td className="px-6 py-4">
                                                    {order.location ? (
                                                        <button 
                                                            onClick={() => setSelectedOrderLocation(order)}
                                                            className="text-sky-600 hover:text-sky-800 font-medium flex items-center gap-1 hover:underline"
                                                        >
                                                            <i className="fa-solid fa-map-location-dot"></i> View Map
                                                        </button>
                                                    ) : (
                                                        <span className="text-gray-400 italic">Not available</span>
                                                    )}
                                                </td>
                                                <td className="px-6 py-4 text-right">
                                                    <button className="text-gray-500 hover:text-gray-800 font-medium">Details</button>
                                                </td>
                                            </tr>
                                        ))
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </div>
                )}

                {activeTab === 'users' && (
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                         {/* Add Admin Form */}
                        <div className="bg-white rounded-xl shadow-sm border border-sky-100 p-6 h-fit">
                            <h3 className="font-bold text-lg text-gray-800 mb-4 flex items-center gap-2">
                                <i className="fa-solid fa-user-shield text-sky-500"></i> Add New Admin
                            </h3>
                            <form onSubmit={handleCreateAdmin} className="space-y-4">
                                <div>
                                    <label className="block text-sm font-bold text-gray-700 mb-1">Name</label>
                                    <input 
                                        type="text" 
                                        required 
                                        className="w-full border border-gray-300 rounded-lg p-2.5 focus:ring-1 focus:ring-sky-500 outline-none"
                                        placeholder="Admin Name"
                                        value={newAdminName}
                                        onChange={e => setNewAdminName(e.target.value)}
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-bold text-gray-700 mb-1">Email</label>
                                    <input 
                                        type="email" 
                                        required 
                                        className="w-full border border-gray-300 rounded-lg p-2.5 focus:ring-1 focus:ring-sky-500 outline-none"
                                        placeholder="admin@shopmall.com"
                                        value={newAdminEmail}
                                        onChange={e => setNewAdminEmail(e.target.value)}
                                    />
                                </div>
                                <div className="text-xs text-gray-500 bg-sky-50 p-3 rounded">
                                    <i className="fa-solid fa-info-circle mr-1"></i>
                                    New admins will use the default password 'admin123' to login initially.
                                </div>
                                <button type="submit" className="w-full bg-sky-600 text-white font-bold py-2.5 rounded-lg hover:bg-sky-700 shadow-md">
                                    Create Admin
                                </button>
                            </form>
                        </div>

                        {/* User List */}
                        <div className="lg:col-span-2 bg-white rounded-xl shadow-sm border border-sky-100 p-6">
                            <h3 className="font-bold text-lg text-gray-800 mb-4">All Users & Admins</h3>
                            <div className="overflow-x-auto">
                                <table className="w-full text-sm text-left text-gray-600">
                                    <thead className="bg-gray-50 text-gray-700 uppercase">
                                        <tr>
                                            <th className="px-4 py-3">User</th>
                                            <th className="px-4 py-3">Role</th>
                                            <th className="px-4 py-3">Email</th>
                                            <th className="px-4 py-3 text-right">Status</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {users.map((u, i) => (
                                            <tr key={i} className="border-b last:border-0 hover:bg-gray-50">
                                                <td className="px-4 py-3 flex items-center gap-3">
                                                    <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-white ${u.role === 'admin' ? 'bg-sky-500' : 'bg-gray-400'}`}>
                                                        {u.name.charAt(0).toUpperCase()}
                                                    </div>
                                                    <span className="font-medium text-gray-900">{u.name}</span>
                                                </td>
                                                <td className="px-4 py-3">
                                                    {u.role === 'admin' ? (
                                                        <span className="bg-sky-100 text-sky-700 px-2 py-0.5 rounded text-xs font-bold border border-sky-200">Admin</span>
                                                    ) : (
                                                        <span className="bg-gray-100 text-gray-600 px-2 py-0.5 rounded text-xs border border-gray-200">Customer</span>
                                                    )}
                                                </td>
                                                <td className="px-4 py-3 text-gray-500">{u.email}</td>
                                                <td className="px-4 py-3 text-right">
                                                    <span className="text-green-600 text-xs font-bold flex items-center justify-end gap-1">
                                                        <div className="w-1.5 h-1.5 rounded-full bg-green-500"></div> Active
                                                    </span>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>
                )}
            </div>

            <ProductFormModal 
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                product={editingProduct}
                onSave={handleSave}
                categories={categories}
                subCategories={subCategories}
            />

            {selectedOrderLocation && (
                <OrderLocationModal 
                    order={selectedOrderLocation}
                    onClose={() => setSelectedOrderLocation(null)}
                />
            )}
        </div>
    );
};
