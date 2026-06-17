import { EmptyState, Button } from "dos-tazas-design-system";
import { Search, Plus } from "lucide-react";

export const NoResults = () => (
  <div style={{ width: 460 }}>
    <EmptyState
      icon={<Search />}
      title="No orders found"
      description="Try a different filter, or create the first order for this customer."
      action={<Button variant="primary" pill leadingIcon={<Plus />}>New order</Button>}
    />
  </div>
);
