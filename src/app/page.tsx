import { homePage, recipes } from '@/MockData/dataArrays'
import Link from 'next/link'

export default function Page() {

    console.log(recipes[3]);

    return (
        <section className='w-screen flex flex-col items-center p-18 text-center'>
            <img
                src={homePage.RecipesLogo}
                alt="Dish"
                width={250}
                className="rounded-lg"
            />

            <img
                src={homePage.DishLogo}
                alt="Dish"
                width={250}
                className="rounded-lg mt-15"
            />

            <div className='inline-flex gap-10 mt-15'>
                <Link href="/recipes"><button className='btn btn-soft btn-primary w-30 h-12'>Start</button></Link>
                <Link href="/about"><button className='btn  btn-soft btn-info w-30 h-12'>About</button></Link>
            </div>

            <p className='text-xl font-bold mb-5 mt-40'>Developed by MhmdGH</p>
        </section>
    )
}
