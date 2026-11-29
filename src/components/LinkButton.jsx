/** A link styled as a button. An href starting with "#" scrolls in place; any other href opens in a new tab. */
const LinkButton = ({ href, label }) => {
  const isInPageLink = href.startsWith("#");

  return (
    <a
      href={href}
      target={isInPageLink ? undefined : "_blank"}
      rel={isInPageLink ? undefined : "noopener noreferrer"}
      className="inline-block bg-tertiary py-3 px-8 rounded-xl text-white font-bold shadow-md shadow-primary hover:bg-[#915EFF] transition-colors"
    >
      {label}
    </a>
  );
};

export default LinkButton;
