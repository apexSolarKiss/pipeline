/* pipeline reader figures. Vector artwork from the existing V, H, FLOW and bounded diagrams.
   Same topology, shorter labels, native surface styling in reader.css. */
const pipelineDrawings = {
  "inheritance-spine": {
    drawing: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="71 47 412 433">
<g class="edges">
<path d="M 276.9 106 L 276.9 120.5" class="edge"></path>
<path d="M 276.9 120.5 L 276.9 135" class="edge"></path>
<path d="M 276.9 179 L 276.9 193.5" class="edge"></path>
<path d="M 276.9 193.5 L 276.9 208" class="edge"></path>
<path d="M 276.9 252 L 276.9 266.5" class="edge"></path>
<path d="M 276.9 266.5 L 276.9 281" class="edge"></path>
<path d="M 276.9 325 L 276.9 339.5" class="edge"></path>
<path d="M 276.9 339.5 L 276.9 354" class="edge"></path>
<path d="M 276.9 398 L 276.9 412.5" class="edge"></path>
<path d="M 276.9 412.5 L 276.9 427" class="edge"></path></g>
<g class="nodes">
<rect x="106.09999999999997" y="56" width="341.6" height="50" class="node-box root"></rect>
<text x="276.9" y="73" text-anchor="middle" class="node-label root">Direction across layers</text>
<text x="276.9" y="93" text-anchor="middle" class="node-note">Shared direction becomes specific to each image.</text>
<rect x="135.79999999999998" y="135" width="282.2" height="44" class="node-box"></rect>
<text x="276.9" y="150" text-anchor="middle" class="node-label">Brand direction</text>
<text x="276.9" y="166" text-anchor="middle" class="node-note">Shared identity, visual language + rules.</text>
<rect x="120.29999999999998" y="208" width="313.2" height="44" class="node-box"></rect>
<text x="276.9" y="223" text-anchor="middle" class="node-label">Product category</text>
<text x="276.9" y="239" text-anchor="middle" class="node-note">Requirements specific to this kind of product.</text>
<rect x="89.29999999999998" y="281" width="375.2" height="44" class="node-box"></rect>
<text x="276.9" y="296" text-anchor="middle" class="node-label">Type of work</text>
<text x="276.9" y="312" text-anchor="middle" class="node-note">Extra direction for collections, marketing or campaigns.</text>
<rect x="79.99999999999997" y="354" width="393.8" height="44" class="node-box"></rect>
<text x="276.9" y="369" text-anchor="middle" class="node-label">This brief</text>
<text x="276.9" y="385" text-anchor="middle" class="node-note">Purpose, references, requirements, latitude + deliverables.</text>
<rect x="157.49999999999997" y="427" width="238.8" height="44" class="node-box"></rect>
<text x="276.9" y="442" text-anchor="middle" class="node-label">Each image</text>
<text x="276.9" y="458" text-anchor="middle" class="node-note">The shot’s role + required output.</text></g></svg>`
  },
  "bounded-generativity": {
    drawing: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="115 82 1350 441">
<defs>
<mask id="exe-holes" maskUnits="userSpaceOnUse" x="586" y="180" width="436" height="258">
<rect x="590" y="184" width="428" height="250" rx="8" ry="8" fill="#fff"></rect>
<rect x="653" y="226" width="30" height="30" rx="2" ry="2" transform="rotate(45 668 241)" fill="#000"></rect>
<circle cx="760" cy="244" r="15" fill="#000"></circle>
<path d="M 852 230 L 870 260 L 834 260 Z" fill="#000"></path>
<rect x="934" y="233" width="28" height="28" rx="4" ry="4" fill="#000"></rect>
<rect x="685" y="322" width="30" height="30" rx="4" ry="4" fill="#000"></rect>
<rect x="797" y="326" width="26" height="26" rx="2" ry="2" transform="rotate(45 810 339)" fill="#000"></rect>
<circle cx="920" cy="337" r="13" fill="#000"></circle>
<path d="M 590 246 L 608 310" fill="none" stroke="#000" stroke-width="1"></path>
<path d="M 590 394 L 608 330" fill="none" stroke="#000" stroke-width="1"></path>
<path d="M 620 396 L 988 396" fill="none" stroke="#000" stroke-width="1" stroke-dasharray="1 5"></path>
<path d="M 988 396 L 1114 350" fill="none" stroke="#000" stroke-width="1" stroke-dasharray="1 5"></path></mask>
<mask id="exe-outside" maskUnits="userSpaceOnUse" x="0" y="0" width="1600" height="620">
<rect x="0" y="0" width="1600" height="620" fill="#fff"></rect>
<rect x="590" y="184" width="428" height="250" rx="8" ry="8" fill="#000"></rect></mask></defs>
<g class="edges">
<path class="edge" fill="none" d="M 296 320 L 372 320"></path>
<path class="edge-arrowhead" d="M 363 314.375 L 363 325.625 L 372 320 Z"></path>
<path class="edge" fill="none" d="M 540 320 L 584 320"></path>
<path class="edge-arrowhead" d="M 579 314.375 L 579 325.625 L 588 320 Z"></path>
<path class="edge" fill="none" d="M 576 246 L 576 394"></path>
<path class="edge-arrowhead" d="M 570.375 255 L 581.625 255 L 576 246 Z"></path>
<path class="edge-arrowhead" d="M 570.375 385 L 581.625 385 L 576 394 Z"></path>
<path class="edge" fill="none" d="M 1018 320 L 1098 320"></path>
<path class="edge-arrowhead" d="M 1089 314.375 L 1089 325.625 L 1098 320 Z"></path>
<circle class="edge fn-jud-ring" cx="1144" cy="320" r="42" fill="none"></circle>
<path class="edge" fill="none" d="M 988 396 L 1114 350" stroke-dasharray="1 5" mask="url(#exe-outside)"></path>
<path class="edge" fill="none" d="M 1144 278 L 1144 246"></path>
<path class="edge-arrowhead" d="M 1138.375 251 L 1149.625 251 L 1144 242 Z"></path>
<path class="edge" fill="none" d="M 1234 213 L 1298 213"></path>
<path class="edge-arrowhead" d="M 1289 207.375 L 1289 218.625 L 1298 213 Z"></path></g>
<g class="nodes">
<rect x="124" y="300" width="172" height="40" class="node-box fn-leg surface-fill"></rect>
<text x="210" y="320" class="node-label fn-leg surface-fill-ink" text-anchor="middle">source of intent</text>
<text x="140" y="356" class="node-note" text-anchor="start">sets the purpose</text>
<text x="140" y="374" class="node-note" text-anchor="start">+ the standard</text>
<rect x="340" y="112" width="930" height="402" rx="14" ry="14" class="flow-group"></rect>
<text x="805" y="98" class="flow-tag" text-anchor="middle">bounded generativity</text>
<rect x="376" y="282" width="164" height="76" class="node-box fn-leg surface-fill"></rect>
<text x="458" y="302" class="node-label fn-leg surface-fill-ink" text-anchor="middle">creative brief</text>
<text x="458" y="320" class="node-note fn-leg surface-fill-ink" text-anchor="middle">sets direction</text>
<text x="458" y="338" class="node-note fn-leg surface-fill-ink" text-anchor="middle">grants room to vary</text>
<rect x="590" y="184" width="428" height="250" rx="8" ry="8" class="fn-exe surface-fill" mask="url(#exe-holes)"></rect>
<rect x="590" y="184" width="428" height="250" rx="8" ry="8" class="flow-group fn-exe-chamber"></rect>
<text x="804" y="454" class="section-tag" text-anchor="middle">making candidate images</text>
<text x="562" y="358" class="flow-tag" text-anchor="middle" transform="rotate(-90 562 358)">aperture</text>
<text x="562" y="220" class="flow-tag" text-anchor="middle" transform="rotate(-90 562 220)">permitted variation</text>
<rect x="653" y="226" width="30" height="30" rx="2" ry="2" transform="rotate(45 668 241)" class="node-box fn-cut"></rect>
<circle cx="760" cy="244" r="15" class="node-box fn-cut"></circle>
<path d="M 852 230 L 870 260 L 834 260 Z" class="node-box fn-cut"></path>
<rect x="934" y="233" width="28" height="28" rx="4" ry="4" class="node-box fn-cut"></rect>
<rect x="685" y="322" width="30" height="30" rx="4" ry="4" class="node-box fn-cut"></rect>
<rect x="797" y="326" width="26" height="26" rx="2" ry="2" transform="rotate(45 810 339)" class="node-box fn-cut"></rect>
<circle cx="920" cy="337" r="13" class="node-box fn-cut"></circle>
<text x="804" y="208" class="flow-tag fn-exe surface-fill-ink" text-anchor="middle">image variations</text>
<text x="804" y="390" class="node-note fn-exe surface-fill-ink" text-anchor="middle">· · ·  creative discretion where granted  · · ·</text>
<rect x="1118" y="294" width="52" height="52" rx="4" ry="4" class="node-box fn-jud surface-fill"></rect>
<text x="1144" y="394" class="flow-tag" text-anchor="middle">selection + closure</text>
<text x="1144" y="412" class="node-note" text-anchor="middle">choose one candidate</text>
<text x="1144" y="429" class="node-note" text-anchor="middle">aperture closes</text>
<rect x="1054" y="184" width="180" height="58" class="node-box"></rect>
<text x="1144" y="207" class="node-label" text-anchor="middle">approve + record</text>
<text x="1144" y="225" class="node-note" text-anchor="middle">bind version to use</text>
<rect x="1306" y="184" width="150" height="58" class="node-box"></rect>
<text x="1381" y="207" class="node-label" text-anchor="middle">accepted asset</text>
<text x="1381" y="225" class="node-note" text-anchor="middle">+ decision record</text></g></svg>`
  },
  "ontology-tree": {
    drawing: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="55 36 918 1075">
<g class="edges">
<path d="M 349.8 70 L 367.8 70 L 367.8 70 L 385.8 70" class="edge"></path>
<path d="M 577.6 70 L 595.6 70 L 595.6 70 L 613.6 70" class="edge"></path>
<path d="M 577.6 70 L 595.6 70 L 595.6 120 L 613.6 120" class="edge"></path>
<path d="M 349.8 70 L 367.8 70 L 367.8 182 L 385.8 182" class="edge"></path>
<path d="M 577.6 182 L 595.6 182 L 595.6 182 L 613.6 182" class="edge"></path>
<path d="M 577.6 182 L 595.6 182 L 595.6 232 L 613.6 232" class="edge"></path>
<path d="M 349.8 70 L 367.8 70 L 367.8 294 L 385.8 294" class="edge"></path>
<path d="M 577.6 294 L 595.6 294 L 595.6 294 L 613.6 294" class="edge"></path>
<path d="M 577.6 294 L 595.6 294 L 595.6 344 L 613.6 344" class="edge"></path>
<path d="M 577.6 294 L 595.6 294 L 595.6 394 L 613.6 394" class="edge"></path>
<path d="M 349.8 70 L 367.8 70 L 367.8 456 L 385.8 456" class="edge"></path>
<path d="M 577.6 456 L 595.6 456 L 595.6 456 L 613.6 456" class="edge"></path>
<path d="M 577.6 456 L 595.6 456 L 595.6 506 L 613.6 506" class="edge"></path>
<path d="M 577.6 456 L 595.6 456 L 595.6 556 L 613.6 556" class="edge"></path>
<path d="M 577.6 456 L 595.6 456 L 595.6 606 L 613.6 606" class="edge"></path>
<path d="M 577.6 456 L 595.6 456 L 595.6 656 L 613.6 656" class="edge"></path>
<path d="M 577.6 456 L 595.6 456 L 595.6 706 L 613.6 706" class="edge"></path>
<path d="M 577.6 456 L 595.6 456 L 595.6 756 L 613.6 756" class="edge"></path>
<path d="M 349.8 70 L 367.8 70 L 367.8 818 L 385.8 818" class="edge"></path>
<path d="M 577.6 818 L 595.6 818 L 595.6 818 L 613.6 818" class="edge"></path>
<path d="M 577.6 818 L 595.6 818 L 595.6 868 L 613.6 868" class="edge"></path>
<path d="M 349.8 70 L 367.8 70 L 367.8 930 L 385.8 930" class="edge"></path>
<path d="M 577.6 930 L 595.6 930 L 595.6 930 L 613.6 930" class="edge"></path>
<path d="M 577.6 930 L 595.6 930 L 595.6 980 L 613.6 980" class="edge"></path>
<path d="M 577.6 930 L 595.6 930 L 595.6 1030 L 613.6 1030" class="edge"></path>
<path d="M 577.6 930 L 595.6 930 L 595.6 1080 L 613.6 1080" class="edge"></path></g>
<g class="nodes">
<rect x="64" y="45" width="285.8" height="50" class="node-box root"></rect>
<text x="86" y="64" class="node-label root">Information for production</text>
<text x="86" y="83" class="node-note">What a production system needs to know.</text>
<text x="399.8" y="70" class="node-label section">/ INTENT</text>
<line x1="385.8" y1="83" x2="577.6" y2="83" class="section-rule" stroke-opacity="0.4"></line>
<rect x="613.6" y="48" width="350.4" height="44" class="node-box"></rect>
<text x="627.6" y="64" class="node-label">Business goal</text>
<text x="627.6" y="82" class="node-note">The commercial purpose of the image.</text>
<rect x="613.6" y="98" width="350.4" height="44" class="node-box"></rect>
<text x="627.6" y="114" class="node-label">Creative intent</text>
<text x="627.6" y="132" class="node-note">The idea + direction it should express.</text>
<text x="399.8" y="182" class="node-label section">/ INPUTS</text>
<line x1="385.8" y1="195" x2="577.6" y2="195" class="section-rule" stroke-opacity="0.4"></line>
<rect x="613.6" y="160" width="350.4" height="44" class="node-box"></rect>
<text x="627.6" y="176" class="node-label">Product facts</text>
<text x="627.6" y="194" class="node-note">What must remain accurate.</text>
<rect x="613.6" y="210" width="350.4" height="44" class="node-box"></rect>
<text x="627.6" y="226" class="node-label">References + fixed anchors</text>
<text x="627.6" y="244" class="node-note">Visual guidance + features to preserve.</text>
<text x="399.8" y="294" class="node-label section">/ REQUIREMENTS</text>
<line x1="385.8" y1="307" x2="577.6" y2="307" class="section-rule" stroke-opacity="0.4"></line>
<rect x="613.6" y="272" width="350.4" height="44" class="node-box"></rect>
<text x="627.6" y="288" class="node-label">Structure</text>
<text x="627.6" y="306" class="node-note">Image types, shot plan, composition + crop.</text>
<rect x="613.6" y="322" width="350.4" height="44" class="node-box"></rect>
<text x="627.6" y="338" class="node-label">Style</text>
<text x="627.6" y="356" class="node-note">Style rules + approved visual limits.</text>
<rect x="613.6" y="372" width="350.4" height="44" class="node-box"></rect>
<text x="627.6" y="388" class="node-label">Technical</text>
<text x="627.6" y="406" class="node-note">Resolution, formats, naming + asset management.</text>
<text x="399.8" y="456" class="node-label section">/ CREATIVE DISCRETION</text>
<line x1="385.8" y1="469" x2="577.6" y2="469" class="section-rule" stroke-opacity="0.4"></line>
<rect x="613.6" y="434" width="350.4" height="44" class="node-box"></rect>
<text x="627.6" y="450" class="node-label">Within the granted room</text>
<text x="627.6" y="468" class="node-note">Use the latitude the brief grants.</text>
<rect x="613.6" y="484" width="350.4" height="44" class="node-box"></rect>
<text x="627.6" y="500" class="node-label">Aperture // room to vary</text>
<text x="627.6" y="518" class="node-note">The range allowed, distinct from judgment within it.</text>
<rect x="613.6" y="534" width="350.4" height="44" class="node-box"></rect>
<text x="627.6" y="550" class="node-label">Directed by creative intent</text>
<text x="627.6" y="568" class="node-note">Choose what best expresses the idea.</text>
<rect x="613.6" y="584" width="350.4" height="44" class="node-box"></rect>
<text x="627.6" y="600" class="node-label">Bounded by requirements</text>
<text x="627.6" y="618" class="node-note">Respect the defined limits.</text>
<rect x="613.6" y="634" width="350.4" height="44" class="node-box"></rect>
<text x="627.6" y="650" class="node-label">Guided by references</text>
<text x="627.6" y="668" class="node-note">Follow the approved visual guidance.</text>
<rect x="613.6" y="684" width="350.4" height="44" class="node-box"></rect>
<text x="627.6" y="700" class="node-label">Who may decide</text>
<text x="627.6" y="718" class="node-note">Only those given authority can choose.</text>
<rect x="613.6" y="734" width="350.4" height="44" class="node-box"></rect>
<text x="627.6" y="750" class="node-label">Selection</text>
<text x="627.6" y="768" class="node-note">Choose the candidate truest to the brief.</text>
<text x="399.8" y="818" class="node-label section">/ DELIVERABLES</text>
<line x1="385.8" y1="831" x2="577.6" y2="831" class="section-rule" stroke-opacity="0.4"></line>
<rect x="613.6" y="796" width="350.4" height="44" class="node-box"></rect>
<text x="627.6" y="812" class="node-label">Images + variants</text>
<text x="627.6" y="830" class="node-note">The required set of deliverables.</text>
<rect x="613.6" y="846" width="350.4" height="44" class="node-box"></rect>
<text x="627.6" y="862" class="node-label">Per-image requirements</text>
<text x="627.6" y="880" class="node-note">What each image must deliver.</text>
<text x="399.8" y="930" class="node-label section">/ GOVERNANCE</text>
<line x1="385.8" y1="943" x2="577.6" y2="943" class="section-rule" stroke-opacity="0.4"></line>
<rect x="613.6" y="908" width="350.4" height="44" class="node-box"></rect>
<text x="627.6" y="924" class="node-label">Decision owner</text>
<text x="627.6" y="942" class="node-note">Who is responsible for each decision.</text>
<rect x="613.6" y="958" width="350.4" height="44" class="node-box"></rect>
<text x="627.6" y="974" class="node-label">Approval + override limits</text>
<text x="627.6" y="992" class="node-note">What needs review and who can override.</text>
<rect x="613.6" y="1008" width="350.4" height="44" class="node-box"></rect>
<text x="627.6" y="1024" class="node-label">Approval + record</text>
<text x="627.6" y="1042" class="node-note">Approve a version for a use. Record the decision.</text>
<rect x="613.6" y="1058" width="350.4" height="44" class="node-box"></rect>
<text x="627.6" y="1074" class="node-label">Reuse + related images</text>
<text x="627.6" y="1092" class="node-note">Rules for reuse, variants + consistency.</text></g></svg>`
  },
  "visual-payload-architecture": {
    drawing: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-807 52 1165 1026">
<g class="edges">
<path d="M -652.56103515625 112 L -380.56103515625 112" class="edge-rail"></path>
<path d="M -380.56103515625 107.5 L -380.56103515625 116.5 L -372.56103515625 112 Z" class="edge-arrowhead"></path>
<path d="M -211.78369140625 160 L 0 160" class="converge"></path>
<path d="M -222.822265625 216 L 0 216" class="converge"></path>
<path d="M -219.40719604492188 272 L 0 272" class="converge"></path>
<path d="M -210 328 L 0 328" class="converge"></path>
<path d="M -239.859375 384 L 0 384" class="converge"></path>
<path d="M 0 160 L 0 476" class="converge"></path>
<path d="M -4.5 476 L 4.5 476 L 0 484 Z" class="edge-arrowhead"></path>
<path d="M 0 524 L 0 566" class="edge"></path>
<path d="M -4.5 566 L 4.5 566 L 0 574 Z" class="edge-arrowhead"></path>
<path d="M 0 614 L 0 639" class="edge"></path>
<path d="M -273.7353515625 639 L 273.7353515625 639" class="edge"></path>
<path d="M -273.7353515625 639 L -273.7353515625 656" class="edge"></path>
<path d="M -278.2353515625 656 L -269.2353515625 656 L -273.7353515625 664 Z" class="edge-arrowhead"></path>
<path d="M 273.7353515625 639 L 273.7353515625 656" class="edge"></path>
<path d="M 269.2353515625 656 L 278.2353515625 656 L 273.7353515625 664 Z" class="edge-arrowhead"></path>
<path d="M -273.7353515625 704 L -273.7353515625 729" class="edge"></path>
<path d="M 273.7353515625 704 L 273.7353515625 729" class="edge"></path>
<path d="M -273.7353515625 729 L 273.7353515625 729" class="edge"></path>
<path d="M 0 729 L 0 746" class="edge"></path>
<path d="M -4.5 746 L 4.5 746 L 0 754 Z" class="edge-arrowhead"></path>
<path d="M 0 794 L 0 836" class="edge"></path>
<path d="M -4.5 836 L 4.5 836 L 0 844 Z" class="edge-arrowhead"></path>
<path d="M 0 884 L 0 926" class="edge"></path>
<path d="M -4.5 926 L 4.5 926 L 0 934 Z" class="edge-arrowhead"></path>
<path d="M 0 974 L 0 1016" class="edge"></path>
<path d="M -4.5 1016 L 4.5 1016 L 0 1024 Z" class="edge-arrowhead"></path>
<path d="M -344.56103515625 216 L -440.56103515625 216" class="edge-tap"></path>
<path d="M -344.56103515625 328 L -440.56103515625 328" class="edge-tap"></path>
<path d="M -344.56103515625 384 L -440.56103515625 384" class="edge-tap"></path>
<path d="M -440.56103515625 216 L -440.56103515625 774" class="edge-tap"></path>
<path d="M -440.56103515625 774 L -84.452880859375 774" class="edge-tap"></path>
<path d="M -84.452880859375 769.5 L -84.452880859375 778.5 L -76.452880859375 774 Z" class="edge-arrowhead"></path>
<text x="-432.56103515625" y="765" text-anchor="start" class="flow-tag">checked again</text>
<path d="M -71.9345703125 1044 L -644.906982421875 1044" class="edge-return"></path>
<path d="M -644.906982421875 1039.5 L -644.906982421875 1048.5 L -652.906982421875 1044 Z" class="edge-arrowhead"></path>
<text x="-362.4207763671875" y="1034" text-anchor="middle" class="node-note">later reused</text>
<path d="M -722.6884765625 1024 L -722.6884765625 140" class="edge-loop"></path>
<path d="M -727.1884765625 140 L -718.1884765625 140 L -722.6884765625 132 Z" class="edge-arrowhead"></path>
<text x="-714.6884765625" y="578" text-anchor="start" class="node-note">reused as reference input</text></g>
<g class="frames">
<rect x="-372.56103515625" y="84" width="400.56103515625" height="348" rx="8" ry="8" class="flow-group"></rect>
<text x="-372.56103515625" y="68" text-anchor="start" class="flow-tag">image requirements</text></g>
<g class="nodes">
<text x="-344.56103515625" y="106" text-anchor="start" class="flow-tag">reference role</text>
<rect x="-792.81591796875" y="92" width="140.2548828125" height="40" class="node-box" data-id="carrier"></rect>
<text x="-722.6884765625" y="112" text-anchor="middle" class="node-label">reference image</text>
<rect x="-344.56103515625" y="140" width="132.77734375" height="40" class="node-box recede" data-id="scoped"></rect>
<text x="-278.17236328125" y="160" text-anchor="middle" class="node-label recede">visual direction</text>
<rect x="-344.56103515625" y="196" width="121.73876953125" height="40" class="node-box recede" data-id="truth"></rect>
<text x="-283.691650390625" y="216" text-anchor="middle" class="node-label recede">product facts</text>
<rect x="-344.56103515625" y="252" width="125.15383911132812" height="40" class="node-box recede held" data-id="context"></rect>
<text x="-281.98411560058594" y="272" text-anchor="middle" class="node-label recede held">usage context</text>
<rect x="-344.56103515625" y="308" width="134.56103515625" height="40" class="node-box recede" data-id="oblig"></rect>
<text x="-277.280517578125" y="328" text-anchor="middle" class="node-label recede">required output</text>
<rect x="-344.56103515625" y="364" width="104.70166015625" height="40" class="node-box recede" data-id="prohib"></rect>
<text x="-292.210205078125" y="384" text-anchor="middle" class="node-label recede">exclusions</text>
<rect x="-79.459716796875" y="484" width="158.91943359375" height="40" class="node-box anchor" data-id="resolved"></rect>
<text x="0" y="504" text-anchor="middle" class="node-label anchor">shot specification</text>
<rect x="-52.941162109375" y="574" width="105.88232421875" height="40" class="node-box" data-id="gen"></rect>
<text x="0" y="594" text-anchor="middle" class="node-label">generation</text>
<rect x="-344.56103515625" y="664" width="141.6513671875" height="40" class="node-box" data-id="candidate"></rect>
<text x="-273.7353515625" y="684" text-anchor="middle" class="node-label">candidate image</text>
<rect x="203.509521484375" y="664" width="140.45166015625" height="40" class="node-box" data-id="set"></rect>
<text x="273.7353515625" y="684" text-anchor="middle" class="node-label">set relationships</text>
<rect x="-76.452880859375" y="754" width="152.90576171875" height="40" class="node-box" data-id="conform"></rect>
<text x="0" y="774" text-anchor="middle" class="node-label">check image + set</text>
<rect x="-47.736083984375" y="844" width="95.47216796875" height="40" class="node-box" data-id="select"></rect>
<text x="0" y="864" text-anchor="middle" class="node-label">selection</text>
<rect x="-68.988037109375" y="934" width="137.97607421875" height="40" class="node-box" data-id="govern"></rect>
<text x="0" y="954" text-anchor="middle" class="node-label">approve + record</text>
<rect x="-71.9345703125" y="1024" width="143.869140625" height="40" class="node-box anchor" data-id="asset"></rect>
<text x="0" y="1044" text-anchor="middle" class="node-label anchor">accepted asset</text>
<rect x="-792.469970703125" y="1024" width="139.56298828125" height="40" class="node-box recede" data-id="futureCarrier"></rect>
<text x="-722.6884765625" y="1044" text-anchor="middle" class="node-label recede">future reference</text></g>
<g class="hit-layer">
<rect x="-349.56103515625" y="135" width="142.77734375" height="50" class="node-hit" data-id="scoped"></rect>
<rect x="-349.56103515625" y="191" width="131.73876953125" height="50" class="node-hit" data-id="truth"></rect>
<rect x="-349.56103515625" y="247" width="135.15383911132812" height="50" class="node-hit" data-id="context"></rect>
<rect x="-349.56103515625" y="303" width="144.56103515625" height="50" class="node-hit" data-id="oblig"></rect>
<rect x="-349.56103515625" y="359" width="114.70166015625" height="50" class="node-hit" data-id="prohib"></rect>
<rect x="-353.56103515625" y="91" width="113.75991455078125" height="26" class="node-hit" data-id="rail"></rect>
<rect x="-797.81591796875" y="87" width="150.2548828125" height="50" class="node-hit" data-id="carrier"></rect>
<rect x="-84.459716796875" y="479" width="168.91943359375" height="50" class="node-hit" data-id="resolved"></rect>
<rect x="-57.941162109375" y="569" width="115.88232421875" height="50" class="node-hit" data-id="gen"></rect>
<rect x="-349.56103515625" y="659" width="151.6513671875" height="50" class="node-hit" data-id="candidate"></rect>
<rect x="198.509521484375" y="659" width="150.45166015625" height="50" class="node-hit" data-id="set"></rect>
<rect x="-81.452880859375" y="749" width="162.90576171875" height="50" class="node-hit" data-id="conform"></rect>
<rect x="-52.736083984375" y="839" width="105.47216796875" height="50" class="node-hit" data-id="select"></rect>
<rect x="-73.988037109375" y="929" width="147.97607421875" height="50" class="node-hit" data-id="govern"></rect>
<rect x="-76.9345703125" y="1019" width="153.869140625" height="50" class="node-hit" data-id="asset"></rect>
<rect x="-797.469970703125" y="1019" width="149.56298828125" height="50" class="node-hit" data-id="futureCarrier"></rect></g></svg>`,
    details: {
  "scoped": [
    "visual direction",
    "The inherited visual instruction resolved down the scope chain to this slot.",
    "e.g. brand » category » mode » packet » slot"
  ],
  "truth": [
    "product facts",
    "The non-negotiable facts of the actual product the payload must remain faithful to."
  ],
  "context": [
    "usage context",
    "Context-specific overrides (channel, market, surface).",
    "IA home still held — where this lives in the information architecture is not yet decided."
  ],
  "oblig": [
    "required output",
    "Required deliverable properties the realized output must satisfy."
  ],
  "prohib": [
    "exclusions",
    "What is disallowed within this scope — boundaries the payload may not cross."
  ],
  "rail": [
    "reference role",
    "Typed-reference rail: how a carrier qualifies the source field — as an anchor, as evidence, or as a constraint.",
    "e.g. anchor · evidence · constrain"
  ],
  "carrier": [
    "reference image",
    "A supplied input image that sits OUTSIDE the normative-source field. The pipeline anchors to, takes evidence from, or constrains against it.",
    "Not itself a normative statement — it qualifies the field, it is not part of it."
  ],
  "resolved": [
    "shot specification",
    "The single composed specification for this slot — every source input converged into one resolved instruction the generator works from."
  ],
  "gen": [
    "generation",
    "The slot specification is realized into actual images."
  ],
  "candidate": [
    "candidate image",
    "A produced image and the per-image visual payload it actually realized."
  ],
  "set": [
    "set relationships",
    "How the images relate across the set — consistency, variation, sequence.",
    "A set-level property, NOT per-image payload. The two are realized in parallel."
  ],
  "conform": [
    "check image + set",
    "The realized result is evaluated against the source obligations a second time.",
    "e.g. faithful to truth? · fits slot? · respects prohibitions? · coheres with set?"
  ],
  "select": [
    "selection",
    "At selection, the curator exercises creative discretion to choose among conforming candidates.",
    "Approval binds a version to a use. The record preserves the decision."
  ],
  "govern": [
    "approve + record",
    "Artifact governance binds the accepted output to its claim, use, and answerability.",
    "Distinct from selection — the governance record is its durable trace, not where authorship is created."
  ],
  "asset": [
    "accepted asset",
    "The accepted, governed output of the pipeline."
  ],
  "futureCarrier": [
    "future reference",
    "A governed asset can later be supplied as a reference carrier input to a new run — closing the loop."
  ]
}
  }
};
