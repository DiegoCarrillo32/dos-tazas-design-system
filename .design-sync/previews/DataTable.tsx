import { DataTable, StatusPill } from "dos-tazas-design-system";

type Order = {
  id: string;
  customer: string;
  roast: string;
  status: "completed" | "pending" | "roasting";
  total: string;
};

const orders: Order[] = [
  { id: "#0421", customer: "La Central", roast: "Tarrazú · Medium", status: "completed", total: "₡48,500" },
  { id: "#0422", customer: "Café Rojo", roast: "Geisha · Light", status: "roasting", total: "₡72,000" },
  { id: "#0423", customer: "Hotel Pacífico", roast: "Honey · Dark", status: "pending", total: "₡31,250" },
];

const columns = [
  { key: "id", header: "Order", cell: (r: Order) => <span style={{ fontWeight: 700 }}>{r.id}</span> },
  { key: "customer", header: "Customer", cell: (r: Order) => r.customer },
  { key: "roast", header: "Roast", cell: (r: Order) => r.roast },
  {
    key: "status",
    header: "Status",
    cell: (r: Order) => (
      <StatusPill tone={r.status === "completed" ? "success" : r.status === "roasting" ? "info" : "warning"}>
        {r.status}
      </StatusPill>
    ),
  },
  { key: "total", header: "Total", align: "right" as const, cell: (r: Order) => <span style={{ fontWeight: 700, fontVariantNumeric: "tabular-nums" }}>{r.total}</span> },
];

export const Orders = () => (
  <DataTable columns={columns} data={orders} rowKey={(r: Order) => r.id} />
);

export const Empty = () => (
  <DataTable
    columns={columns}
    data={[]}
    rowKey={(r: Order) => r.id}
    empty="No orders match this filter yet."
  />
);
