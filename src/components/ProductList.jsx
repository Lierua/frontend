import Product from "./Product";

// Purely presentational: renders whatever `products` it is given.
// For pagination, pass the current page's products and render the
// controls through the `footer` prop (or add them below the table).
export default function ProductList({ products, columns, footer }) {
  if (products.length === 0) return <p>No products found.</p>;

  return (
    <>
      <table>
        <thead>
          <tr>
            {columns.map((col) => (
              <th key={col.key}>{col.label}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {products.map((product) => (
            <Product key={product.produkt_id} product={product} columns={columns} />
          ))}
        </tbody>
      </table>
      {footer}
    </>
  );
}
