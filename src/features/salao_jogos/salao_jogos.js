import { appPath, routeHref } from '../../navigation/routes.js';
import { createLibraryPreview } from '../../scenes/LibraryPreview.js';

const BABYLON = window.BABYLON;
const isLibraryRoom = /\/biblioteca\.html$/i.test(window.location.pathname);
const isLaboratoryRoom = /\/laboratorios\.html$/i.test(window.location.pathname);
const isDedicatedRoom = isLibraryRoom || isLaboratoryRoom;

// Mesmas origens e rotações das fachadas na cena HomeScene.
const campusHouses = [
    { id: 'salaoJogos', label: 'Salão de Jogos', worldX: 14, worldZ: 11.8, worldYaw: -Math.PI / 2 },
    { id: 'library', label: 'Biblioteca', worldX: 0, worldZ: 0, worldYaw: 0 },
    { id: 'laboratory', label: 'Laboratórios', worldX: -14, worldZ: 11.8, worldYaw: Math.PI / 2 },
];

function createExteriorHousePeek(scene, houseRoot, id, assetFolder, portraits) {
    const portraitAssets = appPath(assetFolder);
    const prefix = `${id}-exteriorPeek`;
    const addBox = (name, dimensions, position, material) => {
        const mesh = BABYLON.MeshBuilder.CreateBox(`${prefix}-${name}`, dimensions, scene);
        mesh.parent = houseRoot;
        mesh.position.set(position.x, position.y, position.z);
        mesh.material = material;
        mesh.isPickable = false;
        return mesh;
    };

    // Prévia compacta: os três quadros ficam dentro do campo da porta, mesmo à distância.
    const interiorWall = new BABYLON.StandardMaterial(`${prefix}-wall`, scene);
    interiorWall.diffuseColor = BABYLON.Color3.FromHexString('#d7d0b8');
    interiorWall.specularColor = BABYLON.Color3.Black();
    addBox('backdrop', { width: 2.34, height: 1.72, depth: 0.045 },
        { x: 0, y: 1.34, z: 1.48 }, interiorWall);

    const floorMaterial = new BABYLON.StandardMaterial(`${prefix}-floor`, scene);
    floorMaterial.diffuseColor = BABYLON.Color3.FromHexString('#b8b5a8');
    floorMaterial.specularColor = BABYLON.Color3.Black();
    addBox('floor', { width: 2.34, height: 0.045, depth: 0.58 },
        { x: 0, y: 0.38, z: 1.98 }, floorMaterial);

    const frameMaterial = new BABYLON.StandardMaterial(`${prefix}-frames`, scene);
    frameMaterial.diffuseColor = BABYLON.Color3.FromHexString('#183b3f');
    frameMaterial.specularColor = BABYLON.Color3.Black();
    portraits.forEach(({ file, x }, index) => {
        addBox(`portraitFrame${index}`, { width: 0.58, height: 1.12, depth: 0.045 },
            { x, y: 1.36, z: 1.61 }, frameMaterial);
        const material = new BABYLON.StandardMaterial(`${prefix}-portrait${index}`, scene);
        material.diffuseTexture = new BABYLON.Texture(`${portraitAssets}${file}`, scene);
        material.diffuseColor = BABYLON.Color3.White();
        material.emissiveColor = new BABYLON.Color3(0.28, 0.28, 0.28);
        material.specularColor = BABYLON.Color3.Black();
        material.disableLighting = true;
        const image = BABYLON.MeshBuilder.CreatePlane(`${prefix}-image${index}`, {
            width: 0.52,
            height: 1.06,
            sideOrientation: BABYLON.Mesh.DOUBLESIDE,
        }, scene);
        image.parent = houseRoot;
        image.position.set(x, 1.36, 1.638);
        image.material = material;
        image.isPickable = false;
    });
}

function addCampusHousesBeyondExit(scene, currentHouse, wallZ, campusToRoomYaw) {
    const siteAssets = appPath('src/assets/site/');
    const houses = campusHouses.filter(({ id }) => id !== currentHouse.id);
    const sinYaw = Math.sin(campusToRoomYaw);
    const cosYaw = Math.cos(campusToRoomYaw);
    const campusDoorZ = 2.68;
    BABYLON.SceneLoader.ImportMeshAsync('', siteAssets, 'entrada-fachada.glb', scene).then(({ meshes }) => {
        const source = meshes.find((mesh) => mesh.name === '__root__');
        if (!source || scene.isDisposed) return;

        const surfaces = [
            { names: ['Reboco mineral'], asset: 'Plaster001', u: 3.2, v: 1, tint: '#fff9ef', roughness: 0.94 },
            { names: ['Concreto claro'], asset: 'Concrete030', u: 20, v: 11, tint: '#ffffff', roughness: 0.92 },
            { names: ['Madeira estrutural', 'Madeira de acabamento'], asset: 'Wood076', u: 2.2, v: 1.25, tint: '#ffffff', roughness: 0.84 },
            { names: ['Telhado |'], asset: 'RoofingTiles009', u: 3.2, v: 3.2, tint: '#d4e0df', roughness: 0.88 },
            { names: ['Pavimento de pedra natural'], asset: 'Rock001', u: 3, v: 3, tint: '#e4e2da', roughness: 0.92 },
        ];
        for (const { names, asset, u, v, tint, roughness } of surfaces) {
            const parts = meshes.filter((mesh) => names.some((name) => mesh.name.includes(name)));
            if (!parts.length) continue;
            const material = new BABYLON.PBRMaterial(`exitHouse${asset}`, scene);
            const texture = new BABYLON.Texture(`${siteAssets}ambientcg/${asset}/${asset}_1K-JPG_Color.jpg`, scene, false, false);
            texture.uScale = u;
            texture.vScale = v;
            texture.anisotropicFilteringLevel = 8;
            material.albedoTexture = texture;
            material.albedoColor = BABYLON.Color3.FromHexString(tint);
            material.metallic = 0;
            material.roughness = roughness;
            material.environmentIntensity = 0.42;
            parts.forEach((mesh) => { mesh.material = material; });
        }

        const legacyLabel = /Letreiro Ambiente Virtual|Flores brancas/i;
        const roofTrim = meshes.find((mesh) => /Arremates do telhado|Cube\.040/i.test(mesh.name));
        if (roofTrim) removeOldExitHousePlaque(roofTrim);

        const frameMaterial = new BABYLON.StandardMaterial('exitCampusHouseDoorFrame', scene);
        frameMaterial.diffuseColor = BABYLON.Color3.FromHexString('#103943');
        const glassMaterial = new BABYLON.StandardMaterial('exitCampusHouseDoorGlass', scene);
        glassMaterial.diffuseColor = BABYLON.Color3.FromHexString('#eaf8f5');
        glassMaterial.specularColor = BABYLON.Color3.Black();
        glassMaterial.alpha = 0.08;
        glassMaterial.transparencyMode = BABYLON.Material.MATERIAL_ALPHABLEND;
        glassMaterial.disableDepthWrite = true;
        glassMaterial.backFaceCulling = false;

        houses.forEach(({ id, label, worldX, worldZ, worldYaw }, index) => {
            const root = new BABYLON.TransformNode(`exitCampusHouse-${id}`, scene);
            // Alinha a fachada ocupada ao vão da sala. Sua porta aponta para -Z.
            const deltaX = worldX - currentHouse.worldX;
            const deltaZ = worldZ - currentHouse.worldZ;
            root.position.set(
                deltaX * cosYaw + deltaZ * sinYaw,
                -0.325,
                -deltaX * sinYaw + deltaZ * cosYaw + wallZ + campusDoorZ
            );
            root.rotation.y = worldYaw + campusToRoomYaw;
            const facade = index === 0 ? source : source.clone(`exitCampusFacade-${id}`, null, false);
            if (!facade) return;
            facade.parent = root;
            for (const mesh of [facade, ...facade.getChildMeshes()]) {
                mesh.isPickable = false;
                mesh.checkCollisions = false;
                if (legacyLabel.test(mesh.name)) mesh.setEnabled(false);
            }
            addExitHouseEntrance(scene, root, id, label, frameMaterial, glassMaterial);
            // Mostra o ambiente real correspondente atrás das portas de vidro da fachada.
            if (id === 'salaoJogos') {
                createExteriorHousePeek(scene, root, id, 'src/assets/shared/', [
                    { file: 'portrait-steve-jobs.png', x: -0.69 },
                    { file: 'portrait-albert-einstein.png', x: 0 },
                    { file: 'portrait-dr-brown.png', x: 0.69 },
                ]);
            } else if (id === 'library') createLibraryPreview(scene, root);
            else if (id === 'laboratory') {
                createExteriorHousePeek(scene, root, id, 'src/features/salao_jogos/assets/portraits/', [
                    { file: 'elon-musk.png', x: -0.69 },
                    { file: 'alan-turing.png', x: 0 },
                    { file: 'professor-girafales.png', x: 0.69 },
                ]);
            }
        });
    }).catch((error) => {
        console.warn(`Não foi possível carregar a vista externa de ${currentHouse.label}:`, error);
    });
}

