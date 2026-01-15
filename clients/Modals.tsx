
import React, { useState, useEffect } from 'react';
import { Product, PaymentPlan, Review } from './types';
import { formatCurrency } from './utils';

export const PlanSelectionModal = ({
    isOpen,
    onClose,
    product,
    onConfirm
}: {
    isOpen: boolean;
    onClose: () => void;
    product: Product | null;
    onConfirm: (plan: PaymentPlan) => void;
}) => {
    if (!isOpen || !product) return null;

    return (
        <div className="fixed inset-0 z-[90] flex items-center justify-center p-4">
             <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose}></div>
             <div className="bg-white rounded-2xl w-full max-w-md p-6 relative z-10 shadow-2xl animate-fadeIn">
                <button 
                  onClick={onClose} 
                  className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 w-8 h-8 flex items-center justify-center rounded-full hover:bg-gray-100 transition-colors"
                >
                  <i className="fa-solid fa-xmark text-xl"></i>
                </button>

                <h2 className="text-xl font-bold text-gray-800 mb-2">Choose Payment Plan</h2>
                <p className="text-gray-500 text-sm mb-6">Select how you would like to pay for the <span className="font-semibold text-gray-700">{product.title}</span></p>

                <div className="space-y-4">
                    {/* Cash Option */}
                    <div 
                        onClick={() => onConfirm('full')}
                        className="border-2 border-gray-200 hover:border-orange-500 hover:bg-orange-50 rounded-xl p-4 cursor-pointer transition-all group"
                    >
                        <div className="flex justify-between items-center mb-1">
                            <span className="font-bold text-gray-800">Cash Price</span>
                            <span className="font-bold text-orange-600 text-lg">{formatCurrency(product.price)}</span>
                        </div>
                        <p className="text-sm text-gray-500">Pay the full amount now.</p>
                    </div>

                    {/* Installment Option */}
                    {product.installment && (
                        <div 
                            onClick={() => onConfirm('installment')}
                            className="border-2 border-green-200 hover:border-green-500 hover:bg-green-50 rounded-xl p-4 cursor-pointer transition-all group"
                        >
                             <div className="flex justify-between items-center mb-1">
                                <span className="font-bold text-gray-800 flex items-center gap-2">
                                    Lipa Mdogo Mdogo <i className="fa-solid fa-bolt text-yellow-500"></i>
                                </span>
                                <span className="font-bold text-green-600 text-lg">{formatCurrency(product.installment.deposit)}</span>
                            </div>
                            <div className="text-sm text-gray-500">
                                Pay deposit now + <span className="font-semibold text-gray-800">{formatCurrency(product.installment.daily)}</span> daily for {product.installment.durationDays} days.
                            </div>
                        </div>
                    )}
                </div>
             </div>
        </div>
    );
};

