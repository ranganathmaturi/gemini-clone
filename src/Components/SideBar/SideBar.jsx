import { useContext, useState } from "react";
import "./Sidebar.css";
import { assets } from "../../assets/assets";
import { Context } from "../../context/AppContext";

const SideBar = () => {
  const [extended, setExtended] = useState(false);
  const { onSent, previous, recent, newChat } = useContext(Context);

  return (
    <aside className="side-bar">
      <div className="top">
        <button
          type="button"
          className="icon-button menu"
          aria-label={extended ? "Collapse sidebar" : "Expand sidebar"}
          aria-expanded={extended}
          onClick={() => setExtended((prev) => !prev)}
        >
          <img src={assets.menu_icon} alt="" />
        </button>

        <div className="new-chat">
          <img src={assets.plus_icon} alt="" />
          <button
            type="button"
            onClick={newChat}
            aria-label="Start a new chat"
            title="New chat"
          >
            {extended ? "New chat" : ""}
          </button>
        </div>

        {extended && (
          <div className="recent">
            <p className="recent-title">Recent</p>
            {previous.length === 0 ? (
              <p className="recent-empty">No conversations yet</p>
            ) : (
              previous.map((item, index) => (
                <button
                  type="button"
                  key={`${item}-${index}`}
                  className={`recent-entry ${recent === item ? "active" : ""}`}
                  onClick={() => onSent(item)}
                  title={item}
                >
                  <img src={assets.message_icon} alt="" />
                  <span>{item.length > 18 ? `${item.slice(0, 18)}...` : item}</span>
                </button>
              ))
            )}
          </div>
        )}
      </div>

      <div className="bottom">
        <div className="bottom-item recent-entry">
          <img src={assets.question_icon} alt="" />
          {extended && <span>Help</span>}
        </div>
        <div className="bottom-item recent-entry">
          <img src={assets.history_icon} alt="" />
          {extended && <span>Activity</span>}
        </div>
        <div className="bottom-item recent-entry">
          <img src={assets.setting_icon} alt="" />
          {extended && <span>Settings</span>}
        </div>
      </div>
    </aside>
  );
};

export default SideBar;
