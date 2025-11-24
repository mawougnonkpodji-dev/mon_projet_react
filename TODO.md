# TODO for Site Updates

## 1. Change Orange Color to Darker Shade
- [x] Update all instances of 'orange' in Home.css to '#CC5500' (darker orange).
  - [x] .slide-section h2
  - [x] .community-section h2
  - [x] .temoignage-slide cite
  - [x] .valeur-box h4
  - [x] .temoignages h3
  - [x] .temoignages button[type="submit"] color (text color)
  - [x] .discussions button background

## 2. Update Statistics Section
- [x] Update Home.css: Make .statistiques full width (100vw) by adding width: 100vw; position: relative; left: 50%; right: 50%; margin-left: -50vw; margin-right: -50vw;.
- [x] Modify Home.js: Update stats state to match SVG (membres: 500, pays: 4, insertion: 95, evenements: 20).
- [x] Replace static SVG with animated counters using React (useState for current values, useEffect for animation).
- [x] Implement count-up animation triggered on scroll into view using IntersectionObserver (from 0 to target in ~2 seconds).
- [x] Revert statistics section to original static display without animation or full width.

## 3. Testing
- [x] Run the app locally and verify color changes, animation on scroll, and full width.
