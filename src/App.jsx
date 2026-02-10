import React, { useState, useRef } from "react";
import "./App.css";

function App() {
  const [name, setName] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [accepted, setAccepted] = useState(false);

  const [escapeStyle, setEscapeStyle] = useState({});
  const yesRef = useRef(null);
  const noRef = useRef(null);

  const moveNoButton = () => {
    const noBtn = noRef.current;
    const yesBtn = yesRef.current;

    if (!noBtn || !yesBtn) return;

    const btnWidth = 100;
    const btnHeight = 40;

    const maxWidth = window.innerWidth - btnWidth - 20;
    const maxHeight = window.innerHeight - btnHeight - 20;

    let newLeft = Math.random() * maxWidth;
    let newTop = Math.random() * maxHeight;

    const yesRect = yesBtn.getBoundingClientRect();

    // Prevent overlapping with YES button
    if (
      newLeft < yesRect.right &&
      newLeft + btnWidth > yesRect.left &&
      newTop < yesRect.bottom &&
      newTop + btnHeight > yesRect.top
    ) {
      newLeft = (newLeft + 150) % maxWidth;
      newTop = (newTop + 80) % maxHeight;
    }

    setEscapeStyle({
      position: "fixed",
      left: newLeft + "px",
      top: newTop + "px",
      transition: "0.3s ease",
      zIndex: 999
    });
  };

  return (
    <div className="container">
      {!submitted ? (
        <div className="card">
          <h2>Enter Your Name</h2>
          <input
            type="text"
            placeholder="Your Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <button onClick={() => name && setSubmitted(true)}>Submit</button>
        </div>
      ) : !accepted ? (
        <div className="card">
          <h2>{name}, Will you be my Valentine? </h2>

          <div className="buttons">
            <button
              ref={yesRef}
              className="yes"
              onClick={() => setAccepted(true)}
            >
              YES
            </button>

            <button
              ref={noRef}
              className="no"
              style={escapeStyle}
              onMouseEnter={moveNoButton}
              onClick={moveNoButton}
            >
              NO
            </button>
          </div>
        </div>
      ) : (
        <div className="card">
          <h2>Thank You, {name}! ❤️</h2>
          <img
            src="https://media.giphy.com/media/3oriO0OEd9QIDdllqo/giphy.gif"
            alt="Teddy Dancing"
            className="gif"
          />
        </div>
      )}
    </div>
  );
}

export default App;
