import { BrowserQRCodeReader } from '@zxing/browser';
import { ScanLine, X } from 'lucide-react';
import { useCallback, useEffect, useRef, useState } from 'react';

interface QRScannerProps {
  onScanSuccess?: (code: string) => void;
}

export default function QRScanner({ onScanSuccess }: QRScannerProps) {
  const [showScanner, setShowScanner] = useState(false);
  const [scanning, setScanning] = useState(false);
  const [cameraError, setCameraError] = useState('');
  const [codigoCupom, setCodigoCupom] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const codeReaderRef = useRef<BrowserQRCodeReader | null>(null);
  const streamRef = useRef<MediaStream | null>(null);

  const stopCamera = useCallback(() => {
    if (codeReaderRef.current) {
      codeReaderRef.current = null;
    }

    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => {
        track.stop();
      });
      streamRef.current = null;
    }

    if (videoRef.current) {
      videoRef.current.srcObject = null;
    }

    setScanning(false);
    setCameraError('');
  }, []);

  const startQRScanning = useCallback(async () => {
    if (!videoRef.current) return;

    try {
      const codeReader = new BrowserQRCodeReader();
      codeReaderRef.current = codeReader;

      let hasScanned = false;

      await codeReader.decodeFromVideoElement(videoRef.current, result => {
        if (result && !hasScanned && !isProcessing) {
          hasScanned = true;
          const code = result.getText();

          setIsProcessing(true);

          if (onScanSuccess) {
            onScanSuccess(code);
          }

          setTimeout(() => {
            stopCamera();
            setShowScanner(false);
            setIsProcessing(false);
          }, 300);
        }
      });
    } catch (error) {
      console.error('Erro ao iniciar scanner:', error);
    }
  }, [onScanSuccess, isProcessing, stopCamera]);

  const startCamera = useCallback(async () => {
    if (!videoRef.current) return;

    try {
      setCameraError('');
      setScanning(true);

      if (streamRef.current) {
        streamRef.current.getTracks().forEach(track => {
          track.stop();
        });
      }

      if (!navigator.mediaDevices?.getUserMedia) {
        throw new Error('Seu navegador não suporta acesso à câmera. Use Chrome ou Safari atualizado.');
      }

      let stream: MediaStream | null = null;

      try {
        stream = await navigator.mediaDevices.getUserMedia({
          video: {
            facingMode: { exact: 'environment' },
            width: { ideal: 1280 },
            height: { ideal: 720 },
          },
          audio: false,
        });
      } catch {
        stream = await navigator.mediaDevices.getUserMedia({
          video: { width: { ideal: 1280 }, height: { ideal: 720 } },
          audio: false,
        });
      }

      if (!stream) {
        throw new Error('Não foi possível obter acesso à câmera');
      }

      streamRef.current = stream;
      videoRef.current.srcObject = stream;
      videoRef.current.setAttribute('playsinline', '');
      videoRef.current.setAttribute('autoplay', '');
      videoRef.current.setAttribute('muted', '');
      videoRef.current.muted = true;
      videoRef.current.controls = false;

      await videoRef.current.play();

      startQRScanning();
    } catch (error: unknown) {
      console.error('Erro ao acessar a câmera:', error);
      let errorMessage = 'Não foi possível acessar a câmera. ';
      const err = error as { name?: string; message?: string };

      if (err.name === 'NotAllowedError' || err.name === 'PermissionDeniedError') {
        errorMessage += 'Permissão negada.';
      } else if (err.name === 'NotFoundError' || err.name === 'DevicesNotFoundError') {
        errorMessage += 'Nenhuma câmera encontrada no dispositivo.';
      } else if (err.name === 'NotReadableError' || err.name === 'TrackStartError') {
        errorMessage += 'A câmera está sendo usada por outro aplicativo.';
      } else if (err.name === 'NotSupportedError') {
        errorMessage += 'Acesso à câmera não suportado (use HTTPS ou localhost).';
      } else if (err.message) {
        errorMessage += err.message;
      }

      setCameraError(errorMessage);
      setScanning(false);
    }
  }, [startQRScanning]);

  useEffect(() => {
    if (showScanner) {
      startCamera();
    } else {
      stopCamera();
    }

    return () => {
      stopCamera();
    };
  }, [showScanner, stopCamera, startCamera]);

  const handleResgatar = () => {
    if (codigoCupom && onScanSuccess && !isProcessing) {
      setIsProcessing(true);
      onScanSuccess(codigoCupom);
      setCodigoCupom('');
      setTimeout(() => setIsProcessing(false), 1000);
    }
  };

  return (
    <section className="mb-8">
      <div className="bg-[#292929]/70 p-4 sm:p-5 rounded-2xl shadow-lg">
        <h2 className="text-white font-extrabold text-base sm:text-lg uppercase tracking-wide mb-1">
          Cadastro de Cupom
        </h2>
        <p className="text-white/70 text-[10px] sm:text-xs mb-3 sm:mb-4">
          Digite ou escaneie o código do cupom e<br />
          ganhe pontos ou recompensas
        </p>

        <div className="flex items-center gap-1.5 sm:gap-2">
          <div className="flex-1 flex items-center bg-[#292929]/70 rounded-full overflow-hidden min-w-0">
            <input
              type="text"
              placeholder="DIGITE AQUI O CÓDIGO DO CUPOM"
              value={codigoCupom}
              onChange={e => setCodigoCupom(e.target.value.toUpperCase())}
              className="flex-1 bg-transparent text-white placeholder-white/40 px-3 sm:px-4 py-2.5 sm:py-3 text-[10px] sm:text-xs uppercase focus:outline-none min-w-0"
            />
            <button
              type="button"
              onClick={handleResgatar}
              disabled={isProcessing || !codigoCupom}
              className="bg-[#E6C697] hover:bg-[#d6b788] disabled:bg-gray-200 disabled:cursor-not-allowed text-[#4E2010] text-[10px] sm:text-xs font-bold px-3 sm:px-5 py-2.5 sm:py-3 transition uppercase shrink-0"
            >
              {isProcessing ? '...' : 'Enviar'}
            </button>
          </div>
          <button
            type="button"
            onClick={() => setShowScanner(!showScanner)}
            className="w-10 h-10 sm:w-11 sm:h-11 bg-[#292929]/70 rounded-lg flex items-center justify-center shrink-0 hover:bg-[#292929]/80 transition"
          >
            <ScanLine className="text-white/80 w-4.5 h-4.5 sm:w-5 sm:h-5" />
          </button>
        </div>
      </div>

      {showScanner && (
        <div className="mt-6">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-lg text-[#4E2010] font-bold uppercase tracking-wide">Scanner QR Code</h2>
            <button
              type="button"
              onClick={() => {
                stopCamera();
                setShowScanner(false);
              }}
              className="text-[#4E2010] hover:text-[#3c1c11] font-bold text-sm flex items-center gap-1"
            >
              <X size={20} /> Fechar
            </button>
          </div>
          <div className="bg-black/50 p-6 rounded-2xl shadow-lg">
            {cameraError && (
              <div className="bg-red-500/20 border border-red-500 text-white p-4 rounded-xl mb-4">
                <p className="text-sm">{cameraError}</p>
                <button
                  type="button"
                  onClick={startCamera}
                  className="mt-2 bg-red-600 hover:bg-red-500 text-white px-4 py-2 rounded-lg text-xs font-bold"
                >
                  Tentar Novamente
                </button>
              </div>
            )}
            <video
              ref={videoRef}
              playsInline
              autoPlay
              muted
              className="w-full max-w-md mx-auto rounded-xl bg-black"
              style={{ maxHeight: '400px', minHeight: '300px' }}
            />
            {scanning && !cameraError && (
              <p className="text-center text-white mt-4 text-sm">Câmera ativa - Aponte para o QR Code...</p>
            )}
            {!scanning && !cameraError && <p className="text-center text-white/50 mt-4 text-sm">Iniciando câmera...</p>}
          </div>
        </div>
      )}
    </section>
  );
}
