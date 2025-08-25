export type IngredientWithAmount = {
    amount: number,
    unit: string
}

export type Recipe = {
    recipeId: string,
    categoryId: string,
    title: string,
    photo_url: string,
    photosArray: Array<string>,
    time: string,
    ingredients: Array<IngredientWithAmount>,
    description: string,
    video: string,
}

export type Ingredient = {
    ingredientId: string,
    name: string,
    photo_url: string
}

export type RecipeItemProps = {
    key: number,
    recipe: Recipe,
    onClick: (id: string) => void
}