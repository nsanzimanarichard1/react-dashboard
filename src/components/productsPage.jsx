import React from 'react';
import { useproducts } from '../Hooks/useProducts';

const ProductsPage = () => {
  const { productsList } = useproducts();

  return (
    <div className='ml-20'>
      <h2>Product List</h2>
      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>Name</th>
            <th>Type</th>
            <th>Status</th>
            <th>Date</th>
          </tr>
        </thead>
        <tbody>
          {productsList.map((product, index) => (
            <tr key={index}>
              <td>{product.name}</td>
              <td>{product.type}</td>
              <td>{product.status}</td>
              <td>{product.date}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ProductsPage;
