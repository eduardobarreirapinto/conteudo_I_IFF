import studyAreaUrl from '../../assets/site/library-study-area.glb?url';

const BABYLON = window.BABYLON;

/** Adds the adapted, rigged study students and furniture to the library. */
export function addLibraryStudyArea(scene, {
  parent = null,
  position = null,
  rotationY = 0,
  horizontalScale = 1,
} = {}) {
  const studyRoot = new BABYLON.TransformNode('libraryStudyAreaRoot', scene);
  studyRoot.parent = parent;
  if (position) studyRoot.position.copyFrom(position);
  studyRoot.rotation.y = rotationY;
  studyRoot.scaling.x = horizontalScale;

  BABYLON.SceneLoader.ImportMeshAsync('', '', studyAreaUrl, scene)
    .then(({ meshes, animationGroups }) => {
      if (scene.isDisposed) {
        animationGroups.forEach((animation) => animation.dispose());
        meshes.forEach((mesh) => mesh.dispose(false, true));
        return;
      }

      const importedRoot = meshes.find((mesh) => mesh.name === '__root__')
        || meshes.find((mesh) => !mesh.parent);
      if (!importedRoot) throw new Error('O modelo da área de estudo não tem um nó principal.');

      importedRoot.parent = studyRoot;
      meshes.forEach((mesh) => {
        mesh.isPickable = false;
        mesh.checkCollisions = false;
        mesh.receiveShadows = true;
      });

      // The exported scene contains only gentle reading and breathing motion;
      // the source typing action is not part of this GLB.
      animationGroups.forEach((animation) => {
        animation.start(true);
      });

      scene.metadata ??= {};
      scene.metadata.libraryStudyArea = { root: studyRoot, animationGroups };
    })
    .catch((error) => {
      if (!scene.isDisposed) {
        studyRoot.dispose(false, true);
        console.error('Não foi possível carregar os móveis de estudo da biblioteca:', error);
      }
    });

  return studyRoot;
}
