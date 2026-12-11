import { site } from "../site.js";

export default function PhoneLink() {
  return (
    <a className="phone" href={site.phoneHref}>
      <svg className="phone-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
        <path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1.2 1.2 0 0 1 1.1-.3 11 11 0 0 0 3.5.6 1.2 1.2 0 0 1 1.2 1.2v3.1a1.2 1.2 0 0 1-1.2 1.2A17.2 17.2 0 0 1 2.8 4.2 1.2 1.2 0 0 1 4 3h3.1a1.2 1.2 0 0 1 1.2 1.2c0 1.2.2 2.4.6 3.5a1.2 1.2 0 0 1-.3 1.1l-2 2Z" />
      </svg>
      <span>{site.phone}</span>
    </a>
  );
}
