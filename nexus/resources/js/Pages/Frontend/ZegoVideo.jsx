import { useEffect, useRef } from "react";
import { ZegoUIKitPrebuilt } from "@zegocloud/zego-uikit-prebuilt";
import AdminLayout from "@/Layouts/AdminLayout";

const ZegoVideo = ({ userName }) => {
  const rootRef = useRef(null);

  useEffect(() => {
    const getUrlParams = (url) => {
      let urlStr = url.split("?")[1];
      const urlSearchParams = new URLSearchParams(urlStr);
      const result = Object.fromEntries(urlSearchParams.entries());
      return result;
    };

    const roomID =
      getUrlParams(window.location.href)["roomID"] ||
      Math.floor(Math.random() * 10000) + "";
    const userID = Math.floor(Math.random() * 10000) + "";

    const appID = 713332947;
    const serverSecret = "1d862a268ae998e8ce741391153d32a7";

    const kitToken = ZegoUIKitPrebuilt.generateKitTokenForTest(
      appID,
      serverSecret,
      roomID,
      userID,
      userName || `user_${userID}`
    );

    const zp = ZegoUIKitPrebuilt.create(kitToken);

    zp.joinRoom({
      container: rootRef.current,
      sharedLinks: [
        {
          name: "Personal link",
          url:
            window.location.protocol +
            "//" +
            window.location.host +
            window.location.pathname +
            "?roomID=" +
            roomID,
        },
      ],
      scenario: {
        mode: ZegoUIKitPrebuilt.VideoConference,
      },
      turnOnMicrophoneWhenJoining: true,
      turnOnCameraWhenJoining: true,
      showMyCameraToggleButton: true,
      showMyMicrophoneToggleButton: true,
      showAudioVideoSettingsButton: true,
      showScreenSharingButton: true,
      showTextChat: true,
      showUserList: true,
      maxUsers: 10,
      layout: "Auto",
      showLayoutButton: false,
    });
  }, [userName]);

  return (
    
    <div className="w-full h-[80vh] rounded-md flex items-center justify-center ">
      <div
        ref={rootRef}
        className="w-full h-full transform scale-[1.05] rounded-xl shadow-lg overflow-hidden"
      />
    </div>
    
  );
};

export default ZegoVideo;
