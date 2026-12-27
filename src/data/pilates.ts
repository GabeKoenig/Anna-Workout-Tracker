import type { ProgramDef } from '../types'
import { day, ex, expandProgram, v, workout } from './helpers'

const mat = workout('pi-mat', 'Mat Foundation', 'Control, breath, and alignment', 36, 'mobility', [
  ex('pi-m-wu1', 'warmup', 1, '6 breaths', 10, v('Pilates Breath', 'Mat', 'Inhale wide into the ribs. Exhale and knit the ribs.'), v('Pilates Breath', 'Mat', 'Inhale wide into the ribs. Exhale and knit the ribs.'), { logKind: 'time' }),
  ex('pi-m-wu2', 'warmup', 1, '8', 15, v('Pelvic Clock', 'Mat', 'Tiny tilts. Keep the breath moving.'), v('Pelvic Clock', 'Mat', 'Tiny tilts. Keep the breath moving.')),
  ex('pi-m-1', 'main', 2, '8', 30, v('Hundred Prep', 'Mat', 'Head stays down if the neck complains. Pump the arms.'), v('Hundred Prep', 'Mat', 'Head stays down if the neck complains. Pump the arms.')),
  ex('pi-m-2', 'main', 2, '8', 30, v('Single Leg Stretch', 'Mat', 'Switch legs without rocking the pelvis.'), v('Single Leg Stretch', 'Mat', 'Switch legs without rocking the pelvis.')),
  ex('pi-m-3', 'main', 2, '6', 30, v('Roll-Up', 'Mat', 'Peel up one vertebra at a time.'), v('Roll-Up', 'Mat', 'Peel up one vertebra at a time.')),
  ex('pi-m-4', 'main', 2, '8 / side', 30, v('Side Kick Series', 'Mat', 'Hips stacked. Kick from the inner thigh.'), v('Cable Side Kick', 'Cable', 'Hips stacked. Kick from the inner thigh.')),
  ex('pi-m-f1', 'finisher', 1, '6', 20, v('Spine Stretch Forward', 'Mat', 'Sit tall, then curl over the legs.'), v('Spine Stretch Forward', 'Mat', 'Sit tall, then curl over the legs.')),
  ex('pi-m-f2', 'finisher', 1, '40s', 10, v('Foam Roller Rest', 'Foam roller', 'Support the upper back and let the ribs soften.'), v('Rest in Constructive Rest', 'Mat', 'Knees bent, feet on the floor, jaw soft.'), { logKind: 'time' }),
])

const lower = workout('pi-lower', 'Lower Body Sculpt', 'Glutes, thighs, and quiet hips', 38, 'lift', [
  ex('pi-l-wu1', 'warmup', 1, '10', 15, v('Bridging', 'Mat', 'Articulate the spine up and down.'), v('Bridging', 'Mat', 'Articulate the spine up and down.')),
  ex('pi-l-wu2', 'warmup', 1, '8 / side', 15, v('Standing Hip Circles', 'Chair', 'Hold the chair. Keep the standing hip quiet.'), v('Standing Hip Circles', 'Bodyweight', 'Keep the standing hip quiet.')),
  ex('pi-l-1', 'main', 3, '12', 40, v('Banded Squat', 'Band', 'Knees press out. Heels stay down.'), v('Leg Press, Light', 'Leg press', 'Slow tempo. No lockout slam.'), {
    altHome: v('Chair Squat', 'Chair', 'Tap the chair, then stand tall.'),
    altGym: v('Goblet Squat', 'Dumbbell', 'Sit between the heels. Chest proud.'),
  }),
  ex('pi-l-2', 'main', 3, '12', 40, v('Side-Lying Inner Thigh Lift', 'Mat', 'Toes slightly down. Lift from the inner thigh.'), v('Inner Thigh Machine', 'Machine', 'Slow close. No bouncing.')),
  ex('pi-l-3', 'main', 3, '10 / side', 40, v('Curtsy Lunge', '10 lb DBs', 'Hold the pair of 10s. Cross back softly.'), v('Cable Curtsy Lunge', 'Cable', 'Cross back softly. Front knee tracks the toes.')),
  ex('pi-l-4', 'main', 3, '12', 35, v('Banded Donkey Kick', 'Band + mat', 'Keep the low back still.'), v('Cable Glute Kickback', 'Cable', 'Keep the low back still.')),
  ex('pi-l-f1', 'finisher', 2, '12', 25, v('Calf Raise', 'Chair', 'Hold the chair. Pause at the top.'), v('Calf Raise Machine', 'Machine', 'Pause at the top.')),
  ex('pi-l-f2', 'finisher', 1, '30s / side', 15, v('Figure-Four Stretch', 'Mat', 'Keep the sacrum heavy.'), v('Figure-Four Stretch', 'Mat', 'Keep the sacrum heavy.'), { logKind: 'time' }),
])