function removeOldExitHousePlaque(roofTrim) {
    const vertices = roofTrim.getVerticesData(BABYLON.VertexBuffer.PositionKind);
    const triangles = roofTrim.getIndices();
    if (!vertices || !triangles) return;
    // A placa antiga ocupa um trecho da malha que também contém os arremates.
    const transform = roofTrim.computeWorldMatrix(true);
    const plaqueVertices = new Set();
    for (let i = 0; i < vertices.length; i += 3) {
        const point = BABYLON.Vector3.TransformCoordinates(
            new BABYLON.Vector3(vertices[i], vertices[i + 1], vertices[i + 2]), transform
        );
        if (point.x >= -0.88 && point.x <= 0.88 && point.y >= 4.30 && point.y <= 4.62
            && point.z >= 4.34 && point.z <= 4.43) {
            plaqueVertices.add(i / 3);
        }
    }
    const retained = [];
    for (let i = 0; i < triangles.length; i += 3) {
        const first = triangles[i];
        const second = triangles[i + 1];
        const third = triangles[i + 2];
        if (plaqueVertices.has(first) && plaqueVertices.has(second) && plaqueVertices.has(third)) continue;
        retained.push(first, second, third);
    }
    if (retained.length === triangles.length) return;
    roofTrim.releaseSubMeshes();
    roofTrim.setIndices(retained, roofTrim.getTotalVertices());
    new BABYLON.SubMesh(0, 0, roofTrim.getTotalVertices(), 0, retained.length, roofTrim);
}

function addExitHouseEntrance(scene, root, id, label, frame, glass) {
    const addBox = (name, width, height, depth, x, y, z, material) => {
        const mesh = BABYLON.MeshBuilder.CreateBox(`${id}-${name}`, { width, height, depth }, scene);
        mesh.parent = root;
        mesh.position.set(x, y, z);
        mesh.material = material;
        mesh.isPickable = false;
    };
    // A moldura deixa o vidro realmente vazado, sem uma folha opaca por trás.
    for (const side of [-1, 1]) {
        const centerX = side * 0.61;
        const stileOffset = (1.22 - 0.075) / 2;
        addBox(`doorOuterStile${side}`, 0.075, 2.04, 0.075, centerX + side * stileOffset, 1.37, 2.68, frame);
        addBox(`doorInnerStile${side}`, 0.075, 2.04, 0.075, centerX - side * stileOffset, 1.37, 2.68, frame);
        addBox(`doorTopRail${side}`, 1.22, 0.075, 0.075, centerX, 2.3525, 2.68, frame);
        addBox(`doorBottomRail${side}`, 1.22, 0.075, 0.075, centerX, 0.3875, 2.68, frame);
        addBox(`doorPane${side}`, 1.07, 1.76, 0.022, centerX, 1.37, 2.727, glass);
        addBox(`doorMidRail${side}`, 1.08, 0.045, 0.04, centerX, 1.1, 2.74, frame);
        addBox(`doorHandle${side}`, 0.045, 0.34, 0.045, side * 0.17, 1.36, 2.755, frame);
    }
    addBox('signBacking', 2.18, 0.46, 0.075, 0, 2.68, 2.77, frame);
    // Textos duplicados nas duas faces continuam legíveis ao ver a casa por trás ou de lado.
    for (const face of [
        { suffix: 'front', z: 2.815, rotationY: 0 },
        { suffix: 'back', z: 2.725, rotationY: Math.PI },
    ]) {
        const sign = BABYLON.MeshBuilder.CreatePlane(`${id}-exitViewSign-${face.suffix}`, {
            width: 2.02,
            height: 0.31,
            sideOrientation: BABYLON.Mesh.FRONTSIDE,
        }, scene);
        sign.parent = root;
        sign.position.set(0, 2.68, face.z);
        sign.rotation.y = face.rotationY;
        sign.isPickable = false;

        const signTexture = BABYLON.GUI.AdvancedDynamicTexture.CreateForMesh(sign, 1024, 160);
        // O UV padrão do plano espelha o letreiro; use a mesma correção nas duas faces.
        signTexture.uScale = -1;
        signTexture.uOffset = 1;
        const labelBlock = new BABYLON.GUI.TextBlock(`${id}-exitViewSignLabel-${face.suffix}`, label);
        labelBlock.color = '#ffffff';
        labelBlock.fontFamily = 'Arial';
        labelBlock.fontSize = 92;
        labelBlock.fontWeight = 'bold';
        labelBlock.textWrapping = false;
        labelBlock.outlineWidth = 3;
        labelBlock.outlineColor = '#17383d';
        labelBlock.textHorizontalAlignment = BABYLON.GUI.Control.HORIZONTAL_ALIGNMENT_CENTER;
        labelBlock.textVerticalAlignment = BABYLON.GUI.Control.VERTICAL_ALIGNMENT_CENTER;
        signTexture.addControl(labelBlock);
    }
}

