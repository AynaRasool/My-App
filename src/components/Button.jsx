function Button() {
  return (
    <button
      onClick={() => alert("Hello Ayna!")}
      style={{
        padding: "10px 20px",
        background: "black",
        color: "white",
        border: "none",
        borderRadius: "5px",
        cursor: "pointer",
      }}
    >
      Click Me
    </button>
  );
}

export default Button;