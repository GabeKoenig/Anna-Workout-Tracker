import type { ProgramDef } from '../types'
import { day, ex, expandProgram, v, workout } from './helpers'

const easy = workout(
  'hm-easy',
  'Easy Run + Mobility',
  'Aerobic base and hips',
  40,
  'run',
  [
    ex('hm-e-wu1', 'warmup', 1, '5 min', 0, v('Walk to Easy Jog', 'Outdoors', 'Start slower than you think.'), v('Walk to Easy Jog', 'Treadmill', 'Start slower than you think.'), { logKind: 'time' }),
    ex('hm-e-1', 'main', 1, '3 mi', 0, v('Easy Run', 'Outdoors', 'You should be able to speak in full sentences.'), v('Easy Run', 'Treadmill', 'You should be able to speak in full sentences.'), { logKind: 'run' }),
    ex('hm-e-2', 'main', 1, '6 / side', 15, v('Leg Swings', 'Chair', 'Hold the chair. Swing from the hip.'), v('Leg Swings', 'Bodyweight', 'Hold a wall. Swing from the hip.')),
    ex('hm-e-f1', 'finisher', 1, '30s / side', 10, v('Chair Hip Flexor Stretch', 'Chair', 'Rear foot on the chair. Tuck the pelvis before you shift forward.'), v('Couch Stretch', 'Bench', 'Tuck the pelvis before you shift forward.'), { logKind: 'time' }),
    ex('hm-e-f2', 'finisher', 1, '40s', 0, v('Foam Roller Calves', 'Foam roller', 'Slow rolls. Pause on tender spots without forcing.'), v('Figure-Four Stretch', 'Mat', 'Keep the breath easy.'), { logKind: 'time' }),
  ],
)

const strength = workout('hm-str', 'Runner Strength', 'Single-leg strength and trunk', 42, 'lift', [
  ex('hm-s-wu1', 'warmup', 1, '8 / side', 15, v('Walking Lunge', 'Bodyweight', 'Tall posture. Soft landings.'), v('Walking Lunge', 'Bodyweight', 'Tall posture. Soft landings.')),
  ex('hm-s-wu2', 'warmup', 1, '10', 15, v('A-Skip', 'Bodyweight', 'Quick feet, tall hips.'), v('A-Skip', 'Track or turf', 'Quick feet, tall hips.')),
  ex('hm-s-1', 'main', 3, '8 / side', 70, v('Rear-Foot Elevated Split Squat', 'Chair', 'Drop straight down. Front heel stays planted.'), v('Bulgarian Split Squat', 'Dumbbells + bench', 'Drop straight down. Front heel stays planted.'), {
    altHome: v('10 lb Reverse Lunge', '10 lb DBs', 'Step back and drive through the front foot.'),
    altGym: v('Walking Lunge', 'Dumbbells', 'Long stride, quiet torso.'),
  }),
  ex('hm-s-2', 'main', 3, '8', 70, v('Single-Leg RDL', '10 lb DBs', 'Hold the pair of 10s. Hips stay square. Reach the free heel back.'), v('Barbell RDL', 'Barbell', 'Hips back. Bar stays close.')),
  ex('hm-s-3', 'main', 3, '10', 50, v('Calf Raise', 'Chair', 'Hold the chair. Pause at the top and the bottom.'), v('Standing Calf Raise', 'Machine', 'Pause at the top and the bottom.')),
  ex('hm-s-4', 'main', 3, '10 / side', 45, v('Side Plank with Hip Dip', 'Mat', 'Move slowly. Keep the waist long.'), v('Cable Chop', 'Cable', 'Rotate through the trunk, not the arms.')),
  ex('hm-s-f1', 'finisher', 2, '12', 30, v('Band Lateral Walk', 'Band', 'Stay low. Knees track over toes.'), v('Hip Abduction Machine', 'Machine', 'Stay tall through the spine.')),
  ex('hm-s-f2', 'finisher', 1, '30s / side', 15, v('Soleus Stretch', 'Wall', 'Back knee bent, heel down.'), v('Soleus Stretch', 'Wall', 'Back knee bent, heel down.'), { logKind: 'time' }),
])

const tempo = workout(
  'hm-tempo',
  'Tempo + Strides',
  'Comfortably hard running',
  38,
  'run',
  [
    ex('hm-t-wu1', 'warmup', 1, '8 min', 0, v('Easy Jog', 'Outdoors', 'Build into the tempo gradually.'), v('Easy Jog', 'Treadmill', 'Build into the tempo gradually.'), { logKind: 'time' }),
    ex('hm-t-1', 'main', 1, '2 mi', 60, v('Tempo Run', 'Outdoors', 'Comfortably hard. Short sentences only.'), v('Tempo Run', 'Treadmill', 'Comfortably hard. Short sentences only.'), { logKind: 'run' }),
    ex('hm-t-2', 'main', 4, '20s', 40, v('Stride', 'Outdoors', 'Fast and relaxed. Full recovery between.'), v('Stride', 'Treadmill or track', 'Fast and relaxed. Full recovery between.'), { logKind: 'time' }),
    ex('hm-t-f1', 'finisher', 1, '5 min', 0, v('Easy Jog or Walk', 'Outdoors', 'Let the heart rate settle.'), v('Easy Jog or Walk', 'Treadmill', 'Let the heart rate settle.'), { logKind: 'time' }),
    ex('hm-t-f2', 'finisher', 1, '30s / side', 10, v('Hip Flexor Stretch', 'Mat', 'Squeeze the back glute.'), v('Hip Flexor Stretch', 'Mat', 'Squeeze the back glute.'), { logKind: 'time' }),
  ],
)

