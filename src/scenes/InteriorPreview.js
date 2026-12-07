import { appPath } from '../navigation/routes.js';
import { ROOM_PORTRAITS, ROOM_PORTRAIT_SPACING } from './portraitCatalog.js';
import {
  createLibraryCeilingMaterial,
  createLibraryFloorMaterial,
  createLibraryWallMaterial,
} from '../features/biblioteca/libraryMaterials.js';

export function createLibraryPreview(scene, houseRoot) {
  createInteriorPreview(scene, houseRoot, 'library');
}

export function createLaboratoryPreview(scene, houseRoot) {
  createInteriorPreview(scene, houseRoot, 'laboratory');
}

function createInteriorPreview(scene, houseRoot, roomId) {
  const id = `${roomId}-preview`;
  const sharedAssets = appPath('src/assets/shared/');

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

  const floorMaterial = roomId === 'library'
    ? createLibraryFloorMaterial(scene)
    : texturedMaterial(`${id}-tiles`, `${sharedAssets}chao.jpg`, 6.5);
  const wallMaterial = roomId === 'library'
    ? createLibraryWallMaterial(scene)
    : texturedMaterial(`${id}-plaster`, `${sharedAssets}textura_parede.jpg`);
  const ceilingMaterial = roomId === 'library'
    ? createLibraryCeilingMaterial(scene)
    : texturedMaterial(`${id}-ceiling-tiles`, `${sharedAssets}teto.jpg`, 20);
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

  ROOM_PORTRAITS[roomId].forEach((path, index) => {
    const x = (index - 1) * ROOM_PORTRAIT_SPACING;
    const prefix = `${id}-portrait-${index}`;
    addBox(`${prefix}-frame`, { width: 1.56, height: 2.18, depth: 0.08 }, frameMaterial, x, 1.53, 4.92);

    const portraitMaterial = texturedMaterial(`${prefix}-image`, appPath(path));
    portraitMaterial.specularColor = BABYLON.Color3.Black();
    const portrait = place(
      BABYLON.MeshBuilder.CreatePlane(prefix, { width: 1.42, height: 2.02 }, scene),
      portraitMaterial, x, 1.53, 4.865,
    );
    portrait.rotation.y = Math.PI;
  });
}
