import BookList from "./components/BookList";
import MyButton from "./components/MyButton";
import ProductList from "./components/ProductList";

function App() {
  return (
    <>
      <h2>List of Books</h2>
      <ProductList />
      <MyButton />
      {/* <BookList /> */}
    </>
  );
}

export default App;