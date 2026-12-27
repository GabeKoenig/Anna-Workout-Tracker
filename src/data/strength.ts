import type { ProgramDef } from '../types'
import { day, ex, expandProgram, v, workout } from './helpers'

const upperA = workout('st-upper-a', 'Upper A · Push & Pull', 'Chest, back, and shoulders', 48, 'lift', [
  ex('st-ua-wu1', 'warmup', 1, '10', 20, v('Band Pull-Apart', 'Band', 'Keep the ribs down as you open the arms.'), v('Band Pull-Apart', 'Band', 'Keep the ribs down as you open the arms.')),
  ex('st-ua-wu2', 'warmup', 1, '8', 20, v('Scap Push-Up', 'Mat', 'Move only the shoulder blades.'), v('Scap Push-Up', 'Mat', 'Move only the shoulder blades.')),
  ex('st-ua-1', 'main', 4, '8', 90, v('Dumbbell Floor Press', 'Dumbbells', 'Pause when the upper arms touch the floor.'), v('Barbell Bench Press', 'Barbell + bench', 'Feet planted. Lower to mid-chest.'), {
    altHome: v('Push-Up', 'Bodyweight', 'Keep a straight line from head to heels.'),
    altGym: v('Machine Chest Press', 'Machine', 'Press without shrugging.'),
  }),
  ex('st-ua-2', 'main', 4, '8', 90, v('One-Arm Dumbbell Row', 'Dumbbell + chair', 'Pull the elbow to the hip.'), v('Barbell Bent-Over Row', 'Barbell', 'Hinge, then row to the lower ribs.')),
  ex('st-ua-3', 'main', 3, '10', 70, v('Seated Dumbbell Press', 'Dumbbells + chair', 'Press up without flaring the ribs.'), v('Overhead Press', 'Barbell', 'Squeeze glutes. Bar finishes over mid-foot.')),
  ex('st-ua-4', 'main', 3, '12', 50, v('Band Face Pull', 'Band', 'Thumbs finish by the ears.'), v('Cable Face Pull', 'Cable', 'Thumbs finish by the ears.')),
  ex('st-ua-f1', 'finisher', 2, '12', 40, v('Dumbbell Curl', 'Dumbbells', 'No swinging. Lower slowly.'), v('EZ-Bar Curl', 'EZ bar', 'No swinging. Lower slowly.')),
  ex('st-ua-f2', 'finisher', 2, '12', 40, v('Overhead Dumbbell Extension', 'Dumbbell', 'Keep elbows pointing forward.'), v('Cable Pushdown', 'Cable', 'Lock the elbows at your sides.')),
])

const lowerA = workout('st-lower-a', 'Lower A · Squat Focus', 'Quads, glutes, and trunk', 50, 'lift', [
  ex('st-la-wu1', 'warmup', 1, '8', 20, v('Bodyweight Squat', 'Bodyweight', 'Sit between the heels. Chest stays proud.'), v('Bodyweight Squat', 'Bodyweight', 'Sit between the heels. Chest stays proud.')),
  ex('st-la-wu2', 'warmup', 1, '10', 20, v('Glute Bridge', 'Mat', 'Pause and squeeze at the top.'), v('Glute Bridge', 'Mat', 'Pause and squeeze at the top.')),
  ex('st-la-1', 'main', 4, '6', 120, v('Goblet Squat', 'Dumbbell', 'Elbows inside the knees at the bottom.'), v('Back Squat', 'Barbell', 'Brace, sit down, drive up.'), {
    altHome: v('Tempo Goblet Squat', 'Dumbbell', 'Three seconds down, one second up.'),
    altGym: v('Hack Squat', 'Machine', 'Keep the whole foot on the platform.'),
  }),
  ex('st-la-2', 'main', 3, '8', 90, v('Dumbbell Romanian Deadlift', 'Dumbbells', 'Hips back, bells close to the legs.'), v('Romanian Deadlift', 'Barbell', 'Soft knees. Feel the hamstrings load.')),
  ex('st-la-3', 'main', 3, '10 / side', 70, v('Reverse Lunge', 'Dumbbells', 'Drop straight down. Front heel stays heavy.'), v('Walking Lunge', 'Dumbbells', 'Long enough stride to load the glute.')),
  ex('st-la-4', 'main', 3, '12', 50, v('Single-Leg Calf Raise', 'Bodyweight', 'Use a wall for balance.'), v('Standing Calf Raise', 'Machine', 'Full stretch at the bottom.')),
  ex('st-la-f1', 'finisher', 2, '12', 40, v('Band Lateral Walk', 'Mini band', 'Stay low. Toes stay forward.'), v('Hip Abduction Machine', 'Machine', 'Pause at the open position.')),
  ex('st-la-f2', 'finisher', 2, '30s', 30, v('Dead Bug', 'Mat', 'Low back stays heavy on the floor.'), v('Hanging Knee Raise', 'Pull-up bar', 'Curl the pelvis. No swinging.'), { logKind: 'time' }),
])

