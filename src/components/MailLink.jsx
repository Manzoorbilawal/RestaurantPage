import { site } from "../site.js";

export default function MailLink() {
  return (
    <a className="mail" href={`mailto:${site.email}`}>
      <svg className="mail-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
        <path d="M3 5.5h18A1.5 1.5 0 0 1 22.5 7v10a1.5 1.5 0 0 1-1.5 1.5H3A1.5 1.5 0 0 1 1.5 17V7A1.5 1.5 0 0 1 3 5.5Zm.8 2.15 8.2 5.35 8.2-5.35V7.2L12 12.55 3.8 7.2v.45ZM3 9.35V17h18V9.35l-8.35 5.45a1.1 1.1 0 0 1-1.3 0L3 9.35Z" />
      </svg>
      <span>{site.email}</span>
    </a>
  );
}
