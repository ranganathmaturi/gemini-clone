import { useContext, useEffect, useRef } from "react";
import "./Main.css";
import { assets } from "../../assets/assets";
import { Context } from "../../context/AppContext";
import MarkdownMessage from "../../utils/MarkdownMessage";

const suggestions = [
  {
    text: "Suggest beautiful places to see on an upcoming road trip",
    icon: assets.compass_icon,
  },
  {
    text: "Briefly summarize this concept: urban planning",
    icon: assets.bulb_icon,
  },
  {
    text: "Brainstorm team bonding activities for our work retreat",
    icon: assets.message_icon,
  },
  {
    text: "Improve the readability of the following code",
    icon: assets.code_icon,
  },
];

const Main = () => {
  const {
    onSent,
    recent,
    showResult,
    loading,
    resultData,
    error,
    setInput,
    input,
  } = useContext(Context);

  const resultRef = useRef(null);

  // Keep the newest part of a streaming answer in view.
  useEffect(() => {
    if (resultRef.current) {
      resultRef.current.scrollTop = resultRef.current.scrollHeight;
    }
  }, [resultData]);

  return (
    <main className="main">
      <nav className="nav">
        <p>Gemini</p>
        <img src={assets.user_icon} alt="User profile" />
      </nav>

      <div className="main-container">
        {!showResult ? (
          <>
            <div className="greet">
              <p>
                <span>Hello, Geek.</span>
              </p>
              <p>How can I help you today?</p>
            </div>
            <div className="cards">
              {suggestions.map(({ text, icon }) => (
                <button
                  type="button"
                  className="card"
                  key={text}
                  onClick={() => onSent(text)}
                >
                  <p>{text}</p>
                  <img src={icon} alt="" />
                </button>
              ))}
            </div>
          </>
        ) : (
          <div className="result" ref={resultRef}>
            <div className="result-title">
              <img src={assets.user_icon} alt="" />
              <p>{recent}</p>
            </div>
            <div className="result-data">
              <img src={assets.gemini_icon} alt="" />
              {loading ? (
                <div
                  className="loader"
                  role="status"
                  aria-label="Gemini is thinking"
                >
                  <hr />
                  <hr />
                  <hr />
                </div>
              ) : error ? (
                <p className="error-message" role="alert">
                  {error}
                </p>
              ) : (
                <MarkdownMessage content={resultData} />
              )}
            </div>
          </div>
        )}

        <div className="main-bottom">
          <form
            className="search-box"
            onSubmit={(event) => {
              event.preventDefault();
              onSent();
            }}
          >
            <input
              type="text"
              aria-label="Prompt"
              placeholder="Enter a prompt here"
              onChange={(event) => setInput(event.target.value)}
              value={input}
            />
            <div>
              <button
                type="button"
                className="icon-button"
                aria-label="Add images"
                title="Add images"
              >
                <img src={assets.gallery_icon} alt="" />
              </button>
              <button
                type="button"
                className="icon-button"
                aria-label="Use voice input"
                title="Use voice input"
              >
                <img src={assets.mic_icon} alt="" />
              </button>
              <button
                type="submit"
                className="icon-button"
                aria-label="Send prompt"
                title="Send prompt"
                disabled={!input.trim() || loading}
              >
                <img src={assets.send_icon} alt="" />
              </button>
            </div>
          </form>
          <p className="bottom-info">
            Gemini may display inaccurate info, including about people, so
            double-check its responses.
          </p>
        </div>
      </div>
    </main>
  );
};

export default Main;
