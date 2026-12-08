// Web version: webpack picks this file instead of sounds.ts, so react-native-sound is never bundled for web
import completeSoundUrl from '../assets/complete.mp3'

const completeSound = new Audio(completeSoundUrl)

export const playCompleteSound = () => {
    completeSound.currentTime = 0 // restart if tapped quickly
    completeSound.play().catch(() => {}) // ignore autoplay-blocked errors
}
