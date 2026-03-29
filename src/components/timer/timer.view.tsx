import useTimer from "./timer.presenter"

const Timer = () => {
    const {sessionTime} = useTimer()

  return (
    <>
        {sessionTime}s
    </>
  )
}

export default Timer