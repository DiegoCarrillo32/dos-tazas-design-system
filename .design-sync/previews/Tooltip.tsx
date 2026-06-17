import { Tooltip, Button } from "dos-tazas-design-system";

// Tooltip visibility is CSS hover-driven (opacity-0 until :hover). To show the
// resting bubble statically, force it visible with an opacity override on the
// tooltip span and place it below the trigger so it stays inside the card.
export const Default = () => (
  <div style={{ display: "flex", justifyContent: "center", paddingTop: 64, paddingBottom: 24 }}>
    <Tooltip content="Brewed to order ☕" placement="bottom" className="opacity-100">
      <Button variant="outline" size="sm">Hover me</Button>
    </Tooltip>
  </div>
);
