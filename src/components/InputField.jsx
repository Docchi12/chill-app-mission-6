import { useState } from "react";

function InputField({ label, type = "text", placeholder }) {
  const [show, setShow] = useState(false);
  const isPassword = type === "password";

  return (
    <label className="block text-left text-sm text-white">
      {label}
      <div className="mt-1 flex items-center rounded-full border border-white/25 px-4">
        <input
          type={isPassword && show ? "text" : type}
          placeholder={placeholder}
          className="w-full bg-transparent py-2 text-sm outline-none placeholder:text-white/50"
        />
        {isPassword && (
          <button
            type="button"
            onClick={() => setShow(!show)}
            aria-label={
              show ? "Sembunyikan kata sandi" : "Tampilkan kata sandi"
            }
            className="shrink-0 cursor-pointer"
          >
            <img
              src={show ? "/images/eye.png" : "/images/eye-off.png"}
              alt=""
              className="h-4 w-4"
            />
          </button>
        )}
      </div>
    </label>
  );
}

export default InputField;
