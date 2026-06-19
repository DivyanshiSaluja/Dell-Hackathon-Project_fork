import React, { useRef, useState, useEffect } from 'react';
import { Camera, RefreshCw, CheckCircle, AlertCircle, Eye } from 'lucide-react';

interface CameraCaptureProps {
  onCapture: (base64Image: string) => void;
  roleColor?: 'violet' | 'emerald' | 'amber';
}

export const CameraCapture: React.FC<CameraCaptureProps> = ({ 
  onCapture,
  roleColor = 'emerald'
}) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [stream, setStream] = useState<MediaStream | null>(null);
  const [isCameraActive, setIsCameraActive] = useState(false);
  const [capturedImage, setCapturedImage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const colors = {
    violet: 'bg-violet-600 hover:bg-violet-700 text-white focus:ring-violet-500',
    emerald: 'bg-emerald-600 hover:bg-emerald-700 text-white focus:ring-emerald-500',
    amber: 'bg-amber-600 hover:bg-amber-700 text-white focus:ring-amber-500'
  };

  const startCamera = async () => {
    setError(null);
    try {
      const mediaStream = await navigator.mediaDevices.getUserMedia({ 
        video: { width: 640, height: 480, facingMode: 'user' } 
      });
      setStream(mediaStream);
      if (videoRef.current) {
        videoRef.current.srcObject = mediaStream;
      }
      setIsCameraActive(true);
    } catch (err: any) {
      setError("Unable to access camera. Please check your camera permissions.");
      console.error(err);
    }
  };

  const stopCamera = () => {
    if (stream) {
      stream.getTracks().forEach(track => track.stop());
      setStream(null);
    }
    setIsCameraActive(false);
  };

  const capturePhoto = () => {
    if (videoRef.current && canvasRef.current) {
      const video = videoRef.current;
      const canvas = canvasRef.current;
      const ctx = canvas.getContext('2d');
      
      if (ctx) {
        // Draw the current video frame on canvas
        canvas.width = video.videoWidth;
        canvas.height = video.videoHeight;
        
        // Mirror the canvas because user sees a mirrored preview
        ctx.translate(canvas.width, 0);
        ctx.scale(-1, 1);
        
        ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
        
        // Reset transform
        ctx.setTransform(1, 0, 0, 1, 0, 0);
        
        // Extract base64 image data URL
        const dataUrl = canvas.toDataURL('image/jpeg');
        setCapturedImage(dataUrl);
        onCapture(dataUrl);
        stopCamera();
      }
    }
  };

  const retake = () => {
    setCapturedImage(null);
    startCamera();
  };

  // Clean up stream on unmount
  useEffect(() => {
    return () => {
      if (stream) {
        stream.getTracks().forEach(track => track.stop());
      }
    };
  }, [stream]);

  return (
    <div className="border border-neutral-200 dark:border-neutral-800 rounded-2xl p-6 bg-neutral-50 dark:bg-neutral-900/20">
      <div className="flex flex-col items-center">
        
        {/* Error Alert */}
        {error && (
          <div className="w-full flex items-center gap-2 p-3.5 mb-4 text-xs font-semibold text-rose-600 bg-rose-50 dark:bg-rose-950/20 dark:text-rose-400 border border-rose-200 dark:border-rose-900/50 rounded-xl">
            <AlertCircle className="w-4 h-4 flex-shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {/* Video Screen Viewport */}
        <div className="relative w-full max-w-sm aspect-video bg-neutral-900 rounded-2xl overflow-hidden shadow-inner flex items-center justify-center">
          {capturedImage ? (
            <img 
              src={capturedImage} 
              alt="Face Scan Verification Confirmation" 
              className="w-full h-full object-cover" 
            />
          ) : isCameraActive ? (
            <>
              {/* Mirrored Video Preview */}
              <video 
                ref={videoRef} 
                autoPlay 
                playsInline 
                muted
                className="w-full h-full object-cover scale-x-[-1]"
              />
              {/* Overlay Guide Target Circle */}
              <div className="camera-overlay-guide" />
              <div className="absolute top-3 left-3 bg-black/60 px-2 py-1 rounded text-[10px] text-emerald-400 font-bold tracking-widest flex items-center gap-1.5 uppercase animate-pulse">
                <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full"></span>
                Webcam Feed
              </div>
            </>
          ) : (
            <div className="text-center p-6 text-neutral-500">
              <Camera className="w-12 h-12 mx-auto mb-2 text-neutral-400 dark:text-neutral-600" />
              <p className="text-xs">Camera stream is inactive</p>
            </div>
          )}
          
          <canvas ref={canvasRef} className="hidden" />
        </div>

        {/* Action Controls */}
        <div className="mt-4 flex flex-wrap gap-2.5 justify-center">
          {capturedImage ? (
            <div className="flex flex-col items-center gap-2">
              <div className="flex items-center gap-1 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                <CheckCircle className="w-4 h-4" />
                Snapshot Registered Successfully
              </div>
              <button
                type="button"
                onClick={retake}
                className="inline-flex items-center gap-1.5 px-4 py-2 border border-neutral-200 dark:border-neutral-800 rounded-xl text-xs font-semibold text-neutral-600 dark:text-neutral-400 hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-all"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                Retake Verification Photo
              </button>
            </div>
          ) : isCameraActive ? (
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={capturePhoto}
                className={`inline-flex items-center gap-1.5 px-5 py-2 rounded-xl text-sm font-semibold transition-all hover:shadow-md ${colors[roleColor]}`}
              >
                <Eye className="w-4 h-4" />
                Capture Snapshot
              </button>
              <button
                type="button"
                onClick={stopCamera}
                className="inline-flex items-center gap-1.5 px-4 py-2 border border-neutral-200 dark:border-neutral-800 rounded-xl text-sm font-semibold text-neutral-600 dark:text-neutral-450 hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-all"
              >
                Cancel
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={startCamera}
              className={`inline-flex items-center gap-1.5 px-5 py-2 rounded-xl text-sm font-semibold transition-all hover:shadow-md ${colors[roleColor]}`}
            >
              <Camera className="w-4 h-4" />
              Initiate Face Scan Webcam
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
