// One table row. Cells are driven by `columns`, so renaming or adding
// a property only requires changing the COLUMNS array in App.jsx.
export default function Product({ product, columns }) {
  return (
    <tr>
      {columns.map((col) => (
        <td key={col.key}>{product[col.key]}</td>
      ))}
    </tr>
  );
}
