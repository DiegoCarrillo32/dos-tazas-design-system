import { Alert, Button } from "dos-tazas-design-system";

const Stack = ({ children }: { children: React.ReactNode }) => (
  <div style={{ display: "flex", flexDirection: "column", gap: 12, width: "100%", maxWidth: 520 }}>{children}</div>
);

export const Tones = () => (
  <Stack>
    <Alert tone="brand" title="Brand notice">Your daily roast schedule is ready to review.</Alert>
    <Alert tone="success" title="Order completed">Batch #0421 was delivered to La Central.</Alert>
    <Alert tone="warning" title="Low inventory">Only 3 kg of the Tarrazú lot remaining.</Alert>
    <Alert tone="danger" title="Payment failed">The card ending 4242 was declined.</Alert>
  </Stack>
);

export const WithAction = () => (
  <Stack>
    <Alert
      tone="danger"
      title="Payment failed"
      action={<Button size="sm" variant="destructive">Retry</Button>}
    >
      The card ending 4242 was declined.
    </Alert>
  </Stack>
);
