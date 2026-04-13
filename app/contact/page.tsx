import React from 'react'

export default function contact() {
  return (
    <>
   <div className="container p-5"style={{marginTop:"160px"}}>
    <div className="row">
      <div className="col-12 col-md-6">
        <div className="contact p-4" style={{ minHeight: "296px", backgroundColor: "rgb(217,217,217)", borderRadius: "20px" }}>
          <div className="d-flex align-items-center mb-4">
            <i className="bi bi-telephone-fill" style={{ fontSize: "2rem", color: "rgb(20, 39, 81)", marginRight: "20px" }}></i>
            <h5 className="mb-0">+91 7991915131</h5>
          </div>
          <div className="d-flex align-items-center mb-4">
            <i className="bi bi-envelope-fill" style={{ fontSize: "2rem", color: "rgb(20, 39, 81)", marginRight: "20px" }}></i>
            <h5 className="mb-0">contact@sunrise.com</h5>
          </div>
          <div className="d-flex align-items-center">
            <i className="bi bi-geo-alt-fill" style={{ fontSize: "2rem", color: "rgb(20, 39, 81)", marginRight: "20px" }}></i>
            <h5 className="mb-0">Main Road, Sector 4, New Delhi</h5>
          </div>
        </div>
      </div>
      <div className="col-12 col-md-6 mt-4 mt-md-0">
        <form>
          <div className="mb-3">
            <input type="text" className="form-control" placeholder="Username" style={{ borderRadius: "10px", padding: "12px", border: "1px solid rgb(20, 39, 81)" }} />
          </div>
          <div className="mb-3">
            <input type="password" className="form-control" placeholder="Password" style={{ borderRadius: "10px", padding: "12px", border: "1px solid rgb(20, 39, 81)" }} />
          </div>
          <div className="mb-3">
            <textarea className="form-control" rows={4} placeholder="Your Message" style={{ borderRadius: "10px", padding: "12px", border: "1px solid rgb(20, 39, 81)" }}></textarea>
          </div>
          <button type="submit" className="btn w-100" style={{ backgroundColor: "rgb(20, 39, 81)", color: "white", padding: "12px", borderRadius: "10px", fontWeight: "bold" }}>
            Send Message
          </button>
        </form>
      </div>
    </div>
    </div>
    </>
  )
}
