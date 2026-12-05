import { appPath } from '../navigation/routes.js';

const PREVIEWS = Object.freeze({
  library: {
    id: 'library-preview',
    portraits: [
      { image: 'bill-gates.png', x: -2.45 },
      { image: 'stephen-hawking.png', x: 0 },
      { image: 'nikola-tesla.png', x: 2.45 },
    ],
  },
  laboratory: {
    id: 'lab-preview',
    portraits: [
      { image: 'elon-musk.png', x: -2.45 },
      { image: 'alan-turing.png', x: 0 },
      { image: 'professor-girafales.png', x: 2.45 },
    ],
  },
});

export function createLibraryPreview(scene, houseRoot) {
  createInteriorPreview(scene, houseRoot, PREVIEWS.library);
}

export function createLaboratoryPreview(scene, houseRoot) {
  createInteriorPreview(scene, houseRoot, PREVIEWS.laboratory);
}

function createInteriorPreview(scene, houseRoot, { id, portraits }) {
  const sharedAssets = appPath('src/assets/shared/');
  const portraitAssets = appPath('src/features/salao_jogos/assets/portraits/');

  const place = (mesh, material, x, y, z) => {
    mesh.parent = houseRoot;
    // Gira a disposição da sala para ser vista da porta e eleva o piso acima da laje.
    mesh.position.set(-x, y + 0.29, -z - 2.455);
    mesh.material = material;
    mesh.isPickable = false;
    return mesh;
  };

  const texturedMaterial = (name, url, scale = 1) => {
    const material = new BABYLON.StandardMaterial(name, scene);
    const texture = new BABYLON.Texture(url, scene);
    texture.uScale = scale;
    texture.vScale = scale;
    material.diffuseTexture = texture;
    return material;
  };

  const addBox = (name, dimensions, material, x, y, z) => (
    place(BABYLON.MeshBuilder.CreateBox(name, dimensions, scene), material, x, y, z)
  );

  const floorMaterial = texturedMaterial(`${id}-tiles`, `${sharedAssets}chao.jpg`, 6.5);
  const wallMaterial = texturedMaterial(`${id}-plaster`, `${sharedAssets}textura_parede.jpg`);
  const ceilingMaterial = texturedMaterial(`${id}-ceiling-tiles`, `${sharedAssets}teto.jpg`, 20);
  const floor = place(
    BABYLON.MeshBuilder.CreateGround(`${id}-floor`, { width: 10, height: 10.11 }, scene),
    floorMaterial, 0, 0, -0.055,
  );
  floor.receiveShadows = true;

  for (const side of [-1, 1]) {
    addBox(`${id}-side-wall-${side}`, { width: 0.1, height: 3.5, depth: 10 }, wallMaterial, side * 5, 1, 0);
  }
  addBox(`${id}-end-wall`, { width: 10, height: 3.5, depth: 0.1 }, wallMaterial, 0, 1, 5);
  addBox(`${id}-ceiling`, { width: 10, height: 0.1, depth: 10 }, ceilingMaterial, 0, 2.7, 0);

  const frameMaterial = new BABYLON.StandardMaterial(`${id}-portrait-frame`, scene);
  frameMaterial.diffuseColor = new BABYLON.Color3(0.12, 0.22, 0.22);
  frameMaterial.specularColor = new BABYLON.Color3(0.35, 0.35, 0.35);

  portraits.forEach(({ image, x }, index) => {
    const prefix = `${id}-portrait-${index}`;
    addBox(`${prefix}-frame`, { width: 1.56, height: 2.18, depth: 0.08 }, frameMaterial, x, 1.53, 4.92);

    const portraitMaterial = texturedMaterial(`${prefix}-image`, `${portraitAssets}${image}`);
    portraitMaterial.specularColor = BABYLON.Color3.Black();
    const portrait = place(
      BABYLON.MeshBuilder.CreatePlane(prefix, { width: 1.42, height: 2.02 }, scene),
      portraitMaterial, x, 1.53, 4.865,
    );
    portrait.rotation.y = Math.PI;
  });
}
