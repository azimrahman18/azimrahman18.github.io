/**
 * 3D model showcases — local files only (no Sketchfab).
 *
 * ─────────────────────────────────────────────────────────────
 * FILE FORMAT
 * ─────────────────────────────────────────────────────────────
 * Use **glTF Binary (`.glb`)** — one file with mesh + materials + textures.
 * Also supported: `.gltf` + companion `.bin` / texture files in the same folder.
 *
 * Export from Blender: File → Export → glTF 2.0 (.glb)
 *   • Format: glTF Binary (.glb)
 *   • Include: Selected Objects (or whole scene)
 *   • Transform: +Y Up
 *   • Geometry: Apply Modifiers
 *   • Materials: Export
 *
 * Keep files reasonably small for the web (often 2–15 MB). Compress textures
 * (1K–2K) before export when possible.
 *
 * ─────────────────────────────────────────────────────────────
 * WHERE TO PUT FILES
 * ─────────────────────────────────────────────────────────────
 *   public/models/your-model.glb
 *
 * Served at URL:
 *   /models/your-model.glb
 *
 * ─────────────────────────────────────────────────────────────
 * HOW TO CONFIGURE
 * ─────────────────────────────────────────────────────────────
 * In this file, set for each entry:
 *   modelSrc: '/models/your-model.glb'   ← interactive 3D (first stage)
 *   cover:    '/images/…'                ← grid thumbnail
 *   details:  [ { label, path, treatment? }, … ]  ← wireframe / clay stills
 *
 * Demo file included: /models/demo-helmet.glb (Khronos sample — replace it).
 */

