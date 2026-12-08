import sound from 'react-native-sound'

sound.setCategory('Ambient')

const completeSound = new sound(require('../assets/complete.mp3'), (error) => {
    if (error) console.log('Failed to load complete sound', error);
})

export const playCompleteSound = () => {
    completeSound.stop(() => completeSound.play())
}