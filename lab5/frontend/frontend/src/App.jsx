function Book() {
  return (
    <>
      <h1>Let Us C</h1>;
      <h3>Price: 554.00</h3>
    </>
  );
}

function App() {
  const books = [
    {
      name: "Let Us C",
      price: 554.00,
    },
    {
      name: "Let Us C++",
      price: 600.00,
    },
    {
      name: "Let Us Java",
      price: 700.00,
    },
  ];
  return (
    <>
    <h2>List of Books</h2>
    <Book {...books[0]} />
    <Book {...books[1]} />
    <Book {...books[2]} />
    </>
  );
}
export default App;


   