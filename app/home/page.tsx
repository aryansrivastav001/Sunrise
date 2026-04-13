import React from 'react'
import Slider from "../components/slider/page"
import { Itim } from "next/font/google";

const itim = Itim({
  weight: "400",
  subsets: ["latin"],
});

export default function page() {
  return (
    <>
    <div className="slider"><Slider/>
    </div>
    <div className="container mt-3">
      <div className="row">
        <div className="col-12 col-md-6 text-center mt-3">
          <hr
            style={{
              borderRadius: "10px",
              border: "3px solid rgb(20, 39, 81)",
              opacity: 1,
              width: "250px",
              margin: "10px auto"
            }}
          />
          <h3>Our Director</h3>
          <div className="ditector">
            <img src="/images/principal.jpeg" className='img-fluid mt-3'style={{borderRadius:"20px"}}/>
          </div>
        </div>
        <div className="col-12 col-md-6 text-center mt-3">
          <hr
          style={{
            borderRadius:"10px",
            border: "3px solid rgb(20, 39, 81)",
            opacity: 1,
            width:"250px",
            margin:"10px auto"
          }}/>
          <h3>Our Principal</h3>
          <div className="prncipal mt-3">
            <img src="/images/schoolparincipal.jpg"style={{borderRadius:"20px",width:"200px"}} alt="" />
          </div>
          </div>
      </div>
    </div>
   <div className="container text-center mt-3"><div className={`directormsg ${itim.className}`}>
    <h1 style={{color:"rgb(150, 43, 43)"}}>Director Message</h1>
    <div className="dmsg">
       <div className="ditector mb-3">
            <img src="/images/principal.jpeg" className='img-fluid mt-3'style={{borderRadius:"20px"}}/>
          </div>
          <p>True education is a partnership between school and home. I want to  express my deep appreciation for your continued support, which allows  our dedicated faculty to create an engaging and safe campus environment. Our commitment is to foster a culture of excellence and empathy,  preparing students to confidently meet the challenges of a rapidly  changing world."</p>
    </div>
    </div></div>
    <div className={`container text-center mt-3 ${itim.className}`}>
      <h1 style={{color:"rgb(150, 43, 43)"}}>School Facilities</h1>
    </div>
    <div className={`container-fluid mt-3 text-center ${itim.className}`} style={{ width: "100%", padding: "40px 0", backgroundColor: "rgb(212,217,243)", overflowX: "hidden" }}>
      <div className="row gx-0">
        <div className="col-6 col-md-3 mb-3">
          <i className="bi bi-book" style={{ fontSize: "3rem", color: "rgb(20, 39, 81)" }}></i>
          <h4 className="mt-2">Library</h4>
        </div>
        <div className="col-6 col-md-3 mb-3">
          <i className="bi bi-flask" style={{ fontSize: "3rem", color: "rgb(20, 39, 81)" }}></i>
          <h4 className="mt-2">Science Lab</h4>
        </div>
        <div className="col-6 col-md-3 mb-3">
          <i className="bi bi-trophy" style={{ fontSize: "3rem", color: "rgb(20, 39, 81)" }}></i>
          <h4 className="mt-2">Sports</h4>
        </div>
        <div className="col-6 col-md-3 mb-3">
          <i className="bi bi-bus-front" style={{ fontSize: "3rem", color: "rgb(20, 39, 81)" }}></i>
          <h4 className="mt-2">School Bus</h4>
        </div>
      </div>
    </div>
    <div className={`container mt-3 d-flex align-items-center justify-content-center ${itim.className}`}>
        <hr
            style={{
              borderRadius: "10px",
              border: "3px solid rgb(20, 39, 81)",
              opacity: 1,
              width: "clamp(50px, 20vw, 200px)",
              marginRight: "15px"
            }}
          />
          <h6 className="mb-0" style={{ whiteSpace: "nowrap" }}>Computer Classes</h6>

          <hr
            style={{
              borderRadius: "10px",
              border: "3px solid rgb(20, 39, 81)",
              opacity: 1,
              width: "clamp(50px, 20vw, 200px)",
              marginLeft: "15px"
            }}
          />
    </div>
    <div className="container mt-3">
      <div className="row">
      <div className="col-12 col-md-6">
        <img src="/images/computerimg.jpeg"className='img-fluid'style={{width:"500px"}} alt="" />
      </div>
       <div className="col-12 col-md-6 mt-5">
        <h5> 1. Modern Computer Lab</h5>
        <br/>
          <h5> 2. Latest Techonology</h5>
          <br/>
          <h5> 3. Interactive Learning</h5></div>
      </div>
    </div>
    <div className="container mt-5 mb-5">
      <iframe
        width="100%"
        height="450"
        src="https://www.youtube.com/embed/aqz-KE-bpKQ"
        title="YouTube video player"
        frameBorder="0"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        allowFullScreen
        style={{ borderRadius: "20px" }}
      ></iframe>
    </div>
        </>
  )
}
