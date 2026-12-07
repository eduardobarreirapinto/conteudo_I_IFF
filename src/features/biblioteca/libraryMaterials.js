import { appPath } from '../../navigation/routes.js';

const BABYLON = window.BABYLON;

function createTexturedSurface(scene, name, colorPath, {
  scaleU = 1,
  scaleV = scaleU,
  roughness = 0.9,
  tint = '#ffffff',
  normalPath = null,
  normalStrength = 0.2,
} = {}) {
  const material = new BABYLON.PBRMaterial(name, scene);
  const color = new BABYLON.Texture(appPath(colorPath), scene);
  color.uScale = scaleU;
  color.vScale = scaleV;
  color.wrapU = BABYLON.Texture.WRAP_ADDRESSMODE;
  color.wrapV = BABYLON.Texture.WRAP_ADDRESSMODE;
  color.anisotropicFilteringLevel = 8;

  material.albedoTexture = color;
  material.albedoColor = BABYLON.Color3.FromHexString(tint);
  material.roughness = roughness;
  material.metallic = 0;
  material.environmentIntensity = 0.35;

  if (normalPath) {
    const normal = new BABYLON.Texture(appPath(normalPath), scene);
    normal.uScale = scaleU;
    normal.vScale = scaleV;
    normal.wrapU = BABYLON.Texture.WRAP_ADDRESSMODE;
    normal.wrapV = BABYLON.Texture.WRAP_ADDRESSMODE;
    normal.anisotropicFilteringLevel = 8;
    normal.gammaSpace = false;
    normal.level = normalStrength;
    material.bumpTexture = normal;
  }

  return material;
}

export function createLibraryFloorMaterial(scene) {
  return createTexturedSurface(scene, 'library-floor-pbr', 'src/assets/shared/chao.jpg', {
    scaleU: 6.5,
    scaleV: 6.5,
    roughness: 0.94,
  });
}

export function createLibraryWallMaterial(scene) {
  return createTexturedSurface(
    scene,
    'library-plaster-pbr',
    'src/assets/site/ambientcg/Plaster001/Plaster001_1K-JPG_Color.jpg',
    {
      scaleU: 4,
      scaleV: 1.4,
      roughness: 0.96,
      tint: '#f4f0e8',
      normalPath: 'src/assets/site/ambientcg/Plaster001/Plaster001_1K-JPG_NormalDX.jpg',
      normalStrength: 0.17,
    },
  );
}

export function createLibraryCeilingMaterial(scene) {
  return createTexturedSurface(scene, 'library-acoustic-ceiling-pbr', 'src/assets/shared/teto.jpg', {
    scaleU: 14,
    scaleV: 14,
    roughness: 0.97,
  });
}
