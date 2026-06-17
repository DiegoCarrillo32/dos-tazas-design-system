import { Tabs, TabsList, TabsTrigger, TabsContent } from "dos-tazas-design-system";

export const Default = () => (
  <div style={{ width: 460 }}>
    <Tabs defaultValue="overview">
      <TabsList>
        <TabsTrigger value="overview">Overview</TabsTrigger>
        <TabsTrigger value="orders">Orders</TabsTrigger>
        <TabsTrigger value="roasting">Roasting</TabsTrigger>
      </TabsList>
      <TabsContent value="overview"><p className="text-sm text-expresso/70">Daily summary and KPIs at a glance.</p></TabsContent>
      <TabsContent value="orders"><p className="text-sm text-expresso/70">Every open and completed order.</p></TabsContent>
      <TabsContent value="roasting"><p className="text-sm text-expresso/70">Batches currently on the roaster.</p></TabsContent>
    </Tabs>
  </div>
);
