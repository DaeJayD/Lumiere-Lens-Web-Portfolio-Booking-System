import { useState } from "react";

function PopImage({
  src,
  alt,
  className = "",
  style,
  onClick,
  asButton = false,
}) {
  const [loaded, setLoaded] = useState(false);

  const image = (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      className={`pop-image ${loaded ? "is-loaded" : ""} ${className}`}
      onLoad={() => setLoaded(true)}
    />
  );

  if (!asButton) {
    return (
      <div style={style} className="image-wrapper">
        {image}
      </div>
    );
  }

  return (
    <button
      className="image-button"
      style={style}
      onClick={onClick}
      type="button"
    >
      {image}
    </button>
  );
}

export default PopImage;