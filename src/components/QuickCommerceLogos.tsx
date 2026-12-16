import { QuickCommerceChannel } from "../config/brand";

export function QuickCommerceWordmark({
  id,
  name,
}: {
  id: QuickCommerceChannel["id"];
  name: string;
}) {
  switch (id) {
    case "blinkit":
      return (
        <svg
          viewBox="0 0 132 34"
          className="h-7 w-auto"
          role="img"
          aria-label={name}
        >
          <rect x="2" y="4" width="24" height="24" rx="6" fill="#F8CB46" />
          <path
            d="M15.5 8.5L10.5 16.5H14.5L12.5 23.5L18.5 15H14.2L15.5 8.5Z"
            fill="#231A15"
          />
          <text
            x="33"
            y="23"
            fill="#231A15"
            fontFamily="Plus Jakarta Sans, sans-serif"
            fontWeight="800"
            fontSize="19"
            letterSpacing="-0.5"
          >
            blinkit
          </text>
        </svg>
      );
    case "zepto":
      return (
        <svg
          viewBox="0 0 124 34"
          className="h-7 w-auto"
          role="img"
          aria-label={name}
        >
          <rect x="2" y="4" width="24" height="24" rx="6" fill="#3B006A" />
          <path
            d="M9 11H19L10.5 21H19"
            stroke="#FF3269"
            strokeWidth="2.6"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />
          <text
            x="33"
            y="23"
            fill="#3B006A"
            fontFamily="Plus Jakarta Sans, sans-serif"
            fontWeight="800"
            fontSize="19"
            letterSpacing="-0.5"
          >
            zepto
          </text>
        </svg>
      );
    case "instamart":
      return (
        <svg
          viewBox="0 0 164 34"
          className="h-7 w-auto"
          role="img"
          aria-label={name}
        >
          <circle cx="14" cy="16" r="11" fill="#FC8019" />
          <path
            d="M14 9.5C11.5 9.5 9.8 11.2 9.8 13.5C9.8 16.5 14 21.5 14 21.5C14 21.5 18.2 16.5 18.2 13.5C18.2 11.2 16.5 9.5 14 9.5Z"
            fill="#FFFFFF"
          />
          <text
            x="31"
            y="22"
            fill="#231A15"
            fontFamily="Plus Jakarta Sans, sans-serif"
            fontWeight="800"
            fontSize="14.5"
            letterSpacing="-0.3"
          >
            Swiggy Instamart
          </text>
        </svg>
      );
    case "zomato":
      return (
        <svg
          viewBox="0 0 132 34"
          className="h-7 w-auto"
          role="img"
          aria-label={name}
        >
          <rect x="2" y="4" width="24" height="24" rx="6" fill="#E23744" />
          <text
            x="9"
            y="22"
            fill="#FFFFFF"
            fontFamily="Plus Jakarta Sans, sans-serif"
            fontWeight="800"
            fontSize="15"
          >
            z
          </text>
          <text
            x="33"
            y="23"
            fill="#E23744"
            fontFamily="Plus Jakarta Sans, sans-serif"
            fontWeight="800"
            fontSize="19"
            letterSpacing="-0.5"
          >
            zomato
          </text>
        </svg>
      );
    case "bigbasket":
      return (
        <svg
          viewBox="0 0 144 34"
          className="h-7 w-auto"
          role="img"
          aria-label={name}
        >
          <rect x="2" y="4" width="24" height="24" rx="6" fill="#689F38" />
          <text
            x="6.5"
            y="21"
            fill="#FFFFFF"
            fontFamily="Plus Jakarta Sans, sans-serif"
            fontWeight="800"
            fontSize="12"
          >
            bb
          </text>
          <text
            x="33"
            y="22.5"
            fill="#231A15"
            fontFamily="Plus Jakarta Sans, sans-serif"
            fontWeight="800"
            fontSize="16"
            letterSpacing="-0.3"
          >
            bigbasket
          </text>
        </svg>
      );
    case "retail":
      return (
        <svg
          viewBox="0 0 148 34"
          className="h-7 w-auto"
          role="img"
          aria-label={name}
        >
          <rect x="2" y="4" width="24" height="24" rx="6" fill="#231A15" />
          <path
            d="M8.5 13H19.5L18.5 21.5H9.5L8.5 13ZM11 13V11.5C11 9.8 12.3 8.8 14 8.8C15.7 8.8 17 9.8 17 11.5V13"
            stroke="#FAF7F2"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />
          <text
            x="33"
            y="22"
            fill="#231A15"
            fontFamily="Plus Jakarta Sans, sans-serif"
            fontWeight="800"
            fontSize="15.5"
            letterSpacing="-0.2"
          >
            Retail Stores
          </text>
        </svg>
      );
  }
}
