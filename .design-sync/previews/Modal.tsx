import { Modal, Button } from "dos-tazas-design-system";

// Modal portals into document.body; rendered open it fills the card (cardMode
// single + a sized viewport keeps the dialog and scrim inside the cell).
export const Confirm = () => (
  <Modal
    open
    onClose={() => {}}
    title="Confirm roast"
    description="This will lock the batch profile."
    footer={
      <>
        <Button variant="ghost">Cancel</Button>
        <Button variant="primary">Confirm</Button>
      </>
    }
  >
    You&apos;re about to commit <strong>2.4 kg</strong> of Tarrazú green to a medium roast. This can&apos;t be undone once it&apos;s on the drum.
  </Modal>
);
