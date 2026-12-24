// Writes docs/pack.schema.json, which editors use to complete and check a pack.json. Run: npm run schema
import { writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { z } from 'zod'
import { Pack } from '../src/shared/format.ts'

export const schema = () =>
  JSON.stringify({ title: 'Island Studio add-on', ...z.toJSONSchema(Pack, { io: 'input' }) }, null, 2) + '\n'
if (process.argv[1]?.endsWith('schema.ts'))
  writeFileSync(join(import.meta.dirname, '../docs/pack.schema.json'), schema())
