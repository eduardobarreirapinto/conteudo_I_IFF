import { appPath } from '../navigation/routes.js';

const PORTRAITS = [
  { image: 'elon-musk.png', x: -2.45 },
  { image: 'alan-turing.png', x: 0 },
  { image: 'professor-girafales.png', x: 2.45 },
];

export function createLaboratoryPreview(scene, houseRoot) {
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

  const floorMaterial = texturedMaterial('lab-preview-tiles', `${sharedAssets}chao.jpg`, 6.5);
  const wallMaterial = texturedMaterial('lab-preview-plaster', `${sharedAssets}textura_parede.jpg`);
  const ceilingMaterial = texturedMaterial('lab-preview-ceiling-tiles', `${sharedAssets}teto.jpg`, 20);
  const floor = place(
    BABYLON.MeshBuilder.CreateGround('lab-preview-floor', { width: 10, height: 10.11 }, scene),
    floorMaterial, 0, 0, -0.055,
  );
  floor.receiveShadows = true;

  for (const side of [-1, 1]) {
    addBox(`lab-preview-side-wall-${side}`, { width: 0.1, height: 3.5, depth: 10 }, wallMaterial, side * 5, 1, 0);
  }
  addBox('lab-preview-end-wall', { width: 10, height: 3.5, depth: 0.1 }, wallMaterial, 0, 1, 5);
  addBox('lab-preview-ceiling', { width: 10, height: 0.1, depth: 10 }, ceilingMaterial, 0, 2.7, 0);

  const frameMaterial = new BABYLON.StandardMaterial('lab-preview-portrait-frame', scene);
  frameMaterial.diffuseColor = new BABYLON.Color3(0.12, 0.22, 0.22);
  frameMaterial.specularColor = new BABYLON.Color3(0.35, 0.35, 0.35);

  PORTRAITS.forEach(({ image, x }, index) => {
    const prefix = `lab-preview-portrait-${index}`;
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