const durability = workout('hm-dur', 'Durability Strength', 'Hips, calves, and posture for miles', 40, 'lift', [
  ex('hm-d-wu1', 'warmup', 1, '8', 15, v('Banded Glute Bridge March', 'Band + mat', 'Keep the hips level as you march.'), v('Glute Bridge March', 'Mat', 'Keep the hips level as you march.')),
  ex('hm-d-1', 'main', 3, '8', 70, v('50 lb Goblet Squat', '50 lb DB', 'Hold the single 50 at your chest. Sit between the heels.'), v('Front Squat', 'Barbell + rack', 'Elbows high. Sit between the heels.'), {
    altHome: v('Chair Step-Up', 'Chair', 'Drive through the whole front foot.'),
    altGym: v('Leg Press', 'Leg press', 'Control the descent.'),
  }),
  ex('hm-d-2', 'main', 3, '10', 60, v('50 lb Hip Thrust', '50 lb DB + mat', 'Shoulders on the mat. Rest the 50 on the hips and pause at the top.'), v('Hip Thrust Machine', 'Hip thrust machine', 'Pause and squeeze at the top.')),
  ex('hm-d-3', 'main', 3, '8 / side', 50, v('Single-Leg Calf Raise', 'Chair', 'Full range. Hold the chair.'), v('Seated Calf Raise', 'Machine', 'Full range, slow lower.')),
  ex('hm-d-4', 'main', 3, '10', 45, v('Band Pull-Apart', 'Band', 'Shoulders stay down.'), v('Cable Face Pull', 'Cable', 'Shoulders stay down.')),
  ex('hm-d-f1', 'finisher', 2, '30s', 20, v('Dead Bug', 'Mat', 'Low back stays heavy.'), v('Dead Bug', 'Mat', 'Low back stays heavy.'), { logKind: 'time' }),
  ex('hm-d-f2', 'finisher', 1, '40s', 10, v('Pigeon Stretch', 'Mat', 'Keep the front shin comfortable.'), v('Pigeon Stretch', 'Mat', 'Keep the front shin comfortable.'), { logKind: 'time' }),
])

const long = workout(
  'hm-long',
  'Long Run',
  'Time on feet for race durability',
  55,
  'run',
  [
    ex('hm-l-wu1', 'warmup', 1, '6 min', 0, v('Easy Jog', 'Outdoors', 'Settle into a patient rhythm.'), v('Easy Jog', 'Treadmill', 'Settle into a patient rhythm.'), { logKind: 'time' }),
    ex('hm-l-1', 'main', 1, '4 mi', 0, v('Long Run', 'Outdoors', 'Easy effort. Practice fueling if you will on race day.'), v('Long Run', 'Treadmill', 'Easy effort. Practice fueling if you will on race day.'), { logKind: 'run' }),
    ex('hm-l-f1', 'finisher', 1, '5 min', 0, v('Walk Cooldown', 'Outdoors', 'Let the legs unwind.'), v('Walk Cooldown', 'Treadmill', 'Let the legs unwind.'), { logKind: 'time' }),
    ex('hm-l-f2', 'finisher', 1, '40s / side', 10, v('Standing Quad Stretch', 'Chair', 'Hold the chair. Knees together. Tuck the pelvis.'), v('Standing Quad Stretch', 'Wall', 'Knees together. Tuck the pelvis.'), { logKind: 'time' }),
    ex('hm-l-f3', 'finisher', 1, '40s', 0, v('Foam Roller Quads', 'Foam roller', 'Slow rolls after the walk cooldown.'), v('Child’s Pose', 'Mat', 'Breathe into the back ribs.'), { logKind: 'time' }),
  ],
)

export const halfProgram: ProgramDef = expandProgram({
  id: 'half',
  name: 'Strength + Half Marathon Prep',
  shortName: 'Half Prep',
  tagline: 'Durability lifting plus structured weekly runs',
  description:
    'Two runner-specific strength days, an easy run, a tempo with strides, and a weekly long run that builds across the block.',
  themes: ['Base Miles', 'Build', 'Sharpen', 'Peak Long Run'],
  template: [
    day(0, 'hm-easy', 'Easy Run'),
    day(1, 'hm-str', 'Runner Strength'),
    day(2, 'hm-tempo', 'Tempo + Strides'),
    day(3, null, 'Rest'),
    day(4, 'hm-dur', 'Durability'),
    day(5, 'hm-long', 'Long Run'),
    day(6, null, 'Rest'),
  ],
  bases: [easy, strength, tempo, durability, long],
})
