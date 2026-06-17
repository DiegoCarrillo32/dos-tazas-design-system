import { SegmentedControl } from "dos-tazas-design-system";
import { LayoutGrid, List, Calendar } from "lucide-react";

const Col = ({ children }: { children: React.ReactNode }) => (
  <div style={{ display: "flex", flexDirection: "column", gap: 16, alignItems: "flex-start" }}>{children}</div>
);

export const Views = () => (
  <Col>
    <SegmentedControl
      defaultValue="grid"
      options={[
        { value: "grid", label: "Grid", icon: <LayoutGrid /> },
        { value: "list", label: "List", icon: <List /> },
        { value: "cal", label: "Calendar", icon: <Calendar /> },
      ]}
    />
    <SegmentedControl
      size="sm"
      defaultValue="month"
      options={[
        { value: "week", label: "Week" },
        { value: "month", label: "Month" },
        { value: "year", label: "Year" },
      ]}
    />
  </Col>
);
