export default function SvgSprite() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" style={{ display: "none" }}>
      {/* Paste all your symbols here */}
      <symbol id="search" viewBox="0 0 24 24">
        <path
          fill="currentColor"
          fillRule="evenodd"
          d="M11.5 2.75a8.75 8.75 0 1 0 0 17.5..."
          clipRule="evenodd"
        />
      </symbol>

      <symbol id="user" viewBox="0 0 24 24">
        <path
          fill="currentColor"
          fillRule="evenodd"
          d="M12 1.25a4.75 4.75 0 1 0 0 9.5..."
          clipRule="evenodd"
        />
      </symbol>

      <symbol id="heart" viewBox="0 0 24 24">
        <path fill="currentColor" fillRule="evenodd" d="M5.624 4.424..." clipRule="evenodd" />
      </symbol>

      <symbol id="cart" viewBox="0 0 24 24">
        <path fill="currentColor" fillRule="evenodd" d="M2.249 2.292..." clipRule="evenodd" />
      </symbol>

      {/* IMPORTANT: paste the rest of your symbols here */}
    </svg>
  );
}
