import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface StatsCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  icon?: React.ReactNode;
  trend?: {
    value: string;
    isPositive: boolean;
  };
}

const StatsCard = ({ title, value, subtitle, icon, trend }: StatsCardProps) => {
  return (
    <Card className="h-full bg-primary text-white">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium text-muted-foreground text-white">
          {title}
        </CardTitle>
        {icon && <div className="text-muted-foreground text-white">{icon}</div>}
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold text-foreground text-white">
          {value}
        </div>
        {subtitle && (
          <p className="text-xs text-muted-foreground mt-1 text-white">
            {subtitle}
          </p>
        )}
        {trend && (
          <div className="flex items-center mt-2 ">
            <span
              className={`text-xs font-medium text-white ${
                trend.isPositive ? "text-green-600" : "text-red-600"
              }`}
            >
              {trend.isPositive ? "+" : ""}
              {trend.value}
            </span>
            <span className="text-xs text-muted-foreground ml-1 text-white">
              from last month
            </span>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default StatsCard;
