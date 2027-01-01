class AudioManager {
 private audio:HTMLAudioElement|null=null; private volume=.35; private muted=false;
 setMuted(value:boolean){this.muted=value;if(this.audio)this.audio.muted=value}
 setVolume(value:number){this.volume=value;if(this.audio)this.audio.volume=value}
 async play(src?:string){if(!src){this.stop();return} if(this.audio?.src.endsWith(src)){try{await this.audio.play()}catch{}return}this.stop();this.audio=new Audio(src);this.audio.loop=true;this.audio.volume=this.volume;this.audio.muted=this.muted;try{await this.audio.play()}catch{/* playback waits for an explicit browser gesture */}}
 stop(){if(this.audio){this.audio.pause();this.audio.currentTime=0;this.audio=null}}
}
export const audioManager=new AudioManager();
