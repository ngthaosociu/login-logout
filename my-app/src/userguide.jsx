import { useState } from "react";
import "./userguide.css";

const guides = [
  { id: "full-guide", name: "FootwearIQ Full User Guide (September 2025).pdf", size: "10.5 MB" },
  { id: "mobile-guide", name: "FootwearIQ Mobile App Guide (September 2025).pdf", size: "2.8 MB" },
  { id: "website-guide", name: "FootwearIQ Quick start website guide (September 2025).pdf", size: "7.3 MB" },
  { id: "app-import", name: "FIQ App Import Guide.mp4", size: "17.7 MB" },
  { id: "download-guide", name: "FootwearIQ Download Guide.pdf", size: "80 KB" },
  { id: "factsheet", name: "FootwearIQ Factsheet (September 2025).pdf", size: "1.0 MB" },
  { id: "web-import", name: "FIQ Web Import Guide & Standardizing.mp4", size: "16.3 MB" },
  { id: "makes-list", name: "FootwearIQ Footwear Makes List.pdf", size: "370 KB" }
];

function fileUrl(file) {
  const extension = file.name.endsWith(".pdf") ? ".pdf" : ".mp4";
  return "/guides/" + file.id + extension;
}

function Icon({ name }) {
  const paths = {
    Grid: "M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z",
    List: "M2 5h2m4 0h14M2 12h2m4 0h14M2 19h2m4 0h14",
    PDF: "M5 2h9l5 5v15H5z M14 2v6h5M9 13h6m-6 4h6",
    MP4: "M3 4h18v16H3z M10 9l5 3-5 3z",
    Close: "M6 6l12 12M18 6 6 18"
  };
  return <svg viewBox="0 0 24 24" aria-hidden="true"><path d={paths[name]} /></svg>;
}

function UserGuides() {
  const [view, setView] = useState("Grid");
  const [preview, setPreview] = useState(null);

  function renderFile(file) {
    const pdf = file.name.endsWith(".pdf");
    const type = pdf ? "PDF" : "MP4";

    return (
      <article className="ug-item" key={file.id}>
        <button className="ug-file" aria-label={file.name}
                title="Double-click or press Enter to preview"
                onDoubleClick={() => setPreview(file)}
                onKeyDown={event => {
                  if (event.key === "Enter") {
                    event.preventDefault();
                    setPreview(file);
                  }
                }}>
          <span className={"ug-type " + type}>
            {view === "Grid" ? type : <Icon name={type} />}
          </span>
          {view === "Grid" && <img src={"/guides/" + file.id + ".jpg"} alt="" />}
          <strong>{file.name}</strong>
          {view === "List" && <>
            <span>Nov 11, 2026</span>
            <span>{pdf ? "PDF document" : "MP4 video"}</span>
            <span>{file.size}</span>
          </>}
        </button>
      </article>
    );
  }

  return (
    <section className="ug">
      <header className="ug-header">
        <div>
          <h1>GUIDE</h1>
        </div>
        <div className="ug-view">
          <strong>VIEW</strong>
          <div>
            {["Grid", "List"].map(mode => (
              <button key={mode} title={mode} aria-label={mode} aria-pressed={view === mode}
                      onClick={() => setView(mode)}><Icon name={mode} /></button>
            ))}
          </div>
        </div>
      </header>

      <div className={view === "Grid" ? "ug-grid" : "ug-list"}>
        {view === "List" && <div className="ug-columns">
          <span>NAME</span><span>DATE MODIFIED</span><span>FILE TYPE</span><span>SIZE</span>
        </div>}
        {guides.map(renderFile)}
      </div>

      {preview && (
        <dialog className="ug-preview" aria-label={preview.name}
                ref={element => { if (element && !element.open) element.showModal(); }}
                onClose={() => setPreview(null)}>
          <form method="dialog">
            <strong>{preview.name}</strong>
            <button aria-label="Close"><Icon name="Close" /></button>
          </form>
          {preview.name.endsWith(".pdf")
            ? <iframe src={fileUrl(preview) + "#toolbar=0"} title={preview.name} />
            : <video controls controlsList="nodownload" playsInline src={fileUrl(preview)} />}
        </dialog>
      )}
    </section>
  );
}

export default UserGuides;
