import type { RGBArray } from "../../model/types/RGBArray"
import { Segment } from "./components/Segment"

export interface PreviewProps {
    ledsState: RGBArray[];
    segments: number[];
}

export const Preview: React.FC<PreviewProps> = ({ledsState, segments}) => {
    return (
        <div style={{display: "flex", justifyContent: "center", width: "100%", paddingTop: 40}}>
            <div style={{display: "flex"}}>
                <Segment data={ledsState} start={segments[1]} end={segments[2]} row={false} reverse/>
                <div style={{display: "flex", flexDirection: "column", justifyContent: "space-between"}}>
                    <Segment data={ledsState} start={segments[2]} end={segments[3]} row/>
                    <Segment data={ledsState} start={segments[0]} end={segments[1]} row  reverse/>
                </div>
                <Segment data={ledsState} start={segments[3]} end={segments[4]} row={false} />
            </div>
        </div>
    )
}