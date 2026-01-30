import React from 'react';
import CategoryPage from '../CategoryPage/CategoryPage';
import bgfruits from '../../assets/fruits-banner.jpg'

const Fruits = () => {
  return (
    <div>

    <CategoryPage title="Fruits & Vegatables" bgimage={bgfruits} categories={['Fruits', 'Vegatables']}/>
      
    </div>
  );
}

export default Fruits;
