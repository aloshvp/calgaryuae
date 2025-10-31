"use client"
import Image from 'next/image'
import Link from 'next/link'

const Footer = () => {
    return (
        <footer className="footer block">
            <div className="footer-Image">
                <Image
                    className="w-full h-full object-cover"
                    src="https://calgaryuae.com/assets/web_end/images/home/footer.jpg"
                     alt="logo"
                    fill
                />
            </div>
            <div className="custom-container ">
                <div className="footer-in">
                    <div className="footer-logo-wrap">
                        <Link className="footer-logo" href="https://calgaryuae.com/">
                            <Image
                                src="https://calgaryuae.com/assets/web_end/images/common/logo.svg"
                                alt="logo"
                                // fill
                                width={30}
                                height={30}
                            />
                        </Link>
                    </div>
                    <div className="footer-cont">
                        <div className="footer-cont-left">
                            <div className="footer-cont-left-head">LIVE YOUR DREAM</div>
                            <p>
                                {" "}
                                With Calgary, you invest in enduring value and elevated living. Our
                                craft reflects precision, care and a commitment to unparalleled
                                quality. We build with purpose, delivering exceptional homes and
                                living aspirations.
                            </p>
                            <div className="footer-buttons">
                                <Link href="https://calgaryuae.com/register">
                                    Register Your Interest
                                    <span className="cg-booknow" />
                                </Link>
                                <Link
                                    href="https://calgaryuae.com/assets/web_end/pdf/Flora_Shore_Brochure_18JULY.pdf"
                                    target="_blank"
                                >
                                    Download Brochure
                                    <span className="cg-booknow" />
                                </Link>
                            </div>
                        </div>
                        <div className="footer-cont-center">
                            <ul className="footer-cont-center-list">
                                <li>
                                    <Link href="https://calgaryuae.com/about">Our Story</Link>
                                </li>
                                <li>
                                    <Link href="https://calgaryuae.com/blog">Media center</Link>
                                </li>
                                <li>
                                    <Link href="https://calgaryuae.com/projects/flora-shore">Projects</Link>
                                </li>
                                <li>
                                    <Link href="https://calgaryuae.com/contact">Contact Us</Link>
                                </li>
                            </ul>
                            <ul className="footer-cont-center-list">
                                <li>
                                    <Link href="https://calgaryuae.com/terms">Terms of Use</Link>
                                </li>
                                <li>
                                    <Link href="https://calgaryuae.com/privacy">Privacy</Link>
                                </li>
                                <li>
                                    <Link href="https://calgaryuae.com/cookies">Cookie Policy</Link>
                                </li>
                            </ul>
                        </div>
                        <div className="footer-cont-right">
                            <div>Stay Updated</div>
                            <form
                                method="post"
                                id="sa_subscribe_form"
                                className="sa_subscribe_form"
                                name="sa_subscribe_form"
                            >
                                <div className="footer-cont-right-form">
                                    <input
                                        type="email"
                                        name="email"
                                        className="sa_validation"
                                        placeholder="Your Email"
                                    />
                                    <input
                                        type="hidden"
                                        name="g-recaptcha-response"
                                        id="g-recaptcha-response2"
                                    />
                                    <input
                                        type="hidden"
                                        name="form_message_status"
                                        className="form_message_status_subscribe"
                                        defaultValue="yes"
                                    />
                                    <input
                                        type="hidden"
                                        name="form_message"
                                        defaultValue="Thank you.."
                                    />
                                    <input
                                        type="hidden"
                                        name="formdata_check"
                                        id="sa_formdata_check_subscribe"
                                    />
                                    <input
                                        type="hidden"
                                        name="form_value"
                                        id="sa_form_value_subscribe"
                                    />
                                    <input type="hidden" name="form_type" defaultValue="subscribe" />
                                    <button type="submit">Subscribe</button>
                                </div>
                                <label id="email-error" className="error" htmlFor="email" />
                            </form>
                            <div className="footer-cont-right-text">
                                {" "}
                                Sign up to receive updates on exclusive properties and premium
                                offerings. By subscribing, you agree to our data protection policy.
                            </div>
                            <ul className="footer-social">
                                <li>
                                    <Link
                                        href="https://www.instagram.com/calgary.properties"
                                        target="_blank"
                                    >
                                        <span className="cg-insta" />
                                    </Link>
                                </li>
                                <li>
                                    <Link
                                        href="https://www.facebook.com/profile.php?id=61581466798973"
                                        target="_blank"
                                    >
                                        <span className="cg-facebook-outline" />
                                    </Link>
                                </li>
                                <li>
                                    <Link
                                        href="https://www.linkedin.com/company/calgaryproperties"
                                        target="_blank"
                                    >
                                        <span className="cg-linkedin" />
                                    </Link>
                                </li>
                                <li>
                                    <Link
                                        href="https://www.youtube.com/@calgary.properties"
                                        target="_blank"
                                    >
                                        <span className="cg-youtube" />
                                    </Link>
                                </li>
                            </ul>
                        </div>
                    </div>
                    <div className="footer-bottom">
                        <div>Copyright © 2025 Calgary Properties</div>
                        <Link href="https://marininfotech.in/" target="_blank">
                            Developed by Marin Infotech
                        </Link>
                    </div>
                </div>
            </div>
        </footer>

    )
}

export default Footer