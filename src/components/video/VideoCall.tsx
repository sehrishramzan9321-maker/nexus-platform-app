import React, { useState } from "react";
import { Button } from "../ui/Button";

const VideoCall: React.FC = () => {
  const [isCalling, setIsCalling] = useState(false);
  const [videoOn, setVideoOn] = useState(true);
  const [audioOn, setAudioOn] = useState(true);
  const [screenShare, setScreenShare] = useState(false);

  return (
    <div className="w-full h-full flex flex-col gap-3 text-sm">

      {/* HEADER */}
      <h2 className="font-semibold text-gray-700">📞 Video Call</h2>

      {/* VIDEO SCREEN */}
      <div className="w-full h-32 bg-black rounded-lg flex items-center justify-center text-white text-xs">
        {isCalling ? "Live Video..." : "No Call Active"}
      </div>

      {/* CONTROLS */}
      <div className="grid grid-cols-2 gap-2">

        {!isCalling ? (
          <Button size="xs" onClick={() => setIsCalling(true)}>
            Start
          </Button>
        ) : (
          <Button size="xs" onClick={() => setIsCalling(false)}>
            End
          </Button>
        )}

        <Button size="xs" onClick={() => setVideoOn(!videoOn)}>
          {videoOn ? "Video Off" : "Video On"}
        </Button>

        <Button size="xs" onClick={() => setAudioOn(!audioOn)}>
          {audioOn ? "Mute" : "Unmute"}
        </Button>

        <Button size="xs" onClick={() => setScreenShare(!screenShare)}>
          {screenShare ? "Stop Share" : "Share"}
        </Button>

      </div>
    </div>
  );
};

export default VideoCall;