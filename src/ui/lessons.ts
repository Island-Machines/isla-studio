import { enter } from './projects.ts'
import { attempt, call, get } from './store.ts'

/** Opens a lesson: the project you began, or a fresh one. */
export async function startLesson(ref: string, fresh = false) {
  const lesson = get().all.lessons[ref]
  if (!lesson) return
  const mine = fresh ? undefined : (await attempt(() => call('projects')))?.find((c) => c.lesson === ref)
  await enter(() =>
    mine
      ? call('openProject', mine.path)
      : call('startFrom', ref.split('/')[0], lesson.project, lesson.name, ref),
  )
}
