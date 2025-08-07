import React from "react";
import {AlertTriangle, ExternalLink, Package, Sparkles, Star, TrendingDown, TrendingUp, Truck,} from "lucide-react";
import {Button} from "@/components/ui/button";
import {Card, CardContent, CardHeader, CardTitle} from "@/components/ui/card";
import {Progress} from "@/components/ui/progress";
import {Tooltip, TooltipContent, TooltipProvider, TooltipTrigger,} from "@/components/ui/tooltip";
import {Badge} from "@/components/ui/badge";

export default function DashboardComponent() {
  const criticalAlerts = [
    {
      icon: AlertTriangle,
      color: "text-red-500",
      title:
          "Higher demand: CATH ANGIO 4.0FRx100.0CM 0.038IN JB1 CRV HDPLIC COATD",
      description:
          "An anomaly to alert users to: the demand surge to 190 units is significantly higher than both the historical average and any prior actual demand.",

      impact: "High",
      productId: "130854",
      isFavorite: true,
      aiSuggestion:
        "Investigate the factors contributing to the demand surge to 190 units to determine any underlying causes or trends.",
    },
    {
      icon: Truck,
      color: "text-orange-500",
      title: "Supply chain disruption: TAPE SURG PAPER 1INX10YD",
      description: "Supplier facing production delays. Seek alternatives.",
      impact: "Medium",
      productId: "81",
      isFavorite: false,
      aiSuggestion:
          "An unusual peak may indicate either an outlier event or a potential data error that requires verification",
    },

  ];



  const kpiData = [
    {
      title: "Order Fulfillment Rate",
      value: "95.5%",
      trend: 0.5,
      trendDirection: "up",
      info: "Percentage of orders successfully fulfilled without backorders or delays.",
      icon: Package,
      color: "text-green-500",
      change: "+0.5%",
      subtext: "vs. last month",
      target: "97%",
    },
    {
      title: "Inventory Turnover",
      value: "11.4",
      trend: 0.3,
      trendDirection: "up",
      info: "Number of times inventory is sold and replaced over a period. Higher is generally better, indicating efficient inventory management.",
      icon: TrendingUp,
      color: "text-blue-500",
      change: "+0.3",
      subtext: "vs. last quarter",
      target: "13.0",
    },
    {
      title: "Supplier On-Time Delivery",
      value: "92.8%",
      trend: 1.2,
      trendDirection: "up",
      info: "Percentage of orders received from suppliers on or before the requested delivery date.",
      icon: Truck,
      color: "text-blue-500",
      change: "+1.2%",
      subtext: "vs. last month",
      target: "95%",
    },
    {
      title: "Days of Supply",
      value: "32",
      trend: 2,
      trendDirection: "down",
      info: "Average number of days before stock-out if no additional inventory is received. Lower can be more efficient but riskier.",
      icon: TrendingDown,
      color: "text-orange-500",
      change: "-2 days",
      subtext: "vs. last week",
      target: "30",
    },
  ];

  const getPriorityColor = (priority) => {
    switch (priority.toLowerCase()) {
      case "urgent":
        return "bg-red-500 text-white";
      case "high":
        return "bg-orange-500 text-white";
      case "medium":
        return "bg-yellow-500 text-white";
      case "low":
        return "bg-green-500 text-white";
      default:
        return "bg-gray-500 text-white";
    }
  };

  const getImpactColor = (impact) => {
    switch (impact.toLowerCase()) {
      case "high":
        return "bg-red-500 text-white";
      case "medium":
        return "bg-orange-500 text-white";
      case "low":
        return "bg-yellow-500 text-white";
      default:
        return "bg-gray-500 text-white";
    }
  };

  return (
    <div className="min-h-screen bg-white p-4">
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card className="col-span-full">
          <CardHeader className="pb-2">
            <CardTitle className="text-xl font-bold">
              Key Performance Indicators
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {kpiData.map((kpi, index) => (
                <div
                  key={index}
                  className="rounded-lg border border-gray-200 bg-gray-50 p-3 shadow-sm"
                >
                  <div className="mb-1 flex items-center justify-between">
                    <TooltipProvider>
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <div className="flex items-center space-x-2">
                            <kpi.icon className={`${kpi.color} h-4 w-4`} />
                            <h3 className="text-sm font-semibold">
                              {kpi.title}
                            </h3>
                          </div>
                        </TooltipTrigger>
                        <TooltipContent>
                          <p className="text-xs">{kpi.info}</p>
                        </TooltipContent>
                      </Tooltip>
                    </TooltipProvider>
                    <Badge
                      variant="outline"
                      className={
                        kpi.trendDirection === "up"
                          ? "text-green-500"
                          : "text-red-500"
                      }
                    >
                      {kpi.trendDirection === "up" ? (
                        <TrendingUp className="mr-1 h-3 w-3" />
                      ) : (
                        <TrendingDown className="mr-1 h-3 w-3" />
                      )}
                      {kpi.change}
                    </Badge>
                  </div>
                  <div className="mt-1">
                    <span className="text-xl font-bold">{kpi.value}</span>
                    <span className="ml-2 text-xs text-gray-500">
                      {kpi.subtext}
                    </span>
                  </div>
                  <div className="mt-1 flex items-center justify-between">
                    <span className="text-xs text-gray-500">
                      Target: {kpi.target}
                    </span>
                    <Progress
                      value={parseFloat(kpi.value)}
                      max={parseFloat(kpi.target)}
                      className="w-2/3"
                      indicatorClassName={
                        kpi.trendDirection === "up"
                          ? "bg-green-500"
                          : "bg-red-500"
                      }
                    />
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="col-span-full">
          <CardHeader className="pb-2">
            <CardTitle className="text-xl font-bold">
              Critical Alerts for My Products
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-3">
              {criticalAlerts.map((alert, index) => (
                <li
                  key={index}
                  className="rounded-lg border border-gray-200 bg-gray-50 p-3 shadow-sm"
                >
                  <div className="mb-1 flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <alert.icon className={`${alert.color} h-4 w-4`} />
                      <h3 className="text-sm font-semibold">{alert.title}</h3>
                      {alert.isFavorite && (
                        <Star className="h-3 w-3 fill-current text-yellow-400" />
                      )}
                    </div>
                    <Badge className={getImpactColor(alert.impact)}>
                      {alert.impact} Impact
                    </Badge>
                  </div>
                  <p className="mb-1 text-xs text-gray-600">
                    {alert.description}
                  </p>
                  <div className="mb-1 flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <span className="text-xs font-medium">
                        {alert.productId}
                      </span>
                      <a
                        href={`/dashboard/products/${alert.productId}`}
                        className="flex items-center text-xs text-blue-500 hover:underline"
                      >
                        View Product <ExternalLink className="ml-1 h-3 w-3" />
                      </a>
                    </div>
                    <Button
                      size="sm"
                      variant="outline"
                      className="h-6 py-0 text-xs"
                    >
                      Mark as Solved
                    </Button>
                  </div>
                  <div className="rounded-lg border border-blue-200 bg-blue-50 p-2">
                    <p className="text-xs text-gray-800">
                      {alert.aiSuggestion}
                    </p>
                    <div className="mt-1 flex items-center justify-between text-xs text-blue-600">
                      <span className="flex items-center">
                        <Sparkles className="mr-1 h-3 w-3" />
                        Powered by MUUTAA.AI
                      </span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>

      </div>
    </div>
  );
}
