import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";

export default function HomePage() {
  const navigate = useNavigate();

  // State for typing animation
  const [displayText, setDisplayText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [loopNum, setLoopNum] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  const fullText = "PrepNXT";

  const typingSpeed = 150;
  const deletingSpeed = 100;
  const pauseBeforeDelete = 2000;
  const pauseBeforeType = 500;

  const colors = {
    primary: "#2563EB",
    primaryHover: "#1D4ED8",
    secondary: "#4F46E5",
    accent: "#10B981",

    mainBg: "#F8FAFC",
    cardBg: "#FFFFFF",
    sectionBg: "#F1F5F9",

    primaryText: "#0F172A",
    secondaryText: "#64748B",
    disabledText: "#94A3B8",

    border: "#E2E8F0",
    divider: "#CBD5E1",

    success: "#10B981",
    warning: "#F59E0B",
    error: "#EF4444",
    info: "#3B82F6",
  };

  // Set page title
  useEffect(() => {
    document.title = "PrepNXT";
  }, []);

  // ✅ FIXED HERE (removed MouseEvent type)
  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth) * 100,
        y: (e.clientY / window.innerHeight) * 100,
      });
    };

    window.addEventListener("mousemove", handleMouseMove);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  // Entrance animation
  useEffect(() => {
    const timer = setTimeout(() => setIsLoaded(true), 100);
    return () => clearTimeout(timer);
  }, []);

  // Typing animation
  useEffect(() => {
    let timeout;

    const handleTyping = () => {
      const currentIndex = displayText.length;

      if (!isDeleting) {
        if (currentIndex < fullText.length) {
          setDisplayText(fullText.substring(0, currentIndex + 1));
          timeout = setTimeout(handleTyping, typingSpeed);
        } else {
          timeout = setTimeout(() => {
            setIsDeleting(true);
          }, pauseBeforeDelete);
        }
      } else {
        if (currentIndex > 0) {
          setDisplayText(fullText.substring(0, currentIndex - 1));
          timeout = setTimeout(handleTyping, deletingSpeed);
        } else {
          setIsDeleting(false);
          setLoopNum(loopNum + 1);
        }
      }
    };

    timeout = setTimeout(handleTyping, typingSpeed);

    return () => clearTimeout(timeout);
  }, [displayText, isDeleting, loopNum]);

  const renderStyledText = () => {
    const prepPart = displayText.substring(0, Math.min(4, displayText.length));
    const nxtPart = displayText.length > 4 ? displayText.substring(4) : "";

    return (
      <>
        <span className="prep-text">{prepPart}</span>
        <span className="nxt-text">{nxtPart}</span>
      </>
    );
  };

  const features = [
    { icon: "🎯", title: "Smart Learning", desc: "AI-powered personalized paths" },
    { icon: "📊", title: "Track Progress", desc: "Real-time analytics dashboard" },
    { icon: "🏆", title: "Ace Placements", desc: "Interview prep & mock tests" },
  ];

  return (
    <>
      <style>
        {`
        body {
          margin:0;
          padding:0;
          font-family: Inter, sans-serif;
        }

        .prep-text {
          background: linear-gradient(135deg, #2563EB, #3B82F6);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        .nxt-text {
          background: linear-gradient(135deg, #4F46E5, #6366F1);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        .cta-button {
          background: linear-gradient(135deg, #2563EB, #3B82F6);
          color:white;
          padding:18px 40px;
          font-size:1.2rem;
          border:none;
          border-radius:12px;
          cursor:pointer;
          transition:0.3s;
        }

        .cta-button:hover {
          transform:scale(1.05);
          background: linear-gradient(135deg, #1D4ED8, #2563EB);
        }

        .feature-card {
          background:white;
          padding:20px;
          border-radius:16px;
          border:1px solid #E2E8F0;
          text-align:center;
          transition:0.3s;
        }

        .feature-card:hover {
          transform:translateY(-8px);
          box-shadow:0 10px 20px rgba(0,0,0,0.1);
        }
        `}
      </style>

      <div
        style={{
          minHeight: "100vh",
          background: colors.mainBg,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          position: "relative",
        }}
      >
        {/* Gradient background */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: `radial-gradient(600px circle at ${mousePosition.x}% ${mousePosition.y}%, rgba(37,99,235,0.1), transparent)`
          }}
        />

        <div style={{ zIndex: 1, textAlign: "center" }}>
          <h1 style={{ fontSize: "5rem", fontWeight: "900" }}>
            {renderStyledText()}
          </h1>

          <p
            style={{
              color: colors.secondaryText,
              fontSize: "1.3rem",
              marginBottom: "30px",
            }}
          >
            Your personal AI-powered placement preparation guide
          </p>

          <button
            className="cta-button"
            onClick={() => navigate("/login")}
          >
            Start My Plan →
          </button>

          {/* Features */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit,minmax(200px,1fr))",
              gap: "20px",
              marginTop: "50px",
              maxWidth: "700px",
            }}
          >
            {features.map((f, i) => (
              <div key={i} className="feature-card">
                <div style={{ fontSize: "2rem" }}>{f.icon}</div>
                <h3>{f.title}</h3>
                <p style={{ color: colors.secondaryText }}>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}