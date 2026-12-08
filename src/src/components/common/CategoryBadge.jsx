import React from 'react';
import {
  Utensils,
  Car,
  ShoppingBag,
  Receipt,
  HeartPulse,
  Film,
  GraduationCap,
  Briefcase,
  Laptop,
  TrendingUp,
  Tag
} from 'lucide-react';

const categoryIcons = {
  Food: Utensils,
  Transport: Car,
  Shopping: ShoppingBag,
  Bills: Receipt,
  Health: HeartPulse,
  Entertainment: Film,
  Education: GraduationCap,
  Salary: Briefcase,
  Freelance: Laptop,
  Investments: TrendingUp,
  Other: Tag
};

const categoryColors = {
  Food: { bg: 'rgba(245, 158, 11, 0.12)', text: '#F59E0B', border: 'rgba(245, 158, 11, 0.3)' },
  Transport: { bg: 'rgba(6, 182, 212, 0.12)', text: '#06B6D4', border: 'rgba(6, 182, 212, 0.3)' },
  Shopping: { bg: 'rgba(168, 85, 247, 0.12)', text: '#C084FC', border: 'rgba(168, 85, 247, 0.3)' },
  Bills: { bg: 'rgba(239, 68, 68, 0.12)', text: '#EF4444', border: 'rgba(239, 68, 68, 0.3)' },
  Health: { bg: 'rgba(236, 72, 153, 0.12)', text: '#F472B6', border: 'rgba(236, 72, 153, 0.3)' },
  Entertainment: { bg: 'rgba(59, 130, 246, 0.12)', text: '#3B82F6', border: 'rgba(59, 130, 246, 0.3)' },
  Education: { bg: 'rgba(99, 102, 241, 0.12)', text: '#818CF8', border: 'rgba(99, 102, 241, 0.3)' },
  Salary: { bg: 'rgba(34, 197, 94, 0.12)', text: '#22C55E', border: 'rgba(34, 197, 94, 0.3)' },
  Freelance: { bg: 'rgba(59, 130, 246, 0.12)', text: '#60A5FA', border: 'rgba(59, 130, 246, 0.3)' },
  Investments: { bg: 'rgba(16, 185, 129, 0.12)', text: '#34D399', border: 'rgba(16, 185, 129, 0.3)' },
  Other: { bg: 'rgba(148, 163, 184, 0.12)', text: '#94A3B8', border: 'rgba(148, 163, 184, 0.3)' }
};

const CategoryBadge = ({ category = 'Other', showIcon = true, size = 'md' }) => {
  const IconComponent = categoryIcons[category] || Tag;
  const styleConfig = categoryColors[category] || categoryColors.Other;

  return (
    <span
      className={`category-badge badge-${size}`}
      style={{
        backgroundColor: styleConfig.bg,
        color: styleConfig.text,
        borderColor: styleConfig.border
      }}
    >
      {showIcon && <IconComponent size={size === 'sm' ? 12 : 14} />}
      <span>{category}</span>

      <style>{`
        .category-badge {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          border-radius: 999px;
          border: 1px solid;
          font-weight: 600;
          white-space: nowrap;
        }
        .badge-sm {
          padding: 2px 8px;
          font-size: 11px;
        }
        .badge-md {
          padding: 4px 10px;
          font-size: 12px;
        }
      `}</style>
    </span>
  );
};

export default CategoryBadge;
