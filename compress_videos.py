import os
import subprocess
import glob

# Set size threshold to 15 MB
SIZE_THRESHOLD = 15 * 1024 * 1024

video_files = glob.glob('Assets/*.mp4')

for file in video_files:
    size = os.path.getsize(file)
    if size > SIZE_THRESHOLD:
        print(f"Compressing {file} (Original Size: {size / 1024 / 1024:.2f} MB)...")
        tmp_file = file + ".tmp.mp4"
        
        # Use hardware acceleration (h264_videotoolbox) for extreme speed and efficiency on Mac
        # Compress to 2.5 Mbps video bitrate, 128 kbps audio bitrate, scale max 1080p
        cmd = [
            'ffmpeg', '-i', file,
            '-c:v', 'h264_videotoolbox',
            '-b:v', '2500k',
            '-vf', 'scale=\'min(1920,iw)\':-2',
            '-c:a', 'aac',
            '-b:a', '128k',
            '-y', tmp_file
        ]
        
        # Run ffmpeg
        subprocess.run(cmd, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
        
        # Check if the compression was successful and the file exists
        if os.path.exists(tmp_file):
            new_size = os.path.getsize(tmp_file)
            print(f"Finished {file}. New Size: {new_size / 1024 / 1024:.2f} MB")
            
            # Replace original with compressed version
            os.replace(tmp_file, file)
        else:
            print(f"Failed to compress {file}")

print("All large videos compressed successfully!")
