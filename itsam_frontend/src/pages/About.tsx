import image from "./../assets/icons/image.png"
import business from "./../assets/icons/business.png"
import service from "./../assets/icons/service.png"
import society from "./../assets/icons/society.png"

export default function About(){
    return(
        <div className="diagram">
                <div className="profile">
                    <div className="img">
                    <img src={image} alt="" className="profile-img" />
                    </div>
                    <div className="name-tag">
                        <span>IT SAM</span>
                    </div>
                </div>
                <div className="div-one line"></div>
                <div className="div-two line"></div>
                <div className="business-icon-wrapper">
                    <img src={business} alt="" className="icon" />
                    <div className="business-statement">
                        <p>
                        All brands, companies and professionals that appear on the <a href="https://tresorihirwe.com">tresorihirwe.com </a> website and in my social network channels are carefully tested and chosen by me and my team of professional marketers.
                        </p>
                    </div>
                    <div className="name-tag">
                        <span>Businness</span>
                    </div>
                </div>
                <div className="div-three line"></div>
                <div className="div-four line"></div>
                <div className="div-five line"></div>
                <div className="div-six line"></div>
                <div className="div-seven line"></div>
                <div className="services-icon-wrapper">
                    <img src={service} alt="" className="icon" />
                    <div className="business-statement">
                        <p>
                        I will deliver the advertiser messages to meet my best audience.
                        </p>
                    </div>
                    <div className="name-tag">
                        <span>service</span>
                    </div>
                </div>
                <div className="society-icon-wrapper">
                    <img src={society} alt="" className="icon" />
                    <div className="business-statement">
                        <p>
                        I found some great company that has great product that meet my high level criteria of engagement
                        </p>
                    </div>
                    <div className="name-tag">
                        <span>Society</span>
                    </div>
                </div>
            </div>
    )
}