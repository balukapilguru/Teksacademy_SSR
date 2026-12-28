import Link from "next/link";

const DEFAULT_LINK_CLASS = "text-[#012a7f] font-medium  hover:text-[#2a619d]";

const RichTextRenderer = ({ content = [], linkClassName = DEFAULT_LINK_CLASS }) => {
  return (
    <>
      {content.map((item, index) => {
        if (item.type === "text") {
          return item.bold ? (
            <strong key={index}>{item.value}</strong>
          ) : (
            <span key={index}>{item.value}</span>
          );
        }

        if (item.type === "link") {
          const isInternal =
            item.url.startsWith("/") ||
            item.url.includes("teksacademy.com");

          // Convert absolute internal URL to relative
          const href = item.url.replace("https://teksacademy.com", "");

          return isInternal ? (
            <Link
              key={index}
              href={href}
              className={linkClassName}
            >
              {item.value}
            </Link>
          ) : (
            <a
              key={index}
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              className={linkClassName}
            >
              {item.value}
            </a>
          );
        }

        return null;
      })}
    </>
  );
};

export default RichTextRenderer;
