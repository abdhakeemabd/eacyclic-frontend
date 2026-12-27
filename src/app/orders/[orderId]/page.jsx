import React from 'react';
import OrderStatus from '@/views/order-status';

export const metadata = {
  title: 'Order Status',
  robots: { index: false, follow: false },
};

export default function OrderStatusByOrdersPage() {
  return <OrderStatus />;
}
