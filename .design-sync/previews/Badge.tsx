import { Badge } from "dos-tazas-design-system";
import { Coffee } from "lucide-react";

const Row = ({ children }: { children: React.ReactNode }) => (
  <div style={{ display: "flex", flexWrap: "wrap", gap: 12, alignItems: "center" }}>{children}</div>
);

export const Variants = () => (
  <Row>
    <Badge variant="solid">Solid</Badge>
    <Badge variant="roast">Roast</Badge>
    <Badge variant="soft">Soft</Badge>
    <Badge variant="outline">Outline</Badge>
    <Badge variant="ghost">Ghost</Badge>
  </Row>
);

export const WithDotAndIcon = () => (
  <Row>
    <Badge variant="soft" dot>12 new</Badge>
    <Badge variant="solid"><Coffee />Espresso</Badge>
    <Badge variant="roast">Wholesale</Badge>
  </Row>
);
