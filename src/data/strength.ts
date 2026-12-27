import type { ProgramDef } from '../types'
import { day, ex, expandProgram, v, workout } from './helpers'

const upperA = workout('st-upper-a', 'Upper A · Push & Pull', 'Chest, back, and shoulders', 48, 'lift', [
  ex('st-ua-wu1', 'warmup', 1, '10', 20, v('Band Pull-Apart', 'Band', 'Keep the ribs down as you open the arms.'), v('Band Pull-Apart', 'Band', 'Keep the ribs down as you open the arms.')),
  ex('st-ua-wu2', 'warmup', 1, '8', 20, v('Foam Roller T-Spine Extension', 'Foam roller', 'Support the head and open the upper back one segment at a time.'), v('Scap Push-Up', 'Mat', 'Move only the shoulder blades.')),
  ex('st-ua-1', 'main', 4, '8', 90, v('10 lb Floor Press', '10 lb DBs + mat', 'Pause when the upper arms touch the floor. Slow the lowering to keep the pair challenging.'), v('Barbell Bench Press', 'Barbell + bench', 'Feet planted. Lower to mid-chest.'), {
    altHome: v('Push-Up', 'Bodyweight', 'Keep a straight line from head to heels.'),
    altGym: v('Machine Chest Press', 'Chest press machine', 'Press without shrugging.'),
  }),
  ex('st-ua-2', 'main', 4, '8', 90, v('One-Arm 50 lb Row', '50 lb DB + chair', 'Brace on the chair. Pull the single 50 lb dumbbell to the hip.'), v('Barbell Bent-Over Row', 'Barbell', 'Hinge, then row to the lower ribs.')),
  ex('st-ua-3', 'main', 3, '10', 70, v('Seated 10 lb Press', '10 lb DBs + chair', 'Sit tall on the chair. Press up without flaring the ribs.'), v('Overhead Press', 'Barbell', 'Squeeze glutes. Bar finishes over mid-foot.')),
  ex('st-ua-4', 'main', 3, '12', 50, v('Band Face Pull', 'Band', 'Thumbs finish by the ears.'), v('Cable Face Pull', 'Cable', 'Thumbs finish by the ears.')),
  ex('st-ua-f1', 'finisher', 2, '12', 40, v('10 lb Curl', '10 lb DBs', 'No swinging. Lower slowly.'), v('EZ-Bar Curl', 'EZ bar', 'No swinging. Lower slowly.')),
  ex('st-ua-f2', 'finisher', 2, '12', 40, v('Two-Hand 10 lb Overhead Extension', '10 lb DBs', 'Hold one or both 10s. Keep elbows pointing forward.'), v('Cable Pushdown', 'Cable', 'Lock the elbows at your sides.')),
])

const lowerA = workout('st-lower-a', 'Lower A · Squat Focus', 'Quads, glutes, and trunk', 50, 'lift', [
  ex('st-la-wu1', 'warmup', 1, '8', 20, v('Chair Box Squat', 'Chair', 'Sit back to the chair, then stand. Chest stays proud.'), v('Bodyweight Squat', 'Bodyweight', 'Sit between the heels. Chest stays proud.')),
  ex('st-la-wu2', 'warmup', 1, '10', 20, v('Banded Glute Bridge', 'Band + mat', 'Pause and squeeze at the top.'), v('Glute Bridge', 'Mat', 'Pause and squeeze at the top.')),
  ex('st-la-1', 'main', 4, '6', 120, v('50 lb Goblet Squat', '50 lb DB', 'Hold the single 50 lb dumbbell at your chest. Elbows inside the knees.'), v('Back Squat', 'Barbell + rack', 'Brace, sit down, drive up.'), {
    altHome: v('Tempo Chair Squat', 'Chair', 'Three seconds down to the chair, one second up.'),
    altGym: v('Leg Press', 'Leg press', 'Keep the whole foot on the platform.'),
  }),
  ex('st-la-2', 'main', 3, '8', 90, v('50 lb Romanian Deadlift', '50 lb DB', 'Hold the 50 lb dumbbell with both hands. Hips back, bell close to the legs.'), v('Romanian Deadlift', 'Barbell', 'Soft knees. Feel the hamstrings load.')),
  ex('st-la-3', 'main', 3, '10 / side', 70, v('Goblet Reverse Lunge', '50 lb DB', 'Hold the 50 at your chest. Drop straight down. Front heel stays heavy.'), v('Walking Lunge', 'Dumbbells', 'Long enough stride to load the glute.')),
  ex('st-la-4', 'main', 3, '12', 50, v('Single-Leg Calf Raise', 'Chair', 'Hold the chair for balance.'), v('Standing Calf Raise', 'Machine', 'Full stretch at the bottom.')),
  ex('st-la-f1', 'finisher', 2, '12', 40, v('Band Lateral Walk', 'Band', 'Stay low. Toes stay forward.'), v('Hip Abduction Machine', 'Machine', 'Pause at the open position.')),
  ex('st-la-f2', 'finisher', 2, '30s', 30, v('Dead Bug', 'Mat', 'Low back stays heavy on the floor.'), v('Cable Crunch', 'Cable', 'Curl the ribs toward the pelvis. No yanking.'), { logKind: 'time' }),
])

