import { useRef, useEffect, useState, useCallback } from 'react';
import { prepareWithSegments, layoutNextLineRange, materializeLineRange } from '@chenglou/pretext';

const STICKER_URL = "https://media.base44.com/images/public/6a5378653654c34527c44045/feaa07f1a_1000260874.png";
const FONT = '16px "IBM Plex Mono", monospace';
const LINE_HEIGHT = 26;
const STICKER_GAP = 16;
const STICKER_SIZE = 150;

const PARAGRAPHS = [
  "there is something strangely unsatisfying about the current catalogue of memorial options. become a tree. become a diamond. become a reef. become an urn on a shelf. each is beautiful in its own right, but they all seem to assume that after death the only meaningful destination is somewhere quiet. somewhere natural. somewhere still.",
  "for those of us who have spent a lifetime around machines, that has always felt like an odd assumption. familiarity is not always a forest. sometimes it is the low hum of cooling fans, the click of relays, the glow of status leds in a dark room, or rows of racks whose only language is uptime.",
  "serverization begins with a simple thought experiment: what if the place that felt most like home continued to be home? not through uploaded consciousness or digital immortality, but simply through matter remaining where it always belonged. there is something deeply comforting about the idea that the same atoms which spent decades surrounded by hardware, cables, and systems might continue to exist in that environment long after the person is gone.",
  "not preserved as a monument, nor displayed as an object, but quietly becoming part of the architecture that keeps things running. a final migration from operator to infrastructure.",
  "perhaps the most enduring relationship many engineers ever have is not with a particular computer, but with computation itself. hardware changes, architectures evolve, software comes and goes, yet the machine room remains strangely familiar. every generation has its own rhythm: spinning disks replaced by solid state storage, towers replaced by blades, blades replaced by clusters. the sound changes, the shape changes, but the feeling never quite does.",
  "if one day there were a way for the corporeal shell to spend eternity in that same familiar environment, then perhaps the most fitting memorial would not be a stone in a cemetery, but another quiet component in a room built entirely around keeping systems alive. the final form, not of consciousness, but of proximity.",
];

function getDiamondObstacle(canvas, sticker) {
  if (!sticker) return null;
  const canvasRect = canvas.getBoundingClientRect();
  const stickerRect = sticker.getBoundingClientRect();
  const cx = (stickerRect.left + stickerRect.right) / 2 - canvasRect.left;
  const cy = (stickerRect.top + stickerRect.bottom) / 2 - canvasRect.top;
  const radius = (stickerRect.right - stickerRect.left) / 2;
  return { cx, cy, radius };
}

function computeLineLayout(y, obstacle, fullWidth) {
  let textX = 0;
  let availWidth = fullWidth;

  if (obstacle) {
    const lineCenter = y + LINE_HEIGHT / 2;
    const dy = Math.abs(lineCenter - obstacle.cy);
    if (dy < obstacle.radius) {
      const halfWidth = obstacle.radius - dy;
      const left = obstacle.cx - halfWidth;
      const right = obstacle.cx + halfWidth;
      if (right < fullWidth / 2) {
        textX = Math.max(0, right + STICKER_GAP);
        availWidth = fullWidth - textX;
      } else if (left > fullWidth / 2) {
        availWidth = Math.max(0, left - STICKER_GAP);
      } else {
        if (left > fullWidth - right) {
          availWidth = Math.max(0, left - STICKER_GAP);
        } else {
          textX = right + STICKER_GAP;
          availWidth = fullWidth - textX;
        }
      }
    }
  }

  return { textX, availWidth };
}

