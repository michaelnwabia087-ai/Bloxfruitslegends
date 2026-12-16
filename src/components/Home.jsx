import { useState, useEffect } from "react"
import Background1 from "../assets/images/Goku black.jpg"
import Background2 from "../assets/images/gojo.webp"
import Background3 from "../assets/images/goku.jpg"
export default function Home() {
    const slides = [
        {
            title: "background Image",
            image: Background1
        },
        {
            title: "background Image",
            image: Background2
        },
        {
            title: "background Image",
            image: Background3
        }
    ]
    const [current, setCurrent] = useState(0);

    const nextSlide = () => {
        setCurrent((prev) => (prev + 1) % slides.length)
    }

    const prevSlide = () => {
        setCurrent((prev) => prev === 0 ? slides.length - 1 : prev - 1)

    }

    useEffect(() => {
        const timer = setTimeout(() => {
            nextSlide();
        }, 5000)

        return () => clearTimeout(timer);
    }, [current])
    return (
        <>
            <section className="relative h-screen overflow-hidden">
                {slides.map((slide, index) => (
                    <div key={index}
                        className={`absolute inset-0 transition-all duration-1000 ease-in-out ${current === index ? "opacity-100 scale-100 z-10" : "opacity-0 scale-110 z-10"} `}>
                        <img src={slide.image} alt={slide.title} className="w-full h-full object-cover" />
                        <div  />
                        <div className="absolute inset-0 bg-linear-to-r from-black/55 via-black/40 to-black/30">
                            <div  className="max-w-7xl mx-auto px-8 lg:px-32 w-full pt-82">
                                <div className="max-w-3xl text-white flex flex-col ">
                                    <span className="text-5xl fpny-sans font-semibold">Welcome to blox Fruit Legends</span>
                                    <span  className="mt-3 text-2xl">
                                        The wall of great blox fruit legends most for the pirate kings crew.... By Ace_Jr
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>

                ))}
                <button onClick={prevSlide}
                className="absalute left-8 top1/2 text-white bg-black w-12 h-12 flex item-center justify-center texr-2xl z-20 rounded-full">&#10094;</button>
                <button onClick={nextSlide}
                className="absolute right-8 top-1/2 text-white bg-black w-12 h-12 flex items-center justify-center  text-2xl rounded-full aria-label=Next slide">&#10095;</button>
            </section>
        </>
    )
}