export const QuickViewModal = ({
  isOpen,
  onClose,
  product,
  onAdd
}: {
  isOpen: boolean;
  onClose: () => void;
  product: Product | null;
  onAdd: (p: Product, plan: PaymentPlan) => void;
}) => {
  const [selectedPlan, setSelectedPlan] = useState<PaymentPlan>('full');
  const [activeMedia, setActiveMedia] = useState<{ type: 'image' | 'video', url: string } | null>(null);

  useEffect(() => {
    if (isOpen && product) {
        setSelectedPlan('full');
        setActiveMedia({ type: 'image', url: product.image });
    }
  }, [isOpen, product]);

  if (!isOpen || !product) return null;

  const hasGallery = (product.gallery && product.gallery.length > 0);
  const hasVideos = (product.videos && product.videos.length > 0);

  return (
    <div className="fixed inset-0 z-[80] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose}></div>
      <div className="bg-white rounded-2xl w-full max-w-4xl max-h-[90vh] overflow-y-auto relative z-10 shadow-2xl animate-fadeIn flex flex-col md:flex-row">
        
        {/* Close Button */}
        <button 
          onClick={onClose} 
          className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-white/80 hover:bg-white text-gray-600 hover:text-gray-900 flex items-center justify-center transition-all shadow-sm"
        >
          <i className="fa-solid fa-xmark text-xl"></i>
        </button>

        {/* Media Section */}
        <div className="md:w-1/2 bg-gray-100 relative min-h-[300px] md:min-h-[500px] flex flex-col">
           {/* Main Viewer */}
           <div className="flex-1 relative bg-black flex items-center justify-center overflow-hidden">
               {activeMedia?.type === 'image' ? (
                   <img 
                       src={activeMedia.url} 
                       alt={product.title} 
                       className="w-full h-full object-contain"
                   />
               ) : activeMedia?.type === 'video' ? (
                   <video 
                       src={activeMedia.url} 
                       controls 
                       className="w-full h-full max-h-[500px]"
                       autoPlay
                   />
               ) : null}
           </div>

           {/* Thumbnails */}
           {(hasGallery || hasVideos) && (
               <div className="p-2 bg-white flex gap-2 overflow-x-auto scrollbar-hide border-t">
                   {/* Main Image Thumb */}
                   <button 
                       onClick={() => setActiveMedia({ type: 'image', url: product.image })}
                       className={`w-16 h-16 flex-shrink-0 border-2 rounded-lg overflow-hidden ${activeMedia?.url === product.image ? 'border-orange-500' : 'border-gray-200'}`}
                   >
                       <img src={product.image} className="w-full h-full object-cover" />
                   </button>
                   
                   {/* Gallery Thumbs */}
                   {product.gallery?.map((img, idx) => (
                       <button 
                           key={`gal-${idx}`}
                           onClick={() => setActiveMedia({ type: 'image', url: img })}
                           className={`w-16 h-16 flex-shrink-0 border-2 rounded-lg overflow-hidden ${activeMedia?.url === img ? 'border-orange-500' : 'border-gray-200'}`}
                       >
                           <img src={img} className="w-full h-full object-cover" />
                       </button>
                   ))}

                   {/* Video Thumbs */}
                   {product.videos?.map((vid, idx) => (
                       <button 
                           key={`vid-${idx}`}
                           onClick={() => setActiveMedia({ type: 'video', url: vid })}
                           className={`w-16 h-16 flex-shrink-0 border-2 rounded-lg overflow-hidden relative bg-black ${activeMedia?.url === vid ? 'border-orange-500' : 'border-gray-200'}`}
                       >
                           {/* Placeholder for video thumbnail, usually video services provide thumb, here we just use icon */}
                           <div className="absolute inset-0 flex items-center justify-center text-white">
                               <i className="fa-solid fa-play"></i>
                           </div>
                           <video src={vid} className="w-full h-full object-cover opacity-50" />
                       </button>
                   ))}
               </div>
           )}
        </div>

        {/* Details Section */}
        <div className="md:w-1/2 p-6 md:p-8 flex flex-col">
          <div className="text-sm font-semibold text-orange-500 uppercase tracking-wide mb-2">{product.category}</div>
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-3">{product.title}</h2>
          
          <div className="flex items-center gap-2 mb-4">
            <div className="flex text-yellow-400 text-sm">
              {[...Array(5)].map((_, i) => (
                <i key={i} className={`fa-solid fa-star ${i < Math.floor(product.rating) ? '' : 'text-gray-200'}`}></i>
              ))}
            </div>
            <span className="text-sm text-gray-500">({product.reviews} reviews)</span>
          </div>

          <div className="text-3xl font-bold text-gray-900 mb-6">{formatCurrency(product.price)}</div>

          {/* Plan Selection inside Quick View */}
          {product.installment && (
            <div className="mb-6 space-y-3">
                <label className="text-sm font-bold text-gray-700">Choose Payment Option:</label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <button 
                        onClick={() => setSelectedPlan('full')}
                        className={`p-3 rounded-lg border text-left transition-all ${selectedPlan === 'full' ? 'border-orange-500 bg-orange-50 ring-1 ring-orange-500' : 'border-gray-200 hover:bg-gray-50'}`}
                    >
                        <div className="text-xs text-gray-500 mb-1">Pay Full Amount</div>
                        <div className="font-bold text-gray-900">{formatCurrency(product.price)}</div>
                    </button>
                    <button 
                         onClick={() => setSelectedPlan('installment')}
                         className={`p-3 rounded-lg border text-left transition-all ${selectedPlan === 'installment' ? 'border-green-500 bg-green-50 ring-1 ring-green-500' : 'border-gray-200 hover:bg-gray-50'}`}
                    >
                        <div className="text-xs text-green-600 font-bold mb-1 flex items-center gap-1">Lipa Mdogo Mdogo <i className="fa-solid fa-bolt text-xs"></i></div>
                        <div className="font-bold text-gray-900">{formatCurrency(product.installment.deposit)} <span className="text-xs font-normal text-gray-500">Deposit</span></div>
                    </button>
                </div>
            </div>
          )}

          {product.installment && selectedPlan === 'installment' && (
             <div className="bg-green-50 p-4 rounded-xl border border-green-100 mb-6 animate-fadeIn">
                <div className="flex items-center gap-2 mb-2">
                    <i className="fa-solid fa-calendar-check text-green-600"></i>
                    <span className="font-bold text-green-700">Installment Details</span>
                </div>
                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <div className="text-xs text-gray-500 uppercase">Deposit to Pay Now</div>
                        <div className="font-bold text-gray-900 text-lg">{formatCurrency(product.installment.deposit)}</div>
                    </div>
                    <div>
                        <div className="text-xs text-gray-500 uppercase">Daily Payment</div>
                        <div className="font-bold text-green-600 text-lg">{formatCurrency(product.installment.daily)}</div>
                    </div>
                </div>
                <div className="mt-2 text-xs text-gray-500">Duration: {product.installment.durationDays} days</div>
             </div>
          )}

          <div className="prose prose-sm text-gray-600 mb-8 flex-1">
             <h4 className="font-bold text-gray-800 mb-2">Description</h4>
             <p>{product.description || "No description available for this product."}</p>
          </div>

          <button 
            onClick={() => { onAdd(product, selectedPlan); onClose(); }}
            className="w-full bg-orange-500 hover:bg-orange-600 text-white py-4 rounded-xl font-bold text-lg shadow-lg hover:shadow-xl transition-all flex items-center justify-center gap-2 mt-auto"
          >
            <i className="fa-solid fa-cart-plus"></i> 
            Add to Cart - {selectedPlan === 'full' ? formatCurrency(product.price) : formatCurrency(product.installment!.deposit)}
          </button>
        </div>
      </div>
    </div>
  );
};

