'use client';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import { Autoplay } from 'swiper/modules';

interface SliderProps {
    images: string[]
}

export default function ImagesSlider(props: SliderProps) {

    const { images } = props;
    return (
        <Swiper
            modules={[Autoplay]}
            spaceBetween={20}
            slidesPerView={1}
            loop={true}
            autoplay={{
                delay: 3000,
                disableOnInteraction: false,
            }}
            speed={1000}
            className='flex justify-center w-350'
        >
            {images.map((image, index) => (
                <SwiperSlide key={index}>
                    <img
                        src={image}
                        alt={'recipe'}
                        className="w-200 h-150 object-cover rounded-4xl"
                    />
                </SwiperSlide>
            ))}
        </Swiper>
    );
};