const upperB = workout('st-upper-b', 'Upper B · Width & Arms', 'Lats, delts, and arms', 46, 'lift', [
  ex('st-ub-wu1', 'warmup', 1, '8', 20, v('Band Straight-Arm Pulldown', 'Band', 'Keep ribs down as the arms sweep.'), v('Straight-Arm Pulldown', 'Cable', 'Keep ribs down as the arms sweep.')),
  ex('st-ub-wu2', 'warmup', 1, '10', 20, v('Arm Circles', 'Bodyweight', 'Start small, then open the range.'), v('Arm Circles', 'Bodyweight', 'Start small, then open the range.')),
  ex('st-ub-1', 'main', 4, '8', 90, v('Band Lat Pulldown', 'Band', 'Pull elbows to the ribs.'), v('Lat Pulldown', 'Cable', 'Pull to the collarbone.'), {
    altHome: v('Inverted Row under Table', 'Sturdy table', 'Keep the body rigid.'),
    altGym: v('Assisted Pull-Up', 'Machine', 'Full hang, then pull the chest up.'),
  }),
  ex('st-ub-2', 'main', 3, '10', 70, v('Incline Push-Up', 'Chair', 'Lower the chest between the hands.'), v('Incline Dumbbell Press', 'Dumbbells + bench', 'Lower with control to the upper chest.')),
  ex('st-ub-3', 'main', 3, '12', 50, v('Dumbbell Lateral Raise', 'Dumbbells', 'Lead with the elbows. Stop at shoulder height.'), v('Cable Lateral Raise', 'Cable', 'Lead with the elbows. Stop at shoulder height.')),
  ex('st-ub-4', 'main', 3, '10', 60, v('Chest-Supported Rear Delt Raise', 'Dumbbells + chair', 'Sweep out, not up.'), v('Reverse Pec Deck', 'Machine', 'Sweep out, not up.')),
  ex('st-ub-f1', 'finisher', 2, '10', 40, v('Hammer Curl', 'Dumbbells', 'Palms face in. Elbows stay quiet.'), v('Cable Hammer Curl', 'Rope', 'Palms face in. Elbows stay quiet.')),
  ex('st-ub-f2', 'finisher', 2, '12', 40, v('Bench Dip', 'Chair', 'Shoulders stay down. Stop if the front of the shoulder pinches.'), v('Assisted Dip', 'Machine', 'Shoulders stay down through the set.')),
])