function createRoomExit(scene, wallMaterial, currentHouse, exitRoute) {
    const width = 4;
    const height = 2.25;
    const wallZ = -5;
    const box = (name, w, h, d, x, y, z, material) => {
        const mesh = BABYLON.MeshBuilder.CreateBox(name, { width: w, height: h, depth: d }, scene);
        mesh.position.set(x, y, z);
        mesh.material = material;
        mesh.isPickable = false;
        return mesh;
    };

    // Dois lados e uma verga deixam o vão aberto entre o piso e o teto.
    for (const side of [-1, 1]) {
        box(`exitWall${side}`, 3, 3.5, 0.1, side * 3.5, 1, wallZ, wallMaterial).checkCollisions = true;
    }
    box('exitWallHeader', width, 2.75 - height, 0.1, 0, (2.75 + height) / 2, wallZ, wallMaterial).checkCollisions = true;

    const frame = new BABYLON.StandardMaterial('exitDoorFrame', scene);
    frame.diffuseColor = BABYLON.Color3.FromHexString('#17414a');
    frame.specularColor = BABYLON.Color3.FromHexString('#58767d');
    frame.specularPower = 64;
    const rim = 0.065;
    const panelHeight = height - 2 * rim;
    const panelWidth = (width - 3 * rim) / 2;
    const glass = new BABYLON.StandardMaterial('exitDoorGlass', scene);
    glass.diffuseColor = BABYLON.Color3.FromHexString('#83b8bd');
    glass.emissiveColor = BABYLON.Color3.FromHexString('#344c51');
    glass.specularColor = BABYLON.Color3.FromHexString('#67898d');
    glass.specularPower = 96;
    glass.alpha = 0.19;
    glass.disableDepthWrite = true;
    glass.backFaceCulling = false;

    for (const side of [-1, 1]) {
        box(`exitDoorJamb${side}`, rim, height, 0.16, side * (width - rim) / 2, height / 2, wallZ + 0.022, frame);
        const pane = BABYLON.MeshBuilder.CreatePlane(`exitDoorPane${side}`, { width: panelWidth, height: panelHeight }, scene);
        pane.position.set(side * (rim + panelWidth) / 2, height / 2, wallZ + 0.04);
        pane.material = glass;
        pane.isPickable = false;
        box(`exitDoorHandle${side}`, 0.032, 0.29, 0.06, side * 0.115, 1.03, wallZ + 0.12, frame);
    }
    box('exitDoorHead', width - 2 * rim, rim, 0.16, 0, height - rim / 2, wallZ + 0.022, frame);
    box('exitDoorSill', width - 2 * rim, rim, 0.16, 0, rim / 2, wallZ + 0.022, frame);
    box('exitDoorMiddle', rim, panelHeight, 0.09, 0, height / 2, wallZ + 0.022, frame);

    const hitMaterial = new BABYLON.StandardMaterial('exitDoorHitMaterial', scene);
    hitMaterial.alpha = 0;
    hitMaterial.disableDepthWrite = true;
    const hitbox = box('exitDoorHitbox', width, height, 0.04, 0, height / 2, wallZ + 0.18, hitMaterial);
    hitbox.isPickable = true;
    hitbox.checkCollisions = true;
    hitbox.actionManager = new BABYLON.ActionManager(scene);
    hitbox.actionManager.registerAction(new BABYLON.ExecuteCodeAction(
        BABYLON.ActionManager.OnPickTrigger,
        () => { window.location.href = routeHref(exitRoute); }
    ));

    const signY = height + 0.19;
    const signMaterial = new BABYLON.StandardMaterial('exitSignBackingMaterial', scene);
    signMaterial.diffuseTexture = new BABYLON.Texture(
        appPath('src/features/salao_jogos/assets/letreiro.jpg'), scene
    );
    box('exitSignBacking', 1.45, 0.34, 0.08, 0, signY, wallZ + 0.09, signMaterial);

    const signFace = BABYLON.MeshBuilder.CreatePlane('exitSignFace', { width: 1.35, height: 0.28 }, scene);
    signFace.position.set(0, signY, wallZ + 0.14);
    signFace.rotation.y = Math.PI;
    signFace.isPickable = false;
    const signTexture = BABYLON.GUI.AdvancedDynamicTexture.CreateForMesh(signFace, 1024, 216);
    const signLabel = new BABYLON.GUI.TextBlock('exitSignLabel', 'Saída');
    signLabel.color = 'white';
    signLabel.fontFamily = 'Arial';
    signLabel.fontSize = 126;
    signLabel.fontWeight = 'bold';
    signTexture.addControl(signLabel);

    const exteriorMaterial = (name, asset) => {
        const material = new BABYLON.StandardMaterial(name, scene);
        material.diffuseTexture = new BABYLON.Texture(appPath(`src/assets/site/ambientcg/${asset}/${asset}_1K-JPG_Color.jpg`), scene);
        material.specularColor = BABYLON.Color3.Black();
        return material;
    };
    const lawnSize = 700;
    const grass = exteriorMaterial('exitCampusGrass', 'Ground037');
    grass.bumpTexture = new BABYLON.Texture(appPath('src/assets/site/ambientcg/Ground037/Ground037_1K-JPG_NormalDX.jpg'), scene);
    grass.bumpTexture.level = 0.53;
    for (const texture of [grass.diffuseTexture, grass.bumpTexture]) {
        texture.uScale = texture.vScale = lawnSize / 2.1;
        texture.anisotropicFilteringLevel = 8;
    }
    const lawn = BABYLON.MeshBuilder.CreateGround('exitCampusLawn', { width: lawnSize, height: lawnSize }, scene);
    lawn.position.set(0, -0.36, wallZ - lawnSize / 2);
    lawn.material = grass;
    lawn.isPickable = false;

    const concrete = exteriorMaterial('exitCampusConcrete', 'Concrete030');
    concrete.diffuseTexture.uScale = 5;
    [0.36, 0.24, 0.12].forEach((stepHeight, step) => {
        const depth = step === 0 ? 0.68 : 0.42;
        const distance = step === 0 ? 0.33 : 0.89 + (step - 1) * 0.42;
        box(`exitCampusStep${step}`, width + step * 0.22, stepHeight, depth,
            0, -0.36 + stepHeight / 2, wallZ - distance, concrete);
    });

    const stone = exteriorMaterial('exitCampusWalkwayStone', 'Rock001');
    const pavers = [];
    for (let row = 0; row < 8; row += 1) {
        for (let column = -2; column <= 2; column += 1) {
            pavers.push(box(`exitCampusPaver-${row}-${column}`, 0.73, 0.065, 0.61,
                column * 0.75, -0.338, wallZ - 1.84 - row * 0.63, stone));
        }
    }
    const walkway = BABYLON.Mesh.MergeMeshes(pavers, true);
    if (walkway) {
        walkway.name = 'exitCampusWalkway';
        walkway.isPickable = false;
    }

    const sky = BABYLON.MeshBuilder.CreateBox('exitCampusSky', { size: 1400 }, scene);
    const skyMaterial = new BABYLON.StandardMaterial('exitCampusSkyMaterial', scene);
    skyMaterial.diffuseColor = BABYLON.Color3.Black();
    skyMaterial.specularColor = BABYLON.Color3.Black();
    skyMaterial.emissiveColor = BABYLON.Color3.FromHexString('#79afd4');
    skyMaterial.backFaceCulling = false;
    skyMaterial.disableLighting = true;
    skyMaterial.disableDepthWrite = true;
    sky.material = skyMaterial;
    sky.infiniteDistance = true;
    sky.isPickable = false;
    // Converte céu e fachadas do campus para os eixos da casa atual.
    const campusToRoomYaw = Math.PI - currentHouse.worldYaw;
    sky.rotation.y = Math.PI * 0.32 + campusToRoomYaw;
    const clouds = new BABYLON.CubeTexture('https://playground.babylonjs.com/textures/TropicalSunnyDay', scene);
    clouds.coordinatesMode = BABYLON.Texture.SKYBOX_MODE;
    const useCampusSky = () => {
        skyMaterial.emissiveColor = BABYLON.Color3.Black();
        skyMaterial.reflectionTexture = clouds;
    };
    if (clouds.isReady()) useCampusSky();
    else clouds.onLoadObservable.addOnce(useCampusSky);
    addCampusHousesBeyondExit(scene, currentHouse, wallZ, campusToRoomYaw);
}

    document.addEventListener("DOMContentLoaded", function () {
      var canvas = document.getElementById("renderCanvas");
      var engine = new BABYLON.Engine(canvas, true);
      var arrivalOverlay = document.getElementById("scene-transition");
      var arrivingFromHome = new URLSearchParams(window.location.search).get("from") === "home";
      if (arrivingFromHome && arrivalOverlay) arrivalOverlay.classList.add("cover");

      var createScene = function () {
            var scene = new BABYLON.Scene(engine);
            scene.enablePhysics(new BABYLON.Vector3(0, -9.81, 0), new BABYLON.CannonJSPlugin());
            // Habilitar detecção de colisão na cena
            scene.collisionsEnabled = true;
            
            var light = new BABYLON.HemisphericLight("light", new BABYLON.Vector3(0, 1, 0), scene);
            light.intensity = 0.7;

            // Crie uma imagem HDRI e atribua-a ao ambiente da cena
            var hdrTexture = new BABYLON.CubeTexture("https://www.babylonjs-playground.com/textures/environment.dds", scene);
            scene.environmentTexture = hdrTexture;

            // Luz adicional para iluminar o teto
            var ceilingLight = new BABYLON.HemisphericLight("ceilingLight", new BABYLON.Vector3(0, -1, 0), scene);
            ceilingLight.intensity = 0.5;

            var ground = BABYLON.MeshBuilder.CreateGround("ground", { width: 10, height: 10 }, scene);
            var groundMaterial = new BABYLON.StandardMaterial("groundMaterial", scene);
            groundMaterial.diffuseTexture = new BABYLON.Texture("../assets/shared/chao.jpg", scene);
            // Ajustar as coordenadas de textura (UVs)
            groundMaterial.diffuseTexture.uScale = 6.5; // Aumenta a escala horizontal da textura
            groundMaterial.diffuseTexture.vScale = 6.5; // Aumenta a escala vertical da textura
            ground.material = groundMaterial;
            ground.checkCollisions = true;
            ground.physicsImpostor = new BABYLON.PhysicsImpostor(ground, BABYLON.PhysicsImpostor.BoxImpostor, { mass: 0, friction: 0.5, restitution: 0.7 }, scene);
            
            if (!isDedicatedRoom) {
            // O personagem e sua estação de trabalho aparecem somente no salão de jogos inicial.
            // Importe o modelo do aluno usando ImportMeshAsync
            const alunoPromise = BABYLON.SceneLoader.ImportMeshAsync("", "../assets/shared/", "aluno_digitando.glb", scene);

            // Quando o modelo for carregado (a promessa for resolvida), você pode acessar os meshes carregados
            alunoPromise.then((result) => {
                // O resultado é um objeto que contém informações sobre os meshes carregados, como 'meshes', 'particleSystems', etc.
                const meshes = result.meshes;

                // Certifique-se de que o modelo foi carregado corretamente e contenha meshes
                if (meshes.length > 0) {
                    // Neste exemplo, iremos posicionar o aluno no ponto (0, 0, 0) da cena
                    meshes[0].position = new BABYLON.Vector3(3.8, .03, 3.4);

                    // Você também pode rotacionar o mesh, se necessário
                    meshes[0].rotation = new BABYLON.Vector3(0, Math.PI / 2, 0);

                    // Você pode escalar o mesh se necessário
                    meshes[0].scaling = new BABYLON.Vector3(.7, .7, .7);
                } else {
                    console.error("Nenhum mesh foi carregado. Verifique o caminho do arquivo .glb ou o conteúdo do modelo.");
                }
            }).catch((error) => {
                console.error("Ocorreu um erro ao carregar o modelo: ", error);
            });
            }

            if (!isDedicatedRoom) {
            // Plantas, cachorro e mesas decoram o salão de jogos inicial, não a sala Biblioteca.
            // Importe o modelo 
            const planta1Promise = BABYLON.SceneLoader.ImportMeshAsync("", "../assets/shared/", "planta1.glb", scene);

            // Quando o modelo for carregado (a promessa for resolvida), você pode acessar os meshes carregados
            planta1Promise.then((result) => {
              // O resultado é um objeto que contém informações sobre os meshes carregados, como 'meshes', 'particleSystems', etc.
              const meshes = result.meshes;

              // Certifique-se de que o modelo foi carregado corretamente e contenha meshes
              if (meshes.length > 0) {
                  // Neste exemplo, iremos posicionar  no ponto (0, 0, 0) da cena
                  meshes[0].position = new BABYLON.Vector3(-4.6, 0, -1);

                  // Você também pode rotacionar o mesh, se necessário
                  //meshes[0].rotation = new BABYLON.Vector3(0, Math.PI / 2, 0);

                  // Você pode escalar o mesh se necessário
                  meshes[0].scaling = new BABYLON.Vector3(.2, .2, .2);
              } else {
                  console.error("Nenhum mesh foi carregado. Verifique o caminho do arquivo .glb ou o conteúdo do modelo.");
              }
            }).catch((error) => {
              console.error("Ocorreu um erro ao carregar o modelo: ", error);
            });  

            // Importe o modelo  usando ImportMeshAsync
            const planta2Promise = BABYLON.SceneLoader.ImportMeshAsync("", "../assets/shared/", "planta2.glb", scene);

            // Quando o modelo for carregado (a promessa for resolvida), você pode acessar os meshes carregados
            planta2Promise.then((result) => {
              // O resultado é um objeto que contém informações sobre os meshes carregados, como 'meshes', 'particleSystems', etc.
              const meshes = result.meshes;

              // Certifique-se de que o modelo foi carregado corretamente e contenha meshes
              if (meshes.length > 0) {
                  // Neste exemplo, iremos posicionar  no ponto (0, 0, 0) da cena
                  meshes[0].position = new BABYLON.Vector3(4.6, 0, -1);

                  // Você também pode rotacionar o mesh, se necessário
                  //meshes[0].rotation = new BABYLON.Vector3(0, Math.PI / 2, 0);

                  // Você pode escalar o mesh se necessário
                  meshes[0].scaling = new BABYLON.Vector3(1.4, 1.4, 1.4);
              } else {
                  console.error("Nenhum mesh foi carregado. Verifique o caminho do arquivo .glb ou o conteúdo do modelo.");
              }
            }).catch((error) => {
              console.error("Ocorreu um erro ao carregar o modelo: ", error);
            });               


            // Importe o modelo  usando ImportMeshAsync
            const petPromise = BABYLON.SceneLoader.ImportMeshAsync("", "../features/salao_jogos/assets/", "pet.glb", scene);

            // Quando o modelo for carregado (a promessa for resolvida), você pode acessar os meshes carregados
            petPromise.then((result) => {
              // O resultado é um objeto que contém informações sobre os meshes carregados, como 'meshes', 'particleSystems', etc.
              const meshes = result.meshes;

              // Certifique-se de que o modelo foi carregado corretamente e contenha meshes
              if (meshes.length > 0) {
                  // Neste exemplo, iremos posicionar  no ponto (0, 0, 0) da cena
                  meshes[0].position = new BABYLON.Vector3(-6.3,2, 3.7);

                  // Você também pode rotacionar o mesh, se necessário
                  meshes[0].rotation = new BABYLON.Vector3(0, 0, 0);
                  
                  // Você pode escalar o mesh se necessário
                  meshes[0].scaling = new BABYLON.Vector3(1.0, 1.0, 1.0);

              } else {
                  console.error("Nenhum mesh foi carregado. Verifique o caminho do arquivo .glb ou o conteúdo do modelo.");
              }
            }).catch((error) => {
              console.error("Ocorreu um erro ao carregar o modelo: ", error);
            }); 
            // Importe o modelo  usando ImportMeshAsync
            const computador1Promise = BABYLON.SceneLoader.ImportMeshAsync("", "../assets/shared/", "computador1.glb", scene);

            // Quando o modelo for carregado (a promessa for resolvida), você pode acessar os meshes carregados
            computador1Promise.then((result) => {
              // O resultado é um objeto que contém informações sobre os meshes carregados, como 'meshes', 'particleSystems', etc.
              const meshes = result.meshes;

              // Certifique-se de que o modelo foi carregado corretamente e contenha meshes
              if (meshes.length > 0) {
                  // Neste exemplo, iremos posicionar  no ponto (0, 0, 0) da cena
                  meshes[0].position = new BABYLON.Vector3(8.05, 3.4, 1);

                  // Você também pode rotacionar o mesh, se necessário
                  meshes[0].rotation = new BABYLON.Vector3(0, Math.PI / 2, 0);

                  // Você pode escalar o mesh se necessário
                  meshes[0].scaling = new BABYLON.Vector3(1, 1, 1);
              } else {
                  console.error("Nenhum mesh foi carregado. Verifique o caminho do arquivo .glb ou o conteúdo do modelo.");
              }
            }).catch((error) => {
              console.error("Ocorreu um erro ao carregar o modelo: ", error);
            }); 
            }

          if (!isDedicatedRoom) {
          // Mesa de jogos e seu alvo de clique só existem no salão de jogos inicial.
          // Importe o modelo  usando ImportMeshAsync
          const computadorGamerPromise = BABYLON.SceneLoader.ImportMeshAsync("", "../assets/shared/", "gaming_pc.glb", scene);

          // Quando o modelo for carregado (a promessa for resolvida), você pode acessar os meshes carregados
          computadorGamerPromise.then((result) => {
            // O resultado é um objeto que contém informações sobre os meshes carregados, como 'meshes', 'particleSystems', etc.
            const meshes = result.meshes;

            // Certifique-se de que o modelo foi carregado corretamente e contenha meshes
            if (meshes.length > 0) {
                // Neste exemplo, iremos posicionar  no ponto (0, 0, 0) da cena
                meshes[0].position = new BABYLON.Vector3(-3, -0.2, 3);

                // Você também pode rotacionar o mesh, se necessário
                meshes[0].rotation = new BABYLON.Vector3(0, 0, 0);

                // Você pode escalar o mesh se necessário
                meshes[0].scaling = new BABYLON.Vector3(.3, .55, .3);
            } else {
                console.error("Nenhum mesh foi carregado. Verifique o caminho do arquivo .glb ou o conteúdo do modelo.");
            }
          }).catch((error) => {
            console.error("Ocorreu um erro ao carregar o modelo: ", error);
          }); 

            var computadorGamerColisao = BABYLON.MeshBuilder.CreateBox("gamingPcInteractionTarget", { width: 1, height: 1.2, depth: 1.6 }, scene);
            computadorGamerColisao.position.x = -4.5;
            computadorGamerColisao.position.y = 1;
            computadorGamerColisao.position.z = 3;
            computadorGamerColisao.checkCollisions = true;
            computadorGamerColisao.physicsImpostor = new BABYLON.PhysicsImpostor(computadorGamerColisao, BABYLON.PhysicsImpostor.BoxImpostor, { mass: 0, friction: 0.5, restitution: 0.7 }, scene);
            // Definir o material transparente
            var materialInvisivel = new BABYLON.StandardMaterial("materialInvisivel", scene);
            materialInvisivel.alpha = 0; // Configurar a transparência para 0 (totalmente transparente)
            computadorGamerColisao.material = materialInvisivel; 

            computadorGamerColisao.actionManager = new BABYLON.ActionManager(scene);

            // Crie um gatilho para o evento de clique do mouse
            computadorGamerColisao.actionManager.registerAction(
            new BABYLON.ExecuteCodeAction(
            BABYLON.ActionManager.OnPickTrigger, // Gatilho para o evento de clique do mouse
            function (evt) {
            // Ação a ser executada quando o clique ocorrer na porta
            console.log("Clique na porta detectado!");
            // Aqui você pode redirecionar para outra página, exibir informações, etc.
            // Por exemplo:
            window.location.href = "../features/salao_jogos/jogos/jogos.html";
            })); 
          }
 
            var paredeMaterial = new BABYLON.StandardMaterial("paredeMaterial", scene);
            paredeMaterial.diffuseTexture = new BABYLON.Texture("../assets/shared/textura_parede.jpg", scene);

            paredeMaterial.diffuseTexture.uScale = 1; // Aumenta a escala horizontal da textura
            paredeMaterial.diffuseTexture.vScale = 1; // Aumenta a escala vertical da textura

            var leftWall = BABYLON.MeshBuilder.CreateBox("leftWall", { width: 0.1, height: 3.5, depth: 10 }, scene);
            leftWall.material = paredeMaterial;
            leftWall.position.x = -5;
            leftWall.position.y = 1;
            leftWall.checkCollisions = true;
            leftWall.physicsImpostor = new BABYLON.PhysicsImpostor(leftWall, BABYLON.PhysicsImpostor.BoxImpostor, { mass: 0, friction: 0.5, restitution: 0.7 }, scene);

            var rightWall = BABYLON.MeshBuilder.CreateBox("rightWall", { width: 0.1, height: 3.5, depth: 10 }, scene);
            rightWall.material = paredeMaterial;
            rightWall.position.x = 5;
            rightWall.position.y = 1;
            rightWall.checkCollisions = true;
            rightWall.physicsImpostor = new BABYLON.PhysicsImpostor(rightWall, BABYLON.PhysicsImpostor.BoxImpostor, { mass: 0, friction: 0.5, restitution: 0.7 }, scene);

            var backWall = BABYLON.MeshBuilder.CreateBox("backWall", { width: 10, height: 3.5, depth: 0.1 }, scene);
            backWall.material = paredeMaterial;
            backWall.position.z = 5;
            backWall.position.y = 1;
            backWall.checkCollisions = true;
            backWall.physicsImpostor = new BABYLON.PhysicsImpostor(backWall, BABYLON.PhysicsImpostor.BoxImpostor, { mass: 0, friction: 0.5, restitution: 0.7 }, scene);

            const currentHouseId = isLibraryRoom ? 'library' : isLaboratoryRoom ? 'laboratory' : 'salaoJogos';
            const currentHouse = campusHouses.find(({ id }) => id === currentHouseId);
            createRoomExit(scene, paredeMaterial, currentHouse, 'home');

            if (isLibraryRoom) {
                // Estante procedural: peças simples mantêm o modelo leve e fácil de ajustar no código.
                const shelfMaterial = new BABYLON.StandardMaterial("libraryShelfWhite", scene);
                shelfMaterial.diffuseColor = new BABYLON.Color3(0.94, 0.95, 0.96);
                shelfMaterial.specularColor = new BABYLON.Color3(0.18, 0.18, 0.18);

                const shelfBackMaterial = new BABYLON.StandardMaterial("libraryShelfBack", scene);
                shelfBackMaterial.diffuseColor = new BABYLON.Color3(0.82, 0.84, 0.85);

                const bookColors = [
                    new BABYLON.Color3(0.12, 0.25, 0.42), // azul-marinho
                    new BABYLON.Color3(0.12, 0.38, 0.34), // verde-petróleo
                    new BABYLON.Color3(0.55, 0.18, 0.20), // vinho
                    new BABYLON.Color3(0.78, 0.48, 0.12), // ocre
                    new BABYLON.Color3(0.28, 0.39, 0.25), // verde
                    new BABYLON.Color3(0.37, 0.27, 0.48), // roxo
                    new BABYLON.Color3(0.72, 0.30, 0.38)  // rosa queimado
                ];
                const bookPalette = bookColors.map((color, index) => {
                    const cover = new BABYLON.StandardMaterial(`libraryBookCover${index}`, scene);
                    cover.diffuseColor = color;
                    cover.specularColor = new BABYLON.Color3(0.08, 0.08, 0.08);

                    const spine = new BABYLON.StandardMaterial(`libraryBookSpine${index}`, scene);
                    spine.diffuseColor = new BABYLON.Color3(
                        Math.min(color.r * 1.18 + 0.04, 1),
                        Math.min(color.g * 1.18 + 0.04, 1),
                        Math.min(color.b * 1.18 + 0.04, 1)
                    );
                    spine.specularColor = new BABYLON.Color3(0.12, 0.12, 0.12);
                    return { cover, spine };
                });

                const bookDetailMaterial = new BABYLON.StandardMaterial("libraryBookDetail", scene);
                bookDetailMaterial.diffuseColor = new BABYLON.Color3(0.76, 0.64, 0.38);
                bookDetailMaterial.specularColor = BABYLON.Color3.Black();

                const shelfCenterX = 4.69;
                const shelfCenterY = 1.30;
                const shelfWidthZ = 2.75;
                const shelfHeight = 2.34;
                const shelfDepthX = 0.48;
                // A estante fica no lugar da porta Programação em Python, um pouco afastada da parede.
                const shelfRoot = new BABYLON.TransformNode("libraryBookshelfRoot", scene);
                shelfRoot.position = new BABYLON.Vector3(-4.54, shelfCenterY, 0);
                shelfRoot.rotation.y = Math.PI;

                const createShelfPart = (name, size, position, material) => {
                    const part = BABYLON.MeshBuilder.CreateBox(name, size, scene);
                    part.parent = shelfRoot;
                    part.position = new BABYLON.Vector3(
                        position.x - shelfCenterX,
                        position.y - shelfCenterY,
                        position.z
                    );
                    part.material = material;
                    part.isPickable = false;
                    return part;
                };

                // Laterais e tampos definem o contorno branco da estante.
                [-1, 1].forEach((side) => {
                    createShelfPart(
                        `libraryShelfSide${side}`,
                        { width: shelfDepthX, height: shelfHeight, depth: 0.075 },
                        { x: shelfCenterX, y: shelfCenterY, z: side * (shelfWidthZ / 2 - 0.0375) },
                        shelfMaterial
                    );
                });

                [0, shelfHeight - 0.07].forEach((offset, index) => {
                    createShelfPart(
                        `libraryShelfCap${index}`,
                        { width: shelfDepthX, height: 0.07, depth: shelfWidthZ },
                        { x: shelfCenterX, y: 0.13 + offset + 0.035, z: 0 },
                        shelfMaterial
                    );
                });

                // O painel traseiro claro dá profundidade sem esconder as lombadas dos livros.
                createShelfPart(
                    "libraryShelfBackPanel",
                    { width: 0.035, height: shelfHeight - 0.07, depth: shelfWidthZ - 0.15 },
                    { x: shelfCenterX + shelfDepthX / 2 - 0.025, y: shelfCenterY, z: 0 },
                    shelfBackMaterial
                );

                const shelfBottomY = 0.13;
                const shelfUsableHeight = shelfHeight - 0.14;
                const compartmentHeight = shelfUsableHeight / 4;
                for (let row = 1; row < 4; row += 1) {
                    const y = shelfBottomY + row * compartmentHeight;
                    createShelfPart(
                        `libraryShelfHorizontal${row}`,
                        { width: shelfDepthX, height: 0.055, depth: shelfWidthZ - 0.12 },
                        { x: shelfCenterX, y, z: 0 },
                        shelfMaterial
                    );
                }

                // Duas divisórias criam três colunas, como na referência enviada.
                [-1, 1].forEach((side) => {
                    createShelfPart(
                        `libraryShelfDivider${side}`,
                        { width: shelfDepthX, height: shelfHeight - 0.14, depth: 0.055 },
                        { x: shelfCenterX, y: shelfCenterY, z: side * 0.45 },
                        shelfMaterial
                    );
                });

                // Cada seção ativa ocupa um nicho. Os demais ficam disponíveis.
                const columnCenters = [-0.88, 0, 0.88];
                const catalogs = [
                    { route: "mathematicsBook", title: "Matemática", color: [0.32, 0.19, 0.42], row: 3, column: 0, bookCount: 1 },
                    { route: "pythonBook", title: "Livros de Python", color: [0.12, 0.20, 0.38], row: 3, column: 1, bookCount: 5 },
                    { route: "statisticsBook", title: "Estatística", color: [0.10, 0.33, 0.28], row: 3, column: 2, bookCount: 1 },
                    { route: "webBook", title: "WEB", color: [0.16, 0.32, 0.48], row: 2, column: 1, bookCount: 5 }
                ];
                for (const { row, column, bookCount } of catalogs) {
                    const bookWidths = Array.from({ length: bookCount }, (_, index) =>
                        0.105 + ((index + row + column) % 3) * 0.012
                    );
                    const groupWidth = bookWidths.reduce((total, width) => total + width, 0);
                    let cursorZ = columnCenters[column] - groupWidth / 2;

                    for (let index = 0; index < bookCount; index += 1) {
                        const bookWidth = bookWidths[index];
                        const bookHeight = 0.34 + ((index * 2 + row + column) % 4) * 0.035;
                        const baseY = shelfBottomY + row * compartmentHeight + 0.0275;
                        const bookMaterials = bookPalette[(row * 5 + column * 2 + index) % bookPalette.length];
                        const bookCenterX = shelfCenterX - 0.095;
                        const bookCenterY = baseY + bookHeight / 2;
                        const bookCenterZ = cursorZ + bookWidth / 2;

                        createShelfPart(
                            `libraryBookCoverR${row}C${column}N${index}`,
                            { width: 0.19, height: bookHeight, depth: bookWidth },
                            {
                                x: bookCenterX,
                                y: bookCenterY,
                                z: bookCenterZ
                            },
                            bookMaterials.cover
                        );

                        // A lombada recebe relevo claro, pequenas faixas e uma etiqueta.
                        createShelfPart(
                            `libraryBookSpineR${row}C${column}N${index}`,
                            { width: 0.009, height: bookHeight * 0.92, depth: bookWidth * 0.82 },
                            { x: bookCenterX - 0.0995, y: bookCenterY, z: bookCenterZ },
                            bookMaterials.spine
                        );
                        [0.12, 0.88].forEach((heightRatio, detailIndex) => {
                            createShelfPart(
                                `libraryBookBandR${row}C${column}N${index}D${detailIndex}`,
                                { width: 0.012, height: 0.012, depth: bookWidth * 0.68 },
                                {
                                    x: bookCenterX - 0.105,
                                    y: baseY + bookHeight * heightRatio,
                                    z: bookCenterZ
                                },
                                bookDetailMaterial
                            );
                        });
                        createShelfPart(
                            `libraryBookLabelR${row}C${column}N${index}`,
                            { width: 0.012, height: 0.055, depth: bookWidth * 0.64 },
                            { x: bookCenterX - 0.105, y: baseY + bookHeight * 0.52, z: bookCenterZ },
                            bookDetailMaterial
                        );
                        cursorZ += bookWidth;
                    }
                }

                const shelfFrontX = shelfCenterX - shelfDepthX / 2;
                const catalogHitMaterial = new BABYLON.StandardMaterial("libraryCatalogHitboxMaterial", scene);
                catalogHitMaterial.alpha = 0;
                catalogHitMaterial.disableDepthWrite = true;

                catalogs.forEach(({ route, title, color, row, column }) => {
                    const z = columnCenters[column];
                    const compartmentCenterY = shelfBottomY + compartmentHeight * (row + 0.5);
                    const plaqueY = shelfBottomY + shelfHeight - 0.135 - compartmentHeight * (3 - row);
                    const hitbox = createShelfPart(
                        `${route}Hitbox`,
                        { width: shelfDepthX, height: compartmentHeight, depth: 0.84 },
                        { x: shelfCenterX, y: compartmentCenterY, z },
                        catalogHitMaterial
                    );

                    const plaqueMaterial = new BABYLON.StandardMaterial(`${route}PlaqueMaterial`, scene);
                    plaqueMaterial.diffuseColor = new BABYLON.Color3(...color);
                    plaqueMaterial.specularColor = new BABYLON.Color3(0.16, 0.16, 0.16);
                    createShelfPart(
                        `${route}PlaqueBack`,
                        { width: 0.035, height: 0.12, depth: 0.80 },
                        { x: shelfFrontX - 0.005, y: plaqueY, z },
                        plaqueMaterial
                    );

                    const plaque = BABYLON.MeshBuilder.CreatePlane(
                        `${route}Plaque`,
                        { width: 0.76, height: 0.105 },
                        scene
                    );
                    plaque.parent = shelfRoot;
                    plaque.position = new BABYLON.Vector3(shelfFrontX - 0.030 - shelfCenterX, plaqueY - shelfCenterY, z);
                    plaque.rotation.y = -Math.PI / 2;

                    const plaqueTexture = BABYLON.GUI.AdvancedDynamicTexture.CreateForMesh(plaque, 1024, 144);
                    // A estante está girada. Espelhar a textura mantém o texto legível de frente.
                    plaqueTexture.uScale = -1;
                    plaqueTexture.uOffset = 1;
                    const plaqueText = new BABYLON.GUI.TextBlock();
                    plaqueText.text = title;
                    plaqueText.color = "white";
                    plaqueText.fontFamily = "Arial";
                    plaqueText.fontSize = 72;
                    plaqueText.fontWeight = "bold";
                    plaqueText.textHorizontalAlignment = BABYLON.GUI.Control.HORIZONTAL_ALIGNMENT_CENTER;
                    plaqueText.textVerticalAlignment = BABYLON.GUI.Control.VERTICAL_ALIGNMENT_CENTER;
                    plaqueTexture.addControl(plaqueText);

                    [hitbox, plaque].forEach((mesh) => {
                        mesh.isPickable = true;
                        mesh.actionManager = new BABYLON.ActionManager(scene);
                        mesh.actionManager.registerAction(
                            new BABYLON.ExecuteCodeAction(BABYLON.ActionManager.OnPickTrigger, () => {
                                window.location.href = routeHref(route);
                            })
                        );
                        mesh.actionManager.registerAction(
                            new BABYLON.ExecuteCodeAction(BABYLON.ActionManager.OnPointerOverTrigger, () => {
                                canvas.style.cursor = "pointer";
                            })
                        );
                        mesh.actionManager.registerAction(
                            new BABYLON.ExecuteCodeAction(BABYLON.ActionManager.OnPointerOutTrigger, () => {
                                canvas.style.cursor = "default";
                            })
                        );
                    });
                });
            }

            if (isLibraryRoom || isLaboratoryRoom) {
                // Cada sala tem sua galeria própria, com os mesmos quadros e posições.
                const portraits = isLibraryRoom
                    ? [
                        { image: "bill-gates.png", x: -2.45 },
                        { image: "stephen-hawking.png", x: 0 },
                        { image: "nikola-tesla.png", x: 2.45 }
                    ]
                    : [
                        { image: "elon-musk.png", x: -2.45 },
                        { image: "alan-turing.png", x: 0 },
                        { image: "professor-girafales.png", x: 2.45 }
                    ];

                portraits.forEach((portrait, index) => {
                    const frameMaterial = new BABYLON.StandardMaterial(`portraitFrameMaterial${index}`, scene);
                    frameMaterial.diffuseColor = new BABYLON.Color3(0.12, 0.22, 0.22);
                    frameMaterial.specularColor = new BABYLON.Color3(0.35, 0.35, 0.35);

                    const frame = BABYLON.MeshBuilder.CreateBox(`portraitFrame${index}`, {
                        width: 1.56,
                        height: 2.18,
                        depth: 0.08
                    }, scene);
                    frame.position = new BABYLON.Vector3(portrait.x, 1.53, 4.92);
                    frame.material = frameMaterial;
                    frame.isPickable = false;

                    const pictureMaterial = new BABYLON.StandardMaterial(`portraitMaterial${index}`, scene);
                    pictureMaterial.diffuseTexture = new BABYLON.Texture(
                        `../features/salao_jogos/assets/portraits/${portrait.image}`,
                        scene
                    );
                    pictureMaterial.specularColor = BABYLON.Color3.Black();

                    const picture = BABYLON.MeshBuilder.CreatePlane(`portrait${index}`, {
                        width: 1.42,
                        height: 2.02
                    }, scene);
                    picture.position = new BABYLON.Vector3(portrait.x, 1.53, 4.865);
                    picture.material = pictureMaterial;
                    picture.isPickable = false;

                });
            } else {
                const posterImages = [
                    { name: "windowMesh", image: "portrait-albert-einstein.png", x: 0 },
                    { name: "windowMesh1", image: "portrait-steve-jobs.png", x: -2.5 },
                    { name: "windowMesh2", image: "portrait-dr-brown.png", x: 2.5 }
                ];

                posterImages.forEach((poster) => {
                    // Use a mesma moldura escura das galerias da Biblioteca e dos Laboratórios.
                    const frameMaterial = new BABYLON.StandardMaterial(`${poster.name}FrameMaterial`, scene);
                    frameMaterial.diffuseColor = new BABYLON.Color3(0.12, 0.22, 0.22);
                    frameMaterial.specularColor = new BABYLON.Color3(0.35, 0.35, 0.35);

                    const frame = BABYLON.MeshBuilder.CreateBox(`${poster.name}Frame`, {
                        width: 1.56,
                        height: 2.18,
                        depth: 0.08
                    }, scene);
                    frame.position = new BABYLON.Vector3(poster.x, 1.53, 4.92);
                    frame.material = frameMaterial;
                    frame.isPickable = false;

                    const posterMaterial = new BABYLON.StandardMaterial(`${poster.name}Material`, scene);
                    posterMaterial.diffuseTexture = new BABYLON.Texture(`../assets/shared/${poster.image}`, scene);
                    const posterMesh = BABYLON.MeshBuilder.CreatePlane(poster.name, { width: 1.42, height: 2.02 }, scene);
                    posterMesh.position = new BABYLON.Vector3(poster.x, 1.53, 4.865);
                    posterMesh.material = posterMaterial;
                    posterMesh.isPickable = false;
                });
            }

            var ceilingMaterial = new BABYLON.StandardMaterial("ceilingMaterial", scene);
            ceilingMaterial.diffuseTexture = new BABYLON.Texture("../assets/shared/teto.jpg", scene);
            ceilingMaterial.diffuseTexture.uScale = 20; // Aumenta a escala horizontal da textura
            ceilingMaterial.diffuseTexture.vScale = 20; // Aumenta a escala vertical da textura

            var ceiling = BABYLON.MeshBuilder.CreateBox("ceiling", { width: 10, height: 0.1, depth: 10 }, scene);
            ceiling.position.y = 2.7; // Posicione acima das paredes
            ceiling.checkCollisions = true;
            ceiling.physicsImpostor = new BABYLON.PhysicsImpostor(ceiling, BABYLON.PhysicsImpostor.BoxImpostor, { mass: 0, friction: 0.5, restitution: 0.7 }, scene);
            ceiling.material = ceilingMaterial;

          
            var camera = new BABYLON.FreeCamera("camera", new BABYLON.Vector3(0, 1.4, -3.5), scene);
            camera.checkCollisions = true;
            camera.applyGravity = false;
            camera.inertia = 0;

            // A FreeCamera já desloca o centro da colisão para baixo em ellipsoid.y.
            camera.ellipsoid = new BABYLON.Vector3(0.32, 0.72, 0.32);
            camera.ellipsoidOffset.y = 0.12;

            // As setas caminham e viram; WASD complementa o controle.
            var cameraSpeed = 2.8;
            var pressedKeys = new Set();
            var cameraRotationSensitivity = 0.0025;
            var cameraPitchSensitivity = 0.002;
            var isDragging = false;
            var dragPointerId = null;
            var previousPointerX = null;
            var previousPointerY = null;
            canvas.tabIndex = 0;
            canvas.style.touchAction = "none";

            var movementKeys = new Set(["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", "w", "a", "s", "d"]);
            var resolveMovementKey = function (event) {
                if (event.code && movementKeys.has(event.code)) return event.code;
                if (event.code && event.code.startsWith("Key")) {
                    var letter = event.code.slice(3).toLowerCase();
                    return movementKeys.has(letter) ? letter : null;
                }
                var key = event.key.length === 1 ? event.key.toLowerCase() : event.key;
                return movementKeys.has(key) ? key : null;
            };
            var onKeyDown = function (event) {
                var key = resolveMovementKey(event);
                if (!key) return;
                event.preventDefault();
                pressedKeys.add(key);
            };
            var onKeyUp = function (event) {
                var key = resolveMovementKey(event);
                if (key) pressedKeys.delete(key);
            };
            var clearPressedKeys = function () {
                pressedKeys.clear();
                isDragging = false;
                dragPointerId = null;
                previousPointerX = null;
                previousPointerY = null;
            };
            window.addEventListener("keydown", onKeyDown, { passive: false });
            window.addEventListener("keyup", onKeyUp);
            window.addEventListener("blur", clearPressedKeys);

            // Movimento por tempo de quadro, para a velocidade não depender do computador.
            function updateCameraMovement() {
                var delta = Math.min(engine.getDeltaTime() / 1000, 0.05);
                var turn = 0;
                if (pressedKeys.has("ArrowLeft")) turn -= 1;
                if (pressedKeys.has("ArrowRight")) turn += 1;
                camera.rotation.y += turn * 1.65 * delta;

                // Calcula os vetores a partir do yaw atual, sem depender do world matrix
                // da câmera estar atualizado no mesmo quadro da rotação.
                var yaw = camera.rotation.y;
                var forward = new BABYLON.Vector3(Math.sin(yaw), 0, Math.cos(yaw));
                var side = new BABYLON.Vector3(Math.cos(yaw), 0, -Math.sin(yaw));
                var movement = BABYLON.Vector3.Zero();
                if (pressedKeys.has("ArrowUp") || pressedKeys.has("w")) movement.addInPlace(forward);
                if (pressedKeys.has("ArrowDown") || pressedKeys.has("s")) movement.subtractInPlace(forward);
                if (pressedKeys.has("a")) movement.subtractInPlace(side);
                if (pressedKeys.has("d")) movement.addInPlace(side);
                if (movement.lengthSquared() > 0) {
                    movement.normalize().scaleInPlace(cameraSpeed * delta);
                }

                var x = camera.position.x;
                var z = camera.position.z;
                var roomLimit = 4.2;
                // A FreeCamera consome esse deslocamento e resolve colisões ao atualizar.
                camera.cameraDirection.set(
                    BABYLON.Scalar.Clamp(x + movement.x, -roomLimit, roomLimit) - x,
                    0,
                    BABYLON.Scalar.Clamp(z + movement.z, -roomLimit, roomLimit) - z
                );
            }
          
            // Captura o ponteiro no canvas para continuar recebendo movimento ao arrastar.
            var onPointerDown = function (event) {
                if (event.button !== 0 || event.isPrimary === false) return;
                isDragging = true;
                dragPointerId = event.pointerId;
                previousPointerX = event.clientX;
                previousPointerY = event.clientY;
                canvas.focus({ preventScroll: true });
                try { canvas.setPointerCapture(event.pointerId); } catch (_) {}
                event.preventDefault();
            };
            var onPointerMove = function (event) {
                if (!isDragging || event.pointerId !== dragPointerId) return;
                var deltaX = Number.isFinite(event.movementX) ? event.movementX : 0;
                if (deltaX === 0 && previousPointerX !== null) deltaX = event.clientX - previousPointerX;
                var deltaY = Number.isFinite(event.movementY) ? event.movementY : 0;
                if (deltaY === 0 && previousPointerY !== null) deltaY = event.clientY - previousPointerY;
                previousPointerX = event.clientX;
                previousPointerY = event.clientY;
                camera.rotation.y -= deltaX * cameraRotationSensitivity;
                camera.rotation.x = BABYLON.Scalar.Clamp(
                    camera.rotation.x + deltaY * cameraPitchSensitivity,
                    -0.65,
                    0.65
                );
            };
            var finishPointerDrag = function (event) {
                if (dragPointerId !== null && event.pointerId !== dragPointerId) return;
                isDragging = false;
                dragPointerId = null;
                previousPointerX = null;
                previousPointerY = null;
            };
            canvas.addEventListener("pointerdown", onPointerDown);
            canvas.addEventListener("pointermove", onPointerMove);
            canvas.addEventListener("pointerup", finishPointerDrag);
            canvas.addEventListener("pointercancel", finishPointerDrag);
            canvas.addEventListener("lostpointercapture", finishPointerDrag);

            //Create GUI
            var advancedTexture = BABYLON.GUI.AdvancedDynamicTexture.CreateFullscreenUI("UI");
            
            // Criar um painel para conter o texto            
                  


            /* const advancedTexture = BABYLON.GUI.AdvancedDynamicTexture.CreateFullscreenUI("UI");
            
            const panel = new BABYLON.GUI.StackPanel();
            panel.width = "220px";
            panel.horizontalAlignment = BABYLON.GUI.Control.HORIZONTAL_ALIGNMENT_RIGHT;
            panel.verticalAlignment = BABYLON.GUI.Control.VERTICAL_ALIGNMENT_CENTER;
            advancedTexture.addControl(panel); */
                    
           /*  const header = new BABYLON.GUI.TextBlock();
            header.text = "Material Properties";
            header.height = "20px";
            header.color = "white";
            panel.addControl(header); */
            
            /* const addSlider = (
                text,
                min,
                max,
                value,
                onValueChanged
            ) => {
                const textBlock = new BABYLON.GUI.TextBlock();
                textBlock.height = "20px";
                textBlock.text = text + value;
                panel.addControl(textBlock);
                const slider = new BABYLON.GUI.Slider();
                slider.minimum = min;
                slider.maximum = max;
                slider.value = value;
                slider.height = "20px";
                slider.onValueChangedObservable.add(function (value) {
                onValueChanged(value);
                textBlock.text = text + value.toFixed(2);
                });
                panel.addControl(slider);
            }; */
            
            /* addSlider("Metallic: ", 0, 1, pbr.metallic, (value) => {
                pbr.metallic = value;
            });
            addSlider("Roughness: ", 0, 1, pbr.roughness, (value) => {
                pbr.roughness = value;
            });
            addSlider("Alpha: ", 0, 1, pbr.alpha, (value) => {
                pbr.alpha = value;
            }); */
                      
                       
            /* let counter = 0;
            let a = 0;
            scene.registerBeforeRender(() => {
                counter += 0.01;
                iff.forEach((iff, index) => {
                iff.rotation.y = counter / 2;
                //iff.rotation.z = counter / 2;
                });
                a += 0.005;
                            
                pbr.subSurface.tintColor.g = Math.sin(a) * 0.5 + 0.5;
                pbr.subSurface.tintColor.b = pbr.subSurface.tintColor.g;
            });  */
            
            

            return { scene, updateCameraMovement };
          };

      var { scene, updateCameraMovement } = createScene();
      engine.runRenderLoop(function () {
        updateCameraMovement();
        scene.render();
      });

      if (arrivingFromHome && arrivalOverlay) {
        var reveal = function () {
          window.setTimeout(function () {
            arrivalOverlay.classList.remove("cover");
            document.documentElement.classList.remove("from-entry");
          }, 180);
        };
        var revealFallback = window.setTimeout(reveal, 4500);
        scene.executeWhenReady(function () {
          window.clearTimeout(revealFallback);
          reveal();
        });
      }

      window.addEventListener("resize", function () {
        engine.resize();
      });
    });
