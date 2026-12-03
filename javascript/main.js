const pageFrame = document.getElementById("pageFrame");
const playerFrame = document.getElementById("playerFrame");
const nowPlayingFrame = document.getElementById("nowPlayingFrame");

let pendingMessage = null;
let playerReady = false;
let nowPlayingReady = false;
let pendingNowPlaying = null;

// BOTTOM PLAYER READY

playerFrame.addEventListener("load", function() {
    playerReady = true;

    if (pendingMessage) {
        playerFrame.contentWindow.postMessage(
            pendingMessage,
            window.location.origin
        );
        pendingMessage = null;
    }
});

// NOW PLAYING PANEL READY

nowPlayingFrame.addEventListener("load", function() {
    nowPlayingReady = true;

    if (pendingNowPlaying) {
        nowPlayingFrame.contentWindow.postMessage(
            pendingNowPlaying,
            window.location.origin
        );
        pendingNowPlaying = null;
    }
});

// RECEIVE MESSAGES

window.addEventListener("message", function(event) {

    if (event.origin !== window.location.origin) return;

    // SEND SONG QUEUE TO PLAYER

    if (event.data.type === "PLAY_QUEUE") {

        if (playerReady) {
            playerFrame.contentWindow.postMessage(
                event.data,
                window.location.origin
            );
        } else {
            pendingMessage = event.data;
        }
    }

    // SEND CURRENT SONG AND PLAYER UPDATES TO SIDE PANEL

    if (
        event.data.type === "NOW_PLAYING" ||
        event.data.type === "PLAYER_STATE" ||
        event.data.type === "PLAYER_PROGRESS"
    ) {

        if (nowPlayingReady) {
            nowPlayingFrame.contentWindow.postMessage(
                event.data,
                window.location.origin
            );
        } else {
            pendingNowPlaying = event.data;
        }
    }

    // SEND SIDE PANEL CONTROLS TO PLAYER

    if (event.data.type === "PLAYER_CONTROL") {

        if (playerReady) {
            playerFrame.contentWindow.postMessage(
                event.data,
                window.location.origin
            );
        }
    }

});