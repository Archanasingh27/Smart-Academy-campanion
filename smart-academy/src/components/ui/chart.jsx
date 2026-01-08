import * as React from "react";
import * as Recharts from "recharts";
import { cn } from "../../lib/utils";

const THEMES = {
  light: "",
  dark: ".dark",
};

const ChartContext = React.createContext(null);

function useChart() {
  const context = React.useContext(ChartContext);
  if (!context) {
    throw new Error("useChart must be used within a <ChartContainer />");
  }
  return context;
}

function ChartStyle({ id, config }) {
  const colorConfig = Object.entries(config).filter(
    ([, value]) => value.color || value.theme
  );

  if (!colorConfig.length) return null;

  const styleContent = Object.entries(THEMES)
    .map(([theme, prefix]) => {
      const vars = colorConfig
        .map(([key, value]) => {
          const color = value.theme?.[theme] || value.color;
          return color ? `  --color-${key}: ${color};` : "";
        })
        .filter(Boolean)
        .join("\n");

      return `${prefix} [data-chart=${id}] {\n${vars}\n}`;
    })
    .join("\n");

  return <style dangerouslySetInnerHTML={{ __html: styleContent }} />;
}

function ChartContainer({ id, className, config = {}, children, ...props }) {
  const uniqueId = React.useId();
  const chartId = `chart-${id || uniqueId.replace(/:/g, "")}`;

  return (
    <ChartContext.Provider value={{ config }}>
      <div
        data-chart={chartId}
        className={cn("flex aspect-video justify-center text-xs", className)}
        {...props}
      >
        <ChartStyle id={chartId} config={config} />
        <Recharts.ResponsiveContainer>{children}</Recharts.ResponsiveContainer>
      </div>
    </ChartContext.Provider>
  );
}

function ChartTooltipContent({ active, payload, label }) {
  const { config } = useChart();

  if (!active || !payload?.length) return null;

  return (
    <div className="rounded-md border bg-background p-2 text-xs shadow-md">
      <div className="font-medium text-muted-foreground mb-1">{label}</div>
      {payload.map((entry, index) => {
        const key = entry.name || entry.dataKey || "value";
        const itemConfig = config[key] || {};
        const color = entry.color || entry.payload?.fill || itemConfig.color;

        return (
          <div key={index} className="flex items-center gap-2">
            <div
              className="h-2 w-2 rounded-sm"
              style={{ backgroundColor: color || "#8884d8" }}
            />
            <span className="flex-1">{itemConfig.label || key}</span>
            <span className="font-mono">{entry.value}</span>
          </div>
        );
      })}
    </div>
  );
}

function ChartLegendContent({ payload = [], className }) {
  const { config } = useChart();

  if (!payload.length) return null;

  return (
    <div className={cn("flex flex-wrap items-center gap-4", className)}>
      {payload.map((entry, index) => {
        const key = entry.dataKey || entry.value || `item-${index}`;
        const itemConfig = config[key] || {};
        const color = entry.color || itemConfig.color;

        return (
          <div key={key} className="flex items-center gap-1.5">
            <div
              className="h-2 w-2 rounded-sm"
              style={{ backgroundColor: color || "#8884d8" }}
            />
            <span>{itemConfig.label || key}</span>
          </div>
        );
      })}
    </div>
  );
}

export {
  ChartContainer,
  ChartTooltipContent,
  ChartLegendContent,
};