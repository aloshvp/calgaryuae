import Image from "next/image"

const ProjectSection = () => {
    return (
        <section className="home-projects-section w-full flex flex-col">
            <div className="custom-container w-full">
                <div className="home-project-head">
                    <div>
                        DESIGN DRIVEN SPACES FOR
                        <br />
                        EVOLVING LIFESTYLES{" "}
                    </div>
                </div>
            </div>
            <div className="h-screen home-project-in w-full relative">
                <Image
                    className="w-full h-full object-cover"
                    src="https://calgaryuae.com/assets/web_end/images/home/project-1.jpg"
                    alt=""
                    fill
                />
                <div className="w-full h-full absolute left-0 top-0 z-10">
                    <div className="custom-container">
                        <div className="home-project-inner">
                            {" "}
                            REDEFINING <br />
                            ASPIRATIONAL LUXURY{" "}
                        </div>
                    </div>
                </div>
            </div>
            <div className="h-screen home-project-in w-full relative bg-change">
                <Image
                    className="w-full h-full object-cover"
                    src="https://calgaryuae.com/assets/web_end/images/home/project-1.jpg"
                    alt=""
                    fill
                />
                <div className="h-full absolute right-0 top-0 z-10 text-right">
                    <div className="custom-container">
                        <div className="home-project-inner">
                            {" "}
                            TAILORED FOR <br />
                            TRANQUILITY{" "}
                        </div>
                    </div>
                </div>
            </div>
            <div className="h-screen home-project-in w-full relative">
                <Image
                    className="w-full h-full object-cover"
                    src="https://calgaryuae.com/assets/web_end/images/home/project-4.jpg"
                    alt=""
                    fill
                />
                <div className="w-full h-full absolute left-0 top-0 z-10">
                    <div className="custom-container">
                        <div className="home-project-inner">
                            MAKE EVERY MEAL
                            <br />A CELEBRATION
                        </div>
                    </div>
                </div>
            </div>
            <div className="h-screen home-project-in w-full relative bg-change">
                <Image
                    className="w-full h-full object-cover"
                    src="https://calgaryuae.com/assets/web_end/images/home/project-1.jpg"
                    alt=""
                    fill
                />
                <div className="h-full absolute right-0 top-0 z-10 text-right">
                    <div className="custom-container">
                        <div className="home-project-inner">
                            {" "}
                            DESIGNED TO
                            <br />
                            IMPRESS{" "}
                        </div>
                    </div>
                </div>
            </div>
        </section>

    )
}

export default ProjectSection