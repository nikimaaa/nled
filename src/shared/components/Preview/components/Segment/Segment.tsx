import { useMemo } from "react"

interface SegmentProps {
    data: number[][],
    start: number,
    end: number,
    row: boolean,
    reverse?: boolean
}

export const Segment: React.FC<SegmentProps> = ({data, start, end, row, reverse = false}) => {
    const elements = useMemo<React.ReactNode[]>(() => {
        if(data.length === 0) {
            return [];
        }
        let elements: React.ReactNode[] = [];
        if(!reverse) {
            for(let i = start; i < end; i++) {
                const rgbArray = data[i];
                elements.push(
                    <div key={i} style={{background: `rgb(${rgbArray[0]}, ${rgbArray[1]}, ${rgbArray[2]})`, height: 5, width: 5}}></div>
                )
            }
        } else {
            for(let i = end; i > start; i--) {
                const rgbArray = data[i];
                console.log(i, rgbArray)
                elements.push(
                    <div key={i} style={{background: `rgb(${rgbArray[0]}, ${rgbArray[1]}, ${rgbArray[2]})`, height: 5, width: 5}}></div>
                )
            }
        }
        return elements;
    }, [data, reverse]);

    return (
        <div style={{display: row ? "flex" : "block"}}>
            {elements}
        </div>
    )
}