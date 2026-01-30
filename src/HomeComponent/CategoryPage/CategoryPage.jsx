import React from 'react';
import productlist from '../../HomeComponent/ProductList/ProductList'
import Cards from '../Cards/Cards';
import Banner from '../Banner/Banner'

const CategoryPage = ({title, bgimage, categories=[]}) => {

    let filteredItems = categories.includes('All')
    ? productlist
    : productlist.filter(item=>categories.includes(item.category))

    const renderProducts = filteredItems.map(product =>{
        return(
            <Cards image={product.image} name={product.name} price={product.price} />
        )
    })
  return (
    <div>

    <Banner title={title} bgimage={bgimage}/>


    <div className='grid gap-9 py-20 max-w-[1400px] mx-auto px-10 md:grid-cols-4 grid-cols-1'>
        {renderProducts}
    </div>
      
    </div>
  );
}

export default CategoryPage;