const lowerB = workout('st-lower-b', 'Lower B · Hinge Focus', 'Hamstrings, glutes, and hips', 48, 'lift', [
  ex('st-lb-wu1', 'warmup', 1, '8', 20, v('Good Morning', 'Bodyweight', 'Hinge until the hamstrings load.'), v('Good Morning', 'Bodyweight', 'Hinge until the hamstrings load.')),
  ex('st-lb-wu2', 'warmup', 1, '8 / side', 20, v('World’s Greatest Stretch', 'Mat', 'Open the hip and the t-spine.'), v('World’s Greatest Stretch', 'Mat', 'Open the hip and the t-spine.')),
  ex('st-lb-1', 'main', 4, '6', 120, v('Dumbbell Romanian Deadlift', 'Dumbbells', 'Push the floor away as you stand.'), v('Trap Bar Deadlift', 'Trap bar', 'Brace, then stand tall.'), {
    altHome: v('Single-Leg RDL', 'Dumbbell', 'Hips stay square to the floor.'),
    altGym: v('Barbell Deadlift', 'Barbell', 'Bar stays over mid-foot.'),
  }),
  ex('st-lb-2', 'main', 3, '10', 80, v('Hip Thrust on Floor', 'Dumbbell', 'Chin tucked. Pause at lockout.'), v('Barbell Hip Thrust', 'Barbell + bench', 'Chin tucked. Pause at lockout.')),
  ex('st-lb-3', 'main', 3, '10 / side', 70, v('Split Squat', 'Dumbbells', 'Front shin stays mostly vertical.'), v('Bulgarian Split Squat', 'Dumbbells + bench', 'Drop the back knee with control.')),
  ex('st-lb-4', 'main', 3, '12', 50, v('Sliding Hamstring Curl', 'Towel', 'Hips stay high as the heels slide in.'), v('Lying Leg Curl', 'Machine', 'Control the lowering.')),
  ex('st-lb-f1', 'finisher', 2, '12', 40, v('Side-Lying Clamshell', 'Mini band', 'Hips stay stacked.'), v('Cable Kickback', 'Cable', 'Move from the hip, not the low back.')),
  ex('st-lb-f2', 'finisher', 2, '40s', 25, v('Side Plank', 'Mat', 'Keep a long line from head to feet.'), v('Side Plank', 'Mat', 'Keep a long line from head to feet.'), { logKind: 'time' }),
])

const full = workout('st-full', 'Full Body Pump', 'Athletic full-body volume', 45, 'lift', [
  ex('st-fb-wu1', 'warmup', 1, '8', 20, v('Jumping Jack', 'Bodyweight', 'Easy rhythm. Land softly.'), v('Jumping Jack', 'Bodyweight', 'Easy rhythm. Land softly.')),
  ex('st-fb-wu2', 'warmup', 1, '8', 20, v('Inchworm', 'Mat', 'Walk the hands out, then walk them back.'), v('Inchworm', 'Mat', 'Walk the hands out, then walk them back.')),
  ex('st-fb-1', 'main', 3, '8', 80, v('Dumbbell Thruster', 'Dumbbells', 'Squat, then press in one motion.'), v('Barbell Push Press', 'Barbell', 'Dip, then drive the bar overhead.')),
  ex('st-fb-2', 'main', 3, '10', 70, v('Renegade Row', 'Dumbbells', 'Hips stay square. Row one bell at a time.'), v('Seated Cable Row', 'Cable', 'Sit tall and row to the ribs.')),
  ex('st-fb-3', 'main', 3, '10', 70, v('Dumbbell Reverse Lunge', 'Dumbbells', 'Alternate legs each rep.'), v('Smith Machine Reverse Lunge', 'Smith machine', 'Alternate legs each rep.')),
  ex('st-fb-4', 'main', 3, '12', 50, v('Push-Up', 'Bodyweight', 'Full range. Drop to knees if needed.'), v('Cable Fly', 'Cable', 'Soft elbows. Hug the arms together.')),
  ex('st-fb-f1', 'finisher', 2, '40s', 30, v('Farmer Carry', 'Dumbbells', 'Walk tall. Breathe.'), v('Farmer Carry', 'Dumbbells', 'Walk tall. Breathe.'), { logKind: 'time' }),
  ex('st-fb-f2', 'finisher', 2, '12', 30, v('Dead Bug', 'Mat', 'Opposite arm and leg reach long.'), v('Cable Pallof Press', 'Cable', 'Resist the twist.')),
])

export const strengthProgram: ProgramDef = expandProgram({
  id: 'strength',
  name: 'Strength & Muscle',
  shortName: 'Strength',
  tagline: 'Progressive overload, four days plus a pump',
  description:
    'Classic upper/lower strength with a Saturday full-body session. Add a little weight or a rep when last week felt solid.',
  themes: ['Base Strength', 'Add Load', 'Volume Up', 'Peak Week'],
  template: [
    day(0, 'st-upper-a', 'Upper A'),
    day(1, 'st-lower-a', 'Lower A'),
    day(2, null, 'Rest'),
    day(3, 'st-upper-b', 'Upper B'),
    day(4, 'st-lower-b', 'Lower B'),
    day(5, 'st-full', 'Full Body'),
    day(6, null, 'Rest'),
  ],
  bases: [upperA, lowerA, upperB, lowerB, full],
})
