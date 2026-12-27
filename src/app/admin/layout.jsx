import React from 'react';
import AdminShell from '@/components/providers/AdminShell';

export const metadata = {
  title: 'Admin Console',
  robots: {
    index: false,
    follow: false,
  },
};

export default function AdminSectionLayout({ children }) {
  return <AdminShell>{children}</AdminShell>;
}
