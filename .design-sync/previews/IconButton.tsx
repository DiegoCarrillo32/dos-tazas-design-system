import { IconButton } from "dos-tazas-design-system";
import { Search, Settings, Plus, Download, Trash2 } from "lucide-react";

const Row = ({ children }: { children: React.ReactNode }) => (
  <div style={{ display: "flex", flexWrap: "wrap", gap: 12, alignItems: "center" }}>{children}</div>
);

export const Variants = () => (
  <Row>
    <IconButton label="Search" variant="soft"><Search /></IconButton>
    <IconButton label="Settings" variant="ghost"><Settings /></IconButton>
    <IconButton label="Add" variant="primary"><Plus /></IconButton>
    <IconButton label="Download" variant="outline"><Download /></IconButton>
    <IconButton label="Delete" variant="destructive"><Trash2 /></IconButton>
  </Row>
);

export const Sizes = () => (
  <Row>
    <IconButton label="Small" size="sm" variant="primary"><Plus /></IconButton>
    <IconButton label="Medium" size="md" variant="primary"><Plus /></IconButton>
    <IconButton label="Large" size="lg" variant="primary"><Plus /></IconButton>
  </Row>
);
