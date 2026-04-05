import { useEffect, useRef, useState } from 'react'
import * as PIXI from 'pixi.js'

const SPEED = 5
const PROXIMITY_RADIUS = 100

function createAvatar(app, type) {
    const g = new PIXI.Graphics()

    if (type === 'boy') {
        // Shadow
        g.ellipse(0, 42, 14, 5)
        g.fill({ color: 0x000000, alpha: 0.2 })
        // Legs
        g.roundRect(-10, 22, 8, 18, 3)
        g.fill(0x4a3728)
        g.roundRect(2, 22, 8, 18, 3)
        g.fill(0x4a3728)
        // Body
        g.roundRect(-13, 2, 26, 22, 5)
        g.fill(0x4a90d9)
        // Arms
        g.roundRect(-20, 4, 8, 16, 3)
        g.fill(0x4a90d9)
        g.roundRect(12, 4, 8, 16, 3)
        g.fill(0x4a90d9)
        // Neck
        g.roundRect(-5, -2, 10, 8, 2)
        g.fill(0xf5c5a3)
        // Head
        g.roundRect(-14, -28, 28, 26, 8)
        g.fill(0xf5c5a3)
        // Hair
        g.roundRect(-14, -28, 28, 10, 8)
        g.fill(0x8B4513)
        g.rect(-14, -22, 28, 4)
        g.fill(0x8B4513)
        // Eyes
        g.roundRect(-9, -20, 6, 7, 2)
        g.fill(0xffffff)
        g.roundRect(3, -20, 6, 7, 2)
        g.fill(0xffffff)
        g.circle(-6, -17, 2.5)
        g.fill(0x333333)
        g.circle(6, -17, 2.5)
        g.fill(0x333333)
        g.circle(-5, -18, 1)
        g.fill(0xffffff)
        g.circle(7, -18, 1)
        g.fill(0xffffff)
        // Smile
        g.arc(0, -11, 5, 0.2, Math.PI - 0.2)
        g.stroke({ width: 1.5, color: 0xcc8866 })
        // Shoes
        g.roundRect(-12, 38, 10, 6, 3)
        g.fill(0x222222)
        g.roundRect(2, 38, 10, 6, 3)
        g.fill(0x222222)

    } else {
        // Shadow
        g.ellipse(0, 42, 14, 5)
        g.fill({ color: 0x000000, alpha: 0.2 })
        // Dress/Skirt
        g.roundRect(-14, 8, 28, 30, 6)
        g.fill(0xff85a1)
        // Legs
        g.roundRect(-8, 34, 6, 10, 3)
        g.fill(0xf5c5a3)
        g.roundRect(2, 34, 6, 10, 3)
        g.fill(0xf5c5a3)
        // Body top
        g.roundRect(-11, 2, 22, 16, 5)
        g.fill(0xff85a1)
        // Arms
        g.roundRect(-18, 4, 8, 14, 3)
        g.fill(0xf5c5a3)
        g.roundRect(10, 4, 8, 14, 3)
        g.fill(0xf5c5a3)
        // Neck
        g.roundRect(-4, -2, 8, 7, 2)
        g.fill(0xf5c5a3)
        // Head
        g.roundRect(-13, -28, 26, 26, 8)
        g.fill(0xf5c5a3)
        // Hair back
        g.roundRect(-13, -28, 26, 14, 8)
        g.fill(0xffcc44)
        g.rect(-13, -18, 26, 4)
        g.fill(0xffcc44)
        // Hair sides
        g.roundRect(-16, -24, 5, 20, 4)
        g.fill(0xffcc44)
        g.roundRect(11, -24, 5, 20, 4)
        g.fill(0xffcc44)
        // Hair bow
        g.circle(0, -30, 8)
        g.fill(0xff4466)
        g.circle(-8, -28, 5)
        g.fill(0xff4466)
        g.circle(8, -28, 5)
        g.fill(0xff4466)
        // Eyes
        g.roundRect(-8, -20, 5, 7, 2)
        g.fill(0xffffff)
        g.roundRect(3, -20, 5, 7, 2)
        g.fill(0xffffff)
        g.circle(-5.5, -17, 2.5)
        g.fill(0x664422)
        g.circle(5.5, -17, 2.5)
        g.fill(0x664422)
        g.circle(-4.5, -18, 1)
        g.fill(0xffffff)
        g.circle(6.5, -18, 1)
        g.fill(0xffffff)
        // Blush
        g.circle(-9, -12, 4)
        g.fill({ color: 0xff9999, alpha: 0.5 })
        g.circle(9, -12, 4)
        g.fill({ color: 0xff9999, alpha: 0.5 })
        // Smile
        g.arc(0, -10, 4, 0.2, Math.PI - 0.2)
        g.stroke({ width: 1.5, color: 0xcc6688 })
        // Shoes
        g.roundRect(-10, 42, 9, 5, 3)
        g.fill(0xff4466)
        g.roundRect(1, 42, 9, 5, 3)
        g.fill(0xff4466)
    }

    return app.renderer.generateTexture(g)
}

