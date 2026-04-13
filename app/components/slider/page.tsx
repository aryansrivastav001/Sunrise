"use client"
import React from 'react'
import { Carousel } from 'react-bootstrap'

export default function Slider() {
  return (
    <div className="slider">
      <Carousel fade interval={4000} indicators={true} controls={true} pause={false}>
        {/* Slide 1 */}
        <Carousel.Item style={{ height: '75vh' }}>
          <div className="img-container h-100 overflow-hidden">
            <img
              className="d-block w-100 h-100 object-fit-cover zoom-anim"
              src="https://images.unsplash.com/photo-1597047084897-51e81819a4a7?q=80&w=2069&auto=format&fit=crop"
              alt="School Playground"
            />
          </div>
          <Carousel.Caption className="custom-caption">
            <h2 className="display-3 fw-bold mb-2">SPACIOUS PLAYGROUND</h2>
          </Carousel.Caption>
        </Carousel.Item>

        {/* Slide 2 */}
        <Carousel.Item style={{ height: '75vh' }}>
          <div className="img-container h-100 overflow-hidden">
            <img
              className="d-block w-100 h-100 object-fit-cover zoom-anim"
              src="https://images.unsplash.com/photo-1521587760476-6c12a4b040da?q=80&w=2070&auto=format&fit=crop"
              alt="School Library"
            />
          </div>
          <Carousel.Caption className="custom-caption">
            <h2 className="display-3 fw-bold mb-2">MODERN LIBRARY</h2>
          </Carousel.Caption>
        </Carousel.Item>
        {/* Slide 3 */}
        <Carousel.Item style={{ height: '75vh' }}>
          <div className="img-container h-100 overflow-hidden">
            <img
              className="d-block w-100 h-100 object-fit-cover zoom-anim"
              src="https://images.unsplash.com/photo-1580582932707-520aed937b7b?q=80&w=2069&auto=format&fit=crop"
              alt="Smart Classroom"
            />
          </div>
          <Carousel.Caption className="custom-caption">
            <h2 className="display-3 fw-bold mb-2">SMART CLASSROOMS</h2>
          </Carousel.Caption>
        </Carousel.Item>
      </Carousel>

      <style jsx global>{`
        .slider {
          position: relative;
        }
        .zoom-anim {
          transition: transform 8s linear !important;
        }
        .carousel-item.active .zoom-anim {
          transform: scale(1.2);
        }
        .custom-caption {
          bottom: 0;
          top: 0;
          left: 0;
          right: 0;
          display: flex;
          flex-direction: column;
          justify-content: center;
          background: linear-gradient(to top, rgba(20, 39, 81, 0.8), transparent);
          text-shadow: 2px 2px 8px rgba(0,0,0,0.6);
        }
        .carousel-indicators [data-bs-target] {
          width: 10px; height: 10px; border-radius: 50%; margin: 0 6px;
        }
      `}</style>
    </div>
  )
}
