import { Breadcrumb } from "dos-tazas-design-system";

export const Default = () => (
  <Breadcrumb items={[{ label: "Dashboard", href: "#" }, { label: "Orders", href: "#" }, { label: "#0421" }]} />
);

export const Deep = () => (
  <Breadcrumb items={[{ label: "Catalog", href: "#" }, { label: "Single-origin", href: "#" }, { label: "Tarrazú", href: "#" }, { label: "Medium roast" }]} />
);
