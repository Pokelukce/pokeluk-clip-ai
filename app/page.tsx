"use client";

import { useEffect, useState } from "react";
import { Sparkles, Scissors, Captions, Download, Twitch, Gamepad2, Upload, Video } from "lucide-react";

export default function Home() {
  const [gameFile, setGameFile] = useState<File | null>(null);
  const [camFile, setCamFile] = useState<File | null>(null);
  const [gameUrl, setGameUrl] = useState("");
  const [camUrl, setCamUrl] = useState("");
  const [status, setStatus] = useState("");

  useEffect(() => {
    if (!gameFile) { setGameUrl(""); return; }
    const url = URL.createObjectURL(gameFile);
    setGameUrl(url);
    return () => URL.revokeObjectURL(url);
  }, [gameFile]);

  useEffect(() => {
    if (!camFile) { setCamUrl(""); return; }
    const url = URL.createObjectURL(camFile);
    setCamUrl(url);
    return () => URL.revokeObjectURL(url);
  }, [camFile]);

  function handleGameFile(file?: File) {
    if (!file) return;
    if (!file.type.startsWith("video/")) { setStatus("Selecione um arquivo de vídeo válido."); return; }
    setGameFile(file);
    setStatus("");
  }

  function handleCamFile(file?: File) {
    if (!file) return;
    if (!file.type.startsWith("video/")) { setStatus("Selecione um vídeo válido para a webcam."); return; }
    setCamFile(file);
    setStatus("");
  }

  return <main className="shell">
    <header className="topbar">
      <div className="logo">POKELUK <span>CLIP AI</span></div>
      <div className="statuspill">MVP • ENVIO DE VÍDEOS</div>
    </header>

    <section className="hero">
      <div className="eyebrow"><Sparkles size={14} style={{display:"inline",verticalAlign:"-2px"}}/> SEUS MELHORES MOMENTOS, EM UM SÓ LUGAR</div>
      <h1>Sua live merece virar<br/><span className="gradient">vários bons clipes.</span></h1>
      <p>Envie sua gravação e veja a prévia vertical com webcam na parte superior e gameplay na parte inferior. Esta primeira etapa funciona direto no navegador.</p>
    </section>

    <section className="layout">
      <div className="panel">
        <h2><Scissors size={18} style={{display:"inline",verticalAlign:"-3px",marginRight:8}}/>Enviar gravação</h2>
        <p className="desc">Escolha os arquivos salvos no seu computador. O envio é local nesta versão: os vídeos não são enviados para um servidor.</p>

        <label className="field" htmlFor="game-video">1. Vídeo do gameplay <span className="required">*</span></label>
        <label className="uploadbox" htmlFor="game-video">
          <Upload size={22}/>
          <strong>{gameFile ? gameFile.name : "Selecionar vídeo do gameplay"}</strong>
          <small>{gameFile ? (gameFile.size / 1024 / 1024).toFixed(1) + " MB" : "Clique para escolher um arquivo de vídeo"}</small>
        </label>
        <input className="fileinput" id="game-video" type="file" accept="video/*" onChange={e=>handleGameFile(e.target.files?.[0])}/>

        <label className="field" htmlFor="cam-video">2. Vídeo da webcam <span className="optional">(opcional)</span></label>
        <label className="uploadbox secondary-upload" htmlFor="cam-video">
          <Video size={22}/>
          <strong>{camFile ? camFile.name : "Selecionar vídeo da webcam"}</strong>
          <small>{camFile ? (camFile.size / 1024 / 1024).toFixed(1) + " MB" : "Se tiver a webcam gravada separadamente, selecione aqui"}</small>
        </label>
        <input className="fileinput" id="cam-video" type="file" accept="video/*" onChange={e=>handleCamFile(e.target.files?.[0])}/>

        <div className="two">
          <div><label className="field" htmlFor="duration">Duração máxima do clipe</label><select className="control" id="duration" defaultValue="30"><option value="30">Até 30 segundos</option><option value="20">Até 20 segundos</option><option value="15">Até 15 segundos</option></select></div>
          <div><label className="field" htmlFor="style">Formato</label><select className="control" id="style" defaultValue="vertical"><option value="vertical">Vertical 9:16</option><option value="horizontal">Horizontal 16:9</option></select></div>
        </div>
        <button className="primary" type="button" disabled={!gameFile} onClick={()=>setStatus("Vídeos carregados na prévia! A próxima etapa será criar os cortes e exportar o MP4.")}>Preparar prévia</button>
        {status && <div className="notice" role="status">{status}</div>}
        <p className="privacy-note">Dica: para a montagem com duas imagens, grave o gameplay e a webcam em arquivos separados. Se sua gravação já tiver a webcam dentro dela, envie apenas o gameplay e confira a prévia.</p>
      </div>

      <aside className="panel">
        <h2>Prévia do clipe</h2>
        <p className="desc">Webcam em cima e gameplay embaixo • composição 9:16.</p>
        <div className="preview">
          <div className="webcam">
            {camUrl ? <video src={camUrl} controls muted playsInline /> : <div><Twitch size={25}/><br/>WEBCAM<br/><small>parte superior</small></div>}
          </div>
          <div className="game">
            {gameUrl ? <video src={gameUrl} controls playsInline /> : <div><Gamepad2 size={28}/><br/>GAMEPLAY<br/><small>parte inferior</small></div>}
            <div className="caption">Legenda automática aparecerá aqui</div>
          </div>
        </div>
        <div className="chips"><span className="chip">9:16 vertical</span><span className="chip">Até 30s</span><span className="chip">Legendas PT-BR</span></div>
        {gameFile && <p className="file-ready"><span className="ready-dot"/> Gameplay pronto para pré-visualizar</p>}
      </aside>
    </section>

    <section className="steps">
      <div className="step"><b><Sparkles size={15} style={{display:"inline",verticalAlign:"-3px"}}/> IA encontra</b><span>Próxima etapa: identificar reações, momentos engraçados e jogadas marcantes.</span></div>
      <div className="step"><b><Captions size={15} style={{display:"inline",verticalAlign:"-3px"}}/> Legenda e layout</b><span>Organizar webcam em cima, jogo embaixo e legendas legíveis.</span></div>
      <div className="step"><b><Download size={15} style={{display:"inline",verticalAlign:"-3px"}}/> Exporta</b><span>Preparar o MP4 vertical para TikTok, Reels e Shorts.</span></div>
    </section>
    <footer className="foot">POKELUK CLIP AI • Construído para criadores de conteúdo</footer>
  </main>;
}
