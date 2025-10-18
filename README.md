# Music Player

A sleek, responsive music player built with HTML, CSS, and JavaScript. This player includes all the essential features you'd expect from a modern music player, with a clean and intuitive interface.

![Music Player Screenshot](screenshot.png)

## Features

- 🎵 Play/Pause, Next, and Previous track controls
- 🎚️ Volume control with a slider
- 📊 Progress bar with seek functionality
- 🎼 Interactive playlist with current track highlighting
- ⏭️ Auto-play next song when current track ends
- ⌨️ Keyboard controls for better accessibility
- 📱 Fully responsive design that works on all devices
- 🎨 Modern UI with smooth animations

## Keyboard Controls

- **Space** - Play/Pause
- **Arrow Left** - Seek backward 5 seconds
- **Arrow Right** - Seek forward 5 seconds
- **Arrow Up** - Increase volume
- **Arrow Down** - Decrease volume

## Getting Started

### Prerequisites

- A modern web browser (Chrome, Firefox, Safari, Edge)
- No server required - runs directly in the browser

### Installation

1. Clone the repository or download the source code
   ```bash
   git clone https://github.com/yourusername/music-player.git
   ```

2. Navigate to the project directory
   ```bash
   cd music-player
   ```

3. Open `index.html` in your preferred web browser
   ```bash
   start index.html  # On Windows
   open index.html   # On macOS
   xdg-open index.html  # On Linux
   ```

## Customization

### Adding Your Own Music

To add your own music to the player, modify the `songs` array in `script.js`:

```javascript
const songs = [
    {
        title: 'Your Song Title',
        artist: 'Artist Name',
        src: 'path/to/your/song.mp3'
    },
    // Add more songs as needed
];
```

### Styling

You can customize the appearance by modifying the `styles.css` file. The color scheme, sizes, and layout can all be adjusted to match your preferences.

## Browser Support

The music player works on all modern browsers including:
- Google Chrome (latest)
- Mozilla Firefox (latest)
- Safari (latest)
- Microsoft Edge (latest)
- Opera (latest)

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the project
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## License

This project is open source and available under the [MIT License](LICENSE).

## Acknowledgments

- Font Awesome for the icons
- SoundHelix for the sample audio tracks
- All the contributors who helped improve this project

---

Built with ❤️ by [ABDUL SABOOR]
