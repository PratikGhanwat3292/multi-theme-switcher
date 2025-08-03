import { useEffect, useState } from 'react';

const About = () => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch('https://fakestoreapi.com/products')
      .then((res) => res.json())
      .then((data) => setProducts(data));
  }, []);

  return (
    <div className="mt-24 p-4">
      <h1 className="text-3xl mb-4">Welcome to Multi-Theme App About Page</h1>
      <p className="mb-4">This app supports multiple themes and page routing.</p>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {products.map((prod: any) => (
          <div key={prod.id} className="p-4 border rounded shadow-md bg-white dark:bg-gray-800">
            <h2 className="font-bold">{prod.title}</h2>
            <p>${prod.price}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default About;
