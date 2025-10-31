"use client"
import Image from 'next/image'
import Link from 'next/link'
import React from 'react'

const Banner = () => {
    return (
        <section className="w-full h-screen relative home-banner-block-anime">
            <div className="home-banner-top">
                <img src="https://calgaryuae.com/assets/web_end/images/home/logo-round.svg" />
            </div>
            <div className="custom-container h-full flex">
                <div className="h-full absolute w-full left-0 top-0 home-banner-block">
                    {/* <video
                        className="w-full h-full object-cover"
                        autoPlay=""
                        loop=""
                        muted=""
                        playsInline=""
                        poster="https://calgaryuae.com/assets/web_end/images/home/banner.jpg"
                    >
                        <source
                            src="https://calgaryuae.com/assets/web_end/videos/banner-video.webm"
                            type="video/webm"
                        />
                        Your browser does not support the video tag.
                    </video> */}
                </div>
                <div className="home-banner-center">
                    <Image
                        src="https://calgaryuae.com/assets/web_end/images/home/calgary-text-logo.svg"
                        alt="Calgary Properties"
                        fill
                    />
                </div>
                <div className="mt-auto relative w-full home-banner flex justify-between items-end">
                    <div className="home-banner-left">
                        <div>INDULGE IN THE ART OF LIVING </div>
                        <p>Where detail meets distinction </p>
                    </div>
                    <Link className="button-one" href="https://calgaryuae.com/contact">
                        GET IN TOUCH
                        <span className="cg-right" />
                    </Link>
                </div>
            </div>
        </section>




    )
}

export default Banner   