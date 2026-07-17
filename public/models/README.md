# 3D models (`public/models`)

Place your interactive portfolio models here. The site loads them with Three.js (transparent background — object only).

## Format

| Format | Use |
|--------|-----|
| **`.glb`** (preferred) | Single binary glTF file — mesh, materials, textures |
| `.gltf` + `.bin` + images | Also works; keep all files in this folder |

**Not used:** Sketchfab embeds, FBX, OBJ, USDZ (convert to GLB first).

### Export from Blender

1. Select your object(s)
2. **File → Export → glTF 2.0**
3. Choose **glTF Binary (`.glb`)**
4. Enable **Apply Modifiers**, export materials
5. Save as e.g. `industrial-pump.glb` into this folder

Tip: aim for web-friendly sizes (often **2–15 MB**). Use 1K–2K textures when you can.

## Configure

Edit `src/data/models.js`:

```js
{
  id: 'industrial-pump',
  title: 'Industrial Pump Assembly',
  cover: '/images/projects/your-thumb.jpg',   // grid card image
  modelSrc: '/models/industrial-pump.glb',    // THIS FILE
  details: [
    { label: 'Wireframe', path: '/images/…/wire.jpg' },
    { label: 'Clay / Shading', path: '/images/…/clay.jpg' },
    // …
  ],
}
```

`modelSrc` must match the public URL:

| File on disk | `modelSrc` value |
|--------------|------------------|
| `public/models/industrial-pump.glb` | `'/models/industrial-pump.glb'` |

## Demo file

`demo-helmet.glb` is a Khronos sample so the viewer works out of the box. Replace it with Azim’s assets and update each `modelSrc`.
