import { useState, useEffect, useRef, useCallback } from 'react';
import { useLocation } from 'react-router-dom';
import { Plus, Trash2 } from 'lucide-react';

const HIGHLIGHT_COLORS = ['#e9cfc9', '#dba623', '#a9b79a', '#9fc4c0', '#cfc8da'];
const UNDERLINE_STYLES = {
  dotted: 'underline dotted #1c1a17',
  dashed: 'underline dashed #1c1a17',
  wavy: 'underline wavy #1c1a17',
};
const STORAGE_KEY = 'serverize_highlights';

function getStored(pagePath) {
  try {
    const all = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
    return all[pagePath] || [];
  } catch {
    return [];
  }
}

function saveStored(pagePath, highlights) {
  try {
    const all = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
    all[pagePath] = highlights;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(all));
  } catch {}
}

// Returns the rect of the topmost line of an element (for multi-line highlights)
function getTopLineRect(el) {
  const rects = el.getClientRects();
  if (!rects.length) return el.getBoundingClientRect();
  let topRect = rects[0];
  for (let i = 1; i < rects.length; i++) {
    if (rects[i].top < topRect.top) topRect = rects[i];
  }
  return topRect;
}

function createMarkElement(color, note, underline) {
  const mark = document.createElement('mark');
  mark.style.backgroundColor = color;
  mark.style.color = '#1c1a17';
  mark.dataset.highlight = 'true';
  mark.dataset.color = color;
  mark.style.cursor = 'pointer';
  if (underline) {
    mark.dataset.underline = underline;
    mark.style.textDecoration = UNDERLINE_STYLES[underline];
    mark.style.textUnderlineOffset = '2px';
  }
  if (note) {
    mark.dataset.note = note;
    mark.style.borderBottom = '1px dashed #1c1a17';
    mark.style.cursor = 'help';
  }
  return mark;
}

