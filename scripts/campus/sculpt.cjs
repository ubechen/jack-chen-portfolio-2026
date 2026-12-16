// Run against Vite. Write only original rig data to disk, no network uploads.
const { chromium } = require('playwright'),
  fs = require('fs');
fs.mkdirSync('previews.local/campus', { recursive: true });
(async () => {
  const b = await chromium.launch({ channel: 'chrome' });
  try {
    const page = await b.newPage();
    await page.goto(process.env.CAMPUS_DEV || 'http://127.0.0.1:8096/campus-preview');
    const data = await page.evaluate(async () => {
      const { sculpt } = await import('/src/campus/actor.ts');
      const { group, eyes, body, head } = sculpt(false);
      const bones = {},
        meshes = [],
        materials = {};
      group.updateMatrixWorld(true);
      function visit(n, parent) {
        if (n.isBone || n === eyes || n === body || n === group) {
          bones[n.name] = { parent, origin: n.matrixWorld.elements.slice(12, 15) };
          parent = n.name;
        }
        if (n.isMesh) {
          const m = n.material,
            a = n.geometry.attributes;
          const weights = n.skeleton?.bones.map((b) => b.name);
          let name = m.name || m.color.getHexString();
          if (m.map) name = m.map.name;
          materials[name] = {
            color: m.color.toArray(),
            roughness: m.roughness ?? 1,
            metal: m.metalness ?? 0,
            img: m.map?.image.toDataURL(),
          };
          const geo = n.geometry.clone().applyMatrix4(n.matrixWorld);
          meshes.push({
            material: name,
            xyz: Array.from(geo.attributes.position.array),
            tri: geo.index && Array.from(geo.index.array),
            uv: Array.from(a.uv.array),
            colors: a.color && Array.from(a.color.array),
            parent,
            weights,
            skin: a.skinWeight && Array.from(a.skinWeight.array),
          });
        }
        n.children.forEach((c) => visit(c, parent));
      }
      visit(group, null);
      return { meshes, bones, materials };
    });
    fs.writeFileSync('previews.local/campus/sculpt.json', JSON.stringify(data));
    console.log(Object.keys(data.bones), Object.keys(data.materials));
  } finally {
    await b.close();
  }
})();
