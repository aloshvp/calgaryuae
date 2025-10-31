import React from 'react'
import Image from 'next/image'

const HomeUnmatched = () => {
    return (
        <section className="w-full relative home-unmatched">
            <div className="home-unmatched-left">
                <div className="black-overlay" />
                <div className="home-unmatched-left-in" data-content={1}>
                    <div className="home-unmatched-left-top">
                        <div className="top-main">
                            {" "}
                            <span>A HARMONY OF REFINED COMFORT AND SUBTLE ELEGANCE</span>
                        </div>
                        <div className="cont-block">
                            The expansive, yet inviting living room has flowing layouts, subtle
                            textures and sleek finishes.{" "}
                        </div>
                    </div>
                </div>
                <div className="home-unmatched-left-in" data-content={2}>
                    <div className="home-unmatched-left-top">
                        <div className="top-main">
                            {" "}
                            <span>THOUGHTFULLY DESIGNED WITH CONNECTION IN MIND</span>
                        </div>
                        <div className="cont-block">
                            TFramed by expansive French windows and bathed in natural light, the
                            dining space designed for effortless hosting and everyday warmth, from
                            the spacious layout to the refined finishes.{" "}
                        </div>
                    </div>
                </div>
                <div className="home-unmatched-left-in" data-content={3}>
                    <div className="home-unmatched-left-top">
                        <div className="top-main">
                            {" "}
                            <span>DEFINED BY PRECISION AND MATERIAL HARMONY </span>
                        </div>
                        <div className="cont-block">
                            A warm natural palette and clean sightlines combined with seamless
                            flooring enhances the interplay of light, texture and proportion.
                        </div>
                    </div>
                </div>
                <div className="home-unmatched-left-in" data-content={4}>
                    <div className="home-unmatched-left-top">
                        <div className="top-main">
                            {" "}
                            <span>
                                ASPIRATIONAL LUXURY FOR EXCLUSIVE COMMUNITIES, BUILT ON AGILITY
                            </span>
                        </div>
                        <div className="cont-block">
                            The spaces we craft are a combination of skilful planning, impeccable
                            design and curated amenities for everyday comfort. We’d like to call
                            it, a culmination of smart design and efficiency.{" "}
                        </div>
                    </div>
                </div>
            </div>
            <div className="home-unmatched-right">
                <div className="home-unmatched-right-wrapper">
                    <div className="home-unmatched-right-in" data-section={1}>
                        <div className="home-unmatched-right-in-block">
                            <div className="top-main">
                                {" "}
                                <span>A HARMONY OF REFINED COMFORT AND SUBTLE ELEGANCE</span>
                            </div>
                            <div className="cont-block">
                                The expansive, yet inviting living room has flowing layouts, subtle
                                textures and sleek finishes.{" "}
                            </div>
                        </div>
                        <Image
                            className="w-full h-full object-cover"
                            src="https://calgaryuae.com/assets/web_end/images/home/unmatched-slide-3.jpg"
                            fill
                            alt=''
                        />
                    </div>
                    <div className="home-unmatched-right-in" data-section={2}>
                        <div className="home-unmatched-right-in-block">
                            <div className="top-main">
                                {" "}
                                <span>THOUGHTFULLY DESIGNED WITH CONNECTION IN MIND</span>
                            </div>
                            <div className="cont-block">
                                TFramed by expansive French windows and bathed in natural light, the
                                dining space designed for effortless hosting and everyday warmth,
                                from the spacious layout to the refined finishes.{" "}
                            </div>
                        </div>
                        <Image
                            className="w-full h-full object-cover"
                            src="https://calgaryuae.com/assets/web_end/images/home/unmatched-slide-1.jpg"
                            fill
                            alt=''
                        />
                    </div>
                    <div className="home-unmatched-right-in" data-section={3}>
                        <div className="home-unmatched-right-in-block">
                            <div className="top-main">
                                {" "}
                                <span>DEFINED BY PRECISION AND MATERIAL HARMONY </span>
                            </div>
                            <div className="cont-block">
                                A warm natural palette and clean sightlines combined with seamless
                                flooring enhances the interplay of light, texture and proportion.{" "}
                            </div>
                        </div>
                        <Image
                            className="w-full h-full object-cover"
                            src="https://calgaryuae.com/assets/web_end/images/home/unmatched-slide-2.jpg"
                            fill
                            alt=''
                        />
                    </div>
                    <div className="home-unmatched-right-in" data-section={4}>
                        <div className="home-unmatched-right-in-block">
                            <div className="top-main">
                                {" "}
                                <span>
                                    ASPIRATIONAL LUXURY FOR EXCLUSIVE COMMUNITIES, BUILT ON AGILITY{" "}
                                </span>
                            </div>
                            <div className="cont-block">
                                The spaces we craft are a combination of skilful planning,
                                impeccable design and curated amenities for everyday comfort. We’d
                                like to call it, a culmination of smart design and efficiency.{" "}
                            </div>
                        </div>
                        <Image
                            className="w-full h-full object-cover"
                            src="https://calgaryuae.com/assets/web_end/images/home/unmatched-slide-4.jpg"
                            fill
                            alt=''
                        />
                    </div>
                </div>
            </div>
        </section>

    )
}

export default HomeUnmatched