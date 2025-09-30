export default function BusinessStore() {
  const products = [
    { id:1, name:"Product A", description:"High quality product A", image:"https://via.placeholder.com/220x150" },
    { id:2, name:"Product B", description:"Reliable product B", image:"https://via.placeholder.com/220x150" },
    { id:3, name:"Product C", description:"Best selling product C", image:"https://via.placeholder.com/220x150" },
    { id:4, name:"Product D", description:"Affordable product D", image:"https://via.placeholder.com/220x150" },
    { id:5, name:"Product E", description:"New arrival product E", image:"https://via.placeholder.com/220x150" },
  ];

  return (
    <main className="container">
      <section className="hero">
        <h1>Welcome to Ali Ahmad Store</h1>
        <p>Discover our premium products and services crafted for you.</p>
        <button>Shop Now</button>
      </section>

      <section className="products">
        {products.map(p=>(
          <div key={p.id} className="product">
            <img src={p.image} alt={p.name}/>
            <h3>{p.name}</h3>
            <p>{p.description}</p>
            <button>Buy Now</button>
          </div>
        ))}
      </section>
    </main>
  );
}
