export const formatPrice = (price: number): string => {
  return '₹' + price.toLocaleString('en-IN');
};

export const calculateGST = (amount: number): { cgst: number; sgst: number; total: number } => {
  const cgst = Math.round(amount * 0.09);
  const sgst = Math.round(amount * 0.09);
  return { cgst, sgst, total: cgst + sgst };
};

export const calculateShipping = (amount: number): number => {
  return amount >= 499 ? 0 : 49;
};

export const formatDate = (date: string): string => {
  return new Date(date).toLocaleDateString('en-IN', {
    day: 'numeric', month: 'short', year: 'numeric'
  });
};

export const formatDateTime = (date: string): string => {
  return new Date(date).toLocaleDateString('en-IN', {
    day: 'numeric', month: 'short', year: 'numeric',
    hour: '2-digit', minute: '2-digit'
  });
};

export const getOrderStatusColor = (status: string): string => {
  switch (status) {
    case 'placed': return 'bg-blue-100 text-blue-800';
    case 'confirmed': return 'bg-indigo-100 text-indigo-800';
    case 'shipped': return 'bg-yellow-100 text-yellow-800';
    case 'out_for_delivery': return 'bg-orange-100 text-orange-800';
    case 'delivered': return 'bg-green-100 text-green-800';
    case 'cancelled': return 'bg-red-100 text-red-800';
    case 'returned': return 'bg-purple-100 text-purple-800';
    default: return 'bg-gray-100 text-gray-800';
  }
};

export const getPaymentStatusColor = (status: string): string => {
  switch (status) {
    case 'completed': return 'bg-green-100 text-green-800';
    case 'pending': return 'bg-yellow-100 text-yellow-800';
    case 'failed': return 'bg-red-100 text-red-800';
    case 'refunded': return 'bg-blue-100 text-blue-800';
    default: return 'bg-gray-100 text-gray-800';
  }
};

export const getRefundStatusColor = (status: string): string => {
  switch (status) {
    case 'pending': return 'bg-yellow-100 text-yellow-800';
    case 'processing': return 'bg-blue-100 text-blue-800';
    case 'refunded': return 'bg-green-100 text-green-800';
    default: return 'bg-gray-100 text-gray-800';
  }
};

export const analyzeSentiment = (text: string): 'positive' | 'negative' | 'neutral' => {
  const positiveWords = ['great', 'excellent', 'amazing', 'good', 'love', 'best', 'fantastic', 'awesome', 'wonderful', 'superb', 'perfect', 'nice', 'happy', 'impressed', 'brilliant'];
  const negativeWords = ['bad', 'worst', 'terrible', 'poor', 'hate', 'disappointed', 'awful', 'horrible', 'waste', 'useless', 'broken', 'defective', 'pathetic', 'regret'];

  const lower = text.toLowerCase();
  const posCount = positiveWords.filter(w => lower.includes(w)).length;
  const negCount = negativeWords.filter(w => lower.includes(w)).length;

  if (posCount > negCount) return 'positive';
  if (negCount > posCount) return 'negative';
  return 'neutral';
};

export const getSentimentEmoji = (sentiment: string): string => {
  switch (sentiment) {
    case 'positive': return '😊';
    case 'negative': return '😞';
    case 'neutral': return '😐';
    default: return '😐';
  }
};

export const generateOrderId = (): string => {
  return 'NX' + Math.floor(1000 + Math.random() * 9000);
};

export const truncateText = (text: string, maxLength: number): string => {
  if (text.length <= maxLength) return text;
  return text.substring(0, maxLength) + '...';
};

export const getDiscountedPrice = (mrp: number, discount: number): number => {
  return Math.round(mrp * (1 - discount / 100));
};
