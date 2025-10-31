"use client"
import Image from 'next/image'
import React from 'react'

const HomeDiscover = () => {
    return (
        <section className="w-full h-screen relative home-discover-block">
            <div className="swiper home-discover-slider">
                <div className="swiper-wrapper">
                    <div className="swiper-slide min-h-screen">
                        <div className="h-full absolute w-full left-0 top-0">
                            <Image
                                className="w-full h-full object-cover"
                                src="https://calgaryuae.com/assets/web_end/images/home/dicover-slide-1.jpg"
                                alt=""
                                fill
                            />
                        </div>
                        <div className="custom-container h-full flex relative">
                            <div className="mt-auto w-full home-discover flex justify-between items-end">
                                <div className="home-discover-top">
                                    <div>
                                        THE PROMISE <br /> OF EXCELLENCE
                                    </div>
                                    <button
                                        className="button-two sa_explore"
                                        data-url="https://calgaryuae.com/projects/flora-shore"
                                    >
                                        {" "}
                                        <span> Explore More</span>
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="swiper-slide min-h-screen">
                        <div className="h-full absolute w-full left-0 top-0">
                            <Image
                                className="w-full h-full object-cover"
                                src="https://calgaryuae.com/assets/web_end/images/home/dicover-slide-2.jpg"
                                alt=''
                                fill
                            />
                        </div>
                        <div className="custom-container h-full flex relative">
                            <div className="mt-auto w-full home-discover flex justify-between items-end">
                                <div className="home-discover-top">
                                    <div>
                                        CRAFTED FOR <br /> LUXE LIVING{" "}
                                    </div>
                                    <button
                                        className="button-two sa_explore"
                                        data-url="https://calgaryuae.com/projects/flora-shore"
                                    >
                                        {" "}
                                        <span> Explore More</span>
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="swiper-slide min-h-screen">
                        <div className="h-full absolute w-full left-0 top-0">
                            <Image
                                className="w-full h-full object-cover"
                                src="https://calgaryuae.com/assets/web_end/images/home/dicover-slide-3.jpg"
                                alt=''
                                fill
                            />
                        </div>
                        <div className="custom-container h-full flex relative">
                            <div className="mt-auto w-full home-discover flex justify-between items-end">
                                <div className="home-discover-top">
                                    <div>
                                        BUILT WITH <br /> PRECISION
                                    </div>
                                    <button
                                        className="button-two sa_explore"
                                        data-url="https://calgaryuae.com/projects/flora-shore"
                                    >
                                        {" "}
                                        <span> Explore More</span>
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="home-discover-slider-pagination" />
                <div className="home-discover-slider-length">
                    <span />
                    <div />
                </div>
                <div className="home-discover-slider-nav">
                    <div className="swiper-button-custom-prev">
                        <span className="cg-prev" />
                    </div>
                    <div className="swiper-button-custom-next">
                        <span className="cg-next" />
                    </div>
                </div>
            </div>
        </section>
    )
}

export default HomeDiscover