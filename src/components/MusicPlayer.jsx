import { useState, useRef } from "react";
import { Music, PauseCircle } from "lucide-react";

const MusicPlayer = () => {
    const [isPlaying, setIsPlaying] = useState(false);
    const audioRef = useRef(null);

    const togglePlay = () => {
        if (audioRef.current) {
            if (isPlaying) {
                audioRef.current.pause();
            } else {
                audioRef.current.play().catch(e => console.log("Audio playback failed", e));
            }
            setIsPlaying(!isPlaying);
        }
    };

    return (
        <div className="fixed bottom-6 left-6 z-50">
            <button
                onClick={togglePlay}
                className="p-3 bg-white/50 backdrop-blur-md rounded-full text-rose hover:bg-white/80 transition-all shadow-md"
            >
                {isPlaying ? <PauseCircle size={24} /> : <Music size={24} />}
            </button>
            <audio ref={audioRef} loop>
                <source src="https://cdn.pixabay.com/download/audio/2022/05/27/audio_1808fbf07a.mp3?filename=lofi-study-112762.mp3" type="audio/mpeg" />
                Your browser does not support the audio element.
            </audio>
        </div>
    );
};

export default MusicPlayer;
