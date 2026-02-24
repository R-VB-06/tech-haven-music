
import { createRoot } from "react-dom/client";
import App from "./App";
import AuthContext from "./Context/AuthContext";
import UserContext from "./Context/UserContext";
import AlbumContext from "./Context/AlbumContext";
import AudioPlayerContext from "./Context/AudioPlayerContext";

createRoot(document.getElementById("root")).render(<AuthContext>
    <UserContext>
        <AlbumContext>
            <AudioPlayerContext>
                <App/>
            </AudioPlayerContext>
        </AlbumContext>
    </UserContext>
    </AuthContext>)