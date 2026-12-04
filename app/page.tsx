"use client";

import { useState } from "react";
import { Sparkles, Scissors, Captions, Download, Twitch, Gamepad2 } from "lucide-react";

export default function Home() {
  const [platform, setPlatform] = useState("Twitch");
  const [url, setUrl] = useState("");
  const [status, setStatus] = useState("");
  const [busy, setBusy] = useState(false);

  function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("");
    if (!url.trim()) {
      setStatus("Cole o link da gravação antes de continuar.");
      return;
    }
    try {
      const parsed = new URL(url);
      const allowed = platform === "Twitch"
        ? parsed.hostname.endsWith("twitch.tv")
        : parsed.hostname.endsWith("kick.com");
      if (!allowed) {
        setStatus(`O endereço não parece ser um link válido da ${platform}. Confira a plataforma selecionada.`);
        return;
      }
    } catch {
      setStatus("Esse link parece inválido. Confira e tente novamente.");
      return;
    }
    setBusy(true);
    setStatus("Link validado. A próxima etapa é conectar a ingestão autorizada de VOD e o serviço de análise. Esta versão ainda não processa nem baixa vídeos.");
    setBusy(false);
  }

  return <main className="shell">
    <header className="topbar">
      <div className="logo">POKELUK <span>CLIP AI</span></div>
      <div className="statuspill">VERSÃO INICIAL</div>
    </header>

    <section className="hero">
      <div className="eyebrow"><Sparkles size={14} style={{display:"inline",verticalAlign:"-2px"}}/> SEUS MELHORES MOMENTOS, AUTOMATICAMENTE</div>
      <h1>Sua live merece virar<br/><span className="gradient">vários bons clipes.</span></h1>
      <p>Prepare cortes verticais de até 30 segundos, com webcam na parte superior, gameplay na parte inferior e espaço para legendas em português.</p>
    </section>

    <section className="layout">
      <div className="panel">
        <h2><Scissors size={18} style={{display:"inline",verticalAlign:"-3px",marginRight:8}}/>Nova análise</h2>
        <p className="desc">Informe a plataforma e o link da gravação da live (VOD).</p>
        <form onSubmit={submit}>
          <label className="field" htmlFor="platform">Plataforma</label>
          <select className="control" id="platform" value={platform} onChange={e=>setPlatform(e.target.value)}>
            <option>Twitch</option><option>Kick</option>
          </select>
          <label className="field" htmlFor="vod">Link da gravação</label>
          <input className="control" id="vod" type="url" placeholder={platform === "Twitch" ? "https://www.twitch.tv/videos/..." : "https://kick.com/..."} value={url} onChange={e=>setUrl(e.target.value)}/>
          <div className="two">
            <div><label className="field">Duração máxima</label><select className="control" defaultValue="30"><option value="30">Até 30 segundos</option><option value="20">Até 20 segundos</option><option value="15">Até 15 segundos</option></select></div>
            <div><label className="field">Seleção de momentos</label><select className="control" defaultValue="auto"><option value="auto">Todos os melhores momentos</option><option value="funny">Engraçados e reações</option><option value="game">Jogadas intensas</option></select></div>
          </div>
          <button className="primary" type="submit" disabled={busy}>{busy ? "Validando..." : "Analisar gravação"}</button>
        </form>
        {status && <div className="notice" role="status">{status}</div>}
        <p className="desc" style={{marginTop:14,marginBottom:0}}>A análise automática e a exportação serão ativadas quando conectarmos o serviço de vídeo/IA. Não cole senhas ou tokens neste campo.</p>
      </div>

      <aside className="panel">
        <h2>Prévia do clipe vertical</h2>
        <p className="desc">Composição 9:16 para Reels, TikTok e Shorts.</p>
        <div className="preview">
          <div className="webcam"><div><Twitch size={25}/><br/>WEBCAM<br/><small>parte superior</small></div></div>
          <div className="game"><div><Gamepad2 size={28}/><br/>GAMEPLAY<br/><small>parte inferior</small></div><div className="caption">Legenda automática sincronizada</div></div>
        </div>
        <div className="chips"><span className="chip">9:16 vertical</span><span className="chip">Até 30s</span><span className="chip">Legendas PT-BR</span><span className="chip">Sem marca-d'água</span></div>
      </aside>
    </section>

    <section className="steps">
      <div className="step"><b><Sparkles size={15} style={{display:"inline",verticalAlign:"-3px"}}/> IA encontra</b><span>Detecta reações, momentos engraçados e jogadas marcantes.</span></div>
      <div className="step"><b><Captions size={15} style={{display:"inline",verticalAlign:"-3px"}}/> Legenda e layout</b><span>Organiza webcam em cima, jogo embaixo e legendas legíveis.</span></div>
      <div className="step"><b><Download size={15} style={{display:"inline",verticalAlign:"-3px"}}/> Exporta</b><span>Prepara MP4 vertical para suas redes sociais.</span></div>
    </section>
    <footer className="foot">POKELUK CLIP AI • Construído para criadores de conteúdo</footer>
  </main>;
}
