import type { RecipeItemProps } from '../types'



export default function RecipeItem({ key, recipe, onClick }: RecipeItemProps) {
    const { title, photo_url } = recipe;
    return (
        <button key={key} onClick={onClick}>
            <li className="p-4 rounded-lg shadow bg-white">
                <img
                    src={photo_url}
                    alt={title}
                    className="object-cover rounded-md h-100 w-150"
                />
                <h3 className="mt-2 font-semibold">{title}</h3>
            </li>
        </button>
    )
}