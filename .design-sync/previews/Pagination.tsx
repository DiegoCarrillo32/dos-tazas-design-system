import { Pagination } from "dos-tazas-design-system";

export const MidRange = () => (
  <Pagination page={3} pageCount={12} onPageChange={() => {}} />
);

export const FirstPage = () => (
  <Pagination page={1} pageCount={5} onPageChange={() => {}} />
);
