import React from 'react';
import { PRODUCTS_DATA } from '../constants';
import { AnimatedSection } from '../App';
import { CheckIcon } from './Icons';

const ProductsPage: React.FC = () => {
  return (
    <div className="py-24 md:py-32 px-4 sm:px-6 lg:px-8">
      <AnimatedSection className="text-center max-w-4xl mx-auto">
        <h1 className="font-serif text-5xl md:text-7xl font-extrabold text-light-heading dark:text-dark-heading">
          Our Two Solutions
        </h1>
        <p className="mt-6 text-lg md:text-xl text-muted-light dark:text-muted-dark leading-relaxed">
          Targeted, affordable, and appealing nutrition designed specifically to support the health and growth of children.
        </p>
      </AnimatedSection>

      <div className="max-w-7xl mx-auto mt-24 md:mt-32 space-y-24 md:space-y-32">
        {PRODUCTS_DATA.map((product, index) => (
          <AnimatedSection key={product.id}>
            <div className="grid md:grid-cols-2 gap-16 items-center">
              <div className={`rounded-lg overflow-hidden shadow-lg ${index % 2 === 1 ? 'md:order-2' : ''}`}>
                <img src={product.image} alt={product.name} className="w-full h-full object-cover"/>
              </div>
              <div className={`${index % 2 === 1 ? 'md:order-1' : ''}`}>
                <h2 className="font-serif text-4xl md:text-5xl font-extrabold text-light-heading dark:text-dark-heading">{product.name}</h2>
                <p className="mt-3 text-3xl font-semibold text-primary-gold">{product.price}</p>
                <p className="mt-6 text-lg text-muted-light dark:text-muted-dark leading-relaxed">
                  {product.description}
                </p>
                <ul className="mt-8 space-y-4">
                  {product.features.map(feature => (
                    <li key={feature} className="flex items-center">
                      <CheckIcon className="w-6 h-6 text-primary-gold mr-3 flex-shrink-0" />
                      <span className="text-light-text dark:text-dark-text text-lg">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </AnimatedSection>
        ))}
      </div>
    </div>
  );
};

export default ProductsPage;