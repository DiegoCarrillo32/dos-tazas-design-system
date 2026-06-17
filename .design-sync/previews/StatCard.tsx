import { StatCard } from "dos-tazas-design-system";
import { DollarSign, Package, Coffee, Truck } from "lucide-react";

const Cell = ({ children }: { children: React.ReactNode }) => (
  <div style={{ width: 220 }}>{children}</div>
);

export const Grid = () => (
  <div style={{ display: "flex", flexWrap: "wrap", gap: 16 }}>
    <Cell><StatCard label="Revenue" value="₡1.2M" icon={<DollarSign />} change={12.4} changeSuffix="vs last wk" /></Cell>
    <Cell><StatCard label="Orders" value="318" icon={<Package />} change={8} /></Cell>
    <Cell><StatCard label="Avg. roast time" value="14m" icon={<Coffee />} change={-3.1} /></Cell>
    <Cell><StatCard label="Deliveries" value="92" icon={<Truck />} change={5.6} /></Cell>
  </div>
);
