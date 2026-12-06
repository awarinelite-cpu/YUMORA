import type { DELIVERY_METHODS, ORDER_STATUSES, VENDOR_STATUSES } from '$lib/config/brand';
export type Role = 'customer' | 'vendor' | 'rider' | 'admin';
export type DeliveryMethod = (typeof DELIVERY_METHODS)[number];
export type OrderStatus = (typeof ORDER_STATUSES)[number];
export type VendorStatus = (typeof VENDOR_STATUSES)[number];
export interface AppUser { uid: string; name: string; email: string; phone: string; role: Role }
export interface Vendor { id: string; ownerId: string; name: string; type: string; status: VendorStatus; address: string; open: boolean }
export interface FoodItem { id: string; vendorId: string; name: string; description: string; basePrice: number; available: boolean; stock?: number }
/** Orders store a snapshot of names, prices and customisations at purchase time. */
export interface OrderLine { foodId: string; name: string; unitPrice: number; qty: number; options: string[] }
export interface Order { id: string; customerId: string; vendorId: string; lines: OrderLine[]; delivery: DeliveryMethod; status: OrderStatus; paymentStatus: 'pending' | 'paid' | 'failed' | 'refunded'; total: number }
