'use client'

import { useParams } from "next/navigation";
import { recipes, ingredients } from "@/MockData/dataArrays";
import { useRouter } from "next/navigation";
import { Recipe } from "@/features/recipes";
import RecipeByIngredientItem from "@/features/recipesByIngredient/components/RecipeByIngredientItem";

export default function RecipesByIngredientPage({ }: { params: { id: string } }) {
    const { id } = useParams<{ id: string }>();
    const router = useRouter()
    const ingredientId = Number(id);

    const ingredient = ingredients.find(i => i.ingredientId === ingredientId);
    if (!ingredient) return <p className="p-6">Ingredient not found</p>;

    const filteredRecipes = recipes.filter(r =>
        r.ingredients.some(([ingId]) => ingId === ingredientId)
    );

    const navToRecipePage = (recipe: Recipe) => {
        router.replace(`/recipe/${recipe.recipeId}`)
    }

    return (
        <section className="p-6">
            <h2 className="text-2xl font-bold mb-6">
                Recipes with {ingredient.name}
            </h2>

            {filteredRecipes.length === 0 ? (
                <p>No recipes found with {ingredient.name}</p>
            ) : (
                <div className="grid grid-cols-2 gap-6">
                    {filteredRecipes.map(recipe => <RecipeByIngredientItem key={recipe.recipeId} recipe={recipe} onClick={() => navToRecipePage(recipe)} />)}
                </div>
            )}
        </section>
    );
}
