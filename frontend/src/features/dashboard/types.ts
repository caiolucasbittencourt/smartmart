import { type LucideIcon } from 'lucide-react';

export interface Category { id: number; name: string; }
export interface Product { id: number; name: string; price: number; brand?: string; category?: Category; }
export interface ChartData { name: string; val: number; }
export interface DashboardStats { total_sales_count: number; total_revenue: number; chart_data: ChartData[]; }
export interface CardProps { title: string; value: string | number; icon: LucideIcon; color: string; }