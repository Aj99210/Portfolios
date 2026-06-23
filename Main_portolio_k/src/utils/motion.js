export const textVariant = (delay) => {
  return {
    hidden: {
      y: -30,
      opacity: 0,
      filter: "blur(8px)",
    },
    show: {
      y: 0,
      opacity: 1,
      filter: "blur(0px)",
      transition: {
        type: "spring",
        stiffness: 70,
        damping: 20,
        duration: 1.5,
        delay: delay,
      },
    },
  };
};

export const fadeIn = (direction, type, delay, duration) => {
  return {
    hidden: {
      x: direction === "left" ? 60 : direction === "right" ? -60 : 0,
      y: direction === "up" ? 60 : direction === "down" ? -60 : 0,
      opacity: 0,
    },
    show: {
      x: 0,
      y: 0,
      opacity: 1,
      transition: {
        type: type === "spring" ? "spring" : "tween",
        stiffness: type === "spring" ? 50 : undefined,
        damping: type === "spring" ? 20 : undefined,
        delay: delay,
        duration: duration || 1,
        ease: type === "tween" ? [0.22, 1, 0.36, 1] : undefined,
      },
    },
  };
};

export const zoomIn = (delay, duration) => {
  return {
    hidden: {
      scale: 0.85,
      opacity: 0,
    },
    show: {
      scale: 1,
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 80,
        damping: 15,
        delay: delay,
        duration: duration || 1.2,
      },
    },
  };
};

export const slideIn = (direction, type, delay, duration) => {
  return {
    hidden: {
      x: direction === "left" ? "-50%" : direction === "right" ? "50%" : 0,
      y: direction === "up" ? "50%" : direction === "down" ? "50%" : 0,
      opacity: 0,
    },
    show: {
      x: 0,
      y: 0,
      opacity: 1,
      transition: {
        type: type === "spring" ? "spring" : "tween",
        stiffness: type === "spring" ? 40 : undefined,
        damping: type === "spring" ? 25 : undefined,
        delay: delay,
        duration: duration || 1,
        ease: type === "tween" ? [0.22, 1, 0.36, 1] : undefined,
      },
    },
  };
};

export const staggerContainer = (staggerChildren, delayChildren) => {
  return {
    hidden: {},
    show: {
      transition: {
        staggerChildren: staggerChildren,
        delayChildren: delayChildren || 0,
      },
    },
  };
};

// New Premium Variants

export const hoverGlow = () => {
  return {
    hover: {
      scale: 1.05,
      y: -5,
      transition: {
        type: "spring",
        stiffness: 400,
        damping: 10,
      },
    },
    tap: {
      scale: 0.95,
    },
  };
};

export const floating = () => {
  return {
    animate: {
      y: [0, -10, 0],
      transition: {
        duration: 3,
        repeat: Infinity,
        ease: "easeInOut",
      },
    },
  };
};
