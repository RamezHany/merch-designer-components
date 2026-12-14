// The brand mark is a fixed, trusted local asset. Rendering its path as React
// elements avoids injecting raw SVG markup into the DOM.
export default function BrandMark() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 273 301" fill="none" aria-hidden="true">
      <path
        d="M136.5 16 250 150.5 136.5 285 23 150.5 136.5 16Zm0 64-56 70.5 56 70.5 56-70.5-56-70.5Z"
        fill="currentColor"
      />
    </svg>
  )
}
