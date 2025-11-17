import { Link } from "react-router-dom"

import next from "./../assets/icons/next.png"
import baby from "./../assets/icons/baby.png"
import book from "./../assets/icons/books.png"
import computer from "./../assets/icons/computer.png"
import lol from "./../assets/icons/lol.png"
import calendar from "./../assets/icons/calender.png"
import { useEffect, useState } from "react"

export default function Biography(){
    const [location,setLocation] = useState(0)
    const [style,setStyle] = useState({})
    const handleLocationMinus = ()=>{
        if(location != -3){
        setLocation(prev=>prev-1)}
    }
    const handleLocationPlus = ()=>{
        if(location <= 2){
        setLocation(prev=>prev+1)}
    }

    useEffect(()=>{
        const locationOffset = location*10
        setStyle({'transform': `translateX(${locationOffset}%)`})
    },[location])
    return(
        <>
        <div className="scroller-prev">
                <div className="scroller-icon-wrapper" onClick={handleLocationPlus}>
                    <img src={next} alt="" className="icon" />
                </div>       
            </div>
            <div className="scroller-next">
                <div className="scroller-icon-wrapper" onClick={handleLocationMinus}>
                    <img src={next} alt="" className="icon" />
                </div>       
            </div>
            <div className="biography" style={style}>
                <div className="progress progress-one">
                    <div className="progress-picture">
                        <img src={baby} alt="" />
                    </div>
                    <div className="progress-text-wrapper">
                        <div className="progress-text">
                            <h1>BORN</h1>
                            <p>
                            Tresor  IHIRWE is <Link to="https://en.wikipedia.org/Rwanda">Rwanda</Link>n former professional internet marketer and website analyst&designer. He is co-founder of <Link to="https://instagram.com/ihirwemedia">IHIRWE MEDIA Group</Link> work through as marketing agency, media and technology company.
                            He born at <Link to="https://en.wikipedia.org/Gitesi">Gitesi Sector</Link> ande raised in small village called <Link to="https://g.co/kgs/RSt2DS">Gasenyi</Link> located both place located in <Link to="https://en.wikipedia.org/wiki/Karongi_District">Karongi</Link> district, Rwanda.
                            </p>
                        </div>
                    </div>
                </div>
                <div className="line"></div>
                <div className="progress progress-two">
                    <div className="progress-picture">
                        <img src={book} alt="" />
                    </div>
                    <div className="progress-text-wrapper">
                        <div className="progress-text">
                        <h1>PRIMARY EDUCATION</h1>
                            <p>
                            From 2009 up to 2010 he started nursery school located in Ngarama, <Link to="https://en.wikipedia.org/wiki/Gatsibo_District">Gatsibo District</Link>, Rwanda.
                            From 2010 up to 2016 he started primary school located in near Gasenyi, Karongi district, Rwanda.

                            </p>
                        </div>
                    </div>
                </div>
                <div className="line"></div>
                <div className="progress progress-three">
                    <div className="progress-picture">
                        <img src={computer} alt="" />
                    </div>
                    <div className="progress-text-wrapper">
                        <div className="progress-text">
                        <h1>SECONDARY EDUCATION</h1>
                            <p>
                            From 2016 up today he spent in high schools and collages include ES Gasenyi where he started ordinary level up to 2019.
                            FR.RAMON KABUGA TVET School he studied in L3 Computer Application
                            From 2020 up to 2021. He finished high school in <Link to="https://apadeschoolrw.org/"> Lycee De Kicukiro-APADE</Link> under faculity of Software Development in <Link to="https://g.co/kgs/Cg4sQB">Kigali City</Link>. 
 
                            </p>
                        </div>
                    </div>
                </div>
                <div className="line"></div>
                <div className="progress progress-three">
                    <div className="progress-picture">
                        <img src={lol} alt="" />
                    </div>
                    <div className="progress-text-wrapper">
                        <div className="progress-text">
                        <h1>INTRESTING FACTS</h1>
                            <p>
                            His projects was published also became popular on social media since 2018.
                            In his life he believes that everything is possible with being creative, pray, having positive
                            attitude and being patient.</p>
                        </div>
                    </div>
                </div>
                <div className="line"></div>
                <div className="progress progress-three">
                    <div className="progress-picture">
                        <img src={calendar} alt="" />
                    </div>
                    <div className="progress-text-wrapper">
                        <div className="progress-text">
                        <h1>MEMORABLE EVENTS</h1>
                            <p>
                            After founding IHIRWE MEDIA Group and other companies, today I work to grow many different companies.
                            I found some great company that has great product that meet my high level criteria of engagement, I will deliver the advertiser messages to meet my best audience.  
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}