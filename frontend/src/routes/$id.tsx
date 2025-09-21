import { createFileRoute, redirect } from '@tanstack/react-router'
import { z } from 'zod'

const URL: string = import.meta.env.VITE_URL ?? 'http://localhost:3000/create'
export const Route = createFileRoute('/$id')({
  component: UrlID,
  beforeLoad: async ({ params }) => {
    const response = await fetch(`${URL}/${params.id}`)
    const { data } = await response.json()
    const isUrl = z.url()

    if (z.safeParse(isUrl, data).success) {
      redirect({
        href: data,
        throw: true,
      })
    }
  },
})

function UrlID() {
  return
}
