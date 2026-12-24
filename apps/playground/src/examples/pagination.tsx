import { useState } from "react";
import { Pagination } from "@gumdrop-ui/react";

export default function Example() {
  const [page, setPage] = useState(1);
  return (
    <Pagination page={page} pageCount={5} onPageChange={setPage} />
  );
}
