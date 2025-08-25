import { RecipeItemProps } from "@/features/recipes/types";

export default function RecipeByIngredientItem({ recipe, onClick }: RecipeItemProps) {

    return (<button
        key={recipe.recipeId}
        className="flex flex-col items-center bg-base-200 rounded-2xl p-4 shadow-md"
        onClick={onClick}
    >
        <img
            src={recipe.photosArray[0]}
            alt={recipe.title}
            className="w-full h-40 object-cover rounded-xl"
        />
        <div className="mt-3 text-center">
            <p className="font-semibold text-lg">{recipe.title}</p>
            <p className="text-sm text-base-content/70">
                {recipe.description.slice(0, 60)}...
            </p>
        </div>
    </button>)
}