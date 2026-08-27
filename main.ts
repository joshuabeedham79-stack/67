input.onButtonPressed(Button.A, function () {
    basic.showNumber(8)
    basic.pause(1000)
    basic.showLeds(`
        # . # # #
        # . # . .
        # # # # #
        . . # . #
        # # # . #
        `)
})
input.onGesture(Gesture.Shake, function () {
    basic.showNumber(6)
    basic.pause(1000)
    basic.showNumber(7)
})
