/* Utilitaires partagés pour les assets PNJ Stargate SG-1. */
(function (global) {
  const IMAGE_BASE = "https://cdn.jsdelivr.net/gh/Albator2570/stargate-pnj-assets/";
  const PNJ_JSON_URL = "https://raw.githubusercontent.com/Albator2570/stargate-pnj-assets/main/pnj.json";
  const DEFAULT_IMAGE_URL = IMAGE_BASE + "default.png";

  function fetchPnj(url = PNJ_JSON_URL) {
    return fetch(url).then((res) => {
      if (!res.ok) throw new Error(`HTTP ${res.status} sur ${url}`);
      return res.json();
    });
  }

  function hasCustomImage(pnj) {
    return Boolean(pnj && pnj.image_url && !pnj.image_url.includes("default.png"));
  }

  function imageUrl(pnj) {
    return hasCustomImage(pnj) ? pnj.image_url : DEFAULT_IMAGE_URL;
  }

  function createImage(pnj, name) {
    const img = document.createElement("img");
    img.src = imageUrl(pnj);
    img.alt = name;
    img.onerror = () => {
      img.src = DEFAULT_IMAGE_URL;
    };
    return img;
  }

  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  global.PnjAssets = {
    IMAGE_BASE,
    PNJ_JSON_URL,
    DEFAULT_IMAGE_URL,
    fetchPnj,
    hasCustomImage,
    imageUrl,
    createImage,
    el,
  };
})(window);
