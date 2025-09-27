# Copilot Instructions

<!-- Use this file to provide workspace-specific custom instructions to Copilot. For more details, visit https://code.visualstudio.com/docs/copilot/copilot-customization#_use-a-githubcopilotinstructionsmd-file -->

## Project Overview

This is a Next.js JavaScript project recreating the Devsinc website with modern animations and interactions.

## Key Technologies & Libraries

- **Next.js 15** with App Router and JavaScript (no TypeScript)
- **Tailwind CSS** for styling
- **GSAP** with ScrollTrigger for animations
- **Swiper** for carousels and sliders
- **Lenis** for smooth scrolling

## Design System

### Colors
- **Primary**: #57BBB1 (teal/mint green for buttons, accents)
- **Background**: #000000 (pure black)
- **Text**: #ffffff (white)
- **Text Muted**: #d7dde2 (light gray for secondary text)

### Animation Principles
- Use GSAP for scroll-triggered animations
- Implement smooth scrolling with Lenis
- Create engaging hero sliders with Swiper
- Focus on performance and smooth 60fps animations
- Use stagger animations for revealing multiple elements

## File Structure
- Components in `/src/components/`
- Pages in `/src/app/`
- Global styles in `/src/app/globals.css`
- Utility functions in `/src/lib/`

## Coding Guidelines
- Use modern JavaScript (ES6+) with destructuring, arrow functions
- Prefer functional components with hooks
- Use Tailwind utility classes for styling
- Implement responsive design (mobile-first approach)
- Create reusable components for consistency
- Use Next.js App Router conventions
