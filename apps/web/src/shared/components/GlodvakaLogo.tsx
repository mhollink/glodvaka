export function GlodvakaLogo({ size = 40 }: { readonly size?: number }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 64 64"
      fill="none"
      width={size}
      height={size}
      aria-hidden
    >
      <defs>
        <linearGradient
          id="ember"
          x1="17"
          y1="4"
          x2="47"
          y2="60"
          gradientUnits="userSpaceOnUse"
        >
          <stop stop-color="#FFDA85" />
          <stop offset=".48" stop-color="#FFAD40" />
          <stop offset="1" stop-color="#F06A24" />
        </linearGradient>
        <linearGradient
          id="flame"
          x1="29"
          y1="23"
          x2="36"
          y2="44"
          gradientUnits="userSpaceOnUse"
        >
          <stop stop-color="#FFE3A0" />
          <stop offset="1" stop-color="#FF8B2C" />
        </linearGradient>
      </defs>
      <path d="M32 2V20L14 34 29 47V54L7 34 26 17V9Z" fill="url(#ember)" />
      <path d="M35 10 57 34 38 51 32 62V44L50 34 35 21Z" fill="url(#ember)" />
      <path
        d="M32 23 C37 29 32 32 29 35 C27 37 29 39 31 40 C30 36 37 34 37 30 C41 36 38 41 32 44 C26 42 23 38 25 34 C27 30 32 27 32 23 Z"
        fill="url(#flame)"
        transform="translate(3.2 6) scale(.9 .8)"
      />
    </svg>
  );
}