export const models = [
  {
    id: 'industrial-pump',
    title: 'Industrial Pump Assembly',
    subtitle: 'Hard Surface',
    description:
      'Mechanical hard-surface modelling for real-time use. Sub-D high-poly, game-ready low-poly and full PBR bake.',
    tools: 'Blender · Substance Painter · Marmoset Toolbag',
    tags: ['Blender', 'Sub-D', 'PBR', 'Hard Surface'],
    cover: '/images/projects/render-bedroom-dark.jpg',
    modelSrc: '/models/demo-helmet.glb',
    details: [
      { label: 'Wireframe', path: '/images/projects/render-bedroom-dark.jpg', treatment: 'wireframe' },
      { label: 'Clay / Shading', path: '/images/projects/render-bedroom-dark.jpg', treatment: 'clay' },
      { label: 'UV Layout', path: '/images/projects/render-bedroom-minimal.jpg', treatment: 'uv' },
      { label: 'Textured', path: '/images/projects/render-bedroom-warm.jpg', treatment: 'textured' },
      { label: 'Material ID', path: '/images/projects/render-livingroom.jpg', treatment: 'idmap' },
      { label: 'Final Beauty', path: '/images/projects/render-bedroom-dark.jpg', treatment: 'beauty' },
    ],
  },
  {
    id: 'sci-fi-prop',
    title: 'Sci-Fi Prop Kit',
    subtitle: 'Asset Pack',
    description:
      'Modular kit of hard-surface props with clean topology, bevelled edges and game-ready LODs.',
    tools: 'Blender · Substance Painter · Unreal Engine 5',
    tags: ['Props', 'Modular', 'Game Ready'],
    cover: '/images/projects/render-bedroom-warm.jpg',
    modelSrc: '/models/sci-fi-prop.glb',
    details: [
      { label: 'Wireframe', path: '/images/projects/render-bedroom-warm.jpg', treatment: 'wireframe' },
      { label: 'Clay / Shading', path: '/images/projects/render-bedroom-warm.jpg', treatment: 'clay' },
      { label: 'High Poly', path: '/images/projects/render-bedroom-minimal.jpg', treatment: 'clay' },
      { label: 'Textured', path: '/images/projects/render-livingroom.jpg', treatment: 'textured' },
      { label: 'Final Beauty', path: '/images/projects/render-bedroom-warm.jpg', treatment: 'beauty' },
    ],
  },
  {
    id: 'furniture-set',
    title: 'Furniture Set',
    subtitle: 'Arch Viz Assets',
    description:
      'Production furniture models with controlled edge flow and PBR materials for interior visualization.',
    tools: '3ds Max · Substance · V-Ray',
    tags: ['Furniture', 'Arch Viz', 'PBR'],
    cover: '/images/projects/render-livingroom.jpg',
    modelSrc: '/models/furniture-set.glb',
    details: [
      { label: 'Wireframe', path: '/images/projects/render-livingroom.jpg', treatment: 'wireframe' },
      { label: 'Clay / Shading', path: '/images/projects/render-livingroom.jpg', treatment: 'clay' },
      { label: 'Textured', path: '/images/projects/render-bedroom-minimal.jpg', treatment: 'textured' },
      { label: 'Final Beauty', path: '/images/projects/render-livingroom.jpg', treatment: 'beauty' },
    ],
  },
  {
    id: 'mech-detail',
    title: 'Mech Detail Study',
    subtitle: 'Sculpt → Retopo',
    description:
      'High-detail mechanical study from blockout through sculpt, retopology and final shaded presentation.',
    tools: 'ZBrush · Blender · Marmoset',
    tags: ['ZBrush', 'Retopo', 'Detail'],
    cover: '/images/projects/render-bedroom-minimal.jpg',
    modelSrc: '/models/mech-detail.glb',
    details: [
      { label: 'Blockout', path: '/images/projects/render-bedroom-minimal.jpg', treatment: 'clay' },
      { label: 'Wireframe', path: '/images/projects/render-bedroom-minimal.jpg', treatment: 'wireframe' },
      { label: 'Clay / Shading', path: '/images/projects/render-bedroom-dark.jpg', treatment: 'clay' },
      { label: 'Textured', path: '/images/projects/render-bedroom-warm.jpg', treatment: 'textured' },
      { label: 'Final Beauty', path: '/images/projects/render-bedroom-minimal.jpg', treatment: 'beauty' },
    ],
  },
  {
    id: 'product-shell',
    title: 'Product Shell',
    subtitle: 'Consumer Device',
    description:
      'Clean CAD-inspired shell with precise fillets, panel gaps and studio-ready material passes.',
    tools: 'Blender · Cycles · Substance',
    tags: ['Product', 'CAD Style', 'Studio'],
    cover: '/images/projects/render-bedroom-warm.jpg',
    modelSrc: '/models/product-shell.glb',
    details: [
      { label: 'Wireframe', path: '/images/projects/render-bedroom-warm.jpg', treatment: 'wireframe' },
      { label: 'Clay / Shading', path: '/images/projects/render-bedroom-warm.jpg', treatment: 'clay' },
      { label: 'Material Pass', path: '/images/projects/render-livingroom.jpg', treatment: 'textured' },
      { label: 'Final Beauty', path: '/images/projects/render-bedroom-warm.jpg', treatment: 'beauty' },
    ],
  },
  {
    id: 'environment-kit',
    title: 'Environment Kitbash',
    subtitle: 'Modular Pieces',
    description:
      'Reusable modular pieces for environment dressing — pipes, panels and structural fragments.',
    tools: 'Blender · Substance · UE5',
    tags: ['Kitbash', 'Modular', 'Environment'],
    cover: '/images/projects/render-bedroom-dark.jpg',
    modelSrc: '/models/environment-kit.glb',
    details: [
      { label: 'Wireframe', path: '/images/projects/render-bedroom-dark.jpg', treatment: 'wireframe' },
      { label: 'Clay / Shading', path: '/images/projects/render-livingroom.jpg', treatment: 'clay' },
      { label: 'Textured', path: '/images/projects/render-bedroom-minimal.jpg', treatment: 'textured' },
      { label: 'Final Beauty', path: '/images/projects/render-bedroom-dark.jpg', treatment: 'beauty' },
    ],
  },
];