function Game({ socket, playerName }) {
    const pixiContainer = useRef(null)
    const playersRef = useRef({})
    const myIdRef = useRef(null)
    const keysRef = useRef({})
    const nearbyRef = useRef(null)
    const texturesRef = useRef(null)
    const [nearbyUser, setNearbyUser] = useState(null)
    const [messages, setMessages] = useState([])
    const [inputMsg, setInputMsg] = useState('')

    useEffect(() => {
        const app = new PIXI.Application()

        app.init({
            width: window.innerWidth,
            height: window.innerHeight,
            backgroundColor: 0x1a1a2e,
            resolution: 1,
        }).then(() => {
            pixiContainer.current.appendChild(app.canvas)
            app.canvas.style.display = 'block'

            // Generate avatar textures
            texturesRef.current = [
                createAvatar(app, 'boy'),
                createAvatar(app, 'girl')
            ]

            // Grid
            const grid = new PIXI.Graphics()
            for (let x = 0; x <= window.innerWidth; x += 50) {
                grid.moveTo(x, 0).lineTo(x, window.innerHeight)
            }
            for (let y = 0; y <= window.innerHeight; y += 50) {
                grid.moveTo(0, y).lineTo(window.innerWidth, y)
            }
            grid.stroke({ width: 1, color: 0x334466, alpha: 0.6 })
            app.stage.addChild(grid)

            // Join server
            setTimeout(() => {
                myIdRef.current = socket.id
                socket.emit('playerJoined', {
                    x: Math.random() * 500 + 100,
                    y: Math.random() * 400 + 100,
                    name: playerName,
                    avatarIndex: Math.floor(Math.random() * 2)
                })
            }, 300)

            socket.on('connect', () => {
                myIdRef.current = socket.id
            })

            socket.on('updatePlayers', (users) => {
                // Remove disconnected
                Object.keys(playersRef.current).forEach(id => {
                    if (!users[id]) {
                        app.stage.removeChild(playersRef.current[id])
                        delete playersRef.current[id]
                    }
                })

                // Add or update
                Object.values(users).forEach(user => {
                    if (!playersRef.current[user.id]) {
                        const container = new PIXI.Container()
                        const isMe = user.id === (myIdRef.current || socket.id)

                        // Glow ring for self
                        if (isMe) {
                            const glow = new PIXI.Graphics()
                            glow.circle(0, 10, 40)
                            glow.stroke({ width: 3, color: 0x00ff88, alpha: 0.5 })
                            container.addChild(glow)
                            container._glow = glow
                        }

                        // Avatar sprite
                        const texture = texturesRef.current[user.avatarIndex ?? 0]
                        const avatar = new PIXI.Sprite(texture)
                        avatar.anchor.set(0.5)
                        container.addChild(avatar)
                        container._avatar = avatar

                        // Name label
                        const label = new PIXI.Text({
                            text: user.name,
                            style: {
                                fontSize: 12,
                                fill: 0xffffff,
                                fontFamily: 'sans-serif',
                                fontWeight: 'bold',
                                dropShadow: true,
                                dropShadowDistance: 2,
                                dropShadowColor: 0x000000
                            }
                        })
                        label.anchor.set(0.5)
                        label.y = -55
                        container.addChild(label)

                        container.x = user.x
                        container.y = user.y
                        container.zIndex = isMe ? 10 : 1
                        container._walkTime = Math.random() * Math.PI * 2

                        app.stage.addChild(container)
                        playersRef.current[user.id] = container

                    } else {
                        playersRef.current[user.id].x = user.x
                        playersRef.current[user.id].y = user.y
                    }
                })

                // Proximity check
                const myId = myIdRef.current || socket.id
                const me = users[myId]
                if (me) {
                    let closest = null
                    Object.values(users).forEach(user => {
                        if (user.id === myId) return
                        const dx = me.x - user.x
                        const dy = me.y - user.y
                        const dist = Math.sqrt(dx * dx + dy * dy)
                        if (dist < PROXIMITY_RADIUS) closest = user
                    })

                    if (closest?.id !== nearbyRef.current?.id) {
                        nearbyRef.current = closest
                        setNearbyUser(closest)
                        if (!closest) setMessages([])
                    }
                }
            })

            // Keyboard
            window.addEventListener('keydown', e => { keysRef.current[e.key] = true })
            window.addEventListener('keyup', e => { keysRef.current[e.key] = false })

            // Game loop
            app.ticker.add(() => {
                const myId = myIdRef.current || socket.id
                const me = playersRef.current[myId]
                if (!me) return

                let moved = false
                if (keysRef.current['ArrowUp'] || keysRef.current['w']) { me.y -= SPEED; moved = true }
                if (keysRef.current['ArrowDown'] || keysRef.current['s']) { me.y += SPEED; moved = true }
                if (keysRef.current['ArrowLeft'] || keysRef.current['a']) { me.x -= SPEED; moved = true }
                if (keysRef.current['ArrowRight'] || keysRef.current['d']) { me.x += SPEED; moved = true }

                if (moved) socket.emit('playerMoved', { x: me.x, y: me.y })

                // Animate
                Object.values(playersRef.current).forEach(player => {
                    player._walkTime += 0.05

                    if (player._avatar) {
                        if (moved && player === me) {
                            // Walking bounce
                            player._avatar.y = Math.sin(player._walkTime * 8) * 4
                            // Flip on left/right
                            if (keysRef.current['ArrowLeft'] || keysRef.current['a']) {
                                player._avatar.scale.x = -1
                            } else if (keysRef.current['ArrowRight'] || keysRef.current['d']) {
                                player._avatar.scale.x = 1
                            }
                        } else {
                            // Idle bob
                            player._avatar.y = Math.sin(player._walkTime * 2) * 2
                        }
                    }

                    // Glow pulse
                    if (player._glow) {
                        player._glow.alpha = 0.3 + Math.sin(player._walkTime * 2) * 0.2
                    }
                })
            })

            socket.on('chatMessage', data => {
                setMessages(prev => [...prev, data])
            })
        })

        return () => {
            try { app.destroy(false) } catch(e) {}
            socket.off('updatePlayers')
            socket.off('chatMessage')
            socket.off('connect')
        }
    }, [])

    const sendMessage = () => {
        if (!inputMsg.trim()) return
        socket.emit('chatMessage', { sender: playerName, text: inputMsg })
        setInputMsg('')
    }

    return (
        <div style={{ position: 'relative', width: '100vw', height: '100vh' }}>
            <div ref={pixiContainer} />

            {nearbyUser && (
                <div style={{
                    position: 'fixed',
                    bottom: 24,
                    right: 24,
                    width: 320,
                    background: 'rgba(10,10,30,0.95)',
                    border: '1px solid #00ff88',
                    borderRadius: 14,
                    padding: 18,
                    color: 'white',
                    fontFamily: 'sans-serif',
                    zIndex: 100,
                    boxShadow: '0 0 20px rgba(0,255,136,0.2)'
                }}>
                    <p style={{ margin: '0 0 12px', color: '#00ff88', fontWeight: 'bold' }}>
                        💬 Connected to {nearbyUser.name}
                    </p>
                    <div style={{
                        height: 180,
                        overflowY: 'auto',
                        marginBottom: 12,
                        paddingBottom: 8,
                        borderBottom: '1px solid #223'
                    }}>
                        {messages.length === 0 && (
                            <p style={{ color: '#555', fontSize: 12 }}>Say hello! 👋</p>
                        )}
                        {messages.map((msg, i) => (
                            <p key={i} style={{ margin: '4px 0', fontSize: 13 }}>
                                <strong style={{ color: '#00ff88' }}>{msg.sender}:</strong> {msg.text}
                            </p>
                        ))}
                    </div>
                    <div style={{ display: 'flex', gap: 8 }}>
                        <input
                            value={inputMsg}
                            onChange={e => setInputMsg(e.target.value)}
                            onKeyDown={e => e.key === 'Enter' && sendMessage()}
                            placeholder="Type a message..."
                            style={{
                                flex: 1,
                                padding: '8px 12px',
                                borderRadius: 8,
                                border: '1px solid #334',
                                background: '#111',
                                color: 'white',
                                fontSize: 13
                            }}
                        />
                        <button onClick={sendMessage} style={{
                            padding: '8px 14px',
                            borderRadius: 8,
                            border: 'none',
                            background: '#00ff88',
                            color: '#000',
                            fontWeight: 'bold',
                            cursor: 'pointer'
                        }}>Send</button>
                    </div>
                </div>
            )}

            {!nearbyUser && (
                <div style={{
                    position: 'fixed',
                    top: 20,
                    left: 20,
                    color: 'white',
                    background: 'rgba(0,0,0,0.6)',
                    padding: '8px 16px',
                    borderRadius: 8,
                    fontSize: 13,
                    fontFamily: 'sans-serif',
                    zIndex: 100
                }}>
                    🕹️ Use Arrow Keys or WASD to move
                </div>
            )}
        </div>
    )
}

export default Game