const upperB = workout('st-upper-b', 'Upper B · Width & Arms', 'Lats, delts, and arms', 46, 'lift', [
  ex('st-ub-wu1', 'warmup', 1, '8', 20, v('Band Straight-Arm Pulldown', 'Band', 'Anchor the band high. Keep ribs down as the arms sweep.'), v('Straight-Arm Pulldown', 'Cable', 'Keep ribs down as the arms sweep.')),
  ex('st-ub-wu2', 'warmup', 1, '10', 20, v('Arm Circles', 'Bodyweight', 'Start small, then open the range.'), v('Arm Circles', 'Bodyweight', 'Start small, then open the range.')),
  ex('st-ub-1', 'main', 4, '8', 90, v('Band Lat Pulldown', 'Band', 'Kneel or sit tall. Pull elbows to the ribs.'), v('Lat Pulldown', 'Cable', 'Pull to the collarbone.'), {
    altHome: v('One-Arm 50 lb Row', '50 lb DB + chair', 'Brace on the chair and row the 50.'),
    altGym: v('Assisted Pull-Up Machine', 'Assisted pull-up', 'Full hang, then pull the chest up.'),
  }),
  ex('st-ub-2', 'main', 3, '10', 70, v('Incline Push-Up', 'Chair', 'Hands on the chair. Lower the chest between the hands.'), v('Incline Dumbbell Press', 'Dumbbells + bench', 'Lower with control to the upper chest.')),
  ex('st-ub-3', 'main', 3, '12', 50, v('10 lb Lateral Raise', '10 lb DBs', 'Lead with the elbows. Stop at shoulder height.'), v('Cable Lateral Raise', 'Cable', 'Lead with the elbows. Stop at shoulder height.')),
  ex('st-ub-4', 'main', 3, '10', 60, v('Chair-Supported Rear Delt Raise', '10 lb DBs + chair', 'Chest on the chair back. Sweep out, not up.'), v('Reverse Pec Deck', 'Machine', 'Sweep out, not up.')),
  ex('st-ub-f1', 'finisher', 2, '10', 40, v('10 lb Hammer Curl', '10 lb DBs', 'Palms face in. Elbows stay quiet.'), v('Cable Hammer Curl', 'Cable rope', 'Palms face in. Elbows stay quiet.')),
  ex('st-ub-f2', 'finisher', 2, '12', 40, v('Chair Dip', 'Chair', 'Hands on the sturdy chair. Shoulders stay down.'), v('Assisted Dip Machine', 'Dip machine', 'Shoulders stay down through the set.')),
])