export default function AuthorsNote() {
  const pageRef = useRef(null);
  const canvasRef = useRef(null);
  const wrapperRef = useRef(null);
  const stickerRef = useRef(null);
  const preparedRef = useRef(null);
  const [stickerPos, setStickerPos] = useState({ x: -300, y: -300 });
  const [domText, setDomText] = useState('');
  const dragState = useRef({ dragging: false, startX: 0, startY: 0, origX: 0, origY: 0 });

  const computeDomText = useCallback((fullWidth) => {
    if (!preparedRef.current) return '';
    const paraTexts = [];
    for (const prepared of preparedRef.current) {
      let cursor = { segmentIndex: 0, graphemeIndex: 0 };
      let paraText = '';
      let first = true;
      while (true) {
        const range = layoutNextLineRange(prepared, cursor, fullWidth);
        if (range === null) break;
        const line = materializeLineRange(prepared, range);
        if (!first) paraText += '\n';
        paraText += line.text;
        cursor = range.end;
        first = false;
      }
      paraTexts.push(paraText);
    }
    return paraTexts.join('\n\n');
  }, []);

  useEffect(() => {
    document.fonts.ready.then(() => {
      preparedRef.current = PARAGRAPHS.map(p => prepareWithSegments(p, FONT));
      const wrapper = wrapperRef.current;
      const page = pageRef.current;
      if (wrapper && page) {
        setDomText(computeDomText(wrapper.clientWidth));
        const wrapperRect = wrapper.getBoundingClientRect();
        const pageRect = page.getBoundingClientRect();
        const isDesktop = window.innerWidth >= 1024;
        setStickerPos({
          x: wrapperRect.right - pageRect.left - STICKER_SIZE - 16,
          y: isDesktop ? 70 : 50,
        });
      }
    });
  }, [computeDomText]);

  const render = useCallback(() => {
    const canvas = canvasRef.current;
    const wrapper = wrapperRef.current;
    const sticker = stickerRef.current;
    if (!canvas || !wrapper || !preparedRef.current) return;

    const fullWidth = wrapper.clientWidth;
    if (fullWidth <= 0) return;

    const obstacle = getDiamondObstacle(canvas, sticker);

    let totalHeight = 0;
    for (const prepared of preparedRef.current) {
      let cursor = { segmentIndex: 0, graphemeIndex: 0 };
      while (true) {
        const { availWidth } = computeLineLayout(totalHeight, obstacle, fullWidth);
        if (availWidth <= 10) { totalHeight += LINE_HEIGHT; continue; }
        const range = layoutNextLineRange(prepared, cursor, availWidth);
        if (range === null) break;
        cursor = range.end;
        totalHeight += LINE_HEIGHT;
      }
      totalHeight += LINE_HEIGHT;
    }

    const dpr = window.devicePixelRatio || 1;
    canvas.width = fullWidth * dpr;
    canvas.height = totalHeight * dpr;
    canvas.style.width = fullWidth + 'px';
    canvas.style.height = totalHeight + 'px';

    const ctx = canvas.getContext('2d');
    ctx.scale(dpr, dpr);
    ctx.font = FONT;
    const fg = getComputedStyle(document.documentElement).getPropertyValue('--foreground').trim();
    const parts = fg.split(/\s+/);
    ctx.fillStyle = `hsl(${parts[0]}, ${parts[1]}, ${parts[2]})`;

    let y = 0;
    for (const prepared of preparedRef.current) {
      let cursor = { segmentIndex: 0, graphemeIndex: 0 };
      while (true) {
        const { textX, availWidth } = computeLineLayout(y, obstacle, fullWidth);
        if (availWidth <= 10) { y += LINE_HEIGHT; continue; }
        const range = layoutNextLineRange(prepared, cursor, availWidth);
        if (range === null) break;
        const line = materializeLineRange(prepared, range);
        ctx.fillText(line.text, textX, y + LINE_HEIGHT * 0.75);
        cursor = range.end;
        y += LINE_HEIGHT;
      }
      y += LINE_HEIGHT;
    }
  }, []);

  useEffect(() => {
    render();
  }, [stickerPos, render]);

  useEffect(() => {
    const handleResize = () => {
      render();
      const wrapper = wrapperRef.current;
      if (wrapper && preparedRef.current) {
        setDomText(computeDomText(wrapper.clientWidth));
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [render, computeDomText]);

  const onPointerDown = (e) => {
    dragState.current = {
      dragging: true,
      startX: e.clientX,
      startY: e.clientY,
      origX: stickerPos.x,
      origY: stickerPos.y,
    };
    e.currentTarget.setPointerCapture(e.pointerId);
    e.preventDefault();
  };

  const onPointerMove = (e) => {
    if (!dragState.current.dragging) return;
    setStickerPos({
      x: dragState.current.origX + (e.clientX - dragState.current.startX),
      y: dragState.current.origY + (e.clientY - dragState.current.startY),
    });
  };

  const onPointerUp = (e) => {
    dragState.current.dragging = false;
    e.currentTarget.releasePointerCapture(e.pointerId);
  };

  return (
    <div ref={pageRef} className="relative">
      <div className="mx-auto max-w-[900px] px-6 lg:px-10 pt-14 pb-6 lg:pt-20 lg:pb-8">
        <div className="font-mono text-xs tracking-widest text-accent mb-3">author's note</div>
        <h1 className="font-heading text-4xl sm:text-5xl lg:text-7xl leading-[0.9] tracking-tight">author's note</h1>
      </div>

      <div className="mx-auto max-w-[900px] px-6 lg:px-10 pb-16">
        <div className="font-mono text-xs tracking-widest text-accent mb-4">preface</div>
        <div ref={wrapperRef} className="relative">
          <canvas ref={canvasRef} className="block" />
          {domText && (
            <div
              className="authorsnote-overlay absolute inset-0 z-10 select-text"
              style={{
                color: 'transparent',
                font: FONT,
                lineHeight: `${LINE_HEIGHT}px`,
                whiteSpace: 'pre-wrap',
                overflow: 'hidden',
                pointerEvents: 'auto',
              }}
            >
              {domText}
            </div>
          )}
        </div>
      </div>

      <img
        ref={stickerRef}
        src={STICKER_URL}
        alt="the homebody club sticker"
        className="absolute z-20 cursor-grab active:cursor-grabbing"
        style={{
          width: `${STICKER_SIZE}px`,
          height: `${STICKER_SIZE}px`,
          left: `${stickerPos.x}px`,
          top: `${stickerPos.y}px`,
          transform: 'rotate(45deg)',
          touchAction: 'none',
          userSelect: 'none',
          WebkitUserSelect: 'none',
        }}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        draggable={false}
      />
    </div>
  );
}