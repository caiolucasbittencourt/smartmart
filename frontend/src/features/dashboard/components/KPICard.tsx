import React from 'react';
import { GlassCard } from '../../../components/common/GlassCard';
import { CardProps } from '../types';

export const KPICard: React.FC<CardProps> = ({ title, value, icon: Icon, color }) => (
  <GlassCard className="p-6 flex items-center space-x-4">
    <div className={`p-3 rounded-full ${color} bg-opacity-20`}>
      <Icon className={`w-6 h-6 ${color.replace('bg-', 'text-')}`} />
    </div>
    <div>
      <p className="text-sm text-gray-400 font-medium">{title}</p>
      <h3 className="text-2xl font-bold text-gray-100">{value}</h3>
    </div>
  </GlassCard>
);