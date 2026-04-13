"use client"
import React, { useState } from 'react'
import Link from 'next/link'
import { Navbar, Nav, Container, Offcanvas } from 'react-bootstrap'

export default function page() {
  // State to control if the navbar/offcanvas is open or closed
  const [expanded, setExpanded] = useState(false);

  return (
    <>
    <style dangerouslySetInnerHTML={{ __html: `
      .nav-link-custom {
        font-size: 1.1rem;
        transition: all 0.3s ease;
        padding: 12px 20px !important;
        border-radius: 10px;
        color:white
      }
      .nav-link-custom:hover {
        background: rgba(255, 255, 255, 0.1);
        transform: translateX(10px);
        color: #ffcc00 !important;
      }
    ` }} />
    <Navbar
      expanded={expanded}
      onToggle={(nextShow) => setExpanded(nextShow)}
      expand="lg"
      className="px-4 py-2 w-100"
      as="header"
      style={{
        position: 'absolute',
        top: 0,
        zIndex: 10,
        backgroundColor: 'transparent'
      }}
    >
      <Container
        fluid
        className="px-lg-5 py-3"
        style={{
          backgroundColor: 'rgb(20, 39, 81)',
          borderRadius: '54px',
          border: '2px solid white'
        }}
      >
        {/* Left: Brand */}
        <Navbar.Brand
          as={Link}
          href="/"
          className="fw-bold ms-3"
          style={{ color: 'white' }}
          onClick={() => setExpanded(false)} // Close on click
        >
          SUNRISE
        </Navbar.Brand>

        <Navbar.Toggle aria-controls="offcanvasNavbar-expand-lg" className="border-0 p-0 shadow-none bg-transparent">
          <i className="bi bi-list" style={{ fontSize: '2.2rem', WebkitTextStroke: '1.5px', color: 'white' }}></i>
        </Navbar.Toggle>

        <Navbar.Offcanvas
          id="offcanvasNavbar-expand-lg"
          aria-labelledby="offcanvasNavbarLabel-expand-lg"
          placement="end"
          style={{
            background: 'linear-gradient(135deg, rgb(20, 39, 81) 0%, rgb(40, 60, 120) 100%)',
            backdropFilter: 'blur(10px)',
            borderLeft: '1px solid rgba(255, 255, 255, 0.2)'
          }}
          data-bs-theme="dark"
        >
          <Offcanvas.Header closeButton className="border-bottom border-secondary">
            <Offcanvas.Title id="offcanvasNavbarLabel-expand-lg" className="fw-bold" style={{ color: 'white' }}>
              SUNRISE
            </Offcanvas.Title>
          </Offcanvas.Header>
          <Offcanvas.Body>
            {/* Center: Navigation Links */}
            <Nav className="mx-auto gap-lg-4">
              <Nav.Link
                as={Link}
                href="/"
                className="nav-link-custom d-flex align-items-center gap-3"
                onClick={() => setExpanded(false)} // Close on click
              > Home</Nav.Link>
              <Nav.Link
                as={Link}
                href="/gallery"
                className="nav-link-custom d-flex align-items-center gap-3"
                onClick={() => setExpanded(false)} // Close on click
              > Gallery</Nav.Link>
              <Nav.Link
                as={Link}
                href="/contact"
                className="nav-link-custom d-flex align-items-center gap-3"
                onClick={() => setExpanded(false)} // Close on click
              > Contact</Nav.Link>
            </Nav>

            {/* Right: Call Icon and Number */}
            <Nav className="ms-lg-auto d-flex justify-content-center mt-3 mt-lg-0">
              <div className="d-flex align-items-center gap-2 px-4 py-2 rounded-pill" style={{ border: '1px solid white', color: 'white' }}>
                <i className="bi bi-telephone-fill"></i>
                <span className="small fw-semibold">+91 7991915131</span>
              </div>
            </Nav>
          </Offcanvas.Body>
        </Navbar.Offcanvas>
      </Container>
    </Navbar>
    </>
  )
}
