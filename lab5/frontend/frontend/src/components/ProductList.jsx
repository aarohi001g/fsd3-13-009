import Product from "./Product";

const ProductList = () => {
  const [mProducts, setMProducts] = useState([]);
  useEffect(() => {
    const loadProducts = async () => {
      const p = await fetchProducts();
      setMProducts(p);
    };
    loadProducts();
  }, []);

  return (
    <>
      <h1>Products Found : {mProducts.length}</h1>
      {mProducts.map((item) => {
        return <Product {...item} />;
      })}
    </>
  );
};
export default ProductList