export default function TextHighlighter() {
  const location = useLocation();
  const [showToolbar, setShowToolbar] = useState(false);
  const [toolbarPos, setToolbarPos] = useState({ top: 0, left: 0 });
  const [noteText, setNoteText] = useState('');
  const [editMark, setEditMark] = useState(null);
  const [pendingUnderline, setPendingUnderline] = useState(null);
  const [noteTooltip, setNoteTooltip] = useState({ visible: false, text: '', x: 0, y: 0, placement: 'above', color: '#e9cfc9', maxWidth: 280 });
  const savedRangeRef = useRef(null);
  const hideTimeoutRef = useRef(null);

  // Restore highlights on page load
  useEffect(() => {
    const restore = () => {
      const stored = getStored(location.pathname);
      if (!stored.length) return;
      const mainEl = document.querySelector('main');
      if (!mainEl) return;

      stored.forEach(({ text, color, note, underline }) => {
        const walker = document.createTreeWalker(mainEl, NodeFilter.SHOW_TEXT, {
          acceptNode: (node) => {
            if (!node.nodeValue.trim()) return NodeFilter.FILTER_REJECT;
            const p = node.parentNode;
            if (['MARK', 'SCRIPT', 'STYLE', 'PRE', 'TABLE'].includes(p.nodeName)) return NodeFilter.FILTER_REJECT;
            return NodeFilter.FILTER_ACCEPT;
          },
        });
        let textNode;
        while ((textNode = walker.nextNode())) {
          const idx = textNode.nodeValue.indexOf(text);
          if (idx !== -1) {
            const range = document.createRange();
            range.setStart(textNode, idx);
            range.setEnd(textNode, idx + text.length);
            const contents = range.extractContents();
            const mark = createMarkElement(color, note, underline);
            mark.appendChild(contents);
            range.insertNode(mark);
            break;
          }
        }
      });
    };
    const timer = setTimeout(restore, 300);
    return () => clearTimeout(timer);
  }, [location.pathname]);

  // Selection + click on existing marks + toolbar lifecycle
  useEffect(() => {
    const handleMouseUp = (e) => {
      if (e.target.closest('[data-toolbar]')) return;

      const sel = window.getSelection();
      const hasSelection = sel && !sel.isCollapsed && sel.toString().trim().length >= 2;

      if (hasSelection) {
        const range = sel.getRangeAt(0);
        const mainEl = document.querySelector('main');
        if (mainEl && mainEl.contains(range.commonAncestorContainer)) {
          savedRangeRef.current = range.cloneRange();
          const rect = range.getBoundingClientRect();
          setToolbarPos({ top: rect.top - 10, left: rect.left + rect.width / 2 });
          setNoteText('');
          setEditMark(null);
          setPendingUnderline(null);
          setShowToolbar(true);
          return;
        }
      }

      // No new selection — check if clicking on an existing mark
      const mark = e.target.closest('mark[data-highlight]');
      if (mark) {
        const topRect = getTopLineRect(mark);
        setEditMark(mark);
        setNoteText(mark.dataset.note || '');
        setToolbarPos({ top: topRect.top - 10, left: topRect.left + topRect.width / 2 });
        setShowToolbar(true);
        sel?.removeAllRanges();
        return;
      }

      // Clicked elsewhere — close
      setShowToolbar(false);
      savedRangeRef.current = null;
      setEditMark(null);
    };

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setShowToolbar(false);
        savedRangeRef.current = null;
        setEditMark(null);
      }
    };

    document.addEventListener('mouseup', handleMouseUp);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mouseup', handleMouseUp);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  // Note tooltip — anchored to topmost line, positioned in nearest blank space
  useEffect(() => {
    const handleOver = (e) => {
      const mark = e.target.closest('mark[data-note]');
      if (!mark?.dataset.note) return;

      if (hideTimeoutRef.current) {
        clearTimeout(hideTimeoutRef.current);
        hideTimeoutRef.current = null;
      }

      const topRect = getTopLineRect(mark);
      const mainEl = document.querySelector('main');
      if (!mainEl) return;
      const mainRect = mainEl.getBoundingClientRect();
      const color = mark.dataset.color || '#e9cfc9';

      const isAtStart = topRect.left < mainRect.left + 60;

      let placement, x, y, maxWidth;

      if (isAtStart) {
        placement = 'above';
        x = topRect.left;
        y = topRect.top;
        maxWidth = Math.min(280, window.innerWidth - x - 16);
      } else {
        const leftMargin = mainRect.left;
        const rightMargin = window.innerWidth - mainRect.right;

        if (rightMargin >= 180) {
          placement = 'right';
          x = mainRect.right + 12;
          y = topRect.top;
          maxWidth = Math.min(260, rightMargin - 24);
        } else if (leftMargin >= 180) {
          placement = 'left';
          x = mainRect.left - 12;
          y = topRect.top;
          maxWidth = Math.min(260, leftMargin - 24);
        } else {
          placement = 'above';
          x = topRect.left;
          y = topRect.top;
          maxWidth = Math.min(280, window.innerWidth - x - 16);
        }
      }

      setNoteTooltip({ visible: true, text: mark.dataset.note, x, y, placement, color, maxWidth });
    };

    const handleOut = (e) => {
      if (!e.target.closest('mark[data-note]')) return;
      hideTimeoutRef.current = setTimeout(() => {
        setNoteTooltip((prev) => ({ ...prev, visible: false }));
      }, 200);
    };

    document.addEventListener('mouseover', handleOver);
    document.addEventListener('mouseout', handleOut);
    return () => {
      document.removeEventListener('mouseover', handleOver);
      document.removeEventListener('mouseout', handleOut);
    };
  }, []);

  const updateStoredForMark = useCallback((mark) => {
    const text = mark.textContent;
    const color = mark.dataset.color;
    const note = mark.dataset.note || undefined;
    const underline = mark.dataset.underline || undefined;
    const stored = getStored(location.pathname);
    const idx = stored.findIndex((h) => h.text === text);
    if (idx !== -1) {
      stored[idx] = { text, color, note, underline };
      saveStored(location.pathname, stored);
    }
  }, [location.pathname]);

  const applyHighlight = useCallback((color) => {
    // Edit existing mark — change color
    if (editMark) {
      editMark.style.backgroundColor = color;
      editMark.dataset.color = color;
      updateStoredForMark(editMark);
      return;
    }

    // New highlight
    const range = savedRangeRef.current;
    if (!range) return;
    const text = range.toString().trim();
    if (!text) return;

    const contents = range.extractContents();
    const note = noteText.trim();
    const underline = pendingUnderline;
    const mark = createMarkElement(color, note, underline);
    mark.appendChild(contents);
    range.insertNode(mark);

    const stored = getStored(location.pathname);
    stored.push({ text, color, note: note || undefined, underline: underline || undefined });
    saveStored(location.pathname, stored);

    window.getSelection()?.removeAllRanges();
    savedRangeRef.current = null;
    setNoteText('');
    setPendingUnderline(null);
    setShowToolbar(false);
  }, [location.pathname, noteText, editMark, pendingUnderline, updateStoredForMark]);

  const applyUnderline = useCallback((underlineStyle) => {
    if (editMark) {
      if (editMark.dataset.underline === underlineStyle) {
        delete editMark.dataset.underline;
        editMark.style.textDecoration = '';
      } else {
        editMark.dataset.underline = underlineStyle;
        editMark.style.textDecoration = UNDERLINE_STYLES[underlineStyle];
        editMark.style.textUnderlineOffset = '2px';
      }
      updateStoredForMark(editMark);
      return;
    }
    setPendingUnderline((prev) => (prev === underlineStyle ? null : underlineStyle));
  }, [editMark, updateStoredForMark]);

  const saveNote = useCallback(() => {
    if (!editMark) {
      applyHighlight(HIGHLIGHT_COLORS[0]);
      return;
    }
    const note = noteText.trim();
    if (note) {
      editMark.dataset.note = note;
      editMark.style.borderBottom = '1px dashed #1c1a17';
      editMark.style.cursor = 'help';
    } else {
      delete editMark.dataset.note;
      editMark.style.borderBottom = '';
      editMark.style.cursor = 'pointer';
    }
    updateStoredForMark(editMark);
    setShowToolbar(false);
    setEditMark(null);
  }, [editMark, noteText, applyHighlight, updateStoredForMark]);

  const removeHighlight = useCallback(() => {
    if (!editMark) return;
    const text = editMark.textContent;
    const parent = editMark.parentNode;
    while (editMark.firstChild) {
      parent.insertBefore(editMark.firstChild, editMark);
    }
    parent.removeChild(editMark);

    const stored = getStored(location.pathname);
    const filtered = stored.filter((h) => h.text !== text);
    saveStored(location.pathname, filtered);

    setEditMark(null);
    setShowToolbar(false);
  }, [editMark, location.pathname]);

  // Tooltip position + arrow
  const tooltipStyle = {
    top: `${noteTooltip.y}px`,
    left: `${noteTooltip.x}px`,
    maxWidth: `${noteTooltip.maxWidth}px`,
    backgroundColor: noteTooltip.color,
    color: '#1c1a17',
    borderColor: 'rgba(28,26,23,0.15)',
  };

  if (noteTooltip.placement === 'above') {
    tooltipStyle.transform = 'translateY(-100%)';
    tooltipStyle.marginTop = '-8px';
  } else if (noteTooltip.placement === 'left') {
    tooltipStyle.transform = 'translateX(-100%)';
    tooltipStyle.marginLeft = '-8px';
  }

  return (
    <>
      {showToolbar && (
        <div
          data-toolbar
          className="fixed z-[100] flex flex-col gap-2 bg-toolbar border border-border p-3 shadow-lg rounded"
          style={{
            top: `${toolbarPos.top}px`,
            left: `${toolbarPos.left}px`,
            transform: 'translate(-50%, -100%)',
          }}
        >
          <div className="flex items-center gap-2">
            {HIGHLIGHT_COLORS.map((color) => (
              <button
                key={color}
                onMouseDown={(e) => e.preventDefault()}
                onClick={() => applyHighlight(color)}
                className="w-6 h-6 rounded-full border border-border hover:scale-110 transition-transform"
                style={{ backgroundColor: color }}
                title={color}
              />
            ))}
            <button
              onMouseDown={(e) => e.preventDefault()}
              className="relative w-6 h-6 rounded-full border border-border hover:scale-110 transition-transform flex items-center justify-center bg-background overflow-hidden"
              title="custom color"
            >
              <Plus className="w-3.5 h-3.5 text-foreground" />
              <input
                type="color"
                className="absolute inset-0 opacity-0 cursor-pointer"
                onChange={(e) => applyHighlight(e.target.value)}
              />
            </button>
            {editMark && (
              <button
                onMouseDown={(e) => e.preventDefault()}
                onClick={removeHighlight}
                className="w-6 h-6 rounded-full border border-border hover:scale-110 transition-transform flex items-center justify-center bg-background"
                title="remove highlight"
              >
                <Trash2 className="w-3.5 h-3.5 text-foreground" />
              </button>
            )}
          </div>
          <div className="flex items-center gap-1.5">
            <span className="font-mono text-[10px] text-accent">underline</span>
            {Object.entries(UNDERLINE_STYLES).map(([name, style]) => {
              const isActive = editMark ? editMark.dataset.underline === name : pendingUnderline === name;
              return (
                <button
                  key={name}
                  onMouseDown={(e) => e.preventDefault()}
                  onClick={() => applyUnderline(name)}
                  className={`px-2 py-0.5 font-mono text-[10px] border transition-colors ${isActive ? 'border-foreground bg-foreground text-background' : 'border-border hover:border-foreground text-foreground'}`}
                  style={isActive ? {} : { textDecoration: style, textUnderlineOffset: '2px' }}
                >
                  {name}
                </button>
              );
            })}
          </div>
          <input
            type="text"
            value={noteText}
            onChange={(e) => setNoteText(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                e.preventDefault();
                saveNote();
              }
            }}
            placeholder={editMark ? 'edit note...' : 'add a note...'}
            className="font-mono text-xs px-2 py-1 bg-background border border-border outline-none min-w-[180px] text-foreground placeholder:text-accent"
          />
        </div>
      )}
      {noteTooltip.visible && (
        <div
          className="fixed z-[101] p-3 shadow-lg rounded border text-xs font-mono leading-relaxed whitespace-pre-wrap break-words"
          style={tooltipStyle}
          onMouseEnter={() => {
            if (hideTimeoutRef.current) {
              clearTimeout(hideTimeoutRef.current);
              hideTimeoutRef.current = null;
            }
          }}
          onMouseLeave={() => setNoteTooltip((prev) => ({ ...prev, visible: false }))}
        >
          {noteTooltip.text}
          {noteTooltip.placement === 'above' && (
            <div
              className="absolute left-1/2 -translate-x-1/2 -bottom-[7px] w-3.5 h-3.5 rotate-45 border-r border-b"
              style={{ backgroundColor: noteTooltip.color, borderColor: 'rgba(28,26,23,0.25)' }}
            />
          )}
          {noteTooltip.placement === 'left' && (
            <div
              className="absolute top-1/2 -translate-y-1/2 -right-[7px] w-3.5 h-3.5 rotate-45 border-t border-r"
              style={{ backgroundColor: noteTooltip.color, borderColor: 'rgba(28,26,23,0.25)' }}
            />
          )}
          {noteTooltip.placement === 'right' && (
            <div
              className="absolute top-1/2 -translate-y-1/2 -left-[7px] w-3.5 h-3.5 rotate-45 border-b border-l"
              style={{ backgroundColor: noteTooltip.color, borderColor: 'rgba(28,26,23,0.25)' }}
            />
          )}
        </div>
      )}
    </>
  );
}