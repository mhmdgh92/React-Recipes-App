'use client'

import { useRouter } from "next/navigation";

interface IngredientItemProps {
    id: number;
    name: string;
    photoUrl: string;
    amount: string;
}

export default function IngredientItem({ id, name, photoUrl, amount }: IngredientItemProps) {

    const router = useRouter()

    return (
        <button
            key={id}
            className="flex flex-col items-center bg-base-200 rounded-2xl p-4 shadow-md"
            onClick={() => router.replace(`/recipesByIngredient/${id}`)}
        >
            <img
                src={photoUrl}
                alt={name}
                className="w-full h-42 object-cover rounded-xl"
            />
            <div className="mt-3 text-center">
                <p className="font-semibold">{name}</p>
                <p className="text-sm text-base-content/70">{amount}</p>
            </div>
        </button>
    );
}
