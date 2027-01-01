export default function Logo({ product }) {
  return (
    <span className="logo">
      RASMIQ<i aria-hidden="true" />
      {product && <b>{product}</b>}
    </span>
  );
}
