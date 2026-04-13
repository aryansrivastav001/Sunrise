import React from 'react'

export default function Gallery() {
  return (
    <>
    <style dangerouslySetInnerHTML={{ __html: `
      .gallery-img {
        width: 100%;
        height: 250px;
        object-fit: cover;
        transition: transform 0.3s ease;
        cursor: pointer;
        border-radius: 10px;
      }
      .gallery-img:hover {
        transform: scale(1.1);
      }
    ` }} />
    <div className="container-fluid" style={{ marginTop: "150px" }}>
      <div className="container-fluid text-center p-3" style={{ backgroundColor: "rgb(20,39,81)" }}>
        <h2 style={{ color: "white" }}>Gallery</h2>
      </div>
    </div>
    <div className="container">
      <div className="row text-center mt-3 gy-4">
        <div className="col-12 col-md-4 col-lg-3"><img src="/images/gallery1.jpeg" className='img-fluid gallery-img' alt="Gallery image 1" /></div>
        <div className="col-12 col-md-4 col-lg-3"><img src="/images/gallery2.jpeg" className='img-fluid gallery-img' alt="Gallery image 2" /></div>
        <div className="col-12 col-md-4 col-lg-3"><img src="/images/gallery3.jpeg" className='img-fluid gallery-img' alt="Gallery image 3" /></div>
        <div className="col-12 col-md-4 col-lg-3"><img src="/images/gallery4.jpeg" className='img-fluid gallery-img' alt="Gallery image 4" /></div>
        <div className="col-12 col-md-4 col-lg-3"><img src="/images/gallery5.jpeg" className='img-fluid gallery-img' alt="Gallery image 5" /></div>
        <div className="col-12 col-md-4 col-lg-3"><img src="/images/gallery6.jpeg" className='img-fluid gallery-img' alt="Gallery image 6" /></div>
        <div className="col-12 col-md-4 col-lg-3"><img src="/images/Our-Staff.jpg" className='img-fluid gallery-img' alt="Our Staff" /></div>
        <div className="col-12 col-md-4 col-lg-3"><img src="/images/gallery1.jpeg" className='img-fluid gallery-img' alt="Gallery image 7" /></div>
        <div className="col-12 col-md-4 col-lg-3"><img src="/images/gallery1.jpeg" className='img-fluid gallery-img' alt="Gallery image 8" /></div>
        <div className="col-12 col-md-4 col-lg-3"><img src="/images/gallery1.jpeg" className='img-fluid gallery-img' alt="Gallery image 9" /></div>
        <div className="col-12 col-md-4 col-lg-3"><img src="/images/gallery1.jpeg" className='img-fluid gallery-img' alt="Gallery image 10" /></div>
        <div className="col-12 col-md-4 col-lg-3"><img src="/images/gallery1.jpeg" className='img-fluid gallery-img' alt="Gallery image 11" /></div>
      </div>
    </div>
    </>
  )
}
