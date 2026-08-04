import React from 'react';
import './DashboardLayout.css';

/**
 * SummaryCard Component
 * - Displays statistic value with percentage change
 */
interface SummaryCardProps {
  title: string;
  value: string | number;
  percentage: number;
  icon: string;
  iconBg: string;
}

export const SummaryCard: React.FC<SummaryCardProps> = ({
  title,
  value,
  percentage,
  icon,
  iconBg,
}) => {
  const isPositive = percentage >= 0;

  return (
    <div className="summary-card">
      <div className="summary-card-header">
        <div className={`summary-icon ${iconBg}`}>
          <i className={`fas ${icon}`}></i>
        </div>
        <span className={`summary-percentage ${isPositive ? 'positive' : 'negative'}`}>
          <i className={`fas ${isPositive ? 'fa-arrow-up' : 'fa-arrow-down'}`}></i>
          {Math.abs(percentage)}%
        </span>
      </div>
      <div className="summary-card-body">
        <h3 className="summary-value">{value}</h3>
        <p className="summary-title">{title}</p>
      </div>
    </div>
  );
};

export default SummaryCard;
