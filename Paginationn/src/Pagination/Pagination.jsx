import React, { useEffect, useState } from 'react'
import axios from 'axios'

const Pagination = () => {
  const [tableData, setTableData] = useState()
  const [currentPage, setCurrentPage] = useState(1)
  const [rowsPerPage, setRowsPerPage] = useState(10)

  const indexOfLastItem = currentPage * rowsPerPage
  const indexOfFirstItem = indexOfLastItem - rowsPerPage
  const currentItem = tableData?.users?.slice(indexOfFirstItem, indexOfLastItem)
  const totalPages = Math.ceil(tableData?.total / rowsPerPage)

  useEffect(() => {
    axios.get('https://dummyjson.com/users?limit=0')
      .then((response) => {
        setTableData(response?.data)
      })
  }, [])

  const handlePrev = () => {
    setCurrentPage((prev) => Math.max(prev - 1, 1))
  }
  const handleNext = () => {
    setCurrentPage((prev) => Math.min(prev + 1, totalPages))
  }
  const handlePageClick = (pageNumber) => {
    setCurrentPage(pageNumber)
  }

  return (
    <div style={{ padding: "20px", fontFamily: "Arial, sans-serif" }}>
      <table style={{
        width: "100%",
        borderCollapse: "collapse",
        marginBottom: "20px"
      }}>
        <thead>
          <tr style={{ backgroundColor: "#f2f2f2", textAlign: "left" }}>
            <th style={{ border: "1px solid #ddd", padding: "10px" }}>Name</th>
            <th style={{ border: "1px solid #ddd", padding: "10px" }}>Email</th>
            <th style={{ border: "1px solid #ddd", padding: "10px" }}>Gender</th>
          </tr>
        </thead>
        <tbody>
          {currentItem?.map((value, index) => (
            <tr key={index} style={{ borderBottom: "1px solid #ddd" }}>
              <td style={{ border: "1px solid #ddd", padding: "10px" }}>{value.firstName}</td>
              <td style={{ border: "1px solid #ddd", padding: "10px" }}>{value.email}</td>
              <td style={{ border: "1px solid #ddd", padding: "10px" }}>{value.gender}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <div style={{ display: "flex", justifyContent: "center", gap: "8px" }}>
        <button
          onClick={handlePrev}
          disabled={currentPage === 1}
          style={{
            padding: "6px 12px",
            borderRadius: "6px",
            border: "1px solid #888",
            backgroundColor: currentPage === 1 ? "#ccc" : "#1cd500ff",
            color: "white",
            cursor: currentPage === 1 ? "not-allowed" : "pointer"
          }}
        >
          Prev
        </button>

        {Array.from({ length: totalPages }, (_, index) => (
          <button
            key={index}
            onClick={() => handlePageClick(index + 1)}
            style={{
              padding: "6px 12px",
              borderRadius: "6px",
              border: "1px solid #888",
              backgroundColor: currentPage === index + 1 ? "#1cd500ff" : "white",
              color: currentPage === index + 1 ? "white" : "black",
              cursor: "pointer"
            }}
          >
            {index + 1}
          </button>
        ))}

        <button
          onClick={handleNext}
          disabled={currentPage === totalPages}
          style={{
            padding: "6px 12px",
            borderRadius: "6px",
            border: "1px solid #888",
            backgroundColor: currentPage === totalPages ? "#ccc" : "#1cd500ff",
            color: "white",
            cursor: currentPage === totalPages ? "not-allowed" : "pointer"
          }}
        >
          Next
        </button>
      </div>
    </div>
  )
}

export default Pagination
