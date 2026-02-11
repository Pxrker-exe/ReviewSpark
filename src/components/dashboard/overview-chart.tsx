"use client";

import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis, Tooltip, CartesianGrid } from "recharts";
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart";

const data = [
  { name: "Mon", total: 4 },
  { name: "Tue", total: 7 },
  { name: "Wed", total: 5 },
  { name: "Thu", total: 12 },
  { name: "Fri", total: 18 },
  { name: "Sat", total: 22 },
  { name: "Sun", total: 9 },
];

export function OverviewChart() {
  return (
    <ChartContainer
      config={{
        total: {
          label: "Reviews",
          color: "hsl(var(--primary))",
        },
      }}
      className="h-full w-full"
    >
      <BarChart data={data}>
        <CartesianGrid vertical={false} strokeDasharray="3 3" opacity={0.3} />
        <XAxis
          dataKey="name"
          stroke="#888888"
          fontSize={12}
          tickLine={false}
          axisLine={false}
        />
        <YAxis
          stroke="#888888"
          fontSize={12}
          tickLine={false}
          axisLine={false}
          tickFormatter={(value) => `${value}`}
        />
        <ChartTooltip content={<ChartTooltipContent />} />
        <Bar
          dataKey="total"
          fill="var(--color-total)"
          radius={[6, 6, 0, 0]}
          barSize={40}
        />
      </BarChart>
    </ChartContainer>
  );
}