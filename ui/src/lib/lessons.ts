// Vite extracts these reviewed snippets from the same Markdown the manual uses.
declare const __GUIDE_SAMPLES__: Record<string, { source: string; code: string }>;

const activities = [
  {
    id: 'arm-decision',
    robot: 'studio_arm',
    model: 'Studio Arm',
    title: 'Make a decision',
    concept: 'Loops and joint position',
    prompt: 'The arm reaches twice. When will the gripper move?',
    change: 'Change the threshold from 12 to 30. Look for the choice at line 4 and both gripper readings in the trace.',
  },
  {
    id: 'rover-turn',
    robot: 'studio_rover',
    model: 'Studio Rover',
    title: 'Measure a turn',
    concept: 'Speed and direction',
    prompt: 'Which way will the rover turn with a positive turn rate?',
    change: 'Change turn from 1 to −1. Compare the heading readings and the shape of the route.',
  },
  {
    id: 'foot-loads',
    robot: 'studio_quadruped',
    model: 'Studio Quadruped',
    title: 'Compare foot loads',
    concept: 'Support and contact',
    prompt: 'How does moving one front leg change the load on that foot?',
    change: 'Compare the front-left readings before and after the move, then try a smaller angle. A gantry supports this exercise.',
  },
  {
    id: 'policy-study',
    robot: 'luma_1',
    model: 'LUMA-1',
    title: 'Study a walking policy',
    concept: 'Learned control and sensors',
    prompt: 'Will a request for 0.2 m/s over one second move the model exactly 0.2 m?',
    change:
      'Compare measured distance with your prediction. Try a slower request and check the tilt. This uses the example walking policy.',
  },
];

export const lessons = activities.map((spec) => ({ ...spec, ...__GUIDE_SAMPLES__[spec.robot] }));
export type Lesson = (typeof lessons)[number];
