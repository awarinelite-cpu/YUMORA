export const BRAND = { name: 'Yumora', tagline: 'Good food. Good mood. Every day.', currency: 'NGN' } as const;
export const DELIVERY_METHODS = ['vendor', 'yumora', 'pickup'] as const;
export const ORDER_STATUSES = ['placed', 'confirmed', 'preparing', 'ready', 'picked_up', 'delivered', 'cancelled'] as const;
export const VENDOR_STATUSES = ['draft', 'submitted', 'under_review', 'approved', 'rejected', 'suspended'] as const;
