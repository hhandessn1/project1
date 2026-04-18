import React from "react"
import { Plyr } from "plyr-react"
import "plyr-react/plyr.css"

export default function Movie() {
    return (
        <div style={{width: "880px", margin: "0 auto"}}>
            <Plyr
                source={{
                  type: "video",
                  sources: [
                    {
                        src: `http://localhost:3000/movies/` +id
                    }
                  ],
                  poster: "http://localhost:3000/posters/poster.jpg" 
                }}
                options={{
                    controls: ["play", "progress", "current-time", "mute", "volume", "fullscreen", "settings"]
                }}
            />
        </div>
    )
}