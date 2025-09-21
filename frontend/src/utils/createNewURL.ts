import { z } from 'zod'

export const createNewURL = async (body: { url: string }) => {
  const URL: string = import.meta.env.VITE_URL ?? 'http://localhost:3000/create'

  if (!body.url) {
    return
  }
  const urlSchema = z.object({
    url: z.url(),
  })

  const isValid = z.safeParse(urlSchema, body)

  if (!isValid.success) {
    return
  }

  const stringfy = JSON.stringify(body)
  const result = await fetch(URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: stringfy,
  })

  return result.json()
}
