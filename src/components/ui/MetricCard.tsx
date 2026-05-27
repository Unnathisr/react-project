import React from 'react';
import './MetricCard.css';

export interface MetricCardProps {
  title: string;
  value: string | number;
  subtext: React.ReactNode;
  icon: React.ReactNode;
  iconBgColor: string;
  iconColor: string;
}

const MetricCard: React.FC<MetricCardProps> = ({
  title,
  value,
  subtext,
  icon,
  iconBgColor,
  iconColor
}) => {
  return (
    <div className="metric-card">
      <div 
        className="metric-icon" 
        style={{ backgroundColor: iconBgColor, color: iconColor }}
      >
        {icon}
      </div>
      <div className="metric-content">
        <h3 className="metric-title">{title}</h3>
        <div className="metric-value">{value}</div>
        <p className="metric-subtext">{subtext}</p>
      </div>
    </div>
  );
};

export default MetricCard;
