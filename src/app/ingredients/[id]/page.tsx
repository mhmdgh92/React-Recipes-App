'use client'

import { useParams } from "next/navigation";
import { recipes, ingredients } from "@/MockData/dataArrays";
import IngredientItem from "@/features/ingredients/components/IngredientItem";

export default function IngredientsPage() {
    const { id } = useParams<{ id: string }>();
    const recipe = recipes.find(r => r.recipeId == id);

    if (!recipe)
        return <p className="p-6">Recipe not found</p>;

    const { ingredients: recipeIngredients } = recipe;

    return (
        <section className="p-6">
            <h2 className="text-2xl font-bold mb-6">Ingredients</h2>
            <div className="grid grid-cols-3 gap-6">
                {recipeIngredients.map(([ingredientId, amount]) => {
                    const ingredient = ingredients.find(i => i.ingredientId === ingredientId);
                    if (!ingredient) return null;


                    const {
                        name,
                        photo_url
                    } = ingredient;

                    return (
                        <IngredientItem
                            key={ingredientId}
                            id={ingredientId}
                            name={ingredient.name}
                            photoUrl={ingredient.photo_url}
                            amount={amount}
                        />
                    );
                })}
            </div>
        </section>
    );
}
