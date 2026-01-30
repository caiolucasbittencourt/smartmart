import React from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";
import { DollarSign, ShoppingBag, Package } from "lucide-react";
import { useDashboard } from "../../features/dashboard/hooks/useDashboard";
import { GlassCard } from "../../components/common/GlassCard";
import { UploadButton } from "../../components/common/UploadButton";
import { KPICard } from "../../features/dashboard/components/KPICard";

export const DashboardPage = () => {
  const { stats, products, handleUpload } = useDashboard();

  return (
    <div className="min-h-screen bg-[#050505] text-gray-300 font-sans selection:bg-white selection:text-black overflow-x-hidden relative flex flex-col">

      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 border-b border-white/5 bg-[#050505]/60 backdrop-blur-xl px-4 py-4">
        <div className="mx-auto max-w-6xl flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-3">
            <span className="font-bold text-lg tracking-tight text-white">
              SmartMart{" "}
              <span className="text-gray-500 font-light">Analytics</span>
            </span>
          </div>
          <div className="flex gap-3">
            <UploadButton
              label="Categorias"
              onChange={(e) => handleUpload(e, "upload/categories")}
              color=""
            />
            <UploadButton
              label="Produtos"
              onChange={(e) => handleUpload(e, "upload/products")}
              color=""
            />
            <UploadButton
              label="Vendas"
              onChange={(e) => handleUpload(e, "upload/sales")}
              color=""
            />
          </div>
        </div>
      </header>

      <main className="relative z-10 pt-28 pb-10 px-4 flex-grow">
        <div className="max-w-6xl mx-auto space-y-8">
          {/* Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <KPICard
              title="Receita Total"
              value={`R$ ${stats.total_revenue?.toLocaleString("pt-BR", { minimumFractionDigits: 2 })}`}
              icon={DollarSign}
              color="text-emerald-400"
            />
            <KPICard
              title="Vendas Totais"
              value={stats.total_sales_count}
              icon={ShoppingBag}
              color="text-blue-400"
            />
            <KPICard
              title="Catálogo Ativo"
              value={products.length}
              icon={Package}
              color="text-purple-400"
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Gráfico */}
            <GlassCard className="lg:col-span-2 p-6">
              <h3 className="text-lg font-bold text-white mb-6">
                Receita Mensal (2025)
              </h3>
              <div className="h-80 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={stats.chart_data}>
                    <CartesianGrid
                      strokeDasharray="3 3"
                      vertical={false}
                      stroke="rgba(255,255,255,0.05)"
                    />
                    <XAxis
                      dataKey="name"
                      axisLine={false}
                      tickLine={false}
                      tick={{ fill: "#9ca3af", fontSize: 12 }}
                      dy={10}
                    />
                    <YAxis
                      axisLine={false}
                      tickLine={false}
                      tick={{ fill: "#9ca3af", fontSize: 12 }}
                    />
                    <Tooltip
                      cursor={{ fill: "rgba(255,255,255,0.05)" }}
                      contentStyle={{
                        backgroundColor: "#0a0a0a",
                        borderColor: "rgba(255,255,255,0.1)",
                        color: "#fff",
                        borderRadius: "8px",
                      }}
                      formatter={(value: any) => [
                        `R$ ${Number(value).toFixed(2)}`,
                        "Receita",
                      ]}
                    />
                    <Bar
                      dataKey="val"
                      fill="#3b82f6"
                      radius={[4, 4, 0, 0]}
                      barSize={40}
                    />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </GlassCard>

            {/* Lista de produtos */}
            <GlassCard className="p-6 flex flex-col h-[420px]">
              <h3 className="text-lg font-bold text-white mb-4">
                Últimos Produtos
              </h3>
              <div className="overflow-y-auto pr-2 space-y-2 flex-1 game-scroll">
                {products.length === 0 ? (
                  <p className="text-gray-600 text-sm text-center mt-10">
                    Aguardando importação...
                  </p>
                ) : (
                  products.map((prod) => (
                    <div
                      key={prod.id}
                      className="flex justify-between items-center p-3 rounded-lg border border-white/5 bg-white/[0.02] hover:bg-white/5 transition-colors group"
                    >
                      <div>
                        <p className="font-medium text-gray-200 group-hover:text-white transition-colors text-sm">
                          {prod.name}
                        </p>
                        <p className="text-[10px] text-gray-500 uppercase tracking-wider mt-0.5">
                          {prod.brand || "N/A"} •{" "}
                          {prod.category?.name || "Geral"}
                        </p>
                      </div>
                      <span className="font-mono font-bold text-emerald-400 text-sm">
                        R$ {prod.price}
                      </span>
                    </div>
                  ))
                )}
              </div>
            </GlassCard>
          </div>
        </div>
      </main>

      <footer className="relative z-10 py-6 text-center border-t border-white/5 mt-auto">
        <p className="text-sm text-gray-600">
          © 2026 SmartMart Solutions – All rights reserved.
        </p>
      </footer>
    </div>
  );
};
