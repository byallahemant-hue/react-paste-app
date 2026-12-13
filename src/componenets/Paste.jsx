
import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { removeFromPastes } from '../redux/pasteSlice'
import { useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'

const Paste = () => {
  const pastes = useSelector((state) => state.paste.pastes)
  const [searchTerm, setSearchTerm] = useState('')
  const dispatch = useDispatch()
  const navigate = useNavigate()

  const filteredData = pastes.filter((paste) =>
    paste.title.toLowerCase().includes(searchTerm.toLowerCase())
  )

  function handleDelete(pasteId) {
    dispatch(removeFromPastes(pasteId))
    toast.success("Paste deleted successfully")
  }

  function handleEdit(pasteId) {
    navigate(`/?pasteId=${pasteId}`)
  }

  function handleView(pasteId) {
    navigate(`/pastes/${pasteId}`)
  }

  function handleCopy(content) {
    navigator.clipboard.writeText(content)
    toast.success("Copied to Clipboard")
  }

  function handleShare(pasteId) {
    navigator.clipboard.writeText(
      `${window.location.origin}/pastes/${pasteId}`
    )
    toast.success("Link copied")
  }

  const buttonStyle = {
    padding: "11px 22px",
    borderRadius: "7px",
    border: "none",
    color: "white",
    fontWeight: "600",
    fontSize: "14px",
    cursor: "pointer",
    transition: "all 0.2s ease",
  }

  return (
    <main
      style={{
        minHeight: "100vh",
        width: "100%",
        background: "linear-gradient(135deg, #0f172a, #111827, #312e81)",
        padding: "35px 20px 60px",
        color: "white",
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: "1000px",
          margin: "0 auto",
        }}
      >

        {/* Heading */}
        <div style={{ textAlign: "center", marginBottom: "30px" }}>
          <h1 style={{ fontSize: "42px", fontWeight: "800" }}>
            My <span style={{ color: "#a78bfa" }}>Pastes</span>
          </h1>

          <p style={{ color: "#cbd5e1", marginTop: "8px" }}>
            Manage all your saved notes in one place.
          </p>
        </div>

        {/* Search */}
        <input
          type="search"
          placeholder="🔍 Search your pastes..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          style={{
            width: "100%",
            padding: "15px 20px",
            marginBottom: "25px",
            borderRadius: "9px",
            background: "#0b1220",
            border: "1px solid #6366a1",
            color: "white",
            fontSize: "16px",
            outline: "none",
          }}
        />

        {/* Paste Cards */}
        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>

          {filteredData.length > 0 ? (
            filteredData.map((paste) => (
              <div
                key={paste._id}
                style={{
                  width: "100%",
                  padding: "25px",
                  borderRadius: "12px",
                  background: "rgba(255,255,255,0.07)",
                  border: "1px solid rgba(167,139,250,0.3)",
                  boxShadow: "0 10px 30px rgba(0,0,0,0.2)",
                }}
              >

                <h2 style={{
                  fontSize: "23px",
                  fontWeight: "700",
                  color: "#c4b5fd",
                  marginBottom: "12px",
                }}>
                  {paste.title}
                </h2>

                <p style={{
                  color: "#e2e8f0",
                  fontSize: "16px",
                  lineHeight: "1.7",
                  whiteSpace: "pre-wrap",
                  overflowWrap: "anywhere",
                }}>
                  {paste.content}
                </p>

                {/* Buttons */}
                <div
                  style={{
                    display: "flex",
                    flexWrap: "wrap",
                    justifyContent: "center",
                    gap: "14px",
                    marginTop: "25px",
                  }}
                >

                  <button
                    onClick={() => handleEdit(paste._id)}
                    style={{ ...buttonStyle, background: "#7c3aed" }}
                  >
                    ✏️ Edit
                  </button>

                  <button
                    onClick={() => handleView(paste._id)}
                    style={{ ...buttonStyle, background: "#0284c7" }}
                  >
                    👁 View
                  </button>

                  <button
                    onClick={() => handleDelete(paste._id)}
                    style={{ ...buttonStyle, background: "#e11d48" }}
                  >
                    🗑 Delete
                  </button>

                  <button
                    onClick={() => handleCopy(paste.content)}
                    style={{ ...buttonStyle, background: "#059669" }}
                  >
                    📋 Copy
                  </button>

                  <button
                    onClick={() => handleShare(paste._id)}
                    style={{ ...buttonStyle, background: "#d97706" }}
                  >
                    🔗 Share
                  </button>

                </div>

                {/* Date */}
                <div style={{
                  borderTop: "1px solid rgba(255,255,255,0.12)",
                  marginTop: "22px",
                  paddingTop: "15px",
                  textAlign: "center",
                  fontSize: "13px",
                  color: "#94a3b8",
                }}>
                  Created: {new Date(paste.createdAt).toLocaleString()}
                </div>

              </div>
            ))
          ) : (
            <div style={{
              textAlign: "center",
              padding: "45px 20px",
              background: "rgba(255,255,255,0.06)",
              borderRadius: "12px",
              color: "#cbd5e1",
            }}>
              No pastes found.
            </div>
          )}

        </div>
      </div>
    </main>
  )
}

export default Paste
