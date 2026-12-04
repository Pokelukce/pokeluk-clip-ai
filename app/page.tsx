"use client";

import { useEffect, useRef, useState } from "react";
import { Sparkles, Scissors, Captions, Download, Upload, Video, Play, Square } from "lucide-react";

export default function Home() {
  const [gameFile, setGameFile] = useState<File | null>(null);
  const [gameUrl, setGameUrl] = useState("");
  const [status, setStatus] = useState("");
  const [recording, setRecording] = useState(false);
  const [outputUrl, setOutputUrl] = useState("");
  const [clipStart, setClipStart] = useState(0);
  const [clipEnd, setClipEnd] = useState(30);
  const [duration, setDuration] = useState(0);
  const [playhead, setPlayhead] = useState(0);
  const [clipTitle, setClipTitle] = useState("Meu clipe");
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const recorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const animationFrameRef = useRef<number | null>(null);

  useEffect(() => {
    if (!gameFile) { setGameUrl(""); return; }
    const url = URL.createObjectURL(gameFile);
    setGameUrl(url);
    return () => URL.revokeObjectURL(url);
  }, [gameFile]);

  useEffect(() => {
    return () => { if (outputUrl) URL.revokeObjectURL(outputUrl); };
  }, [outputUrl]);

  function handleGameFile(file?: File) {
    if (!file) return;
    if (!file.type.startsWith("video/")) { setStatus("Selecione um arquivo de vídeo válido."); return; }
    setGameFile(file);
    setOutputUrl("");
    setClipStart(0);
    setClipEnd(30);
    setPlayhead(0);
    setStatus("Vídeo carregado. Escolha o trecho na linha do tempo.");
  }

  function drawComposition() {
    const video = videoRef.current;
    const canvas = canvasRef.current;
    if (!video || !canvas || !video.videoWidth || !video.videoHeight) return;
    const w = video.videoWidth;
    const h = video.videoHeight;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Webcam no canto superior esquerdo: remove a moldura e a faixa inferior.
    const camX = w * 0.006;
    const camY = h * 0.01;
    const camW = w * 0.249;
    const camH = h * 0.255;
    ctx.fillStyle = "#080a14";
    ctx.fillRect(0, 0, 720, 1280);
    // Mantém a proporção original da webcam, sem esticar o rosto.
    const camScale = Math.min(720 / camW, 480 / camH);
    const fittedW = camW * camScale;
    const fittedH = camH * camScale;
    const fittedX = (720 - fittedW) / 2;
    const fittedY = (480 - fittedH) / 2;
    ctx.drawImage(video, camX, camY, camW, camH, fittedX, fittedY, fittedW, fittedH);

    // Gameplay centralizado na metade inferior, sem incluir a webcam.
    const gameW = h * 0.9;
    const gameX = (w - gameW) / 2;
    ctx.drawImage(video, gameX, 0, gameW, h, 0, 480, 720, 800);
  }

  function startExport() {
    const canvas = canvasRef.current;
    const video = videoRef.current;
    if (!canvas || !video) return;
    if (!("MediaRecorder" in window) || !canvas.captureStream) {
      setStatus("Seu navegador não oferece gravação desta prévia. Tente usar o Chrome ou Edge atualizado.");
      return;
    }
    const stream = canvas.captureStream(30);
    const mime = MediaRecorder.isTypeSupported("video/webm;codecs=vp9")
      ? "video/webm;codecs=vp9" : "video/webm";
    const recorder = new MediaRecorder(stream, { mimeType: mime });
    chunksRef.current = [];
    recorder.ondataavailable = (event) => { if (event.data.size) chunksRef.current.push(event.data); };
    recorder.onstop = () => {
      if (animationFrameRef.current !== null) {
        cancelAnimationFrame(animationFrameRef.current);
        animationFrameRef.current = null;
      }
      const blob = new Blob(chunksRef.current, { type: "video/webm" });
      setOutputUrl(URL.createObjectURL(blob));
      setStatus("Clipe criado! Baixe o arquivo abaixo. Formato atual: WebM.");
      setRecording(false);
    };
    recorderRef.current = recorder;
    video.pause();
    const beginSelectedRecording = () => {
      recorder.start(1000);
      setRecording(true);
      setStatus("Exportando somente o trecho selecionado. Mantenha esta aba aberta.");
      const renderFrame = () => {
        drawComposition();
        if (video.currentTime >= clipEnd) { stopExport(); return; }
        if (recorderRef.current?.state === "recording") animationFrameRef.current = requestAnimationFrame(renderFrame);
      };
      video.play().then(renderFrame).catch(() => {
        setStatus("Não foi possível iniciar a reprodução. Tente novamente.");
        if (recorder.state === "recording") recorder.stop();
      });
    };
    if (Math.abs(video.currentTime - clipStart) < 0.05) beginSelectedRecording();
    else {
      video.addEventListener("seeked", beginSelectedRecording, { once: true });
      video.currentTime = Math.max(0, clipStart);
    }
  }

  function stopExport() {
    if (animationFrameRef.current !== null) {
      cancelAnimationFrame(animationFrameRef.current);
      animationFrameRef.current = null;
    }
    drawComposition();
    if (recorderRef.current?.state === "recording") recorderRef.current.stop();
  }

  return <main className="shell">
    <header className="topbar">
      <div className="logo">POKELUK <span>CLIP AI</span></div>
      <div className="statuspill">RECORTE AUTOMÁTICO • BETA</div>
    </header>

    <section className="hero">
      <div className="eyebrow"><Sparkles size={14} style={{display:"inline",verticalAlign:"-2px"}}/> SEUS MELHORES MOMENTOS, EM UM SÓ LUGAR</div>
      <h1>Sua live merece virar<br/><span className="gradient">vários bons clipes.</span></h1>
      <p>Envie uma gravação com a webcam no canto superior esquerdo. O site separa a webcam sem a moldura e posiciona o gameplay abaixo, em formato vertical.</p>
    </section>

    <section className="layout">
      <div className="panel">
        <h2><Scissors size={18} style={{display:"inline",verticalAlign:"-3px",marginRight:8}}/>Enviar gravação</h2>
        <p className="desc">Envie apenas o vídeo completo da live. O processamento desta versão acontece no seu navegador.</p>

        <label className="field" htmlFor="game-video">Vídeo da live <span className="required">*</span></label>
        <label className="uploadbox" htmlFor="game-video">
          <Upload size={22}/>
          <strong>{gameFile ? gameFile.name : "Selecionar gravação da live"}</strong>
          <small>{gameFile ? (gameFile.size / 1024 / 1024).toFixed(1) + " MB" : "A webcam deve estar no canto superior esquerdo"}</small>
        </label>
        <input className="fileinput" id="game-video" type="file" accept="video/*" onChange={e=>handleGameFile(e.target.files?.[0])}/>

        <div className="notice">Recorte padrão: webcam no alto à esquerda, sem moldura. Gameplay centralizado na parte inferior.</div>
        <h3 className="editor-heading">Editor de clipe</h3>
        <label className="field" htmlFor="clip-title">Título do clipe</label>
        <input className="control" id="clip-title" value={clipTitle} maxLength={80} onChange={e=>setClipTitle(e.target.value)} placeholder="Dê um nome para seu clipe"/>
        <div className="timeline-head"><span>Selecionar trecho</span><span>{Math.max(0, clipEnd-clipStart).toFixed(1)}s selecionados</span></div>
        <label className="field" htmlFor="clip-start">Início (segundos)</label>
        <input className="control" id="clip-start" type="number" min="0" max={duration || undefined} step="0.5" value={clipStart} onChange={e=>setClipStart(Math.max(0, Math.min(Number(e.target.value), Math.max(0, clipEnd-0.5))))}/>
        <label className="field" htmlFor="clip-end">Fim (segundos)</label>
        <input className="control" id="clip-end" type="number" min={clipStart+0.5} max={duration || undefined} step="0.5" value={clipEnd} onChange={e=>setClipEnd(Math.max(clipStart+0.5, Math.min(Number(e.target.value), duration || Number(e.target.value))))}/>
        <label className="field" htmlFor="timeline">Linha do tempo • posição: {playhead.toFixed(1)}s</label>
        <input className="timeline" id="timeline" type="range" min="0" max={duration || 1} step="0.1" value={Math.min(playhead, duration || 0)} onChange={e=>{const t=Number(e.target.value);setPlayhead(t);if(videoRef.current)videoRef.current.currentTime=t;}}/>
        <div className="timeline-actions">
          <button className="ghost" type="button" disabled={!gameFile} onClick={()=>{if(videoRef.current){videoRef.current.currentTime=clipStart;videoRef.current.play();}}}><Play size={15}/> Pré-visualizar trecho</button>
        </div>
        {status && <div className="notice" role="status">{status}</div>}
        <div className="export-actions">
          {!recording ? <button className="primary" type="button" disabled={!gameFile} onClick={startExport}><Play size={16}/> Criar clipe desta reprodução</button> :
            <button className="ghost" type="button" onClick={stopExport}><Square size={16}/> Parar e finalizar clipe</button>}
          {outputUrl && <a className="download-link" href={outputUrl} download="pokeluk-clip.webm"><Download size={16}/> Baixar clipe</a>}
        </div>
        <p className="privacy-note">O editor permite escolher o início, o fim e o título do clipe. A exportação atual é WebM e acontece em tempo real; mantenha esta aba aberta durante o processo.</p>
      </div>

      <aside className="panel">
        <h2>Prévia vertical</h2>
        <p className="desc">Webcam limpa em cima • gameplay embaixo • 9:16.</p>
        <div className="preview preview-canvas">
          <canvas ref={canvasRef} width={720} height={1280} />
          {!gameUrl && <div className="preview-empty"><Video size={28}/><br/>ENVIE SUA LIVE<br/><small>prévia 9:16</small></div>}
        </div>
        <video ref={videoRef} src={gameUrl || undefined} controls playsInline onLoadedMetadata={()=>{const d=videoRef.current?.duration || 0;setDuration(d);setClipEnd(Math.min(30,d));drawComposition();}} onTimeUpdate={()=>{drawComposition();if(videoRef.current)setPlayhead(videoRef.current.currentTime);}} onPlay={drawComposition} className="source-video"/>
        <div className="chips"><span className="chip">9:16 vertical</span><span className="chip">Webcam sem moldura</span><span className="chip">Gameplay centralizado</span></div>
        {gameFile && <p className="file-ready"><span className="ready-dot"/> Gravação carregada</p>}
      </aside>
    </section>

    <section className="steps">
      <div className="step"><b><Sparkles size={15} style={{display:"inline",verticalAlign:"-3px"}}/> IA encontra</b><span>Próxima etapa: identificar reações, momentos engraçados e jogadas marcantes.</span></div>
      <div className="step"><b><Captions size={15} style={{display:"inline",verticalAlign:"-3px"}}/> Legenda e layout</b><span>Adicionar legendas e aprimorar o enquadramento automático.</span></div>
      <div className="step"><b><Download size={15} style={{display:"inline",verticalAlign:"-3px"}}/> Exporta</b><span>Converter para MP4 e preparar versões para cada plataforma.</span></div>
    </section>
    <footer className="foot">POKELUK CLIP AI • Construído para criadores de conteúdo</footer>
  </main>;
}
