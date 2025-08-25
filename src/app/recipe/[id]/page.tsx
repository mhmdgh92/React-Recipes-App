'use client'

import HowToModal from "@/features/recipes/components/HowToModal";
import ImagesSlider from "@/features/recipes/components/ImagesSlider";
import VideoModal from "@/features/recipes/components/VideoModal";
import { recipes } from "@/MockData/dataArrays";
import { useParams, useRouter } from "next/navigation";
import { useState } from "react";

export default function RecipePage({ }: { params: { id: string } }) {
    const router = useRouter();
    const [showHowTo, setShowHowTo] = useState(false);
    const { id } = useParams<{ id: string }>();
    const recipe = recipes.find(r => r.recipeId == id);
    const [showVideo, setShowVideo] = useState(false);
    if (!recipe)
        return <p>Recipe not found</p>;
    const { recipeId, title, video, description, photosArray } = recipe;

    return (
        <section className="p-6 flex-col">
            <h2 className="text-2xl font-bold">{title}</h2>
            <div className="mt-10 flex flex-row justify-between gap-6">
                <ImagesSlider images={photosArray} />
                <div className="flex flex-col w-150 gap-15 justify-center items-center align-middle">
                    <button className='btn btn-soft w-40 h-15 text-lg' onClick={() => router.replace(`/ingredients/${recipeId}`)}>Ingredients</button>
                    <button className='btn btn-soft  w-40 h-15 text-lg' onClick={() => setShowHowTo(true)}>How To Make?</button>
                    <button className='btn btn-soft w-40 h-15 text-lg' onClick={() => setShowVideo(true)}>Video Guide</button>
                </div>
            </div>
            <p className="my-10 text-base-content/80">{description}</p>
            {showHowTo && <HowToModal description={description} onClose={() => setShowHowTo(false)} />}
            {showVideo && <VideoModal video={video} onClose={() => setShowVideo(false)} />}
        </section>
    )
}