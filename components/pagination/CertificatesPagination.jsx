import { BasePagination } from "./BasePagination";

export function CertificatesPagination({ currentPage, totalPages, setCurrentPage }) {
  const handlePageChange = (newPage) => {
    if (newPage >= 1 && newPage <= totalPages) {
      setCurrentPage(newPage);
    }
  };

  return (
    <BasePagination 
      currentPage={currentPage} 
      totalPages={totalPages} 
      onPageChange={handlePageChange} 
    />
  );
}