"use client";

/**
 * The virtual tour's interactive part: map/list switch, the details panel, the
 * list search and the 360° dialog. three.js is loaded only here and only in
 * the browser: the campus scene when the device can draw it, the 360° viewer
 * on first use. Both are disposed when the page unmounts.
 */
import { useCallback, useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import { flushSync } from "react-dom";
import Image from "next/image";
import Icon from "@/components/Icon";
import { cx } from "@/lib/cx";
import type { ImageMetadata } from "@/lib/image";
import type { TourBlock } from "@/scripts/tour-types";
import type * as PanoModule from "@/scripts/tour-pano";
import type * as SceneModule from "@/scripts/tour-scene";
import s from "./page.module.css";

type Props = {
  blocks: TourBlock[];
  /** The list card photo of each block, by block id. */
  photos: Record<string, ImageMetadata>;
};

type Mode = "map" | "list";

/* Browser-only facts, read without an effect: false on the server and while
   hydrating, the real value after. */
const subscribe = () => () => {};
const yes = () => true;
const no = () => false;
let webgl: boolean | undefined;
const canDrawWebGL = () => {
  if (webgl === undefined) {
    try { webgl = !!document.createElement("canvas").getContext("webgl2"); } catch { webgl = false; }
  }
  return webgl;
};

export default function VirtualTour({ blocks, photos }: Props) {
  const byId = useMemo(() => new Map(blocks.map((b) => [b.id, b])), [blocks]);

  /** True once the page is interactive: the "Step inside" buttons show from then. */
  const ready = useSyncExternalStore(subscribe, yes, no);
  /** The map, if this device can draw it. */
  const canWebGL = useSyncExternalStore(subscribe, canDrawWebGL, no);

  const [picked, setPicked] = useState<Mode>("map");
  const mode: Mode = canWebGL ? picked : "list";
  const [current, setCurrent] = useState<string | null>(null);
  const [query, setQuery] = useState("");
  const [viewing, setViewing] = useState<TourBlock | null>(null);

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const labelsRef = useRef<HTMLDivElement>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const panoCanvasRef = useRef<HTMLCanvasElement>(null);
  const sceneRef = useRef<ReturnType<typeof SceneModule.createScene> | null>(null);
  const panoRef = useRef<ReturnType<typeof PanoModule.createPano> | null>(null);
  const openerRef = useRef<HTMLElement | null>(null);
  const mountedRef = useRef(false);
  const currentRef = useRef<string | null>(null);

  /* ── Panel ── */
  const select = useCallback((id: string) => {
    if (!byId.has(id)) return;
    currentRef.current = id;
    setCurrent(id);
    sceneRef.current?.focus(id);
  }, [byId]);
  const closePanel = useCallback(() => {
    currentRef.current = null;
    setCurrent(null);
    sceneRef.current?.focus(null);
  }, []);

  /* ── Map, if this device can draw it ── */
  useEffect(() => {
    if (!canWebGL) return;
    let cancelled = false;
    let scene: ReturnType<typeof SceneModule.createScene> | null = null;
    import("@/scripts/tour-scene").then(({ createScene }) => {
      if (cancelled || !canvasRef.current || !labelsRef.current) return;
      scene = createScene({ canvas: canvasRef.current, labels: labelsRef.current, blocks, onSelect: select });
      sceneRef.current = scene;
      if (currentRef.current) scene.focus(currentRef.current);
    });
    return () => {
      cancelled = true;
      scene?.dispose();
      if (sceneRef.current === scene) sceneRef.current = null;
    };
  }, [canWebGL, blocks, select]);

  useEffect(() => {
    if (!canWebGL) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && currentRef.current && !dialogRef.current?.open) closePanel();
    };
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  }, [canWebGL, closePanel]);

  /* ── 360° dialog, loaded on first use ── */
  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
      panoRef.current?.dispose();
      panoRef.current = null;
    };
  }, []);

  const openView = async (id: string, from: HTMLElement) => {
    const b = byId.get(id);
    const dialog = dialogRef.current;
    const canvas = panoCanvasRef.current;
    if (!b || !dialog || !canvas) return;
    openerRef.current = from;
    flushSync(() => setViewing(b));
    if (!dialog.open) dialog.showModal();
    if (!panoRef.current) {
      const { createPano } = await import("@/scripts/tour-pano");
      if (!mountedRef.current) return;
      panoRef.current ??= createPano(canvas);
    }
    await panoRef.current.show(b.view.src, b.view.hfov, b.view.w, b.view.h);
    if (mountedRef.current) canvas.focus();
  };
  const onDialogClose = () => {
    panoRef.current?.stop();
    openerRef.current?.focus();
  };

  /* ── List search ── */
  const words = query.toLowerCase().trim().split(/\s+/).filter(Boolean);
  const haystacks = useMemo(
    () => new Map(blocks.map((b) => [b.id, [b.name, b.kind, b.summary, ...b.facilities].join(" ").toLowerCase()])),
    [blocks],
  );
  const hits = new Set(blocks.filter((b) => words.every((w) => haystacks.get(b.id)!.includes(w))).map((b) => b.id));
  const shown = hits.size;

  const panel = current ? byId.get(current) : undefined;

  return (
    <>
      <section className={s.tour} aria-labelledby="tour-title">
        <div className={s["tour-bar"]}>
          <div>
            <a className={s["tour-home"]} href="/"><Icon name="arrow-left" size={18} /> Back to home</a>
            <h1 id="tour-title">Explore the <em>campus</em></h1>
            <p className={s["tour-note"]}>
              <span className={s["tour-badge"]}>Prototype</span>
              Building positions are illustrative until the full 3D model is ready.
            </p>
          </div>
          <div className={s["tour-modes"]} role="group" aria-label="View">
            <button type="button" className={s.mode} aria-pressed={mode === "map"} hidden={!canWebGL} onClick={() => setPicked("map")}><Icon name="compass" size={18} /> Map</button>
            <button type="button" className={s.mode} aria-pressed={mode === "list"} hidden={!canWebGL} onClick={() => setPicked("list")}><Icon name="menu" size={18} /> List</button>
          </div>
        </div>

        <div className={s["tour-stage"]} hidden={mode !== "map"}>
          <canvas ref={canvasRef} aria-label="3D map of the campus. Use the labels or the list view to explore." role="img" />
          {/* The scene script adds a button (.pin) per block here. */}
          <div className={s["tour-labels"]} ref={labelsRef} />
          <p className={s["tour-hint"]}>Drag to turn · scroll or pinch to zoom · select a label</p>
          <button type="button" className={s["tour-reset"]} onClick={closePanel}><Icon name="rotate-ccw" size={18} /> Whole campus</button>

          <aside className={s.panel} hidden={!panel} aria-live="polite">
            <button type="button" className={s["panel-close"]} aria-label="Close" onClick={closePanel}><Icon name="close" size={20} /></button>
            <p className={s["panel-kind"]}>{panel?.kind}</p>
            <h2 className={s["panel-title"]}>{panel?.name}</h2>
            <p className={s["panel-summary"]}>{panel?.summary}</p>
            <h3>Labs and facilities</h3>
            <ul className={s["panel-list"]}>{panel?.facilities.map((f) => <li key={f}>{f}</li>)}</ul>
            <div className={s["panel-actions"]}>
              <button type="button" className={s["step-in"]} onClick={(e) => current && openView(current, e.currentTarget)}><Icon name="compass" size={20} /> Step inside (360°)</button>
              <a className={s["panel-more"]} href={panel?.href} hidden={!panel?.href}>More about it <span aria-hidden="true">→</span></a>
            </div>
          </aside>
        </div>

        <div className={s["tour-list"]} hidden={mode !== "list"}>
          <div className={s["list-search"]} role="search">
            <label htmlFor="tour-search" className="visually-hidden">Search buildings, labs and facilities</label>
            <Icon name="search" size={20} className="list-search-icon" />
            <input id="tour-search" type="search" placeholder="Search buildings, labs and facilities, e.g. dialysis, library, hostel" autoComplete="off" value={query} onChange={(e) => setQuery(e.target.value)} />
            <p className={s["list-count"]} aria-live="polite">{shown} {shown === 1 ? "place" : "places"}</p>
          </div>
          <p className={s["list-empty"]} hidden={shown > 0}>Nothing matches that. Try a building, a lab or a facility, such as “radiology” or “football”.</p>
          <ul>
            {blocks.map((b) => {
              const img = photos[b.id];
              return (
                <li className={s.card} data-accent={b.accent} id={`block-${b.id}`} key={b.id} hidden={!hits.has(b.id)}>
                  <Image src={img} alt="" width={480} height={Math.round((480 * img.height) / img.width)} className="card-img" />
                  <div className={s["card-body"]}>
                    <p className={s["panel-kind"]}>{b.kind}</p>
                    <h2>{b.name}</h2>
                    <p>{b.summary}</p>
                    <ul className={s["panel-list"]}>{b.facilities.map((f) => <li key={f}>{f}</li>)}</ul>
                    <div className={s["panel-actions"]}>
                      <button type="button" className={s["step-in"]} hidden={!ready} onClick={(e) => openView(b.id, e.currentTarget)}><Icon name="compass" size={20} /> Step inside (360°)</button>
                      <button
                        type="button"
                        className={cx(s["panel-more"], s["as-link"])}
                        hidden={!canWebGL}
                        onClick={() => {
                          // Show the stage first, so the scene can measure it when it frames the block.
                          flushSync(() => setPicked("map"));
                          select(b.id);
                        }}
                      >
                        Show on map <span aria-hidden="true">→</span>
                      </button>
                      {b.href && <a className={s["panel-more"]} href={b.href}>More about it <span aria-hidden="true">→</span></a>}
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <dialog className={s.pano} ref={dialogRef} aria-labelledby="pano-title" onClose={onDialogClose}>
        <div className={s["pano-stage"]}>
          <canvas ref={panoCanvasRef} tabIndex={0} aria-describedby="pano-help" aria-label={viewing ? `Look around: ${viewing.view.alt}` : undefined} />
        </div>
        <div className={s["pano-bar"]}>
          <div>
            <p className={s["pano-kicker"]}>Inside</p>
            <h2 id="pano-title">{viewing?.name}</h2>
            <p id="pano-help" className={s["pano-help"]}>Drag or use the arrow keys to look around; scroll, pinch or +/− to zoom.</p>
          </div>
          <span className={s["pano-badge"]} hidden={!!viewing && viewing.view.hfov >= 360}>Preview photo · 360° capture coming</span>
          <button type="button" className={s["pano-close"]} onClick={() => dialogRef.current?.close()}><Icon name="close" size={20} /> Close</button>
        </div>
      </dialog>
    </>
  );
}