export const ReviewsModal = ({
  isOpen,
  onClose,
  product,
  reviews,
  onAddReview
}: {
  isOpen: boolean;
  onClose: () => void;
  product: Product | null;
  reviews: Review[];
  onAddReview: (productId: number, rating: number, comment: string, name: string) => void;
}) => {
  const [newRating, setNewRating] = useState(5);
  const [newComment, setNewComment] = useState('');
  const [newName, setNewName] = useState('');

  if (!isOpen || !product) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (newComment.trim() && newName.trim()) {
      onAddReview(product.id, newRating, newComment, newName);
      setNewComment('');
      setNewName('');
      setNewRating(5);
    }
  };

  return (
    <div className="fixed inset-0 z-[70] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose}></div>
      <div className="bg-white rounded-2xl w-full max-w-2xl max-h-[90vh] flex flex-col relative z-10 shadow-2xl animate-fadeIn overflow-hidden">
        
        {/* Header */}
        <div className="p-4 border-b flex justify-between items-center bg-gray-50">
          <div className="flex items-center gap-3">
             <img src={product.image} alt={product.title} className="w-12 h-12 rounded object-cover border" />
             <div>
                <h3 className="font-bold text-gray-800 line-clamp-1">{product.title}</h3>
                <div className="flex items-center gap-1 text-sm text-gray-600">
                    <span className="font-bold text-orange-500">{product.rating.toFixed(1)}</span>
                    <i className="fa-solid fa-star text-yellow-400 text-xs"></i>
                    <span>({product.reviews} reviews)</span>
                </div>
             </div>
          </div>
          <button onClick={onClose} className="w-8 h-8 rounded-full bg-gray-200 hover:bg-gray-300 flex items-center justify-center transition-colors">
            <i className="fa-solid fa-xmark text-gray-600"></i>
          </button>
        </div>

        {/* Content - Scrollable */}
        <div className="flex-1 overflow-y-auto p-6">
            
            {/* Reviews List */}
            <div className="space-y-6 mb-8">
                <h4 className="font-bold text-lg text-gray-800 mb-4">Customer Reviews</h4>
                {reviews.length === 0 ? (
                    <div className="text-center text-gray-500 py-4 italic">No reviews yet. Be the first to review!</div>
                ) : (
                    reviews.map((review) => (
                        <div key={review.id} className="border-b border-gray-100 pb-4 last:border-0">
                            <div className="flex justify-between items-start mb-2">
                                <div className="flex items-center gap-2">
                                    <div className="w-8 h-8 rounded-full bg-orange-100 text-orange-600 flex items-center justify-center font-bold text-xs">
                                        {review.userName.charAt(0).toUpperCase()}
                                    </div>
                                    <span className="font-semibold text-gray-800">{review.userName}</span>
                                </div>
                                <span className="text-xs text-gray-400">{review.date}</span>
                            </div>
                            <div className="flex text-yellow-400 text-xs mb-2">
                                {[...Array(5)].map((_, i) => (
                                    <i key={i} className={`fa-solid fa-star ${i < review.rating ? '' : 'text-gray-200'}`}></i>
                                ))}
                            </div>
                            <p className="text-gray-600 text-sm leading-relaxed">{review.comment}</p>
                        </div>
                    ))
                )}
            </div>

            {/* Add Review Form */}
            <div className="bg-gray-50 rounded-xl p-5 border border-gray-200">
                <h4 className="font-bold text-gray-800 mb-3">Write a Review</h4>
                <form onSubmit={handleSubmit}>
                    <div className="mb-4">
                        <label className="block text-sm text-gray-600 mb-1">Your Rating</label>
                        <div className="flex gap-2 text-2xl cursor-pointer">
                            {[1, 2, 3, 4, 5].map((star) => (
                                <i 
                                    key={star} 
                                    onClick={() => setNewRating(star)}
                                    className={`fa-solid fa-star transition-transform hover:scale-110 ${star <= newRating ? 'text-yellow-400' : 'text-gray-300'}`}
                                ></i>
                            ))}
                        </div>
                    </div>
                    
                    <div className="mb-3">
                         <input 
                            type="text"
                            placeholder="Your Name"
                            required
                            value={newName}
                            onChange={(e) => setNewName(e.target.value)}
                            className="w-full border border-gray-300 rounded-lg p-2 text-sm focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none"
                         />
                    </div>

                    <div className="mb-4">
                        <textarea 
                            rows={3}
                            placeholder="Share your thoughts on this product..."
                            required
                            value={newComment}
                            onChange={(e) => setNewComment(e.target.value)}
                            className="w-full border border-gray-300 rounded-lg p-2 text-sm focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none resize-none"
                        ></textarea>
                    </div>

                    <button type="submit" className="w-full bg-orange-500 hover:bg-orange-600 text-white font-bold py-2 rounded-lg transition-colors shadow-md">
                        Submit Review
                    </button>
                </form>
            </div>

        </div>
      </div>
    </div>
  );
};
