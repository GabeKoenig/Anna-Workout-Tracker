import type { ProgramDef, ProgramId } from '../types'
import { halfProgram } from './half'
import { pilatesProgram } from './pilates'
import { prenatalProgram } from './prenatal'
import { strengthProgram } from './strength'

export const PROGRAMS: ProgramDef[] = [
  prenatalProgram,
  strengthProgram,
  pilatesProgram,
  halfProgram,
]

export const PROGRAM_MAP: Record<ProgramId, ProgramDef> = {
  prenatal: prenatalProgram,
  strength: strengthProgram,
  pilates: pilatesProgram,
  half: halfProgram,
}

export function getProgram(id: ProgramId): ProgramDef {
  return PROGRAM_MAP[id]
}
