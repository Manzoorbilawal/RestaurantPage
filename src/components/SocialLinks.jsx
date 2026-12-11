import { site } from "../site.js";

export default function SocialLinks() {
  if (!site.social.length) return null;

  return (
    <div className="social" aria-label="Følg os">
      {site.social.map((item) => (
        <a key={item.name} className="btn" href={item.href} target="_blank" rel="noopener">
          {item.name}
        </a>
      ))}
    </div>
  );
}
