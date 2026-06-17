import { Avatar, AvatarGroup } from "dos-tazas-design-system";

const Row = ({ children }: { children: React.ReactNode }) => (
  <div style={{ display: "flex", flexWrap: "wrap", gap: 20, alignItems: "center" }}>{children}</div>
);

export const SizesAndPresence = () => (
  <Row>
    <Avatar name="Diego Carrillo" size="sm" />
    <Avatar name="Ana López" presence="online" />
    <Avatar name="Marco Vega" presence="busy" size="lg" />
    <Avatar name="Sofía Mora" presence="offline" size="xl" />
  </Row>
);

export const Group = () => (
  <Row>
    <AvatarGroup names={["Ana", "Beto", "Caro", "Dani", "Eva", "Fede"]} max={4} />
  </Row>
);