const mobility = workout('pi-mob', 'Mobility Flow', 'Hips, spine, and shoulders', 30, 'mobility', [
  ex('pi-o-wu1', 'warmup', 1, '6 / side', 10, v('Foam Roller Cat-Cow', 'Foam roller', 'Roll the upper back, then move with the breath.'), v('Cat-Cow', 'Mat', 'Move with the breath.')),
  ex('pi-o-1', 'main', 1, '6 / side', 15, v('Thread the Needle', 'Mat', 'Melt the shoulder toward the floor.'), v('Thread the Needle', 'Mat', 'Melt the shoulder toward the floor.')),
  ex('pi-o-2', 'main', 1, '5 / side', 15, v('World’s Greatest Stretch', 'Mat', 'Open the hip, then the chest.'), v('World’s Greatest Stretch', 'Mat', 'Open the hip, then the chest.')),
  ex('pi-o-3', 'main', 1, '8', 15, v('Down Dog to Cobra', 'Mat', 'Bend the knees in down dog if the hamstrings pull.'), v('Down Dog to Cobra', 'Mat', 'Bend the knees in down dog if the hamstrings pull.')),
  ex('pi-o-4', 'main', 1, '30s / side', 10, v('90/90 Hip Switch', 'Mat', 'Rotate from the hips, not the knees.'), v('90/90 Hip Switch', 'Mat', 'Rotate from the hips, not the knees.'), { logKind: 'time' }),
  ex('pi-o-f1', 'finisher', 1, '40s', 10, v('Supine Twist', 'Mat', 'Let both shoulders stay heavy.'), v('Supine Twist', 'Mat', 'Let both shoulders stay heavy.'), { logKind: 'time' }),
  ex('pi-o-f2', 'finisher', 1, '6 breaths', 0, v('Savasana Breath', 'Mat', 'Long exhales. Soften the jaw.'), v('Savasana Breath', 'Mat', 'Long exhales. Soften the jaw.'), { logKind: 'time' }),
])

