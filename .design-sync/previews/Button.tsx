import { Button } from "dos-tazas-design-system";
import { Plus, ArrowRight, Trash2, Coffee } from "lucide-react";

const Row = ({ children }: { children: React.ReactNode }) => (
  <div style={{ display: "flex", flexWrap: "wrap", gap: 12, alignItems: "center" }}>{children}</div>
);

export const Variants = () => (
  <Row>
    <Button variant="primary" pill>New order</Button>
    <Button variant="accent" pill>Accent</Button>
    <Button variant="secondary">Secondary</Button>
    <Button variant="outline">Outline</Button>
    <Button variant="ghost">Ghost</Button>
    <Button variant="destructive">Delete</Button>
    <Button variant="link">View receipt</Button>
  </Row>
);

export const SizesAndIcons = () => (
  <Row>
    <Button size="sm" variant="outline">Small</Button>
    <Button size="md" leadingIcon={<Plus />} pill>New order</Button>
    <Button size="lg" trailingIcon={<ArrowRight />}>Continue</Button>
    <Button size="md" leadingIcon={<Coffee />} variant="accent" pill>Start roast</Button>
  </Row>
);

export const States = () => (
  <Row>
    <Button loading>Saving…</Button>
    <Button disabled>Disabled</Button>
    <Button variant="destructive" leadingIcon={<Trash2 />}>Cancel order</Button>
  </Row>
);
