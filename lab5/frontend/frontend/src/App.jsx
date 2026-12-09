function Book(props) {
  return (
    <>
      <h1>{props.name}</h1>
      <h3>Price: {props.price}</h3>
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


   