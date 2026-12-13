
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useSearchParams } from "react-router-dom";
import { addToPastes, updateToPastes } from "../redux/pasteSlice";

const Home = () => {
  const [title, setTitle] = useState("");
  const [value, setValue] = useState("");
  const [searchParams, setSearchParams] = useSearchParams();

  const pasteId = searchParams.get("pasteId");
  const dispatch = useDispatch();

  const allpastes = useSelector((state) => state.paste.pastes);

  useEffect(() => {
    if (pasteId) {
      const paste = allpastes.find((p) => p._id === pasteId);
      if (paste) {
        setTitle(paste.title);
        setValue(paste.content);
      }
    }
  }, [pasteId, allpastes]);

  function createPaste() {
    if (!title.trim() || !value.trim()) {
      alert("Please enter title and content");
      return;
    }

    const paste = {
      title,
      content: value,
      _id: pasteId || Date.now().toString(36),
      createdAt: new Date().toISOString(),
    };

    if (pasteId) {
      dispatch(updateToPastes(paste));
    } else {
      dispatch(addToPastes(paste));
    }

    setTitle("");
    setValue("");
    setSearchParams({});
  }

  return (
    <main
      style={{
        minHeight: "100vh",
        width: "100%",
        background: "linear-gradient(135deg, #0f172a, #1e1b4b, #312e81)",
        padding: "55px 20px",
        color: "white",
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: "950px",
          margin: "0 auto",
        }}
      >
        <div style={{ textAlign: "center", marginBottom: "35px" }}>
          <h1 style={{ fontSize: "clamp(32px, 5vw, 48px)", fontWeight: "800" }}>
            Create Your <span style={{ color: "#a78bfa" }}>Paste</span>
          </h1>
          <p style={{ color: "#cbd5e1", marginTop: "8px" }}>
            Write your ideas. Save your thoughts. Access anytime.
          </p>
        </div>

        <div
          style={{
            background: "rgba(255,255,255,0.07)",
            border: "1px solid rgba(255,255,255,0.12)",
            borderRadius: "22px",
            padding: "25px",
            boxShadow: "0 20px 50px rgba(0,0,0,0.3)",
          }}
        >
          {/* Title and button in one row */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "15px",
              marginBottom: "25px",
              flexWrap: "wrap",
            }}
          >
            <input
              type="text"
              placeholder="Enter title here..."
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              style={{
                flex: "1",
                minWidth: "200px",
                padding: "15px",
                borderRadius: "12px",
                background: "#0b1220",
                border: "1px solid #475569",
                color: "white",
                outline: "none",
                fontSize: "16px",
              }}
            />

            <button
              onClick={createPaste}
              style={{
                padding: "15px 24px",
                borderRadius: "12px",
                border: "none",
                background: "linear-gradient(90deg, #7c3aed, #4f46e5)",
                color: "white",
                fontWeight: "bold",
                fontSize: "15px",
                cursor: "pointer",
                whiteSpace: "nowrap",
                boxShadow: "0 5px 20px rgba(124,58,237,0.35)",
              }}
            >
              {pasteId ? "Update My Paste" : "+ Create My Paste"}
            </button>
          </div>

          {/* Content box below */}
          <label style={{ display: "block", marginBottom: "10px", fontWeight: "600" }}>
            Your Content
            <span style={{ float: "right", color: "#94a3b8", fontWeight: "normal" }}>
              {value.length} characters
            </span>
          </label>

          <textarea
            placeholder="Start writing your content here..."
            value={value}
            onChange={(e) => setValue(e.target.value)}
            style={{
              width: "100%",
              minHeight: "300px",
              padding: "18px",
              borderRadius: "12px",
              background: "#0b1220",
              border: "1px solid #475569",
              color: "white",
              outline: "none",
              resize: "vertical",
              fontSize: "16px",
              lineHeight: "1.7",
            }}
          />
        </div>

        <p style={{ textAlign: "center", color: "#94a3b8", marginTop: "25px" }}>
          Your personal space for storing ideas.
        </p>
      </div>
    </main>
  );
};

export default Home;
