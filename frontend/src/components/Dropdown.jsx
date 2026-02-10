import { useState, useRef, useEffect } from "react";
import "../index.css";

export default function Dropdown({ arrOpts, title }) {
  const [open, setOpen] = useState(false);
  const menuRef = useRef();

  useEffect(() => {
    function handleClickOutside(event) {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="dropdown" ref={menuRef}>
      <button className="dropdown-btn" onClick={() => setOpen(!open)}>
        {title}
      </button>

      {open && (
        <div className="dropdown-menu">
          {arrOpts.map((i, index) => (
            <BtnItem index={i} setOpen={setOpen} key={index} />
          ))}
        </div>
      )}
    </div>
  );
}

function BtnItem({ index: { value, event }, setOpen }) {
  return (
    <button
      className="dropdown-item"
      onClick={() => {
        setOpen(false);
        event();
      }}
    >
      {value}
    </button>
  );
}
