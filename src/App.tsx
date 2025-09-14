import { useCallback, useEffect, useState } from "react"
import { Preview } from "./shared/components/Preview/Preview";

const wledAddress = "ws://192.168.0.199/ws"

type RGBArray = [number, number, number];

const segments = [0, 120, 157, 277, 314]

function App() {
  const [ledsState, setLedsState] = useState<RGBArray[]>([]); 

  const onData = useCallback((uint8Array: Uint8Array) => {
    let rgbArray: RGBArray[] = [];
    
    for(let i = 2; i < uint8Array.length; i+=3) {
      rgbArray.push([uint8Array[i], uint8Array[i + 1], uint8Array[i + 2]]);
    }
    setLedsState(rgbArray);
  }, []);

  useEffect(() => {
    const socket = new WebSocket(wledAddress);

    socket.addEventListener("open", () => {
      socket.send(JSON.stringify({lv: true}))

      socket.addEventListener("message", (event) => {
        event.data.arrayBuffer().then((data: ArrayBuffer) => {
          onData(new Uint8Array(data))
        })
      })
    })
  }, []);

  return (
    <Preview ledsState={ledsState} segments={segments}/>
  )
}

export default App
