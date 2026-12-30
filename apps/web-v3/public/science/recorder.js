// Runs before the news page is first painted, so the paper strip does not jump into place. Kept in a file because the site allows no inline scripts.
if (!matchMedia("(prefers-reduced-motion: reduce)").matches) document.currentScript.parentElement.classList.add("run", ...(matchMedia("(min-width: 64rem) and (min-height: 38rem)").matches ? ["sideways"] : []));
