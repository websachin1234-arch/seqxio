const base = { fill: "none", xmlns: "http://www.w3.org/2000/svg" };
const stroke = {
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round",
  strokeLinejoin: "round",
};

const Icons = ({ icon, className }) => {
  const icons = {
    "dashboard": (
      <svg viewBox="0 0 25 25" className={className || "w-6.25 h-6.25"} {...base} aria-hidden="true">
        <path
          d="M13.8889 6.94444V1.38889C13.8889 0.99537 14.0222 0.665278 14.2889 0.398611C14.5546 0.13287 14.8843 0 15.2778 0H23.6111C24.0046 0 24.3343 0.13287 24.6 0.398611C24.8667 0.665278 25 0.99537 25 1.38889V6.94444C25 7.33796 24.8667 7.66759 24.6 7.93333C24.3343 8.2 24.0046 8.33333 23.6111 8.33333H15.2778C14.8843 8.33333 14.5546 8.2 14.2889 7.93333C14.0222 7.66759 13.8889 7.33796 13.8889 6.94444ZM0 12.5V1.38889C0 0.99537 0.133333 0.665278 0.4 0.398611C0.665741 0.13287 0.99537 0 1.38889 0H9.72222C10.1157 0 10.4458 0.13287 10.7125 0.398611C10.9782 0.665278 11.1111 0.99537 11.1111 1.38889V12.5C11.1111 12.8935 10.9782 13.2231 10.7125 13.4889C10.4458 13.7556 10.1157 13.8889 9.72222 13.8889H1.38889C0.99537 13.8889 0.665741 13.7556 0.4 13.4889C0.133333 13.2231 0 12.8935 0 12.5ZM13.8889 23.6111V12.5C13.8889 12.1065 14.0222 11.7764 14.2889 11.5097C14.5546 11.244 14.8843 11.1111 15.2778 11.1111H23.6111C24.0046 11.1111 24.3343 11.244 24.6 11.5097C24.8667 11.7764 25 12.1065 25 12.5V23.6111C25 24.0046 24.8667 24.3343 24.6 24.6C24.3343 24.8667 24.0046 25 23.6111 25H15.2778C14.8843 25 14.5546 24.8667 14.2889 24.6C14.0222 24.3343 13.8889 24.0046 13.8889 23.6111ZM0 23.6111V18.0556C0 17.662 0.133333 17.3319 0.4 17.0653C0.665741 16.7995 0.99537 16.6667 1.38889 16.6667H9.72222C10.1157 16.6667 10.4458 16.7995 10.7125 17.0653C10.9782 17.3319 11.1111 17.662 11.1111 18.0556V23.6111C11.1111 24.0046 10.9782 24.3343 10.7125 24.6C10.4458 24.8667 10.1157 25 9.72222 25H1.38889C0.99537 25 0.665741 24.8667 0.4 24.6C0.133333 24.3343 0 24.0046 0 23.6111Z"
          fill="url(#seqxio-dashboard-gradient)"
        />
        <defs>
          <linearGradient
            id="seqxio-dashboard-gradient"
            x1="12.5"
            y1="0"
            x2="12.5"
            y2="25"
            gradientUnits="userSpaceOnUse"
          >
            <stop style={{ stopColor: "var(--color-brand-dark)" }} />
            <stop offset="1" style={{ stopColor: "var(--color-mid-green)" }} />
          </linearGradient>
        </defs>
      </svg>
    ),

    "tasks": (
      <svg viewBox="0 0 25 25" className={className || "w-6.25 h-6.25"} {...base} aria-hidden="true">
        <path
          d="M24 12.647V16C24 19.7712 24 21.6569 22.8284 22.8284C21.6569 24 19.7712 24 16 24H10C6.22876 24 4.34315 24 3.17157 22.8284C2 21.6569 2 19.7712 2 16V10C2 6.22876 2 4.34315 3.17157 3.17157C4.34315 2 6.22876 2 10 2H13.353C14.988 2 15.8055 2 16.5405 2.30448C17.2756 2.60896 17.8537 3.18702 19.0098 4.34315L21.6569 6.99019C22.813 8.14631 23.391 8.72437 23.6955 9.45945C24 10.1945 24 11.012 24 12.647Z"
          {...stroke}
        />
        <path
          d="M15.4445 2.61108V8.55553C15.4445 9.6601 16.3399 10.5555 17.4445 10.5555H23.3889"
          {...stroke}
        />
        <path d="M9.33337 19.1111H16.6667" {...stroke} />
        <path d="M9.33337 14.2222H16.6667" {...stroke} />
        <path d="M9.33337 9.33331H10.5556" {...stroke} />
      </svg>
    ),

    "calendar": (
      <svg viewBox="0 0 25 25" className={className || "w-6.25 h-6.25"} {...base} aria-hidden="true">
        <path
          d="M10 22H15.1765C18.9477 22 20.8333 22 22.0049 20.8284C23.1765 19.6568 23.1765 17.7712 23.1765 14V11.1765C23.1765 7.40522 23.1765 5.5196 22.0049 4.34803C20.8333 3.17645 18.9477 3.17645 15.1765 3.17645H10C6.22876 3.17645 4.34315 3.17645 3.17157 4.34803C2 5.5196 2 7.40522 2 11.1765V14C2 17.7712 2 19.6568 3.17157 20.8284C4.34315 22 6.22876 22 10 22Z"
          {...stroke}
        />
        <path d="M2 9.05884H23.1765" {...stroke} />
        <path d="M7.88232 2V4.35294" {...stroke} />
        <path d="M17.2941 2V4.35294" {...stroke} />
        <circle cx="17.8824" cy="14.353" r="1.76471" fill="currentColor" />
      </svg>
    ),

    "analytics": (
      <svg viewBox="0 0 24 24" className={className || "w-6 h-6"} {...base} aria-hidden="true">
        <path d="M14.5 16.5L14.5 9.75" {...stroke} />
        <path d="M20.5 16.5L20.5 3" {...stroke} />
        <path d="M8.5 16.5V7.5" {...stroke} />
        <path d="M2.5 16.5V13.5" {...stroke} />
        <path d="M22 21H1" {...stroke} />
      </svg>
    ),

    "reports": (
      <svg viewBox="0 0 24 24" className={className || "w-6 h-6"} {...base} aria-hidden="true">
        <path
          d="M8.57143 17.3333V15M12 17.3333V12.6667M15.4286 17.3333V10.3333M17.7143 22H6.28571C5.67951 22 5.09812 21.7542 4.66947 21.3166C4.24082 20.879 4 20.2855 4 19.6667V3.33333C4 2.71449 4.24082 2.121 4.66947 1.68342C5.09812 1.24583 5.67951 1 6.28571 1H12.6697C12.9728 1.00007 13.2634 1.12303 13.4777 1.34183L19.6651 7.65817C19.8795 7.87691 19.9999 8.17361 20 8.483V19.6667C20 20.2855 19.7592 20.879 19.3305 21.3166C18.9019 21.7542 18.3205 22 17.7143 22Z"
          {...stroke}
        />
      </svg>
    ),

    "team": (
      <svg viewBox="0 0 24 24" className={className || "w-6 h-6"} {...base} aria-hidden="true">
        <path
          d="M17 21V19C17 17.9391 16.5786 16.9217 15.8284 16.1716C15.0783 15.4214 14.0609 15 13 15H5C3.93913 15 2.92172 15.4214 2.17157 16.1716C1.42143 16.9217 1 17.9391 1 19V21M23 21V19C22.9993 18.1137 22.7044 17.2528 22.1614 16.5523C21.6184 15.8519 20.8581 15.3516 20 15.13M16 3.13C16.8604 3.35031 17.623 3.85071 18.1676 4.55232C18.7122 5.25392 19.0078 6.11683 19.0078 7.005C19.0078 7.89318 18.7122 8.75608 18.1676 9.45769C17.623 10.1593 16.8604 10.6597 16 10.88M13 7C13 9.20914 11.2091 11 9 11C6.79086 11 5 9.20914 5 7C5 4.79086 6.79086 3 9 3C11.2091 3 13 4.79086 13 7Z"
          {...stroke}
        />
      </svg>
    ),

    "settings": (
      <svg viewBox="0 0 25 25" className={className || "w-6.25 h-6.25"} {...base} aria-hidden="true">
        <path
          d="M6.79298 7.06145C8.59642 7.66642 10.5221 6.5546 10.9 4.69029C11.3567 2.43657 14.5776 2.43657 15.0343 4.69029C15.4121 6.5546 17.3378 7.66642 19.1413 7.06145C21.3214 6.33012 22.9319 9.11953 21.2085 10.6419C19.7828 11.9013 19.7828 14.1249 21.2085 15.3842C22.9319 16.9066 21.3214 19.696 19.1413 18.9647C17.3378 18.3597 15.4121 19.4716 15.0343 21.3359C14.5776 23.5896 11.3567 23.5896 10.9 21.3359C10.5221 19.4716 8.59642 18.3597 6.79298 18.9647C4.61285 19.696 3.00238 16.9066 4.7258 15.3842C6.15144 14.1249 6.15144 11.9013 4.7258 10.6419C3.00238 9.11953 4.61285 6.33012 6.79298 7.06145Z"
          {...stroke}
          strokeWidth={2.39}
        />
        <circle cx="13" cy="13" r="3" {...stroke} />
      </svg>
    ),

    "help": (
      <svg viewBox="0 0 25 25" className={className || "w-6.25 h-6.25"} {...base} aria-hidden="true">
        <path
          d="M9.46882 9.37506C9.71372 8.67888 10.1971 8.09184 10.8334 7.71791C11.4696 7.34398 12.2177 7.20729 12.945 7.33205C13.6724 7.45682 14.3322 7.83498 14.8074 8.39957C15.2827 8.96416 15.5428 9.67873 15.5417 10.4167C15.5417 12.5001 12.4167 13.5417 12.4167 13.5417M12.5 17.7084H12.5105M22.9167 12.5C22.9167 18.253 18.253 22.9167 12.5 22.9167C6.74707 22.9167 2.08337 18.253 2.08337 12.5C2.08337 6.74707 6.74707 2.08337 12.5 2.08337C18.253 2.08337 22.9167 6.74707 22.9167 12.5Z"
          {...stroke}
        />
      </svg>
    ),

    "logout": (
      <svg viewBox="0 0 24 24" className={className || "w-6 h-6"} {...base} aria-hidden="true">
        <path
          d="M16 17L19.5858 13.4142C20.3668 12.6332 20.3668 11.3668 19.5858 10.5858L16 7"
          {...stroke}
        />
        <path
          d="M8 21C5.79086 21 4 19.2091 4 17L4 7C4 4.79086 5.79086 3 8 3"
          {...stroke}
        />
        <path d="M9 12L20 12" {...stroke} />
      </svg>
    ),

    "search": (
      <svg viewBox="0 0 24 24" className={className || "w-5 h-5"} {...base} aria-hidden="true">
        <circle cx="11" cy="11" r="7" {...stroke} />
        <path d="M20 20L16.5 16.5" {...stroke} />
      </svg>
    ),

    "mail": (
      <svg viewBox="0 0 24 24" className={className || "w-5 h-5"} {...base} aria-hidden="true">
        <rect
          x="3"
          y="5"
          width="18"
          height="14"
          rx="3"
          {...stroke}
          strokeWidth={1.8}
        />
        <path d="M3.5 7.5L12 13L20.5 7.5" {...stroke} strokeWidth={1.8} />
      </svg>
    ),

    "bell": (
      <svg viewBox="0 0 24 24" className={className || "w-5 h-5"} {...base} aria-hidden="true">
        <path
          d="M6 9a6 6 0 1112 0c0 5 2 6.5 2 6.5H4S6 14 6 9z"
          {...stroke}
          strokeWidth={1.8}
        />
        <path d="M10 19a2 2 0 004 0" {...stroke} strokeWidth={1.8} />
      </svg>
    ),

    "menu": (
      <svg viewBox="0 0 24 24" className={className || "w-6 h-6"} {...base} aria-hidden="true">
        <path d="M4 7H20M4 12H20M4 17H20" {...stroke} />
      </svg>
    ),

    "close": (
      <svg viewBox="0 0 24 24" className={className || "w-6 h-6"} {...base} aria-hidden="true">
        <path d="M6 6L18 18M18 6L6 18" {...stroke} />
      </svg>
    ),

    "arrow-up-right": (
      <svg viewBox="0 0 12 12" className={className || "w-3 h-3"} {...base} aria-hidden="true">
        <path d="M3 9L9 3M4 3H9V8" {...stroke} strokeWidth={1.6} />
      </svg>
    ),

    "plus": (
      <svg viewBox="0 0 16 16" className={className || "w-4 h-4"} {...base} aria-hidden="true">
        <path d="M8 3V13M3 8H13" {...stroke} strokeWidth={1.8} />
      </svg>
    ),

    "chevron-down": (
      <svg viewBox="0 0 16 16" className={className || "w-4 h-4"} {...base} aria-hidden="true">
        <path d="M4 6L8 10L12 6" {...stroke} strokeWidth={1.8} />
      </svg>
    ),

    "chevron-left": (
      <svg viewBox="0 0 16 16" className={className || "w-4 h-4"} {...base} aria-hidden="true">
        <path d="M10 4L6 8L10 12" {...stroke} strokeWidth={1.8} />
      </svg>
    ),

    "chevron-right": (
      <svg viewBox="0 0 16 16" className={className || "w-4 h-4"} {...base} aria-hidden="true">
        <path d="M6 4L10 8L6 12" {...stroke} strokeWidth={1.8} />
      </svg>
    ),

    "triangle-up": (
      <svg viewBox="0 0 8 8" className={className || "w-1.75 h-1.75"} aria-hidden="true">
        <path d="M4 1L7.5 7H0.5L4 1Z" fill="currentColor" />
      </svg>
    ),

    "command": (
      <svg viewBox="0 0 12 12" className={className || "w-3 h-3"} {...base} aria-hidden="true">
        <path
          d="M4 4V2.5A1.5 1.5 0 102.5 4H4zm0 0h4m-4 0v4m4-4V2.5A1.5 1.5 0 119.5 4H8zm0 0v4m0 0H4m4 0v1.5A1.5 1.5 0 109.5 8H8zM4 8v1.5A1.5 1.5 0 112.5 8H4z"
          {...stroke}
          strokeWidth={1}
        />
      </svg>
    ),

    "pause": (
      <svg viewBox="0 0 16 16" className={className || "w-4 h-4"} aria-hidden="true">
        <rect x="3" y="2" width="3.4" height="12" rx="1" fill="currentColor" />
        <rect x="9.6" y="2" width="3.4" height="12" rx="1" fill="currentColor" />
      </svg>
    ),

    "play": (
      <svg viewBox="0 0 16 16" className={className || "w-4 h-4"} aria-hidden="true">
        <path d="M4 2.5L13 8L4 13.5V2.5Z" fill="currentColor" />
      </svg>
    ),

    "stop": (
      <svg viewBox="0 0 16 16" className={className || "w-4 h-4"} aria-hidden="true">
        <rect x="2.5" y="2.5" width="11" height="11" rx="2" fill="currentColor" />
      </svg>
    ),

    "gear-circle": (
      <svg
        className={className || "w-8 h-8"}
        viewBox="0 0 25 25"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <rect width="25" height="25" rx="12.5" fill="white" />
        <path
          d="M12.5 20.8333L10.0295 18.3997H6.60025V14.9705L4.16663 12.5L6.60025 10.0295V6.60025H10.0295L12.5 4.16663L14.9705 6.60025H18.3997V10.0295L20.8333 12.5L18.3997 14.9705V18.3997H14.9705L12.5 20.8333ZM12.5 18.7684L14.3436 16.9247H16.9247V14.3436L18.7684 12.5L16.9247 10.6563V8.07518H14.3436L12.5 6.23152L10.6563 8.07518H8.07518V10.6563L6.23152 12.5L8.07518 14.3436V16.9247H10.6563L12.5 18.7684ZM10.3429 15.6342L12.5 14.3252L14.657 15.6342L14.0855 13.1821L16.0029 11.5228L13.4771 11.32L12.5 8.99701L11.5228 11.32L8.99701 11.5228L10.9144 13.1821L10.3429 15.6342Z"
          style={{ fill: "var(--color-brand-dark)" }}
        />
      </svg>
    ),

    "close-square": (
      <svg viewBox="0 0 24 24" className={className || "w-6 h-6"} fill="none" aria-hidden="true">
        <rect width="24" height="24" rx="4" fill="#FF2D3A" />
        <path
          d="M7 7L17 17M17 7L7 17"
          stroke="white"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
    ),

    "remove-badge": (
      <svg viewBox="0 0 16 16" className={className || "w-4 h-4"} fill="none" aria-hidden="true">
        <circle cx="8" cy="8" r="8" fill="currentColor" />
        <path
          d="M5.2 5.2L10.8 10.8M10.8 5.2L5.2 10.8"
          stroke="white"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      </svg>
    ),
  };
  

  return icons[icon];
};

export default Icons;