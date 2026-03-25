import Particles from "react-tsparticles";

<Particles
  options={{
    fullScreen: { enable: true },

    background: {
      color: "#000000",
    },

    particles: {
      number: {
        value: 80, // LESS = cleaner (important)
      },

      color: {
        value: "#ffffff",
      },

      size: {
        value: 1, // VERY small dots (key difference)
      },

      opacity: {
        value: 0.3, // subtle
      },

      move: {
        enable: true,
        speed: 0.05, // EXTREMELY slow (nirav feel)
      },
    },

    detectRetina: true,
  }}
/>