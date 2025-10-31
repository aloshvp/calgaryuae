"use client"
import Image from 'next/image'
import Link from 'next/link'
import React from 'react'

const Header = () => {
    return (
        <header className="header">
            <div className="custom-container">
                <div className="w-full flex justify-between header-in">
                    <div className="hamburger">
                        <span className="w-full" />
                        <span className="w-full" />
                    </div>
                    <a className="header-logo" href="https://calgaryuae.com/">
                        <Image
                            src="https://calgaryuae.com/assets/web_end/images/common/logo.svg"
                            alt="logo"
                            fill
                        />
                        <Image
                            src="https://calgaryuae.com/assets/web_end/images/common/logo-icon.svg"
                            alt="logo"
                            fill
                        />
                    </a>
                    <div>
                        <Link className="header-story" href="https://calgaryuae.com/about">
                            OUR STORY
                        </Link>
                    </div>
                </div>
            </div>
        </header>
    )
}

export default Header