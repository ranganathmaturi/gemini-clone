import { useCallback, useEffect, useRef, useState } from "react";
import main from "../config/gemini";
import { Context } from "./AppContext";

const TYPING_DELAY_MS = 30;

const ContextProvider = ({ children }) => {
  const [input, setInput] = useState("");
  const [recent, setRecent] = useState("");
  const [previous, setPrevious] = useState([]);
  const [showResult, setShowResult] = useState(false);
  const [loading, setLoading] = useState(false);
  const [resultData, setResultData] = useState("");
  const [error, setError] = useState("");

  const timersRef = useRef([]);

  const clearTypingTimers = useCallback(() => {
    timersRef.current.forEach(clearTimeout);
    timersRef.current = [];
  }, []);

  useEffect(() => clearTypingTimers, [clearTypingTimers]);

  // Reveal the answer word by word. Timers are tracked so a new prompt or an
  // unmount can cancel an in-flight animation instead of mixing old text in.
  const typeResponse = useCallback(
    (text) => {
      clearTypingTimers();
      const words = text.split(/(\s+)/).filter(Boolean);

      words.forEach((word, index) => {
        const timer = setTimeout(() => {
          setResultData((prev) => prev + word);
          if (index === words.length - 1) timersRef.current = [];
        }, index * TYPING_DELAY_MS);

        timersRef.current.push(timer);
      });
    },
    [clearTypingTimers]
  );

  const onSent = async (prompt) => {
    const message = (prompt ?? input).trim();
    if (!message || loading) return;

    clearTypingTimers();

    setPrevious((prev) =>
      prev.includes(message) ? prev : [...prev, message]
    );
    setRecent(message);
    setInput("");
    setResultData("");
    setError("");
    setLoading(true);
    setShowResult(true);

    try {
      const response = await main(message);
      typeResponse(response);
    } catch (err) {
      setError(err?.message || "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const newChat = () => {
    clearTypingTimers();
    setInput("");
    setRecent("");
    setResultData("");
    setError("");
    setLoading(false);
    setShowResult(false);
  };

  const contextValue = {
    previous,
    setPrevious,
    onSent,
    setRecent,
    recent,
    showResult,
    loading,
    resultData,
    error,
    input,
    setInput,
    newChat,
  };

  return (
    <Context.Provider value={contextValue}>{children}</Context.Provider>
  );
};

export default ContextProvider;
