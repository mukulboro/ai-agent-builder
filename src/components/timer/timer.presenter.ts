import { useEffect, useState } from "react"

const useTimer = () => {
    const [sessionTime, setSessionTime] = useState(0)

    useEffect(() => {
        const interval = setInterval(() => {
          setSessionTime((prev) => prev + 1)
        }, 1000)
        return () => clearInterval(interval)
      }, [])

  return {sessionTime,setSessionTime}
}

export default useTimer