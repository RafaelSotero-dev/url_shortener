import { useMutation } from '@tanstack/react-query'
import { Button } from './components/Button'
import { Input } from './components/Input'
import { useState } from 'react'
import { createNewURL } from './utils/createNewURL'
import { Link } from '@tanstack/react-router'

function App() {
  const [inputValue, setInputValue] = useState<string>('')
  const [shortenedUrl, setShortenedUrl] = useState<string>('')
  const body = {
    url: inputValue,
  }

  const currentURL = window.location.href

  const { mutateAsync: createURL } = useMutation({
    mutationFn: createNewURL,
    onSuccess(data) {
      if (data) {
        const { data: response } = data
        setShortenedUrl(`${currentURL}${response}`)
      }
    },
  })

  const handlerButton = async () => {
    await createURL(body)
    setInputValue('')
  }

  return (
    <main className="h-screen w-screen flex flex-col items-center justify-center bg-[#d3d3d3] p-20 py-32">
      <section className="flex flex-col items-center gap-4 flex-1 w-[60%]">
        <h1 className="text-4xl font-bold">URL Shortener</h1>
        <p>Welcome to the URL Shortener application!</p>
        <Input
          placeholder="Coloque aqui a sua URL"
          value={inputValue}
          className="border-[#d3d3d3] focus:border-[#a9a9a9] dark:focus:border-[#a9a9a9] shadow-md"
          onChange={(e) => setInputValue(e.target.value)}
        />
        <Button
          onClick={handlerButton}
          className="bg-amber-600 cursor-pointer w-full h-[2rem] p-4 flex items-center justify-center rounded-[8px] font-bold hover:bg-amber-500 transition-colors"
        >
          Send
        </Button>
        {shortenedUrl && (
          <>
            <div className="flex flex-col">
              <span className="m-auto text-2xl">||</span>
              <span className="m-auto rotate-180">▲</span>
            </div>
            <div className="p-4 bg-gray-400 rounded-[10px]">
              <Link to={shortenedUrl} target="_blank">
                {shortenedUrl}
              </Link>
            </div>
          </>
        )}
      </section>
    </main>
  )
}

export default App
