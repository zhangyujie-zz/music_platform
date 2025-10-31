// 音乐播放器功能实现

// 获取DOM元素
const playPauseBtn = document.getElementById('play-pause-btn');
const prevBtn = document.getElementById('prev-btn');
const nextBtn = document.getElementById('next-btn');
const progressBar = document.getElementById('progress');
const progressContainer = document.querySelector('.progress-bar');
const currentTimeEl = document.getElementById('current-time');
const totalTimeEl = document.getElementById('total-time');
const volumeSlider = document.getElementById('volume-slider');
const currentSongTitle = document.getElementById('current-song-title');
const currentSongArtist = document.getElementById('current-song-artist');
const currentAlbumArt = document.getElementById('current-album-art');
const songItems = document.querySelectorAll('.song-item');

// 播放器状态
let isPlaying = false;
let currentSongIndex = 0;
let progressInterval;

// 示例歌曲数据
const songs = [
    { id: 1, title: '夜曲', artist: '周杰伦', duration: '4:20', albumArt: 'https://picsum.photos/60/60?random=1' },
    { id: 2, title: '青花瓷', artist: '周杰伦', duration: '3:58', albumArt: 'https://picsum.photos/60/60?random=2' },
    { id: 3, title: '稻香', artist: '周杰伦', duration: '4:15', albumArt: 'https://picsum.photos/60/60?random=3' },
    { id: 4, title: '告白气球', artist: '周杰伦', duration: '3:34', albumArt: 'https://picsum.photos/60/60?random=4' },
    { id: 5, title: '七里香', artist: '周杰伦', duration: '4:05', albumArt: 'https://picsum.photos/60/60?random=5' }
];

// 格式化时间 (秒转为 mm:ss)
function formatTime(seconds) {
    const minutes = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${minutes}:${secs < 10 ? '0' : ''}${secs}`;
}

// 更新进度条
function updateProgress(currentTime, duration) {
    const progressPercent = (currentTime / duration) * 100;
    progressBar.style.width = `${progressPercent}%`;
    currentTimeEl.textContent = formatTime(currentTime);
}

// 模拟播放进度
function simulateProgress() {
    let currentTime = 0;
    const duration = 260; // 4分20秒 = 260秒
    
    totalTimeEl.textContent = formatTime(duration);
    
    progressInterval = setInterval(() => {
        currentTime++;
        updateProgress(currentTime, duration);
        
        if (currentTime >= duration) {
            pauseSong();
            nextSong();
        }
    }, 1000);
}

// 播放歌曲
function playSong() {
    isPlaying = true;
    playPauseBtn.textContent = '⏸';
    
    // 更新当前歌曲信息
    const song = songs[currentSongIndex];
    currentSongTitle.textContent = song.title;
    currentSongArtist.textContent = song.artist;
    currentAlbumArt.src = song.albumArt;
    
    // 开始模拟进度
    simulateProgress();
    
    // 高亮当前播放的歌曲
    songItems.forEach(item => item.classList.remove('active'));
    document.querySelector(`.song-item[data-id="${song.id}"]`).classList.add('active');
}

// 暂停歌曲
function pauseSong() {
    isPlaying = false;
    playPauseBtn.textContent = '▶';
    clearInterval(progressInterval);
}

// 切换播放/暂停
function togglePlay() {
    if (isPlaying) {
        pauseSong();
    } else {
        playSong();
    }
}

// 上一首
function prevSong() {
    currentSongIndex--;
    if (currentSongIndex < 0) {
        currentSongIndex = songs.length - 1;
    }
    pauseSong();
    playSong();
}

// 下一首
function nextSong() {
    currentSongIndex++;
    if (currentSongIndex > songs.length - 1) {
        currentSongIndex = 0;
    }
    pauseSong();
    playSong();
}

// 点击进度条跳转
function setProgress(e) {
    const width = this.clientWidth;
    const clickX = e.offsetX;
    const duration = 260; // 4分20秒 = 260秒
    const newTime = (clickX / width) * duration;
    
    // 重新设置进度
    updateProgress(newTime, duration);
}

// 调整音量
function setVolume() {
    // 在实际应用中，这里会控制音频的音量
    console.log(`音量设置为: ${this.value}%`);
}

// 点击歌曲列表项播放歌曲
function selectSong(e) {
    const songItem = e.currentTarget;
    const songId = parseInt(songItem.dataset.id);
    
    // 找到歌曲索引
    currentSongIndex = songs.findIndex(song => song.id === songId);
    
    // 播放选中的歌曲
    pauseSong();
    playSong();
}

// 事件监听器
playPauseBtn.addEventListener('click', togglePlay);
prevBtn.addEventListener('click', prevSong);
nextBtn.addEventListener('click', nextSong);
progressContainer.addEventListener('click', setProgress);
volumeSlider.addEventListener('input', setVolume);

// 为每个歌曲项添加点击事件
songItems.forEach(item => {
    item.addEventListener('click', selectSong);
});

// 初始化第一首歌曲
document.addEventListener('DOMContentLoaded', () => {
    const firstSong = songs[0];
    currentSongTitle.textContent = firstSong.title;
    currentSongArtist.textContent = firstSong.artist;
    currentAlbumArt.src = firstSong.albumArt;
    totalTimeEl.textContent = firstSong.duration;
});