import React, { useState, useMemo } from 'react';
import { INGREDIENTS_DATA } from '../constants';
import type { Ingredient, CustomBarIngredient } from '../types';
import { InfoIcon, CheckCircleIcon } from './Icons';
import { AnimatedSection } from '../App';

const MAX_WEIGHT = 100;

const BuilderPage: React.FC = () => {
    const [bar, setBar] = useState<Map<number, number>>(new Map());
    const [searchTerm, setSearchTerm] = useState('');
    const [sortBy, setSortBy] = useState('name-asc');
    const [isModalVisible, setIsModalVisible] = useState(false);

    const handleQuantityChange = (ingredientId: number, grams: number) => {
        const newGrams = Math.max(0, grams); // Ensure grams are not negative
        setBar(prevBar => {
            const newBar = new Map(prevBar);
            if (newGrams > 0) {
                newBar.set(ingredientId, newGrams);
            } else {
                newBar.delete(ingredientId);
            }
            return newBar;
        });
    };
    
    const displayedIngredients = useMemo(() => {
        return INGREDIENTS_DATA
            .filter(ing => ing.name.toLowerCase().includes(searchTerm.toLowerCase()))
            .sort((a, b) => {
                switch (sortBy) {
                    case 'name-asc': return a.name.localeCompare(b.name);
                    case 'name-desc': return b.name.localeCompare(a.name);
                    case 'calories-desc': return b.nutrition.calories - a.nutrition.calories;
                    case 'calories-asc': return a.nutrition.calories - b.nutrition.calories;
                    case 'protein-desc': return b.nutrition.protein - a.nutrition.protein;
                    case 'protein-asc': return a.nutrition.protein - b.nutrition.protein;
                    case 'carbs-desc': return b.nutrition.carbs - a.nutrition.carbs;
                    case 'carbs-asc': return a.nutrition.carbs - b.nutrition.carbs;
                    case 'fats-desc': return b.nutrition.fats - a.nutrition.fats;
                    case 'fats-asc': return a.nutrition.fats - b.nutrition.fats;
                    default: return 0;
                }
            });
    }, [searchTerm, sortBy]);

    const { barContents, totalWeight, totalCost, totalCalories, totalProtein, totalCarbs, totalFats } = useMemo(() => {
        let weight = 0, cost = 0, calories = 0, protein = 0, carbs = 0, fats = 0;
        const contents: CustomBarIngredient[] = [];
        
        bar.forEach((grams, id) => {
            const ingredient = INGREDIENTS_DATA.find(i => i.id === id);
            if (ingredient) {
                const ratio = grams / 100;
                weight += grams;
                cost += grams * ingredient.pricePerGram;
                calories += ingredient.nutrition.calories * ratio;
                protein += ingredient.nutrition.protein * ratio;
                carbs += ingredient.nutrition.carbs * ratio;
                fats += ingredient.nutrition.fats * ratio;
                contents.push({ ...ingredient, grams });
            }
        });
        return {
            barContents: contents,
            totalWeight: weight,
            totalCost: cost,
            totalCalories: calories,
            totalProtein: protein,
            totalCarbs: carbs,
            totalFats: fats
        };
    }, [bar]);

    const handleConfirmAndReset = () => {
        setIsModalVisible(false);
        setBar(new Map());
    };

    const isButtonDisabled = totalWeight === 0 || totalWeight > MAX_WEIGHT;

    return (
        <div className="py-24 md:py-32 px-4 sm:px-6 lg:px-8">
            <AnimatedSection className="text-center max-w-4xl mx-auto">
                <h1 className="font-serif text-5xl md:text-7xl font-extrabold text-light-heading dark:text-dark-heading">Build Your Custom Bar</h1>
                <p className="mt-6 text-lg md:text-xl text-muted-light dark:text-muted-dark">
                    Select your ingredients and craft the perfect bar for your needs. Total weight cannot exceed 100g.
                </p>
            </AnimatedSection>

            <div className="max-w-7xl mx-auto mt-20 grid lg:grid-cols-3 gap-12">
                {/* Ingredients Selection */}
                <div className="lg:col-span-2">
                    <div className="flex flex-col sm:flex-row gap-4 mb-8">
                        <input
                            type="text"
                            placeholder="Search ingredients..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full sm:w-1/2 bg-light-card/80 dark:bg-dark-card/80 border border-gray-300 dark:border-gray-700 rounded-md p-3 focus:ring-primary-gold focus:border-primary-gold transition"
                        />
                        <select
                            value={sortBy}
                            onChange={(e) => setSortBy(e.target.value)}
                            className="w-full sm:w-1/2 bg-light-card/80 dark:bg-dark-card/80 border border-gray-300 dark:border-gray-700 rounded-md p-3 focus:ring-primary-gold focus:border-primary-gold transition"
                        >
                            <option value="name-asc">Sort by Name (A-Z)</option>
                            <option value="name-desc">Sort by Name (Z-A)</option>
                            <option value="calories-desc">Sort by Calories (High-Low)</option>
                            <option value="calories-asc">Sort by Calories (Low-High)</option>
                            <option value="protein-desc">Sort by Protein (High-Low)</option>
                            <option value="protein-asc">Sort by Protein (Low-High)</option>
                            <option value="carbs-desc">Sort by Carbs (High-Low)</option>
                            <option value="carbs-asc">Sort by Carbs (Low-High)</option>
                            <option value="fats-desc">Sort by Fats (High-Low)</option>
                            <option value="fats-asc">Sort by Fats (Low-High)</option>
                        </select>
                    </div>
                    <div className="grid sm:grid-cols-2 gap-6">
                        {displayedIngredients.map(ing => {
                            const currentGrams = bar.get(ing.id) || 0;
                            return (
                                <div key={ing.id} className={`p-4 rounded-lg shadow-sm border-2 transition-colors bg-light-card dark:bg-dark-card ${currentGrams > 0 ? 'border-primary-gold' : 'border-transparent dark:border-gray-800'}`}>
                                    <div className="flex items-start gap-4">
                                        <img src={ing.image} alt={ing.name} className="w-20 h-20 object-cover rounded-full" />
                                        <div className="flex-grow">
                                            <div className="flex justify-between items-start">
                                                <h3 className="font-bold text-lg text-light-heading dark:text-dark-heading">{ing.name}</h3>
                                                <div className="relative group">
                                                    <InfoIcon className="w-5 h-5 text-muted-light dark:text-muted-dark cursor-pointer" />
                                                    <div className="absolute bottom-full mb-2 -right-1/2 translate-x-1/2 w-64 bg-dark-bg text-dark-text p-3 rounded-lg text-xs opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-10 shadow-lg border border-gray-700">
                                                        <h4 className="font-bold">Nutrition per 100g:</h4>
                                                        <p>PKR {(ing.pricePerGram * 100).toFixed(2)}</p>
                                                        <p>Calories: {ing.nutrition.calories}kcal</p>
                                                        <p>Protein: {ing.nutrition.protein}g, Carbs: {ing.nutrition.carbs}g, Fats: {ing.nutrition.fats}g</p>
                                                        <p>Vitamins: {ing.nutrition.vitamins}, Minerals: {ing.nutrition.minerals}</p>
                                                    </div>
                                                </div>
                                            </div>
                                            <p className="text-sm text-muted-light dark:text-muted-dark">PKR {(ing.pricePerGram * 100).toFixed(2)} / 100g</p>
                                            <div className="flex items-center gap-2 mt-3">
                                                <button onClick={() => handleQuantityChange(ing.id, currentGrams - 5)} className="w-8 h-8 rounded-full bg-gray-200 dark:bg-gray-700 font-bold text-lg hover:bg-gray-300 dark:hover:bg-gray-600 transition">-</button>
                                                <input
                                                    type="number"
                                                    value={currentGrams === 0 ? '' : currentGrams}
                                                    onChange={(e) => handleQuantityChange(ing.id, parseInt(e.target.value) || 0)}
                                                    placeholder="0"
                                                    className="w-16 text-center font-bold bg-light-bg dark:bg-dark-bg p-1 rounded-md border border-gray-300 dark:border-gray-600 focus:ring-primary-gold focus:border-primary-gold transition"
                                                />
                                                <span className="text-muted-light dark:text-muted-dark">g</span>
                                                <button onClick={() => handleQuantityChange(ing.id, currentGrams + 5)} className="w-8 h-8 rounded-full bg-gray-200 dark:bg-gray-700 font-bold text-lg hover:bg-gray-300 dark:hover:bg-gray-600 transition">+</button>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>

                {/* Live Summary Panel */}
                <div className="lg:sticky top-28 h-fit">
                    <div className="p-8 rounded-lg shadow-lg bg-light-card dark:bg-dark-card border border-gray-200 dark:border-gray-800">
                        <h2 className="font-serif text-3xl font-bold mb-5 text-light-heading dark:text-dark-heading">Your Custom Bar</h2>
                        {/* Weight */}
                        <div>
                            <div className="flex justify-between text-sm font-medium mb-1">
                                <span className="text-muted-light dark:text-muted-dark">Weight</span>
                                <span className={`${totalWeight > MAX_WEIGHT ? 'text-red-500' : ''}`}>{totalWeight.toFixed(0)}g / {MAX_WEIGHT}g</span>
                            </div>
                            <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                                <div className={`${totalWeight > MAX_WEIGHT ? 'bg-red-500' : 'bg-primary-gold'} h-2 rounded-full`} style={{ width: `${Math.min((totalWeight / MAX_WEIGHT) * 100, 100)}%` }}></div>
                            </div>
                            {totalWeight > MAX_WEIGHT && <p className="text-red-500 text-xs mt-1">Weight cannot exceed {MAX_WEIGHT}g.</p>}
                        </div>

                        {/* Totals */}
                        <div className="mt-8 space-y-4 text-light-text dark:text-dark-text">
                            <div className="flex justify-between font-bold text-xl"><span>Total Cost:</span><span>PKR {totalCost.toFixed(2)}</span></div>
                            <div className="flex justify-between"><span>Total Calories:</span><span>{totalCalories.toFixed(0)} kcal</span></div>
                        </div>
                        
                        {/* Nutrition Breakdown */}
                        <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700 space-y-2 text-sm text-muted-light dark:text-muted-dark">
                            <div className="flex justify-between"><span>Protein:</span><span>{totalProtein.toFixed(1)}g</span></div>
                            <div className="flex justify-between"><span>Carbohydrates:</span><span>{totalCarbs.toFixed(1)}g</span></div>
                            <div className="flex justify-between"><span>Fats:</span><span>{totalFats.toFixed(1)}g</span></div>
                        </div>

                        <button
                            onClick={() => setIsModalVisible(true)}
                            disabled={isButtonDisabled}
                            className="w-full mt-8 py-3 px-4 border border-transparent rounded-full shadow-sm text-base font-bold text-dark-bg bg-primary-gold hover:bg-opacity-90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-gold disabled:bg-gray-400 dark:disabled:bg-gray-600 disabled:cursor-not-allowed transition-colors"
                        >
                            Build My Bar 🍫
                        </button>
                    </div>
                </div>
            </div>

            {/* Confirmation Modal */}
            {isModalVisible && (
                <div className="fixed inset-0 bg-black/40 backdrop-blur-md flex items-center justify-center z-50 p-4 animate-fade-in">
                    <div className="w-full max-w-lg p-8 rounded-2xl shadow-2xl bg-light-card/80 dark:bg-dark-card/80 backdrop-blur-2xl border border-gray-300 dark:border-gray-600 text-light-text dark:text-dark-text">
                        <div className="text-center">
                            <CheckCircleIcon className="w-16 h-16 mx-auto text-primary-gold" />
                            <h2 className="mt-4 font-serif text-3xl font-extrabold text-light-heading dark:text-dark-heading">Bar Created!</h2>
                            <p className="mt-2 text-muted-light dark:text-muted-dark">Here's a summary of your custom creation.</p>
                        </div>

                        <div className="mt-6">
                            <h3 className="font-bold mb-2 text-light-heading dark:text-dark-heading">Ingredients:</h3>
                            <ul className="space-y-1 max-h-32 overflow-y-auto text-sm bg-light-bg dark:bg-dark-bg p-3 rounded-md border border-gray-200 dark:border-gray-700">
                                {barContents.map(ing => (
                                    <li key={ing.id} className="flex justify-between">
                                        <span>{ing.name}</span>
                                        <span className="font-medium">{ing.grams}g</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                        
                        <div className="mt-6 pt-4 border-t border-gray-200 dark:border-gray-700">
                             <div className="flex justify-between font-bold text-lg mb-2"><span>Total Cost:</span><span>PKR {totalCost.toFixed(2)}</span></div>
                             <div className="flex justify-between text-sm"><span>Calories:</span><span>{totalCalories.toFixed(0)} kcal</span></div>
                             <div className="flex justify-between text-sm"><span>Protein:</span><span>{totalProtein.toFixed(1)}g</span></div>
                             <div className="flex justify-between text-sm"><span>Carbs:</span><span>{totalCarbs.toFixed(1)}g</span></div>
                             <div className="flex justify-between text-sm"><span>Fats:</span><span>{totalFats.toFixed(1)}g</span></div>
                        </div>

                        <div className="mt-8 grid grid-cols-2 gap-4">
                            <button
                                onClick={() => setIsModalVisible(false)}
                                className="py-2 px-4 rounded-full font-semibold bg-gray-200 dark:bg-gray-600 hover:bg-gray-300 dark:hover:bg-gray-500 transition-colors"
                            >
                                Keep Editing
                            </button>
                             <button
                                onClick={handleConfirmAndReset}
                                className="py-2 px-4 rounded-full font-semibold text-dark-bg bg-primary-gold hover:bg-opacity-90 transition-colors"
                            >
                                Confirm & Finish
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default BuilderPage;