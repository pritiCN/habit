import { Image } from 'react-native'
import sound from 'react-native-sound'

sound.setCategory('Ambient')

// react-native-sound 0.13 needs a string path, not the number require() returns
const completeSoundUri = Image.resolveAssetSource(require('../assets/complete.mp3'))?.uri ?? ''

const completeSound = new sound(completeSoundUri, (error) => {
    if (error) console.log('Failed to load complete sound', error);
})

export const playCompleteSound = () => {
    completeSound.stop(() => completeSound.play())
}