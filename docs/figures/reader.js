/* Article controls for the four front-door drawings. No gallery globals or routes change. */
(() => {
  'use strict';

  const make = (tag, cls, text) => {
    const element = document.createElement(tag);
    if (cls) element.className = cls;
    if (text) element.textContent = text;
    return element;
  };
  const button = (label, name, act) => {
    const el = make('button', 'surface-action', label);
    el.type = 'button';
    el.setAttribute('aria-label', name);
    el.addEventListener('click', act);
    return el;
  };

  // Reuse the diagram font carrier only when a download is requested.
  let fontLoad;
  async function exportFonts() {
    if (!window.DSA_EMBEDDED_FONTS) {
      if (!fontLoad) {
        fontLoad = new Promise((resolve, reject) => {
          const script = make('script');
          script.onload = resolve;
          script.onerror = () => { fontLoad = null; reject(new Error('Diagram fonts unavailable')); };
          script.src = 'diagrams/_dsa-tokens/fonts-embedded.js';
          document.head.append(script);
        });
      }
      await fontLoad;
    }
    return window.DSA_EMBEDDED_FONTS.filter(f => f.style === 'normal').map(f =>
      '@font-face{font-family:' + f.family + ';font-weight:' + f.weight +
      ';src:url(data:font/woff2;base64,' + f.b64 + ') format("woff2")}').join('\n');
  }

  // One source of copy and paint for the responsive key and the exported key.
  // Export uses a stable, wide layout even when the live figure is on a phone.
  function appendKey(svg, key) {
    if (!key) return 0;
    const { x, y, width, height } = svg.viewBox.baseVal;
    const append = (tag, attrs, label) => {
      const element = document.createElementNS(svg.namespaceURI, tag);
      for (const [k,v] of Object.entries(attrs)) element.setAttribute(k,v);
      if (label) element.textContent = label;
      svg.append(element);
    };
    const type = (el, left, baseline) => {
      const style = getComputedStyle(el);
      const text = style.textTransform === 'uppercase' ? el.textContent.toUpperCase() : el.textContent;
      append('text', {x:left, y:baseline, fill:style.color, 'font-size':style.fontSize,
        'font-weight':style.fontWeight, 'font-family':style.fontFamily,
        'letter-spacing':style.letterSpacing}, text);
    };
    const start = x + 212;
    const column = (width-212)/3;
    [...key.children].forEach((group,index) => {
      const top = y+height+32+index*88;
      const line = index ? getComputedStyle(group) : getComputedStyle(key);
      append('line', {x1:x, x2:x+width, y1:top, y2:top, stroke:line.borderTopColor,
        'stroke-dasharray':index ? '2 4' : 'none'});
      type(group.querySelector('span'),x,top+34);
      group.querySelectorAll('dl > div').forEach((entry,i) => {
        const left = start+i*column;
        const swatch = getComputedStyle(entry.querySelector('i'));
        append('rect', {x:left, y:top+23, width:swatch.width, height:swatch.height,
          rx:swatch.borderTopLeftRadius, fill:swatch.backgroundColor, stroke:swatch.borderTopColor});
        type(entry.querySelector('dt'),left+32,top+34);
        type(entry.querySelector('dd'),index ? left+224 : left+32,top+(index ? 34 : 58));
      });
    });
    return 162;
  }

  async function download(svg, name) {
    const fontCSS = await exportFonts();
    const clone = svg.cloneNode(true);
    // Resolve the actual active DS paints. Keep the masks, strokes, transforms
    // and typography. Selection and viewport position are transient UI state.
    const live = svg.querySelectorAll('*');
    const props = ['fill','stroke','stroke-width','stroke-dasharray','stroke-linecap',
      'stroke-opacity','font-family','font-size','font-weight','letter-spacing',
      'dominant-baseline','text-anchor','text-transform'];
    clone.querySelectorAll('*').forEach((el,i) => {
      if (el.closest('defs') || el.localName === 'g') return;
      const css = getComputedStyle(live[i]);
      if (el.matches('rect.node-box:not(.fn-cut, .fn-jud)')) {
        el.setAttribute('rx',css.rx);
        el.setAttribute('ry',css.ry);
      }
      for (const prop of props) el.style.setProperty(prop, css.getPropertyValue(prop));
    });
    clone.querySelector('.hit-layer')?.remove();
    clone.removeAttribute('style');
    const { x,y,width,height } = svg.viewBox.baseVal;
    const padding = Math.max(width,height) * .045;
    const keyHeight = appendKey(clone, svg.closest('figure').querySelector('.reader-key'));
    const w = width + padding*2, h = height + padding*2 + keyHeight;
    const scale = 3200 / Math.max(w,h);
    const canvas = make('canvas');
    canvas.width = Math.round(w*scale);
    canvas.height = Math.round(h*scale);
    clone.setAttribute('width', canvas.width);
    clone.setAttribute('height', canvas.height);
    clone.setAttribute('viewBox', [x-padding,y-padding,w,h].join(' '));
    const css = document.createElementNS(svg.namespaceURI, 'style');
    css.textContent = fontCSS;
    clone.prepend(css);
    const ctx = canvas.getContext('2d');
    const token = n => getComputedStyle(svg).getPropertyValue(n).trim();
    const theme = token('--bg-from').toLowerCase() === token('--ask-ink-light').toLowerCase() ? 'dark' : 'light';
    const cx = canvas.width / 2, cy = canvas.height / 2;
    const d = (cx+cy)/2;
    const bg = ctx.createLinearGradient(cx-d,cy+d,cx+d,cy-d);
    bg.addColorStop(0, token('--bg-from'));
    bg.addColorStop(1, token('--bg-to'));
    ctx.fillStyle = bg;
    ctx.fillRect(0,0,canvas.width,canvas.height);
    ctx.fillStyle = token('--surface-glass');
    ctx.fillRect(0,0,canvas.width,canvas.height);
    const image = new Image();
    image.src = 'data:image/svg+xml;charset=utf-8,' +
      encodeURIComponent(new XMLSerializer().serializeToString(clone));
    await image.decode();
    ctx.drawImage(image,0,0);
    const blob = await new Promise(resolve => canvas.toBlob(resolve,'image/png'));
    if (!blob) throw new Error('PNG rendering failed');
    const link = make('a');
    link.download = 'pipeline-' + name + '-' + theme + '.png';
    link.href = URL.createObjectURL(blob);
    document.body.append(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(link.href), 30000);
  }

  function inspector(svg, figure, details) {
    const panel = make('div', 'reader-detail');
    panel.setAttribute('aria-live','polite');
    figure.append(panel);
    const targets = [...svg.querySelectorAll('.node-hit')];
    let pinned;
    const hint = 'Select an item for details.';
    panel.textContent = hint;
    const render = target => {
      if (!target) { panel.replaceChildren(hint); return; }
      const [title,...lines] = details[target.dataset.id];
      const close = button('Close', 'Close detail', () => {
        pin(null);
        target.focus({preventScroll:true});
      });
      panel.replaceChildren(make('strong','',title), ...lines.map(t => make('p','',t)));
      if (pinned) panel.prepend(close);
      panel.scrollTop = 0;
    };
    const pin = target => {
      pinned = target;
      targets.forEach(t => t.setAttribute('aria-pressed', String(t === target)));
      render(target);
    };
    for (const hit of targets) {
      const select = () => pin(hit === pinned ? null : hit);
      hit.setAttribute('role','button');
      hit.setAttribute('tabindex','0');
      hit.setAttribute('aria-label',details[hit.dataset.id][0]);
      hit.setAttribute('aria-pressed','false');
      hit.addEventListener('click', select);
      hit.addEventListener('keydown', event => {
        if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); select(); }
      });
      hit.addEventListener('pointerenter', e => { if (!pinned && !figure.closest('dialog') && e.pointerType === 'mouse') render(hit); });
      hit.addEventListener('pointerleave', () => { if (!pinned) render(null); });
    }
    svg.addEventListener('click', e => { if (!e.target.closest('.node-hit')) pin(null); });
    figure.addEventListener('keydown', e => {
      if (pinned && e.key === 'Escape') { e.preventDefault(); pin(null); }
    });
  }

  for (const figure of document.querySelectorAll('[data-drawing]')) {
    const key = figure.dataset.drawing;
    const art = pipelineDrawings[key];
    const title = figure.querySelector('.surface-panel-title').textContent;
    const stage = make('div','reader-stage');
    const svg = new DOMParser().parseFromString(art.drawing,'image/svg+xml').documentElement;
    if (svg.localName !== 'svg') continue;
    svg.setAttribute('aria-label',title);
    stage.setAttribute('role','region');
    stage.setAttribute('aria-label',title + ' diagram');
    stage.tabIndex = 0;
    stage.append(svg);
    const status = make('div','reader-status');
    status.setAttribute('role','status');
    const tools = make('div','reader-tools');
    tools.setAttribute('role','group');
    tools.setAttribute('aria-label',title + ' controls');
    const dialog = make('dialog','reader-dialog');
    dialog.setAttribute('aria-label', title + ' expanded');
    document.body.append(dialog);
    const {width,height} = svg.viewBox.baseVal;
    const tree = key === 'ontology-tree';
    let factor = 1;
    let fitScale = 1;
    // At fit the figure remains in the article's normal scrolling flow.
    // Zoom creates native scrollable space, including for touch and keyboard.
    function position(x,y) {
      stage.scrollLeft = x*stage.scrollWidth - stage.clientWidth/2;
      stage.scrollTop = y*stage.scrollHeight - stage.clientHeight/2;
    }
    function layout() {
      const maxW = stage.clientWidth;
      if (!maxW) return;
      if (!dialog.open) stage.style.height = Math.ceil(Math.min(maxW/width,1.38)*height) + 'px';
      fitScale = Math.min(maxW/width,stage.clientHeight/height);
      const scale = fitScale*factor;
      svg.style.width = width*scale + 'px';
      svg.style.height = height*scale + 'px';
      stage.toggleAttribute('data-pan',factor>1);
      minus.disabled = factor<=1;
      plus.disabled = factor>=8;
    }
    function zoom(by, point) {
      const rect = svg.getBoundingClientRect();
      const frame = stage.getBoundingClientRect();
      let x = ((point?.clientX ?? frame.left+frame.width/2)-rect.left)/rect.width;
      let y = ((point?.clientY ?? frame.top+frame.height/2)-rect.top)/rect.height;
      if (tree && by>1 && factor===1 && !point) { x=.81; y=0; }
      factor = Math.min(8,Math.max(1,factor*by));
      layout();
      position(x,y);
    }
    function fit() {
      factor=1;
      layout();
      position(.5,.5);
    }
    const placeholder = make('div', 'ap-figure');
    function expand() {
      if (dialog.open) { dialog.close(); return; }
      placeholder.style.height = figure.getBoundingClientRect().height + 'px';
      figure.replaceWith(placeholder);
      dialog.append(figure);
      stage.style.removeProperty('height');
      toggle.textContent='Close';
      toggle.setAttribute('aria-label','Close expanded diagram');
      dialog.showModal();
      toggle.focus({preventScroll:true});
      fit();
      if (tree && stage.clientWidth < 640) zoom(Math.min(1.32/fitScale, width/362));
      else if (fitScale<.7 && !tree) {
        zoom(1.05/fitScale);
        // A short viewport with the legend can otherwise open above the first box.
        const start = keyPanel && svg.querySelector('.node-box').getBBox();
        position(0, start ? (start.y + start.height/2 - svg.viewBox.baseVal.y)/height : 0);
      }
    }
    dialog.addEventListener('close', () => {
      placeholder.replaceWith(figure);
      toggle.textContent='Expand';
      toggle.setAttribute('aria-label','Expand diagram');
      fit();
      toggle.focus({preventScroll:true});
    });
    const minus = button('−','Zoom out',()=>zoom(1/1.5));
    const plus = button('+','Zoom in',()=>zoom(1.5));
    const toggle = button('Expand','Expand diagram',expand);
    const png = button('PNG ↓','Download diagram as PNG',async () => {
      png.disabled=true;
      status.textContent='';
      try { await download(svg,key); }
      catch (err) { status.textContent='Could not save the PNG. Try again or open the technical diagram.'; }
      finally { png.disabled=false; }
    });
    tools.append(minus,button('Fit','Fit diagram',fit),plus,toggle);
    figure.querySelector('figcaption').append(png,tools);
    const keyPanel = figure.querySelector('.reader-key');
    if (keyPanel) {
      keyPanel.before(stage,status);
      new ResizeObserver(() => {
        if (keyPanel.scrollHeight > keyPanel.clientHeight+1) keyPanel.tabIndex = 0;
        else keyPanel.removeAttribute('tabindex');
      }).observe(keyPanel);
    } else figure.append(stage,status);
    if (svg.querySelector('.node-hit')) inspector(svg,figure,art.details);
    stage.addEventListener('click',event => {
      if (factor===1 && !event.target.closest('.node-hit')) zoom(Math.max(1.5,1.1/fitScale),event);
    });
    let drag, moved = false;
    stage.addEventListener('click', e => {
      if (moved && e.detail) { moved = false; e.stopImmediatePropagation(); }
    }, true);
    stage.addEventListener('pointerdown',e=>{
      moved=false;
      if (e.button || e.pointerType!=='mouse' || factor===1) return;
      drag={x:e.clientX,y:e.clientY,left:stage.scrollLeft,top:stage.scrollTop};
    });
    stage.addEventListener('pointermove',e=>{
      if (!drag || !e.buttons) return;
      const dx=e.clientX-drag.x,dy=e.clientY-drag.y;
      if (!stage.hasAttribute('data-drag') && Math.hypot(dx,dy)<5) return;
      moved = true;
      stage.setPointerCapture(e.pointerId);
      stage.setAttribute('data-drag','');
      stage.scrollLeft=drag.left-dx;
      stage.scrollTop=drag.top-dy;
    });
    const endDrag=()=>{ drag=null;stage.removeAttribute('data-drag'); };
    for (const event of ['pointerup','lostpointercapture','pointercancel']) stage.addEventListener(event,endDrag);
    const resize = new ResizeObserver(layout);
    resize.observe(stage);
    fit();
  }
})();
