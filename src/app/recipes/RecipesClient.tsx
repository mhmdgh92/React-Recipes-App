'use client'
import { useState } from 'react'
import { useDebounce } from '@/hooks/useDebounce'
import { recipes } from '@/MockData/dataArrays'
import RecipeItem from '@/features/recipes/components/RecipeItem'
import { useRouter } from 'next/navigation'
import { Recipe } from '@/features/recipes'

export default function RecipesClient() {
    const router = useRouter()
    const [q, setQ] = useState('')
    const dq = useDebounce(q, 300)
    const filtered = recipes.filter(r =>
        r.title.toLowerCase().includes(dq.toLowerCase())
    )

    const navToRecipePage = (recipe: Recipe) => {
        router.replace(`/recipe/${recipe.recipeId}`)
    }

    return (
        <section className="p-5 space-y-6 w-screen h-fit flex flex-col">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <h2 className="text-2xl font-bold">Recipes</h2>

                <div className="join w-full sm:w-auto">
                    <input
                        className="input input-bordered join-item w-full sm:w-80"
                        placeholder="Search a recipe…"
                        value={q}
                        onChange={(e) => setQ(e.target.value)}
                        aria-label="Search recipes"
                    />
                    {q ? (
                        <button className="btn join-item btn-ghost" onClick={() => setQ('')}>
                            Clear
                        </button>
                    ) : (
                        <span className="btn join-item btn-ghost" aria-hidden>🔎</span>
                    )}
                </div>
            </div>

            <ul className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                {filtered.map((recipe, index) => (
                    <RecipeItem key={index} recipe={recipe} onClick={() => navToRecipePage(recipe)} />
                ))}
            </ul>
        </section>
    )
}
