
import React, { useRef, useState, useEffect } from 'react';
import { CoachPersona } from '../types';
import { analyzeSwingImage, fileToBase64 } from '../services/geminiService';
import { SwingAnalysisResult } from '../types';
import { Button } from './Button';

interface PracticeSessionProps {
  coach: CoachPersona;
  userContext: string;
  onAnalyzeComplete: (result: SwingAnalysisResult, imageSrc: string) => void;
}

type InputMethod = 'camera' | 'upload' | null;

export const PracticeSession: React.FC<PracticeSessionProps> = ({ coach, userContext, onAnalyzeComplete }) => {
  const [inputMethod, setInputMethod] = useState<InputMethod>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const previewVideoRef = useRef<HTMLVideoElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  
  const [isRecording, setIsRecording] = useState(false);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [countdown, setCountdown] = useState<number | null>(null);
  const [statusMessage, setStatusMessage] = useState("'헤이 코치'라고 말해보세요 (Say 'Hey Coach')");
  
  // Upload State
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [isVideo, setIsVideo] = useState(false);

  // Camera Setup
  useEffect(() => {
    let stream: MediaStream | null = null;
    if (inputMethod === 'camera') {
      const startCamera = async () => {
        try {
          stream = await navigator.mediaDevices.getUserMedia({ 
              video: { facingMode: "environment" }, 
              audio: false 
          });
          if (videoRef.current) {
            videoRef.current.srcObject = stream;
          }
        } catch (err) {
          console.error("Camera error:", err);
          setStatusMessage("카메라 권한이 필요합니다 (Camera access required).");
        }
      };
      startCamera();
    }
    return () => {
      if (stream) stream.getTracks().forEach(track => track.stop());
    };
  }, [inputMethod]);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setUploadedFile(file);
      const url = URL.createObjectURL(file);
      setPreviewUrl(url);
      setIsVideo(file.type.startsWith('video/'));
    }
  };

  const analyzeFrame = async (source: HTMLVideoElement | HTMLImageElement | null) => {
    if (!source) return;

    setIsRecording(false);
    setIsAnalyzing(true);
    setStatusMessage("스윙 메커니즘 분석 중... (Analyzing...)");

    // Capture frame to canvas
    const canvas = document.createElement('canvas');
    // Handle video vs image dimensions
    if (source instanceof HTMLVideoElement) {
        canvas.width = source.videoWidth;
        canvas.height = source.videoHeight;
    } else {
        canvas.width = (source as HTMLImageElement).naturalWidth;
        canvas.height = (source as HTMLImageElement).naturalHeight;
    }
    
    canvas.getContext('2d')?.drawImage(source, 0, 0, canvas.width, canvas.height);
    
    // Get Base64
    const imageSrc = canvas.toDataURL('image/jpeg', 0.8);
    const base64Data = imageSrc.split(',')[1];

    try {
      const result = await analyzeSwingImage(base64Data, coach.systemInstruction, userContext);
      onAnalyzeComplete(result, imageSrc);
    } catch (e) {
      setStatusMessage("분석 실패. 다시 시도해주세요. (Analysis failed)");
      setIsAnalyzing(false);
    }
  };

  const startSequence = () => {
    setCountdown(3);
    setStatusMessage("준비하세요... (Get Ready)");
    
    let count = 3;
    const timer = setInterval(() => {
        count--;
        if (count > 0) {
            setCountdown(count);
        } else {
            clearInterval(timer);
            setCountdown(null);
            setIsRecording(true);
            setStatusMessage("녹화 중... 스윙하세요! (Recording... Swing!)");
            // Auto-stop after 4 seconds to simulate swing capture window
            setTimeout(() => {
                analyzeFrame(videoRef.current);
            }, 4000);
        }
    }, 1000);
  };

  // 1. Selection Screen
  if (!inputMethod) {
    return (
      <div className="p-6 h-full flex flex-col justify-center space-y-6 bg-stone-50">
         <div className="text-center space-y-2 mb-4">
            <h3 className="text-2xl font-bold text-augusta-green">촬영 방식 선택</h3>
            <p className="text-stone-500 text-sm">어떻게 스윙을 분석할까요?</p>
         </div>

         <button 
            onClick={() => setInputMethod('camera')}
            className="group relative overflow-hidden bg-white p-6 rounded-2xl border border-stone-200 shadow-sm hover:border-augusta-green hover:shadow-lg transition-all text-left"
         >
            <div className="flex items-center gap-4 mb-3">
                <div className="p-3 bg-augusta-green/10 rounded-full text-augusta-green group-hover:bg-augusta-green group-hover:text-white transition-colors">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/></svg>
                </div>
                <div>
                    <h4 className="font-bold text-stone-900">실시간 촬영</h4>
                    <p className="text-xs text-stone-400">Live Camera</p>
                </div>
            </div>
            <p className="text-sm text-stone-600">지금 바로 스윙을 촬영하고 즉각적인 피드백을 받으세요.</p>
         </button>

         <button 
            onClick={() => setInputMethod('upload')}
            className="group relative overflow-hidden bg-white p-6 rounded-2xl border border-stone-200 shadow-sm hover:border-augusta-green hover:shadow-lg transition-all text-left"
         >
             <div className="flex items-center gap-4 mb-3">
                <div className="p-3 bg-augusta-yellow/20 rounded-full text-augusta-yellow group-hover:bg-augusta-yellow group-hover:text-white transition-colors">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" x2="12" y1="3" y2="15"/></svg>
                </div>
                <div>
                    <h4 className="font-bold text-stone-900">파일 업로드</h4>
                    <p className="text-xs text-stone-400">Upload Video/Photo</p>
                </div>
            </div>
            <p className="text-sm text-stone-600">갤러리에 있는 동영상이나 사진을 업로드하여 분석하세요.</p>
         </button>
      </div>
    );
  }

  // 2. Upload Screen
  if (inputMethod === 'upload') {
     return (
        <div className="h-full flex flex-col p-6 bg-stone-50">
            <div className="flex-1 flex flex-col items-center justify-center border-2 border-dashed border-stone-300 rounded-2xl bg-white relative overflow-hidden">
                {previewUrl ? (
                    <div className="relative w-full h-full bg-black flex items-center justify-center">
                        {isVideo ? (
                            <video 
                                ref={previewVideoRef}
                                src={previewUrl} 
                                className="max-h-full max-w-full" 
                                controls 
                                playsInline
                            />
                        ) : (
                            <img 
                                src={previewUrl} 
                                className="max-h-full max-w-full object-contain" 
                                alt="Preview" 
                                id="image-preview"
                            />
                        )}
                        <button 
                            onClick={() => {
                                setUploadedFile(null);
                                setPreviewUrl(null);
                            }}
                            className="absolute top-4 right-4 bg-black/50 text-white p-2 rounded-full hover:bg-black/70"
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
                        </button>
                    </div>
                ) : (
                    <div className="text-center p-8">
                         <div className="mx-auto w-16 h-16 bg-stone-100 rounded-full flex items-center justify-center text-stone-400 mb-4">
                            <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" x2="12" y1="3" y2="15"/></svg>
                         </div>
                         <p className="text-stone-900 font-bold mb-1">미디어 선택</p>
                         <p className="text-stone-500 text-xs mb-6">사진 또는 동영상을 선택하세요</p>
                         <Button onClick={() => fileInputRef.current?.click()} variant="secondary">
                            파일 찾기
                         </Button>
                         <input 
                            ref={fileInputRef}
                            type="file" 
                            accept="image/*,video/*" 
                            className="hidden" 
                            onChange={handleFileUpload}
                        />
                    </div>
                )}
            </div>

            <div className="mt-6 space-y-3">
                 {isAnalyzing ? (
                     <div className="bg-augusta-green text-white p-4 rounded-xl text-center flex items-center justify-center gap-3">
                        <div className="animate-spin h-5 w-5 border-2 border-white border-t-transparent rounded-full"></div>
                        <span>분석 중입니다...</span>
                     </div>
                 ) : (
                     <>
                        <Button 
                            fullWidth 
                            disabled={!uploadedFile}
                            onClick={() => {
                                if (isVideo) {
                                    analyzeFrame(previewVideoRef.current);
                                } else {
                                    const img = document.getElementById('image-preview') as HTMLImageElement;
                                    analyzeFrame(img);
                                }
                            }}
                        >
                            {isVideo ? '현재 화면 분석하기' : '이 사진으로 분석하기'}
                        </Button>
                        <Button 
                            fullWidth 
                            variant="ghost" 
                            onClick={() => setInputMethod(null)}
                        >
                            이전으로
                        </Button>
                     </>
                 )}
            </div>
        </div>
     );
  }

  // 3. Camera Screen (Original Logic)
  return (
    <div className="relative h-[calc(100vh-80px)] bg-black overflow-hidden">
      {/* Camera Feed */}
      <video 
        ref={videoRef} 
        autoPlay 
        playsInline 
        className="w-full h-full object-cover opacity-80"
      />

      {/* Augmented Reality Overlays (Decorative) */}
      <div className="absolute inset-0 pointer-events-none">
         <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] h-[60%] border-2 border-white/20 rounded-xl border-dashed"></div>
         <div className="absolute bottom-10 left-0 w-full text-center">
            {/* Skeletal Guide Placeholder */}
            <svg className="w-full h-24 text-augusta-yellow/40 mx-auto" viewBox="0 0 100 100" fill="none" stroke="currentColor">
                <path d="M50 90 L50 60 L30 40 M50 60 L70 40 M50 60 L50 20 M50 20 L45 10 M50 20 L55 10" strokeWidth="2" />
            </svg>
         </div>
      </div>

      {/* UI Overlay */}
      <div className="absolute inset-0 flex flex-col justify-between p-6 z-10">
        
        {/* Status Badge */}
        <div className="flex justify-center">
             <div className="bg-black/60 backdrop-blur-md px-4 py-2 rounded-full border border-white/10 flex items-center gap-2">
                {isAnalyzing ? (
                    <div className="animate-spin h-3 w-3 border-2 border-white border-t-transparent rounded-full"></div>
                ) : (
                    <div className={`h-2 w-2 rounded-full ${isRecording ? 'bg-red-500 animate-pulse' : 'bg-green-500'}`}></div>
                )}
                <span className="text-white font-mono text-sm">{statusMessage}</span>
             </div>
        </div>
        
        {/* Back Button for Camera Mode */}
        {!isRecording && !isAnalyzing && (
            <button 
                onClick={() => setInputMethod(null)}
                className="absolute top-6 left-6 text-white/70 hover:text-white"
            >
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m15 18-6-6 6-6"/></svg>
            </button>
        )}

        {/* Coach Avatar (Floating) */}
        <div className="absolute top-6 right-6">
            <div className="relative">
                <img 
                    src={`https://picsum.photos/id/${coach.avatarId}/100/100`} 
                    alt={coach.name}
                    className="w-16 h-16 rounded-full border-2 border-augusta-yellow shadow-lg object-cover"
                />
                <div className="absolute -bottom-1 -right-1 bg-augusta-green text-white text-[10px] px-2 py-0.5 rounded-full font-bold">
                    AI
                </div>
            </div>
        </div>

        {/* Countdown Overlay */}
        {countdown && (
            <div className="absolute inset-0 flex items-center justify-center bg-black/40 backdrop-blur-sm z-20">
                <span className="text-9xl font-bold text-white font-sans animate-ping">{countdown}</span>
            </div>
        )}

        {/* Controls */}
        <div className="flex flex-col gap-4 items-center">
             {/* Voice Command Simulation Button */}
            {!isRecording && !isAnalyzing && !countdown && (
                <button 
                    onClick={startSequence}
                    className="group relative flex items-center justify-center w-20 h-20 rounded-full bg-augusta-green text-white shadow-2xl border-4 border-white/20 hover:scale-105 transition-transform"
                >
                     <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" x2="12" y1="19" y2="22"/></svg>
                     <span className="absolute -bottom-8 text-white/80 text-xs font-bold whitespace-nowrap">"헤이 코치"</span>
                     
                     <div className="absolute inset-0 rounded-full border-2 border-white/30 animate-ping duration-[3s]"></div>
                </button>
            )}
            
            {/* Manual Trigger text */}
            {!isRecording && !isAnalyzing && (
                 <p className="text-white/50 text-xs mt-2">마이크를 탭하거나 명령어를 말하세요</p>
            )}
        </div>
      </div>
    </div>
  );
};
