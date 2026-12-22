import { siteConfig } from "./site-config";

export default function ContactActions() {
  const whatsappNumber = siteConfig.whatsapp.replace(/\D/g, "");

  return (
    <div className="contact-actions">
      {whatsappNumber ? (
        <a
          href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
            "Hello, I came across Webcraft Studio and would like to discuss a website project.",
          )}`}
          className="button-primary"
          target="_blank"
          rel="noopener noreferrer"
        >
          Discuss Your Project <span>↗</span>
        </a>
      ) : (
        <span className="button-primary contact-disabled">
          WhatsApp details coming soon
        </span>
      )}

      {siteConfig.email && (
        <a href={`mailto:${siteConfig.email}`} className="button-secondary">
          Send an Email
        </a>
      )}
    </div>
  );
}
