import React from 'react';
import Banner from '../Banner/Banner';
import CategoryPage from '../CategoryPage/CategoryPage';
import bgseafood from '../../assets/seafood-banner.jpg'


const SeaFood = () => {
  return (
    <div>
      <CategoryPage title="Meat & SeaFood" bgimage={bgseafood} categories={['SeaFood']}/>
    </div>
  );
}

export default SeaFood;
