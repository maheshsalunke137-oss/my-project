import React from 'react'
import "../App.css"
import { Link, useNavigate } from 'react-router-dom'
export default function LandingPage() {


    const router = useNavigate();

    return (
        <div className='landingPageContainer'>
            <nav>
                <div className='navHeader'>
                    <h2>Apna Video Call</h2>
                </div>
                <div className='navlist'>
                    <p onClick={() => {
                        router("/aljk23")
                    }}>Join as Guest</p>
                    <p onClick={() => {
                        router("/auth")

                    }}>Register</p>
                    <div onClick={() => {
                        router("/auth")

                    }} role='button'>
                        <p>Login</p>
                    </div>
                </div>
            </nav>

            <div className="landingMainContainer">
                <div className="landingContent">
                    <div className="eyebrow">Video calling reimagined</div>
                    <h1><span style={{ color: "#ffd54a" }}>Connect</span> with your loved ones</h1>
                    <p>Cover every mile with crystal-clear conversations, fast connections, and a friendly experience built for everyday moments.</p>

                    <div className="ctaRow">
                        <div role='button'>
                            <Link to={"/auth"}>Get Started</Link>
                        </div>
                        <button className="secondaryButton" onClick={() => router("/aljk23")}>Try Demo</button>
                    </div>

                    <div className="statsRow">
                        <div>
                            <strong>10k+</strong>
                            <span>Meetings</span>
                        </div>
                        <div>
                            <strong>99.9%</strong>
                            <span>Uptime</span>
                        </div>
                        <div>
                            <strong>24/7</strong>
                            <span>Support</span>
                        </div>
                    </div>
                </div>

                <div className="heroVisual">
                    <div className="floatingCard cardTop">HD Video</div>
                    <div className="floatingCard cardBottom">Secure Rooms</div>
                    <img src="/mobile.png" alt="Apna Video Call preview" />
                </div>
            </div>
        </div>
    )
}
