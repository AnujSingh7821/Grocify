import React from 'react';
import CategoryPage from '../CategoryPage/CategoryPage';
import bgall from '../../assets/all-banner.jpg'

const AllProducts = () => {
  return (
    <div>
    <CategoryPage title="All Products" bgimage={bgall} categories={['All']}/>
    
    </div>
  );
}

export default AllProducts;
