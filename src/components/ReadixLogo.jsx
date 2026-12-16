export default function ReadixLogo({ size = 24 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="shrink-0"
    >
      <rect
        x="1"
        y="1"
        width="30"
        height="30"
        rx="6"
        fill="var(--bg-surface)"
        stroke="var(--border-default)"
        strokeWidth="1.75"
      />
      <path
        d="M9.5 9.5H17.5C20.2614 9.5 22.5 11.7386 22.5 14.5C22.5 17.2614 20.2614 19.5 17.5 19.5H13V23H9.5V9.5ZM13 12.75V16.25H17.2C18.1941 16.25 19 15.4665 19 14.5C19 13.5335 18.1941 12.75 17.2 12.75H13Z"
        fill="var(--text-primary)"
      />
      <path
        d="M17.8 18.8L22.8 23H18.4L14.8 19.5L17.8 18.8Z"
        fill="var(--accent-blue)"
      />
    </svg>
  );
}
