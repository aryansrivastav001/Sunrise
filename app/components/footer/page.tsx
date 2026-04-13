import React from 'react'

export default function Footer() {
  return (
    <footer className="text-white py-5" style={{ backgroundColor: "rgb(20,39,81)", marginTop: "50px" }}>
      <div className="container">
        <div className="row gy-4">
          <div className="col-12 col-md-4">
            <h4 className="mb-3">Sunrise School</h4>
            <p>Empowering students to achieve their full potential through excellence in education and character building.</p>
          </div>
          <div className="col-12 col-md-4 text-md-center">
            <h4 className="mb-3">Quick Links</h4>
            <ul className="list-unstyled">
              <li><a href="/" className="text-white text-decoration-none">Home</a></li>
              <li><a href="/about" className="text-white text-decoration-none">About Us</a></li>
              <li><a href="/gallery" className="text-white text-decoration-none">Gallery</a></li>
              <li><a href="/contact" className="text-white text-decoration-none">Contact Us</a></li>
            </ul>
          </div>
          <div className="col-12 col-md-4">
            <h4 className="mb-3">Contact Us</h4>
            <p className="mb-1">Address: Sector 12, Sunrise City, Pin - 123456</p>
            <p className="mb-1">Phone: +91 12345 67890</p>
            <p className="mb-1">Email: info@sunriseschool.com</p>
          </div>
        </div>
        <hr className="my-4" style={{ borderColor: "rgba(255,255,255,0.2)" }} />
        <div className="text-center">
          <p className="mb-0">© {new Date().getFullYear()} Sunrise School. All Rights Reserved | Crafted with ❤️ by Aryn Srivastav</p>
        </div>
      </div>
    </footer>
  )
}
