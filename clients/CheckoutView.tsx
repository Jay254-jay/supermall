import React, { useState, useEffect, useRef } from 'react';
import { CartItem, PaymentMethod } from './types';
import { formatCurrency, getItemPayablePrice } from './utils';

declare global {
  interface Window {
    L: any;
  }
}

export const CheckoutView = ({
    cartItems,
    total,
    onPlaceOrder,
    onBack
}: {
    cartItems: CartItem[];
    total: number;
    onPlaceOrder: (details: any) => void;
    onBack: () => void;
}) => {
    const [loading, setLoading] = useState(false);
    const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('mpesa');
    const [showMpesaModal, setShowMpesaModal] = useState(false);
    const [mpesaPin, setMpesaPin] = useState('');
    const [paymentStatus, setPaymentStatus] = useState<'idle' | 'processing' | 'success'>('idle');
    const [details, setDetails] = useState({
        name: '',
        phone: '',
        address: '',
        city: '',
        lat: null as number | null,
        lng: null as number | null
    });
    const [geoError, setGeoError] = useState<string | null>(null);
    const [isLocating, setIsLocating] = useState(false);
    const [isTracking, setIsTracking] = useState(false);
    
    // Map Search State
    const [mapSearchQuery, setMapSearchQuery] = useState('');
    const [isSearchingMap, setIsSearchingMap] = useState(false);

    const mapRef = useRef<HTMLDivElement>(null);
    const mapInstance = useRef<any>(null);
    const markerInstance = useRef<any>(null);
    const watchIdRef = useRef<number | null>(null);
    
    // Use a ref to store the latest update function to avoid stale closures in the Leaflet event listener
    const updateMapMarkerRef = useRef<((lat: number, lng: number) => void) | null>(null);

    const deliveryFee = 200;
    const finalTotal = total + deliveryFee;

    // Update marker tooltip when address changes
    useEffect(() => {
        if (markerInstance.current) {
            const text = details.address.trim() ? details.address : "Delivery Location";
            if (markerInstance.current.getTooltip()) {
                markerInstance.current.setTooltipContent(text);
            } else {
                markerInstance.current.bindTooltip(text, { 
                    permanent: true, 
                    direction: 'top', 
                    offset: [0, -20],
                    opacity: 0.9
                }).openTooltip();
            }
        }
    }, [details.address]);

    const updateMapMarker = (lat: number, lng: number) => {
        // Leaflet UI Updates
        if (mapInstance.current) {
            if (markerInstance.current) {
                markerInstance.current.setLatLng([lat, lng]);
            } else {
                markerInstance.current = window.L.marker([lat, lng], { draggable: true }).addTo(mapInstance.current);
                
                // Add drag end listener to marker
                markerInstance.current.on('dragend', (event: any) => {
                    const marker = event.target;
                    const position = marker.getLatLng();
                    // Stop tracking if user manually moves the pin
                    stopTracking();
                    // Update state without moving map view
                    setDetails(prev => ({ 
                        ...prev, 
                        lat: position.lat, 
                        lng: position.lng,
                        city: "Pinned Location"
                    }));
                });
            }
            // Only fly to location if we are not manually dragging (handled by dragend)
            mapInstance.current.flyTo([lat, lng], 16);
            
            // Set tooltip
            const text = details.address.trim() ? details.address : "Delivery Location";
            if (markerInstance.current.getTooltip()) {
                 markerInstance.current.setTooltipContent(text);
            } else {
                 markerInstance.current.bindTooltip(text, { 
                    permanent: true, 
                    direction: 'top', 
                    offset: [0, -20],
                    opacity: 0.9
                }).openTooltip();
            }
        }

        // React State Updates
        setDetails(prev => ({ 
            ...prev, 
            lat, 
            lng,
            city: prev.city || "Current Location"
        }));
        setGeoError(null); 
    };

    // Update the ref on every render
    useEffect(() => {
        updateMapMarkerRef.current = updateMapMarker;
    });

    // Cleanup on unmount
    useEffect(() => {
        return () => {
            stopTracking();
            if (mapInstance.current) {
                mapInstance.current.off();
                mapInstance.current.remove();
                mapInstance.current = null;
                markerInstance.current = null;
            }
        };
    }, []);

    // Initialize Map on Mount
    useEffect(() => {
        if (window.L && mapRef.current && !mapInstance.current) {
            // Default center: Nairobi
            const defaultLat = -1.2921;
            const defaultLng = 36.8219;
            
            mapInstance.current = window.L.map(mapRef.current).setView([defaultLat, defaultLng], 12);
            
            window.L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
                attribution: '© OpenStreetMap contributors'
            }).addTo(mapInstance.current);

            // Map click handler for manual pin drop
            mapInstance.current.on('click', (e: any) => {
                stopTracking(); // Stop auto-tracking if user clicks manually
                const { lat, lng } = e.latlng;
                if (updateMapMarkerRef.current) {
                    updateMapMarkerRef.current(lat, lng);
                }
            });
            
            // Fix for map rendering issues
            setTimeout(() => {
                mapInstance.current?.invalidateSize();
            }, 100);
        }
    }, []);

    const stopTracking = () => {
        if (watchIdRef.current !== null) {
            navigator.geolocation.clearWatch(watchIdRef.current);
            watchIdRef.current = null;
        }
        setIsTracking(false);
        setIsLocating(false);
    };

    const getEstimatedDelivery = (lat: number, lng: number) => {
        const dist = Math.sqrt(Math.pow(lat - (-1.2921), 2) + Math.pow(lng - 36.8219, 2));
        if (dist < 0.1) { 
            return "Same Day Delivery (within 24 hours)";
        }
        return "Regional Delivery: 2 - 3 Business Days";
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        
        if (paymentMethod === 'mpesa') {
            setMpesaPin('');
            setPaymentStatus('idle');
            setShowMpesaModal(true);
        } else {
            setLoading(true);
            await new Promise(resolve => setTimeout(resolve, 2000));
            setLoading(false);
            onPlaceOrder({ ...details, paymentMethod });
        }
    };

    const handleMpesaConfirm = async () => {
        if (mpesaPin.length !== 4) return;
        
        setPaymentStatus('processing');
        // Simulate processing delay
        await new Promise(resolve => setTimeout(resolve, 2000));
        
        setPaymentStatus('success');
        // Simulate success message delay
        await new Promise(resolve => setTimeout(resolve, 1500));
        
        setShowMpesaModal(false);
        onPlaceOrder({ ...details, paymentMethod: 'mpesa' });
    };

    const handleLocateMe = () => {
        setGeoError(null);
        if (!('geolocation' in navigator)) {
            setGeoError("Geolocation is not supported by your browser. Tap map to select location.");
            return;
        }

        // Toggle tracking off if already on
        if (isTracking) {
            stopTracking();
            return;
        }

        setIsLocating(true);
        setIsTracking(true);

        startLocationWatch(true);
    };

    const startLocationWatch = (highAccuracy: boolean) => {
        const options = {
            enableHighAccuracy: highAccuracy,
            timeout: highAccuracy ? 10000 : 20000,
            maximumAge: 0
        };

        if (watchIdRef.current !== null) {
            navigator.geolocation.clearWatch(watchIdRef.current);
        }

        watchIdRef.current = navigator.geolocation.watchPosition(
            (position) => {
                const { latitude, longitude } = position.coords;
                // Only stop spinner, keep tracking state active
                setIsLocating(false);
                if (updateMapMarkerRef.current) {
                    updateMapMarkerRef.current(latitude, longitude);
                }
            },
            (error) => {
                // If high accuracy failed (Timeout or Unavailable), try low accuracy fallback
                if (highAccuracy && (error.code === 2 || error.code === 3)) {
                    console.log("High accuracy location failed, falling back to low accuracy...");
                    startLocationWatch(false);
                    return;
                }

                console.error("Geolocation Error:", error.code, error.message);
                
                let errorMessage = "Could not retrieve your location.";
                
                // Specific handling for Permission Denied (Code 1)
                if (error.code === 1) {
                     errorMessage = "Location access denied. Please tap the map to set your delivery location.";
                } else if (error.code === 2) {
                     errorMessage = "Location unavailable. Check GPS/Network or tap the map manually.";
                } else if (error.code === 3) {
                     errorMessage = "Location timed out. Please tap the map to set location.";
                }

                setGeoError(errorMessage);
                stopTracking();
                setIsLocating(false);
            },
            options
        );
    };

    const handleMapSearch = async (e?: React.FormEvent | React.MouseEvent) => {
        if (e) e.preventDefault();
        if (!mapSearchQuery.trim()) return;

        setIsSearchingMap(true);
        setGeoError(null);
        stopTracking();

        try {
            // Append 'Kenya' to search context if generic, though user can type specifics
            const query = mapSearchQuery.toLowerCase().includes('kenya') ? mapSearchQuery : `${mapSearchQuery}, Kenya`;
            const response = await fetch(`https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(query)}&limit=1`);
            const data = await response.json();

            if (data && data.length > 0) {
                const result = data[0];
                const lat = parseFloat(result.lat);
                const lng = parseFloat(result.lon);
                
                if (updateMapMarkerRef.current) {
                    updateMapMarkerRef.current(lat, lng);
                }
                // We don't overwrite the address field so user can still type house number etc, 
                // but we pinned the map location.
            } else {
                 setGeoError("Location not found. Try a specific city or landmark.");
            }
        } catch (err) {
            setGeoError("Failed to search location. Please check internet connection.");
        } finally {
            setIsSearchingMap(false);
        }
    };

    return (
        <div className="container mx-auto px-4 py-8">
            <button 
                onClick={onBack}
                className="mb-6 text-gray-500 hover:text-orange-600 flex items-center gap-2 transition-colors"
            >
                <i className="fa-solid fa-arrow-left"></i> Back to Shopping
            </button>

            <div className="flex flex-col lg:flex-row gap-8">
                {/* Shipping Details */}
                <div className="flex-1 bg-white p-6 md:p-8 rounded-2xl shadow-sm border border-gray-100">
                    <h2 className="text-2xl font-bold text-gray-800 mb-6">Shipping Details</h2>
                    
                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <label className="block text-sm font-bold text-gray-700 mb-2">Full Name</label>
                                <input 
                                    type="text" 
                                    required 
                                    className="w-full border border-gray-300 rounded-lg p-3 focus:ring-1 focus:ring-orange-500 focus:border-orange-500 outline-none"
                                    value={details.name}
                                    onChange={e => setDetails({...details, name: e.target.value})}
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-bold text-gray-700 mb-2">Phone Number</label>
                                <input 
                                    type="tel" 
                                    required 
                                    className="w-full border border-gray-300 rounded-lg p-3 focus:ring-1 focus:ring-orange-500 focus:border-orange-500 outline-none"
                                    value={details.phone}
                                    onChange={e => setDetails({...details, phone: e.target.value})}
                                />
                            </div>
                        </div>

                        {/* Map Section */}
                        <div>
                            <label className="block text-sm font-bold text-gray-700 mb-2">Delivery Location</label>
                            
                            {/* Error Message with clear instructions */}
                            {geoError && (
                                <div className="flex items-center gap-2 text-sm text-red-700 bg-red-50 p-3 rounded-lg border border-red-200 mb-2 animate-fadeIn">
                                    <i className="fa-solid fa-location-dot flex-shrink-0"></i>
                                    <span className="font-medium">{geoError}</span>
                                </div>
                            )}

                            <div className="relative w-full h-72 bg-gray-100 rounded-xl overflow-hidden border border-gray-300 mb-2 group shadow-inner">
                                <div ref={mapRef} className="w-full h-full z-0 outline-none" />
                                
                                {/* Map Search Bar Overlay */}
                                <div className="absolute top-2 left-2 z-[400] w-64 max-w-[60%]">
                                    <div className="relative shadow-md rounded-lg bg-white">
                                        <input 
                                            type="text" 
                                            placeholder="Search map location..." 
                                            className="w-full pl-3 pr-10 py-2 rounded-lg border-0 text-sm focus:ring-2 focus:ring-orange-500 outline-none"
                                            value={mapSearchQuery}
                                            onChange={(e) => setMapSearchQuery(e.target.value)}
                                            onKeyDown={(e) => e.key === 'Enter' && handleMapSearch(e)}
                                        />
                                        <button 
                                            type="button"
                                            onClick={(e) => handleMapSearch(e)}
                                            className="absolute right-0 top-0 h-full px-3 text-gray-500 hover:text-orange-600 rounded-r-lg"
                                        >
                                             {isSearchingMap ? <i className="fa-solid fa-circle-notch fa-spin text-orange-500"></i> : <i className="fa-solid fa-magnifying-glass"></i>}
                                        </button>
                                    </div>
                                </div>

                                {/* Live Tracking Indicator */}
                                {isTracking && !isLocating && (
                                    <div className="absolute top-14 left-2 z-[400] bg-red-600 text-white text-xs font-bold px-3 py-1 rounded-full shadow-lg flex items-center gap-2 animate-pulse pointer-events-none">
                                        <div className="w-2 h-2 bg-white rounded-full"></div>
                                        LIVE TRACKING
                                    </div>
                                )}

                                <button
                                    type="button"
                                    onClick={handleLocateMe}
                                    className={`absolute top-2 right-2 z-[400] px-4 py-2 rounded-lg shadow-md text-sm font-bold flex items-center gap-2 transition-all ${isTracking ? 'bg-red-500 text-white hover:bg-red-600' : 'bg-white text-gray-700 hover:bg-gray-50'}`}
                                >
                                    {isLocating ? (
                                        <><i className="fa-solid fa-circle-notch fa-spin"></i> Finding...</>
                                    ) : isTracking ? (
                                        <><i className="fa-solid fa-stop"></i> Stop Tracking</>
                                    ) : (
                                        <><i className="fa-solid fa-location-arrow"></i> Use My Location</>
                                    )}
                                </button>
                                
                                {/* Overlay hint */}
                                {!details.lat && !isLocating && !isSearchingMap && (
                                    <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-white/90 backdrop-blur px-4 py-2 rounded-full text-xs font-bold text-gray-600 shadow-sm pointer-events-none z-[400] whitespace-nowrap">
                                        Tap map or search to set delivery point
                                    </div>
                                )}
                            </div>
                            
                            
                            {/* Success Message */}
                            {details.lat && (
                                <div className="flex items-center gap-2 text-sm text-green-700 bg-green-50 p-3 rounded-lg border border-green-100 animate-fadeIn">
                                    <i className="fa-solid fa-check-circle flex-shrink-0"></i>
                                    <div>
                                        <span className="font-bold">Location Pinned.</span> 
                                        <span className="block text-green-600 text-xs mt-0.5">{getEstimatedDelivery(details.lat, details.lng!)}</span>
                                    </div>
                                </div>
                            )}
                        </div>

                        <div>
                            <label className="block text-sm font-bold text-gray-700 mb-2">Address Details</label>
                            <input 
                                type="text" 
                                required 
                                placeholder="e.g., House No. 12, Green Apartments, Main Street"
                                className="w-full border border-gray-300 rounded-lg p-3 focus:ring-1 focus:ring-orange-500 focus:border-orange-500 outline-none"
                                value={details.address}
                                onChange={e => setDetails({...details, address: e.target.value})}
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-bold text-gray-700 mb-2">Payment Method</label>
                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                                {[
                                    { id: 'mpesa', name: 'M-Pesa', icon: 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/15/M-PESA_LOGO-01.svg/1200px-M-PESA_LOGO-01.svg.png' },
                                    { id: 'card', name: 'Card', icon: 'fa-solid fa-credit-card' },
                                    { id: 'cash', name: 'Cash', icon: 'fa-solid fa-money-bill-wave' }
                                ].map((method) => (
                                    <div 
                                        key={method.id}
                                        onClick={() => setPaymentMethod(method.id as PaymentMethod)}
                                        className={`cursor-pointer rounded-xl p-4 border-2 flex flex-col items-center justify-center gap-2 transition-all ${paymentMethod === method.id ? 'border-orange-500 bg-orange-50' : 'border-gray-200 hover:border-gray-300'}`}
                                    >
                                        {method.id === 'mpesa' ? (
                                            <img src={method.icon} alt="Mpesa" className="h-8 object-contain" />
                                        ) : (
                                            <i className={`${method.icon} text-2xl ${paymentMethod === method.id ? 'text-orange-500' : 'text-gray-400'}`}></i>
                                        )}
                                        <span className={`font-bold text-sm ${paymentMethod === method.id ? 'text-gray-900' : 'text-gray-500'}`}>{method.name}</span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <button 
                            type="submit" 
                            disabled={loading || (paymentMethod !== 'mpesa' && !details.lat)}
                            className="w-full bg-gray-900 text-white py-4 rounded-xl font-bold text-lg hover:bg-black transition-colors shadow-lg flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
                            title={!details.lat ? "Please pin a location on the map" : ""}
                        >
                            {loading ? <i className="fa-solid fa-circle-notch fa-spin"></i> : <><i className="fa-solid fa-lock"></i> Place Order</>}
                        </button>
                    </form>
                </div>

                {/* Order Summary */}
                <div className="w-full lg:w-96">
                    <div className="bg-gray-50 p-6 rounded-2xl border border-gray-200 sticky top-24">
                        <h3 className="font-bold text-gray-800 mb-4 text-lg">Order Summary</h3>
                        <div className="space-y-4 mb-6 max-h-80 overflow-y-auto pr-2">
                            {cartItems.map((item, idx) => (
                                <div key={`${item.id}-${idx}`} className="flex gap-3 text-sm">
                                    <div className="w-16 h-16 bg-white rounded border border-gray-200 flex-shrink-0">
                                        <img src={item.image} alt={item.title} className="w-full h-full object-cover rounded" />
                                    </div>
                                    <div className="flex-1">
                                        <div className="line-clamp-2 text-gray-700 font-medium mb-1">{item.title}</div>
                                        <div className="flex justify-between items-center">
                                            <span className="text-gray-500">x{item.quantity}</span>
                                            <span className="font-bold text-gray-900">{formatCurrency(getItemPayablePrice(item) * item.quantity)}</span>
                                        </div>
                                        {item.plan === 'installment' && (
                                            <div className="text-xs text-green-600 mt-1 bg-green-50 inline-block px-1 rounded">
                                                Lipa Mdogo Mdogo Deposit
                                            </div>
                                        )}
                                    </div>
                                </div>
                            ))}
                        </div>
                        
                        <div className="space-y-3 pt-4 border-t border-gray-200 text-sm">
                            <div className="flex justify-between text-gray-600">
                                <span>Subtotal</span>
                                <span>{formatCurrency(total)}</span>
                            </div>
                            <div className="flex justify-between text-gray-600">
                                <span>Delivery Fee</span>
                                <span>{formatCurrency(deliveryFee)}</span>
                            </div>
                            <div className="flex justify-between font-bold text-xl text-gray-900 pt-2 border-t border-gray-200">
                                <span>Total</span>
                                <span className="text-orange-600">{formatCurrency(finalTotal)}</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* M-Pesa Modal */}
            {showMpesaModal && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
                    <div className="absolute inset-0 bg-black/60 backdrop-blur-sm"></div>
                    <div className="bg-white rounded-2xl p-8 max-w-sm w-full relative z-10 animate-bounceIn text-center shadow-2xl overflow-hidden">
                        
                        {paymentStatus === 'success' ? (
                            <div className="py-8 animate-fadeIn">
                                <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                                    <i className="fa-solid fa-check text-4xl text-green-500"></i>
                                </div>
                                <h3 className="text-2xl font-bold text-gray-800 mb-2">Payment Confirmed!</h3>
                                <p className="text-gray-500">Redirecting...</p>
                            </div>
                        ) : (
                            <>
                                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                                     <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/1/15/M-PESA_LOGO-01.svg/1200px-M-PESA_LOGO-01.svg.png" alt="Mpesa" className="h-6 object-contain" />
                                </div>
                                
                                <h3 className="text-xl font-bold text-gray-800 mb-2">Lipa na M-Pesa</h3>
                                <p className="text-gray-500 mb-6 text-sm">Enter your PIN to confirm payment to ShopMall.</p>
                                
                                <div className="bg-gray-50 p-4 rounded-xl border border-dashed border-gray-300 mb-6">
                                    <div className="flex justify-between items-center mb-2">
                                        <span className="text-xs text-gray-500 uppercase font-bold">Business No.</span>
                                        <span className="font-mono font-bold text-gray-800">0111671122</span>
                                    </div>
                                    <div className="flex justify-between items-center">
                                        <span className="text-xs text-gray-500 uppercase font-bold">Amount</span>
                                        <span className="font-bold text-green-600">{formatCurrency(finalTotal)}</span>
                                    </div>
                                </div>

                                <div className="mb-6">
                                     <label className="block text-xs font-bold text-gray-500 mb-2 uppercase text-left">Enter M-Pesa PIN</label>
                                     <input 
                                        type="password" 
                                        inputMode="numeric"
                                        maxLength={4}
                                        autoFocus
                                        className="w-full border-2 border-gray-300 rounded-lg p-3 text-center text-2xl tracking-[1em] focus:border-green-500 focus:ring-green-500 outline-none font-bold text-gray-800 placeholder:tracking-normal placeholder:text-sm placeholder:text-gray-400 transition-all"
                                        placeholder="****"
                                        value={mpesaPin}
                                        onChange={(e) => setMpesaPin(e.target.value.replace(/\D/g,''))}
                                        disabled={paymentStatus === 'processing'}
                                     />
                                </div>

                                <button 
                                    onClick={handleMpesaConfirm}
                                    disabled={mpesaPin.length !== 4 || paymentStatus === 'processing'}
                                    className="w-full bg-green-600 hover:bg-green-700 disabled:bg-gray-300 disabled:cursor-not-allowed text-white py-3 rounded-lg font-bold transition-all shadow-lg mb-3 flex items-center justify-center gap-2"
                                >
                                    {paymentStatus === 'processing' ? (
                                        <><i className="fa-solid fa-circle-notch fa-spin"></i> Processing...</>
                                    ) : (
                                        'Confirm Payment'
                                    )}
                                </button>
                                {paymentStatus !== 'processing' && (
                                    <button 
                                        onClick={() => setShowMpesaModal(false)}
                                        className="text-gray-500 hover:text-gray-800 text-sm font-medium"
                                    >
                                        Cancel
                                    </button>
                                )}
                            </>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
};