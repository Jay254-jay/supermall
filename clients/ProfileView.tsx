
import React, { useState } from 'react';
import { User, Order } from './types';
import { formatCurrency } from './utils';

export const ProfileView = ({ 
    user, 
    orders,
    onLogout, 
    onDeleteAccount,
    onGoHome 
}: { 
    user: User; 
    orders: Order[];
    onLogout: () => void;
    onDeleteAccount: () => void;
    onGoHome: () => void;
}) => {
    const [activeTab, setActiveTab] = useState<'overview' | 'orders' | 'settings'>('overview');
    const [isEditing, setIsEditing] = useState(false);
    const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
    const [userInfo, setUserInfo] = useState({
        name: user.name,
        email: user.email,
        phone: user.phone || '+254 712 345 678',
        address: user.address || 'Nairobi, Kenya'
    });

    const userOrders = orders.filter(o => o.customerName === user.name || o.customerId === user.email);

    const handleSaveProfile = (e: React.FormEvent) => {
        e.preventDefault();
        setIsEditing(false);
        // In a real app, you would update the backend/user context here
        alert('Profile updated successfully!');
    };

    const confirmDeleteAccount = () => {
        setShowDeleteConfirm(false);
        onDeleteAccount();
    };

    const getStatusColor = (status: string) => {
        switch(status) {
            case 'Delivered': return 'bg-green-100 text-green-700 border-green-200';
            case 'Processing': return 'bg-blue-100 text-blue-700 border-blue-200';
            case 'Cancelled': return 'bg-red-100 text-red-700 border-red-200';
            default: return 'bg-gray-100 text-gray-700 border-gray-200';
        }
    };

    return (
        <div className="min-h-screen bg-gray-50 pb-12">
            {/* Header / Breadcrumb */}
            <div className="bg-white shadow-sm border-b border-gray-200">
                <div className="container mx-auto px-4 py-4 flex items-center justify-between">
                    <button onClick={onGoHome} className="flex items-center gap-2 text-gray-600 hover:text-orange-600 transition-colors text-sm font-medium">
                        <i className="fa-solid fa-arrow-left"></i> Back to Shop
                    </button>
                    <h1 className="text-lg font-bold text-gray-800">My Account</h1>
                </div>
            </div>

            <div className="container mx-auto px-4 py-8">
                <div className="flex flex-col md:flex-row gap-8">
                    
                    {/* Sidebar */}
                    <div className="w-full md:w-72 flex-shrink-0">
                        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden mb-6">
                            <div className="p-6 text-center border-b border-gray-100 bg-gradient-to-br from-orange-50 to-white">
                                <div className="w-20 h-20 bg-white rounded-full mx-auto mb-3 flex items-center justify-center shadow-md border-2 border-orange-100 text-2xl text-orange-500 font-bold">
                                    {userInfo.name.charAt(0).toUpperCase()}
                                </div>
                                <h2 className="font-bold text-gray-900 text-lg">{userInfo.name}</h2>
                                <p className="text-sm text-gray-500">{userInfo.email}</p>
                            </div>
                            <nav className="p-2">
                                {[
                                    { id: 'overview', label: 'Overview', icon: 'fa-chart-pie' },
                                    { id: 'orders', label: 'My Orders', icon: 'fa-box-open' },
                                    { id: 'settings', label: 'Profile Settings', icon: 'fa-user-gear' },
                                ].map((tab) => (
                                    <button
                                        key={tab.id}
                                        onClick={() => setActiveTab(tab.id as any)}
                                        className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                                            activeTab === tab.id 
                                            ? 'bg-orange-50 text-orange-600' 
                                            : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                                        }`}
                                    >
                                        <i className={`fa-solid ${tab.icon} w-5`}></i>
                                        {tab.label}
                                    </button>
                                ))}
                            </nav>
                            <div className="p-2 border-t border-gray-100 mt-2">
                                <button 
                                    onClick={onLogout}
                                    className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-red-600 hover:bg-red-50 transition-all"
                                >
                                    <i className="fa-solid fa-right-from-bracket w-5"></i>
                                    Logout
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* Main Content */}
                    <div className="flex-1">
                        
                        {/* Overview Tab */}
                        {activeTab === 'overview' && (
                            <div className="space-y-6 animate-fadeIn">
                                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                                    <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-200">
                                        <div className="text-gray-500 text-xs font-bold uppercase tracking-wider mb-2">Total Orders</div>
                                        <div className="text-3xl font-bold text-gray-800">{userOrders.length}</div>
                                    </div>
                                    <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-200">
                                        <div className="text-gray-500 text-xs font-bold uppercase tracking-wider mb-2">Pending Delivery</div>
                                        <div className="text-3xl font-bold text-blue-600">
                                            {userOrders.filter(o => o.status === 'Processing' || o.status === 'Pending').length}
                                        </div>
                                    </div>
                                    <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-200">
                                        <div className="text-gray-500 text-xs font-bold uppercase tracking-wider mb-2">Total Spent</div>
                                        <div className="text-3xl font-bold text-green-600">
                                            {formatCurrency(userOrders.reduce((acc, curr) => acc + curr.total, 0))}
                                        </div>
                                    </div>
                                </div>

                                <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
                                    <div className="flex justify-between items-center mb-6">
                                        <h3 className="font-bold text-gray-800 text-lg">Recent Orders</h3>
                                        <button onClick={() => setActiveTab('orders')} className="text-orange-500 text-sm font-bold hover:underline">View All</button>
                                    </div>
                                    <div className="space-y-4">
                                        {userOrders.slice(0, 2).map(order => (
                                            <div key={order.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-xl border border-gray-100">
                                                <div className="flex items-center gap-4">
                                                    <div className="w-12 h-12 bg-white rounded-lg flex items-center justify-center border border-gray-200">
                                                        <i className="fa-solid fa-box text-orange-500 text-xl"></i>
                                                    </div>
                                                    <div>
                                                        <div className="font-bold text-gray-900">{order.id}</div>
                                                        <div className="text-xs text-gray-500">{order.date}</div>
                                                    </div>
                                                </div>
                                                <div className="text-right">
                                                    <div className="font-bold text-gray-900">{formatCurrency(order.total)}</div>
                                                    <span className={`inline-block px-2 py-0.5 rounded text-[10px] font-bold border ${getStatusColor(order.status)}`}>
                                                        {order.status}
                                                    </span>
                                                </div>
                                            </div>
                                        ))}
                                        {userOrders.length === 0 && (
                                            <div className="text-center text-gray-500 italic py-4">You haven't placed any orders yet.</div>
                                        )}
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* Orders Tab */}
                        {activeTab === 'orders' && (
                            <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6 animate-fadeIn">
                                <h3 className="font-bold text-gray-800 text-lg mb-6">Order History</h3>
                                <div className="space-y-6">
                                    {userOrders.length === 0 ? (
                                        <div className="text-center py-10">
                                            <i className="fa-solid fa-cart-shopping text-gray-300 text-4xl mb-3"></i>
                                            <p className="text-gray-500">No orders found.</p>
                                        </div>
                                    ) : (
                                        userOrders.map(order => (
                                            <div key={order.id} className="border border-gray-200 rounded-xl overflow-hidden">
                                                <div className="bg-gray-50 p-4 border-b border-gray-200 flex flex-wrap justify-between items-center gap-4">
                                                    <div className="flex gap-6 text-sm">
                                                        <div>
                                                            <span className="block text-gray-500 text-xs uppercase">Order Placed</span>
                                                            <span className="font-bold text-gray-800">{order.date}</span>
                                                        </div>
                                                        <div>
                                                            <span className="block text-gray-500 text-xs uppercase">Total</span>
                                                            <span className="font-bold text-gray-800">{formatCurrency(order.total)}</span>
                                                        </div>
                                                        <div>
                                                            <span className="block text-gray-500 text-xs uppercase">Order #</span>
                                                            <span className="font-mono text-gray-600">{order.id}</span>
                                                        </div>
                                                    </div>
                                                    <div className="flex items-center gap-3">
                                                        <span className={`px-3 py-1 rounded-full text-xs font-bold border ${getStatusColor(order.status)}`}>
                                                            {order.status}
                                                        </span>
                                                        <button className="text-orange-500 font-bold text-sm hover:text-orange-600">Manage Order</button>
                                                    </div>
                                                </div>
                                                <div className="p-4">
                                                    {order.items.map((item, idx) => (
                                                        <div key={idx} className="flex gap-4 mb-4 last:mb-0">
                                                            <img src={item.image} alt={item.title} className="w-20 h-20 object-cover rounded-lg bg-gray-100" />
                                                            <div className="flex-1">
                                                                <h4 className="font-bold text-gray-900 line-clamp-1">{item.title}</h4>
                                                                <p className="text-gray-500 text-sm">Qty: {item.quantity}</p>
                                                                <p className="text-orange-600 font-bold mt-1">{formatCurrency(item.price)}</p>
                                                            </div>
                                                            <div className="self-center">
                                                                <button className="text-sm bg-gray-100 hover:bg-gray-200 text-gray-700 px-3 py-1.5 rounded-lg font-medium transition-colors">
                                                                    Buy Again
                                                                </button>
                                                            </div>
                                                        </div>
                                                    ))}
                                                </div>
                                            </div>
                                        ))
                                    )}
                                </div>
                            </div>
                        )}

                        {/* Settings Tab */}
                        {activeTab === 'settings' && (
                            <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6 animate-fadeIn">
                                <div className="flex justify-between items-center mb-6">
                                    <h3 className="font-bold text-gray-800 text-lg">Personal Information</h3>
                                    {!isEditing && (
                                        <button 
                                            onClick={() => setIsEditing(true)}
                                            className="text-orange-500 hover:text-orange-600 font-bold text-sm flex items-center gap-1"
                                        >
                                            <i className="fa-solid fa-pen"></i> Edit Profile
                                        </button>
                                    )}
                                </div>

                                <form onSubmit={handleSaveProfile} className="space-y-6">
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <div>
                                            <label className="block text-sm font-bold text-gray-700 mb-2">Full Name</label>
                                            <input 
                                                type="text" 
                                                disabled={!isEditing}
                                                className="w-full border border-gray-300 rounded-lg p-3 focus:ring-1 focus:ring-orange-500 outline-none disabled:bg-gray-50 disabled:text-gray-500"
                                                value={userInfo.name}
                                                onChange={e => setUserInfo({...userInfo, name: e.target.value})}
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-sm font-bold text-gray-700 mb-2">Email Address</label>
                                            <input 
                                                type="email" 
                                                disabled={!isEditing}
                                                className="w-full border border-gray-300 rounded-lg p-3 focus:ring-1 focus:ring-orange-500 outline-none disabled:bg-gray-50 disabled:text-gray-500"
                                                value={userInfo.email}
                                                onChange={e => setUserInfo({...userInfo, email: e.target.value})}
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-sm font-bold text-gray-700 mb-2">Phone Number</label>
                                            <input 
                                                type="tel" 
                                                disabled={!isEditing}
                                                className="w-full border border-gray-300 rounded-lg p-3 focus:ring-1 focus:ring-orange-500 outline-none disabled:bg-gray-50 disabled:text-gray-500"
                                                value={userInfo.phone}
                                                onChange={e => setUserInfo({...userInfo, phone: e.target.value})}
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-sm font-bold text-gray-700 mb-2">Delivery Address</label>
                                            <input 
                                                type="text" 
                                                disabled={!isEditing}
                                                className="w-full border border-gray-300 rounded-lg p-3 focus:ring-1 focus:ring-orange-500 outline-none disabled:bg-gray-50 disabled:text-gray-500"
                                                value={userInfo.address}
                                                onChange={e => setUserInfo({...userInfo, address: e.target.value})}
                                            />
                                        </div>
                                    </div>

                                    {isEditing && (
                                        <div className="flex justify-end gap-3 pt-4 border-t border-gray-100">
                                            <button 
                                                type="button" 
                                                onClick={() => setIsEditing(false)}
                                                className="px-6 py-2 rounded-lg text-gray-600 hover:bg-gray-100 font-medium transition-colors"
                                            >
                                                Cancel
                                            </button>
                                            <button 
                                                type="submit" 
                                                className="px-6 py-2 rounded-lg bg-orange-500 text-white font-bold hover:bg-orange-600 transition-colors"
                                            >
                                                Save Changes
                                            </button>
                                        </div>
                                    )}
                                </form>

                                {/* Account Management Section */}
                                <div className="mt-10 pt-10 border-t border-gray-100">
                                     <h4 className="text-red-600 font-bold mb-2 flex items-center gap-2">
                                        <i className="fa-solid fa-triangle-exclamation"></i> Account Management
                                     </h4>
                                     <p className="text-gray-500 text-sm mb-4">
                                        Once you delete your account, there is no going back. This action will permanently remove your profile and order history.
                                     </p>
                                     <button 
                                        onClick={() => setShowDeleteConfirm(true)}
                                        className="bg-red-50 text-red-600 border border-red-200 px-4 py-2.5 rounded-lg font-bold text-sm hover:bg-red-100 transition-colors flex items-center gap-2"
                                     >
                                        <i className="fa-solid fa-trash-can"></i> Delete Account
                                     </button>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>

            {/* Delete Confirmation Modal */}
            {showDeleteConfirm && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
                    <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setShowDeleteConfirm(false)}></div>
                    <div className="bg-white rounded-2xl p-6 max-w-sm w-full relative z-10 animate-bounceIn shadow-2xl">
                        <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4 text-red-600">
                            <i className="fa-solid fa-user-xmark text-2xl"></i>
                        </div>
                        <h3 className="text-xl font-bold text-gray-900 mb-2 text-center">Delete Account?</h3>
                        <p className="text-gray-500 mb-6 text-sm text-center">
                            Are you sure you want to permanently delete your account? This action cannot be undone.
                        </p>
                        <div className="flex gap-3">
                            <button 
                                onClick={() => setShowDeleteConfirm(false)}
                                className="flex-1 px-4 py-2.5 rounded-lg border border-gray-300 text-gray-700 font-bold hover:bg-gray-50 transition-colors"
                            >
                                Cancel
                            </button>
                            <button 
                                onClick={confirmDeleteAccount}
                                className="flex-1 px-4 py-2.5 rounded-lg bg-red-600 text-white font-bold hover:bg-red-700 transition-colors"
                            >
                                Yes, Delete
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};
