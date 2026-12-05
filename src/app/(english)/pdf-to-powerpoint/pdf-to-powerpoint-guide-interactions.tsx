"use client";
import { useGuideTranslation } from "@/components/i18n/ServiceGuideLocale";
import { useId, useRef, useState } from "react";
const assets = "/images/pdf-to-powerpoint/";
const sizes: Record<string, {
    width: number;
    height: number;
}> = { "asset-1.webp": { "width": 1440, "height": 1442 }, "asset-2.webp": { "width": 1440, "height": 1442 }, "asset-3.webp": { "width": 1440, "height": 1799 }, "asset-4.webp": { "width": 1080, "height": 608 }, "asset-5.webp": { "width": 1200, "height": 924 }, "asset-6.webp": { "width": 1440, "height": 1824 } };
type Shot = {
    src: string;
    alt: string;
    caption: string;
};
type Step = {
    title: string;
    text: string;
    src: string;
    alt: string;
};
export function Screenshot({ src, alt, caption }: Shot) {
  const localize = useGuideTranslation();
    const dialog = useRef<HTMLDialogElement>(null), trigger = useRef<HTMLButtonElement>(null);
    const captionId = useId();
    const [opened, setOpened] = useState(false);
    const [full, setFull] = useState(false);
    return localize(<figure className="figure">
    <button type="button" className="zoom" ref={trigger} aria-label={`Enlarge: ${alt}`} aria-haspopup="dialog" onClick={() => { setOpened(true); setFull(false); dialog.current?.showModal(); }}>
      {/* eslint-disable-next-line @next/next/no-img-element -- optimized original screenshot with intrinsic dimensions. */}
      <img loading="lazy" decoding="async" src={assets + src} alt={alt} width={sizes[src].width} height={sizes[src].height}/>
    </button>
    <figcaption>{caption} <span>Click to enlarge</span>
    </figcaption>
    <dialog ref={dialog} className={`modal${full ? " full-size" : ""}`} aria-labelledby={captionId} onClose={() => { setOpened(false); trigger.current?.focus({ preventScroll: true }); }} onClick={e => { if (e.target === e.currentTarget)
        dialog.current?.close(); }}>
      <div className="modalhead">
        <strong id={captionId}>{alt}</strong>
        <button type="button" aria-pressed={full} onClick={() => setFull(!full)}>{full ? "Fit image" : "Full size"}</button>
    <button type="button" autoFocus onClick={() => dialog.current?.close()}>Close ×</button>
      </div>
      {/* eslint-disable-next-line @next/next/no-img-element -- full screenshot is loaded only when requested. */}
      <div className="image-scroll">{opened && <img src={assets + src} alt={alt}/>}</div>
    </dialog>
  </figure>);
}
export function Gallery({ steps }: {
    steps: Step[];
}) {
  const localize = useGuideTranslation();
    const [active, setActive] = useState(0), step = steps[active];
    return localize(<div className="gallery">
    <div className="stepcol" role="group" aria-label="PDF conversion screenshots">
      {steps.map((item, i) => <button key={item.title} type="button" className={`step${active === i ? " active" : ""}`} aria-pressed={active === i} onClick={() => setActive(i)}>
          <span className="stepno" aria-hidden="true">{i + 1}</span>
          <span>
            <strong>{item.title}</strong>
            <span className="step-description">{item.text}</span>
          </span>
        </button>)}
    </div>
    <div className="shotcol">
      <Screenshot src={step.src} alt={step.alt} caption={step.alt}/>
    </div>
  </div>);
}
const routes = { slide: ['Your PDF page becomes an image.', 'The slide preserves the page as a picture. Its text and artwork are not separate editable slide objects.'], notes: ['Extracted text goes into speaker notes.', 'Available selectable text is separate from the visible slide. Review it in PowerPoint’s notes area.'], scan: ['Scanned text needs recognition.', 'Free OCR can add recognized text to speaker notes. The visible slide remains an image; check OCR text for errors.'] };
export function OutputIllustration() {
  const localize = useGuideTranslation();
    const [route, setRoute] = useState<keyof typeof routes>("slide");
    const values = routes[route];
    return localize(<div className={"concept output-model"} aria-label={"Original illustration of PDF page images and PowerPoint speaker notes"}>
    <div className={"concept-title"}>One page. Two distinct places in PowerPoint.</div>
    <div className={"conceptcontrols"} role={"group"} aria-label={"Explore the output"}>
    <button type="button" aria-pressed={route === "slide"} onClick={() => setRoute("slide")}>Visible slide</button>
    <button type="button" aria-pressed={route === "notes"} onClick={() => setRoute("notes")}>Speaker notes</button>
    <button type="button" aria-pressed={route === "scan"} onClick={() => setRoute("scan")}>Scanned page</button>
    </div>
    <svg className={"output-svg"} viewBox={"0 0 920 360"} role={"img"} aria-labelledby={"model-title model-desc"}>
    <title id={"model-title"}>PDF page becomes a PowerPoint image slide</title>
    <desc id={"model-desc"}>An original PDF page is shown on the left. An arrow leads to a PowerPoint slide containing that page as an image, with a separate speaker notes area below.</desc>
    <defs>
    <marker id={"model-arrow"} viewBox={"0 0 10 10"} refX={"8"} refY={"5"} markerWidth={"7"} markerHeight={"7"} orient={"auto"}>
    <path d={"M0 0L10 5L0 10"} fill={"#d98c4a"}>
    </path>
    </marker>
    </defs>
    <rect x={"26"} y={"30"} width={"230"} height={"280"} rx={"12"} fill={"#fff"} stroke={"#cfdae4"} strokeWidth={"2"}>
    </rect>
    <text x={"48"} y={"63"} fontSize={"15"} fontWeight={"700"} fill={"#9c5b2e"}>SOURCE PDF</text>
    <rect x={"48"} y={"91"} width={"183"} height={"88"} rx={"6"} fill={"#f8e4cf"}>
    </rect>
    <path d={"M70 158L110 118L145 145L168 123L208 158"} fill={"none"} stroke={"#d99050"} strokeWidth={"4"}>
    </path>
    <rect x={"48"} y={"202"} width={"144"} height={"8"} rx={"4"} fill={"#334c60"}>
    </rect>
    <rect x={"48"} y={"224"} width={"183"} height={"6"} rx={"3"} fill={"#bac9d5"}>
    </rect>
    <rect x={"48"} y={"241"} width={"166"} height={"6"} rx={"3"} fill={"#bac9d5"}>
    </rect>
    <rect x={"48"} y={"258"} width={"176"} height={"6"} rx={"3"} fill={"#bac9d5"}>
    </rect>
    <path d={"M285 156H385"} stroke={"#d98c4a"} strokeWidth={"3"} markerEnd={"url(#model-arrow)"}>
    </path>
    <text x={"296"} y={"136"} fontSize={"12"} fill={"#756552"}>CONVERT</text>
    <rect x={"417"} y={"30"} width={"469"} height={"214"} rx={"12"} fill={"#fff"} stroke={"#91a9b9"} strokeWidth={"2"}>
    </rect>
    <text x={"440"} y={"61"} fontSize={"15"} fontWeight={"700"} fill={"#254b63"}>POWERPOINT SLIDE</text>
    <g id="model-slide" style={{ opacity: route === "slide" ? 1 : .45 }}> <rect x={"575"} y={"77"} width={"151"} height={"145"} rx={"5"} fill={"#f4f6f8"} stroke={"#d0dce4"}>
    </rect>
    <rect x={"593"} y={"91"} width={"115"} height={"48"} rx={"3"} fill={"#f8e4cf"}>
    </rect>
    <path d={"M608 129L632 106L653 121L667 109L694 129"} fill={"none"} stroke={"#d99050"} strokeWidth={"3"}>
    </path>
    <rect x={"593"} y={"155"} width={"85"} height={"5"} rx={"2"} fill={"#334c60"}>
    </rect>
    <rect x={"593"} y={"171"} width={"115"} height={"4"} rx={"2"} fill={"#bac9d5"}>
    </rect>
    <rect x={"593"} y={"183"} width={"102"} height={"4"} rx={"2"} fill={"#bac9d5"}>
    </rect>
    <rect x={"593"} y={"195"} width={"110"} height={"4"} rx={"2"} fill={"#bac9d5"}>
    </rect>
    </g>
    <g id="model-notes" style={{ opacity: route === "slide" ? .45 : 1 }}>
    <rect x={"417"} y={"259"} width={"469"} height={"73"} rx={"10"} fill={"#eaf3f1"} stroke={"#a7c8bd"}>
    </rect>
    <text x={"440"} y={"286"} fontSize={"13"} fontWeight={"700"} fill={"#286552"}>SPEAKER NOTES</text>
    <text x={"440"} y={"311"} fontSize={"14"} fill={"#47655c"}>Available extracted text belongs here.</text>
    </g>
    </svg>
    <div className={"model-explanation"} aria-live={"polite"}>
    <strong id={"route-output"}>{values[0]}</strong>
    <p id={"route-output-note"}>{values[1]}</p>
    </div>
    <small>Original explanatory illustration. Review the tested PowerPoint sample below.</small>
    </div>);
}
export function ReturnToTool() {
  const localize = useGuideTranslation();
    function go() {
        const tool = document.getElementById("pdf-to-powerpoint-tool");
        if (!tool)
            return;
        tool.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth", block: "start" });
        const button = Array.from(tool.querySelectorAll<HTMLButtonElement>("button:not([disabled])")).find(x => /^(Select PDF file|Start over|Replace PDF file)$/i.test(x.textContent?.trim() ?? "") || x.getAttribute("aria-label") === "Replace PDF file");
        (button ?? tool.querySelector<HTMLButtonElement>("button:not([disabled])") ?? tool).focus({ preventScroll: true });
    }
    return localize(<button type="button" className="primary" onClick={go}>Select PDF file</button>);
}
