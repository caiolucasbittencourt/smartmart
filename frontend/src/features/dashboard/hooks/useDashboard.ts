import { useState, useEffect } from 'react';
import axios from 'axios';
import { DashboardStats, Product } from '../types';

const API_URL = "http://localhost:8000";

export const useDashboard = () => {
  const [stats, setStats] = useState<DashboardStats>({ total_sales_count: 0, total_revenue: 0, chart_data: [] });
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  const fetchData = async () => {
    try {
      const statsRes = await axios.get<DashboardStats>(`${API_URL}/dashboard/stats`);
      const prodRes = await axios.get<Product[]>(`${API_URL}/products`);
      setStats(statsRes.data);
      setProducts(prodRes.data);
    } catch (error) {
      console.error("Erro ao buscar dados", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchData(); }, []);

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>, endpoint: string) => {
    if (!e.target.files || e.target.files.length === 0) return;
    const formData = new FormData();
    formData.append('file', e.target.files[0]);
    try {
      await axios.post(`${API_URL}/${endpoint}`, formData);
      alert("Arquivo processado com sucesso!");
      fetchData();
    } catch (error) {
      console.error(error);
      alert("Erro ao enviar arquivo.");
    }
  };

  return { stats, products, loading, handleUpload };
};