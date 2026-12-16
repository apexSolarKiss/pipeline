/* The article owns its four drawings, opening views and download names. */
(() => {
  if (!window.DiagramReader || typeof pipelineDrawings === 'undefined') return;
  const drawings = {};
  for (const [id, drawing] of Object.entries(pipelineDrawings)) {
    drawings[id] = {
      ...drawing,
      export: {name: 'pipeline-' + id, fonts: 'diagrams/_dsa-tokens/fonts-embedded.js'}
    };
  }
  if (drawings['ontology-tree']) {
    drawings['ontology-tree'].firstView = {x: .81, y: 0, below: 640, scale: 1.32, span: 362};
  }
  // Preserve the approved grouped key in the wide, uncropped PNG.
  if (drawings['bounded-generativity']) {
    drawings['bounded-generativity'].export.key = {
      indent: 212, columns: 3, descriptionOffset: 224, rowGap: 30, bottom: 8
    };
  }
  DiagramReader.mountFigures(document.querySelector('.ap-pitch'), drawings);
})();
