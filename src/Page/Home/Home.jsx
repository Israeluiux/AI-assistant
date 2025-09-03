import { useState } from "react"
import ReactMArkdown from 'react-markdown'

export default function Home() {
    const [input, setInput] = useState('')
    const [answer, setAnswer] = useState()
    const [history, setHistory] = useState([])

    

    const handleSubmit = async (e) => {
        e.preventDefault()
        console.log(input)
        const allmessages = {
        "role": "user",
        "content": input
       }
       let updatedhistory = [...history, allmessages]
       setHistory([...history, allmessages])

        const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
        method: "POST",
         headers: {
                "Authorization": `Bearer ${import.meta.env.VITE_API_KEY}`,
                "HTTP-Referer": "<YOUR_SITE_URL>", // Optional. Site URL for rankings on openrouter.ai.
                "X-Title": "<YOUR_SITE_NAME>", // Optional. Site title for rankings on openrouter.ai.
                "Content-Type": "application/json"
          },
        body: JSON.stringify({
            "model": "deepseek/deepseek-chat-v3.1:free",
            "messages": updatedhistory
            })
        });
        let thedata = await response.json()
        // console.log(thedata)
        setAnswer(thedata.choices[0].message.content)
        setHistory((prevdata) => ([...prevdata, thedata.choices[0].message]))
    }

    return (
        <>
        <h1>Our AI prompt</h1>
        <form onSubmit={handleSubmit}>
            <input type="text"
             placeholder="type your prompt here"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            />
            <button type="submit">Send</button>
        </form>
        <p><ReactMArkdown>{answer}</ReactMArkdown></p>
        
        </>
    )
}