const upper = workout('pi-upper', 'Upper Body & Posture', 'Shoulders, arms, and mid-back', 34, 'lift', [
  ex('pi-u-wu1', 'warmup', 1, '8', 15, v('Shoulder Rolls', 'Bodyweight', 'Roll back and down.'), v('Shoulder Rolls', 'Bodyweight', 'Roll back and down.')),
  ex('pi-u-wu2', 'warmup', 1, '10', 15, v('Band Pull-Apart', 'Band', 'Keep the neck long.'), v('Band Pull-Apart', 'Band', 'Keep the neck long.')),
  ex('pi-u-1', 'main', 3, '12', 40, v('Band Row', 'Band', 'Elbows skim the ribs.'), v('Seated Cable Row', 'Cable', 'Elbows skim the ribs.'), {
    altHome: v('Prone Y Raise', 'Mat', 'Thumbs up. Lift only as high as the neck stays easy.'),
    altGym: v('Chest-Supported Row', 'Machine', 'Chest stays on the pad.'),
  }),
  ex('pi-u-2', 'main', 3, '10', 40, v('Incline Push-Up', 'Chair', 'Hands on the chair. Body stays in one line.'), v('Dumbbell Chest Press', 'Dumbbells + bench', 'Lower with a two-count.')),
  ex('pi-u-3', 'main', 3, '12', 35, v('10 lb Lateral Raise', '10 lb DBs', 'Pour the pinkies slightly up. Slow tempo.'), v('Cable Lateral Raise', 'Cable', 'Pour the pinkies slightly up.')),
  ex('pi-u-4', 'main', 3, '12', 35, v('Band External Rotation', 'Band', 'Elbow glued to the side.'), v('Cable External Rotation', 'Cable', 'Elbow glued to the side.')),
  ex('pi-u-f1', 'finisher', 2, '10', 25, v('Swimming', 'Mat', 'Opposite arm and leg hover. Neck stays long.'), v('Swimming', 'Mat', 'Opposite arm and leg hover. Neck stays long.')),
  ex('pi-u-f2', 'finisher', 1, '40s', 10, v('Doorway Pec Stretch', 'Doorway', 'Step through gently. No forcing.'), v('Doorway Pec Stretch', 'Doorway', 'Step through gently. No forcing.'), { logKind: 'time' }),
])

const core = workout('pi-core', 'Core & Control', 'Deep core, posture, and balance', 32, 'mobility', [
  ex('pi-c-wu1', 'warmup', 1, '8', 10, v('Dead Bug Heel Tap', 'Mat', 'Low back stays heavy.'), v('Dead Bug Heel Tap', 'Mat', 'Low back stays heavy.')),
  ex('pi-c-1', 'main', 3, '8 / side', 30, v('Bird Dog', 'Mat', 'Reach long without tipping the hips.'), v('Bird Dog', 'Mat', 'Reach long without tipping the hips.')),
  ex('pi-c-2', 'main', 3, '10', 30, v('Toe Taps', 'Mat', 'Tabletop legs. Tap one toe at a time.'), v('Toe Taps', 'Mat', 'Tabletop legs. Tap one toe at a time.')),
  ex('pi-c-3', 'main', 2, '30s / side', 25, v('Side Plank from Knees', 'Mat', 'Lift the waist away from the floor.'), v('Side Plank from Knees', 'Mat', 'Lift the waist away from the floor.'), { logKind: 'time' }),
  ex('pi-c-4', 'main', 2, '8', 25, v('Standing March with Band', 'Band', 'Stand tall. Opposite arm reaches.'), v('Pallof Press', 'Cable', 'Press out and resist the twist.')),
  ex('pi-c-f1', 'finisher', 1, '8', 20, v('Mermaid Stretch', 'Mat', 'Sit on one hip and reach over.'), v('Mermaid Stretch', 'Mat', 'Sit on one hip and reach over.')),
  ex('pi-c-f2', 'finisher', 1, '40s', 0, v('Child’s Pose', 'Mat', 'Widen the knees and breathe into the back ribs.'), v('Child’s Pose', 'Mat', 'Widen the knees and breathe into the back ribs.'), { logKind: 'time' }),
])

export const pilatesProgram: ProgramDef = expandProgram({
  id: 'pilates',
  name: 'Pilates, Core & Low-Impact',
  shortName: 'Pilates',
  tagline: 'Controlled tempo, posture, and sculpt',
  description:
    'Mat, band, foam roller, and 10 lb dumbbell sessions with a slower tempo. Built for posture, deep core, and low-impact strength.',
  themes: ['Find Alignment', 'Add Control', 'Sculpt', 'Integrate'],
  template: [
    day(0, 'pi-mat', 'Mat Foundation'),
    day(1, 'pi-lower', 'Lower Sculpt'),
    day(2, 'pi-mob', 'Mobility Flow'),
    day(3, 'pi-upper', 'Upper & Posture'),
    day(4, 'pi-core', 'Core & Control'),
    day(5, null, 'Rest'),
    day(6, null, 'Rest'),
  ],
  bases: [mat, lower, mobility, upper, core],
})
