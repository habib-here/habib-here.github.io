// Felt mascot poses. Eye geometry is in pixels of the 1254px source images.
export const MASCOT_N = 1254;
export const POSES = {
  "front": {
    "img": "mascot",
    "still": "mascot-still",
    "mask": "eyes-mask.png",
    "eyes": [
      {
        "cx": 527.0,
        "cy": 485.5,
        "ax": 82.0,
        "ay": 56.5,
        "px": 557.3,
        "py": 498.9,
        "r": 33.9
      },
      {
        "cx": 730.5,
        "cy": 483.0,
        "ax": 81.5,
        "ay": 57.0,
        "px": 705.4,
        "py": 496.6,
        "r": 34.2
      }
    ],
    "pupil": 6.228,
    "rx": 41.5,
    "ry": 16.5
  },
  "arms": {
    "img": "arms",
    "still": "arms-still",
    "mask": "arms-eyes-mask.png",
    "eyes": [
      {
        "cx": 548.0,
        "cy": 387.5,
        "ax": 68.0,
        "ay": 47.5,
        "px": 575.1,
        "py": 400.3,
        "r": 26.1
      },
      {
        "cx": 709.5,
        "cy": 387.5,
        "ax": 62.5,
        "ay": 46.5,
        "px": 689.7,
        "py": 399.4,
        "r": 26.4
      }
    ],
    "pupil": 4.984,
    "rx": 30.2,
    "ry": 14.2
  },
  "wave": {
    "img": "wave",
    "still": "wave-still",
    "mask": "wave-eyes-mask.png",
    "eyes": [
      {
        "cx": 588.5,
        "cy": 430.5,
        "ax": 70.5,
        "ay": 50.5,
        "px": 614.5,
        "py": 444.1,
        "r": 29.1
      },
      {
        "cx": 762.5,
        "cy": 428.0,
        "ax": 68.5,
        "ay": 52.0,
        "px": 741.7,
        "py": 442.3,
        "r": 29.6
      }
    ],
    "pupil": 5.478,
    "rx": 33.1,
    "ry": 15.1
  },
  "confused": {
    "img": "confused-still",
    "still": "confused-still"
  }
} as const;
export type Pose = keyof typeof POSES;