const lowerB = workout('st-lower-b', 'Lower B · Hinge Focus', 'Hamstrings, glutes, and hips', 48, 'lift', [
  ex('st-lb-wu1', 'warmup', 1, '8', 20, v('Band Good Morning', 'Band', 'Hinge until the hamstrings load.'), v('Good Morning', 'Barbell', 'Hinge until the hamstrings load.')),
  ex('st-lb-wu2', 'warmup', 1, '8 / side', 20, v('World’s Greatest Stretch', 'Mat', 'Open the hip and the t-spine.'), v('World’s Greatest Stretch', 'Mat', 'Open the hip and the t-spine.')),
  ex('st-lb-1', 'main', 4, '6', 120, v('50 lb Romanian Deadlift', '50 lb DB', 'Two-hand hold. Push the floor away as you stand.'), v('Barbell Deadlift', 'Barbell', 'Bar stays over mid-foot.'), {
    altHome: v('Single-Leg RDL', '10 lb DBs', 'Hold the pair of 10s. Hips stay square to the floor.'),
    altGym: v('Kettlebell Deadlift', 'Kettlebell', 'Hinge, then stand tall.'),
  }),
  ex('st-lb-2', 'main', 3, '10', 80, v('50 lb Floor Hip Thrust', '50 lb DB + mat', 'Shoulders on the mat. Rest the 50 on the hips. Chin tucked, pause at lockout.'), v('Barbell Hip Thrust', 'Barbell + bench', 'Chin tucked. Pause at lockout.')),
  ex('st-lb-3', 'main', 3, '10 / side', 70, v('Chair Split Squat', 'Chair + 10 lb DBs', 'Hold the 10s. Front shin stays mostly vertical.'), v('Bulgarian Split Squat', 'Dumbbells + bench', 'Drop the back knee with control.')),
  ex('st-lb-4', 'main', 3, '12', 50, v('Foam Roller Hamstring Curl', 'Foam roller + mat', 'Heels on the roller. Hips stay high as you curl in.'), v('Lying Leg Curl', 'Leg curl machine', 'Control the lowering.')),
  ex('st-lb-f1', 'finisher', 2, '12', 40, v('Banded Clamshell', 'Band + mat', 'Hips stay stacked.'), v('Cable Kickback', 'Cable', 'Move from the hip, not the low back.')),
  ex('st-lb-f2', 'finisher', 2, '40s', 25, v('Side Plank', 'Mat', 'Keep a long line from head to feet.'), v('Side Plank', 'Mat', 'Keep a long line from head to feet.'), { logKind: 'time' }),
])

const full = workout('st-full', 'Full Body Pump', 'Athletic full-body volume', 45, 'lift', [
  ex('st-fb-wu1', 'warmup', 1, '8', 20, v('Jumping Jack', 'Bodyweight', 'Easy rhythm. Land softly.'), v('Jumping Jack', 'Bodyweight', 'Easy rhythm. Land softly.')),
  ex('st-fb-wu2', 'warmup', 1, '8', 20, v('Inchworm', 'Mat', 'Walk the hands out, then walk them back.'), v('Inchworm', 'Mat', 'Walk the hands out, then walk them back.')),
  ex('st-fb-1', 'main', 3, '8', 80, v('50 lb Goblet Thruster', '50 lb DB', 'Hold the 50 at your chest. Squat, then press in one motion.'), v('Barbell Push Press', 'Barbell', 'Dip, then drive the bar overhead.')),
  ex('st-fb-2', 'main', 3, '10', 70, v('Renegade Row', '10 lb DBs + mat', 'Hold the pair of 10s. Hips stay square. Row one bell at a time.'), v('Seated Cable Row', 'Cable', 'Sit tall and row to the ribs.')),
  ex('st-fb-3', 'main', 3, '10', 70, v('10 lb Reverse Lunge', '10 lb DBs', 'Alternate legs each rep.'), v('Dumbbell Reverse Lunge', 'Dumbbells', 'Alternate legs each rep.')),
  ex('st-fb-4', 'main', 3, '12', 50, v('Push-Up', 'Bodyweight', 'Full range. Drop to knees if needed.'), v('Cable Fly', 'Cable', 'Soft elbows. Hug the arms together.')),
  ex('st-fb-f1', 'finisher', 2, '40s', 30, v('Suitcase Carry', '50 lb DB', 'Hold the single 50 on one side. Walk tall and switch halfway.'), v('Farmer Carry', 'Dumbbells', 'Walk tall. Breathe.'), { logKind: 'time' }),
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
