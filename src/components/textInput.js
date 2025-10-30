import { useState } from "react";

export const TextInput = ({ placeholder, type = "text", textVal = "",onChange }) => {
  // Toggle password visibility
  const [seePassword, setSeePassword] = useState(false);
  const togglePassword = () => setSeePassword((prev) => !prev);

  return (
    <div className="form-group mb-3">
      <label className="form-label">{type === "password" ? "Password" : "Username"}</label>
      
      <div className="input-group">
        <input
          className="form-control"
          placeholder={placeholder || "Enter your username"}
          type={type === "password" && seePassword ? "text" : type}
          onChange={(event)=>onChange(event.target.value)}
          value={textVal || ""}
        />
        {(type.toLowerCase() === "password"&&textVal!=="") && (
          <span
            className="input-group-text"
            style={{ cursor: "pointer" }}
            onClick={togglePassword}
          >
            <i className={seePassword ? "fa-solid fa-eye-slash" : "fa-solid fa-eye"} />
          </span>
        )}
      </div>
    </div>
  );
};
