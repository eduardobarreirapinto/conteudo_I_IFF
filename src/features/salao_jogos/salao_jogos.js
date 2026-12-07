import { appPath, routeHref } from '../../navigation/routes.js';
import {
    createLibraryCeilingMaterial,
    createLibraryFloorMaterial,
    createLibraryWallMaterial,
} from '../biblioteca/libraryMaterials.js';
import checkersTableSetUrl from './assets/checkers-table-set.glb?url';
import { addLibraryStudyArea } from '../biblioteca/libraryStudyArea.js';
import { CAMPUS_HOUSES } from '../../scenes/campusLayout.js';
import { MOUSE_PITCH_SENSITIVITY, MOUSE_YAW_SENSITIVITY } from '../../scenes/cameraControls.js';
import { ROOM_PORTRAITS, ROOM_PORTRAIT_SPACING } from '../../scenes/portraitCatalog.js';

const BABYLON = window.BABYLON;
const isLibraryRoom = /\/biblioteca\.html$/i.test(window.location.pathname);
const isLaboratoryRoom = /\/laboratorios\.html$/i.test(window.location.pathname);
const isDedicatedRoom = isLibraryRoom || isLaboratoryRoom;

function addLibraryShelfBook(shelfRoot, scene, centerX, bayBottom, bayHeight, {
    bookId = 'metrologia',
    theme = 'measurement',
    title = theme === 'python' ? 'Python para Metrologia' : 'Metrologia B\u00e1sica',
    accent = theme === 'python' ? '#55c9b1' : '#62b7d4',
    coverTheme = theme === 'python' ? 'code' : 'measurement',
    route = null,
    width = 0.28,
} = {}) {
    const row = 4;
    const shelfBoard = 0.055;
    const depth = 0.30;
    const rowBottom = bayBottom + row * bayHeight;
    const bookBottom = rowBottom - 0.0375;
    const height = (bayHeight - shelfBoard * 0.92) * 0.88;
    const centerY = bookBottom + height / 2;
    const centerZ = -0.11;

    const pagesMaterial = new BABYLON.StandardMaterial(`library-${bookId}-pages`, scene);
    pagesMaterial.diffuseColor = BABYLON.Color3.FromHexString('#eee7d6');
    pagesMaterial.specularColor = BABYLON.Color3.Black();

    const bookBlock = BABYLON.MeshBuilder.CreateBox(`library-${bookId}-block`, {
        width,
        height,
        depth,
    }, scene);
    bookBlock.parent = shelfRoot;
    bookBlock.position.set(centerX, centerY, centerZ);
    bookBlock.material = pagesMaterial;
    bookBlock.isPickable = true;
    bookBlock.checkCollisions = false;
    bookBlock.metadata = { libraryBookshelfSurface: true, libraryBook: bookId, ...(route ? { libraryBookRoute: route } : {}) };

    const coverMaterial = createModernShelfCoverMaterial(scene, { title, accent, theme: coverTheme, flipU: false });
    const cover = BABYLON.MeshBuilder.CreatePlane(`library-${bookId}-cover`, { width, height }, scene);
    cover.parent = shelfRoot;
    cover.position.set(centerX, centerY, centerZ - depth * 0.5 - 0.004);
    cover.rotation.y = Math.PI;
    cover.material = coverMaterial;
    cover.isPickable = true;
    cover.checkCollisions = false;
    cover.metadata = { libraryBookshelfSurface: true, libraryBook: bookId, ...(route ? { libraryBookRoute: route } : {}) };
}

function createModernShelfCoverMaterial(scene, { title, accent, theme, flipU = true }) {
    const texture = new BABYLON.DynamicTexture(`modern-cover-${title.replace(/\W+/g, '-').toLowerCase()}`, { width: 512, height: 768 }, scene, false);
    const context = texture.getContext();
    const palettes = {
        calculus: ['#122b46', '#135c6b', '#123d59'],
        measurement: ['#123d4d', '#11746d', '#14534f'],
        code: ['#1b2d59', '#344b84', '#243b69'],
        data: ['#17354d', '#246d7b', '#1b4a65'],
        statistics: ['#2c285d', '#594a91', '#333b77'],
        web: ['#153b53', '#1d7180', '#1d4f68'],
        instrument: ['#1c3348', '#14746f', '#17535c'],
    };
    const [topColor, middleColor, bottomColor] = palettes[theme] ?? palettes.measurement;
    const gradient = context.createLinearGradient(0, 0, 512, 768);
    gradient.addColorStop(0, topColor);
    gradient.addColorStop(0.56, middleColor);
    gradient.addColorStop(1, bottomColor);
    context.fillStyle = gradient;
    context.fillRect(0, 0, 512, 768);

    context.globalAlpha = 0.14;
    context.fillStyle = '#ffffff';
    context.beginPath();
    context.arc(422, 116, 185, 0, Math.PI * 2);
    context.closePath();
    context.fill();
    context.globalAlpha = 1;

    context.textAlign = 'center';
    context.textBaseline = 'middle';
    let fontSize = title.length > 18 ? 66 : 88;
    let lines = [];
    while (fontSize >= 42) {
        context.font = `700 ${fontSize}px "Segoe UI", Arial, sans-serif`;
        lines = [];
        let current = '';
        for (const word of title.split(/\s+/)) {
            const next = current ? `${current} ${word}` : word;
            if (context.measureText(next).width > 450 && current) {
                lines.push(current);
                current = word;
            } else current = next;
        }
        if (current) lines.push(current);
        if (lines.length <= 4) break;
        fontSize -= 4;
    }
    context.fillStyle = '#ffffff';
    context.shadowColor = 'rgba(0, 0, 0, 0.38)';
    context.shadowBlur = 8;
    context.shadowOffsetY = 3;
    context.font = `700 ${fontSize}px "Segoe UI", Arial, sans-serif`;
    const lineHeight = fontSize * 1.04;
    const firstLineY = 285 - ((lines.length - 1) * lineHeight) / 2;
    lines.forEach((line, index) => context.fillText(line, 256, firstLineY + index * lineHeight, 450));
    context.shadowColor = 'transparent';
    context.shadowBlur = 0;
    context.shadowOffsetY = 0;

    context.strokeStyle = 'rgba(255, 255, 255, 0.88)';
    context.lineWidth = 7;
    context.lineCap = 'round';
    context.lineJoin = 'round';
    context.beginPath();
    context.moveTo(94, 638);
    context.lineTo(418, 638);
    context.strokeStyle = accent;
    context.lineWidth = 12;
    context.fillStyle = '#ffffff';
    if (theme === 'code') {
        context.font = '700 126px Consolas, monospace';
        context.textAlign = 'center';
        context.fillText('{ }', 256, 554);
    } else if (theme === 'data' || theme === 'statistics') {
        for (const [x, top, width] of [[142, 574, 42], [214, 528, 42], [286, 588, 42], [358, 498, 42]]) {
            context.fillStyle = accent;
            context.fillRect(x, top, width, 638 - top);
        }
        context.strokeStyle = '#ffffff';
        context.lineWidth = 8;
        context.beginPath();
        context.moveTo(142, 548);
        context.lineTo(235, 496);
        context.lineTo(306, 518);
        context.lineTo(380, 474);
        context.stroke();
    } else if (theme === 'web') {
        const nodes = [[140, 530], [256, 492], [374, 530], [196, 620], [316, 620]];
        for (const [from, to] of [[0, 1], [1, 2], [0, 3], [1, 3], [1, 4], [2, 4], [3, 4]]) {
            context.beginPath();
            context.moveTo(...nodes[from]);
            context.lineTo(...nodes[to]);
            context.stroke();
        }
        context.fillStyle = '#ffffff';
        for (const [x, y] of nodes) {
            context.beginPath();
            context.arc(x, y, 17, 0, Math.PI * 2);
            context.fill();
        }
    } else if (theme === 'calculus') {
        context.beginPath();
        context.moveTo(116, 628);
        context.bezierCurveTo(170, 614, 188, 478, 258, 540);
        context.bezierCurveTo(318, 600, 354, 484, 410, 468);
        context.stroke();
        context.fillStyle = '#ffffff';
        context.beginPath();
        context.arc(258, 540, 14, 0, Math.PI * 2);
        context.fill();
        context.strokeStyle = '#ffffff';
        context.lineWidth = 6;
        context.setLineDash([10, 12]);
        context.beginPath();
        context.moveTo(150, 624);
        context.lineTo(360, 506);
        context.stroke();
        context.setLineDash([]);
    } else {
        context.beginPath();
        context.arc(256, 566, 74, 0, Math.PI * 2);
        context.moveTo(256, 466);
        context.lineTo(256, 666);
        context.moveTo(156, 566);
        context.lineTo(356, 566);
        context.stroke();
        context.beginPath();
        context.arc(256, 566, 12, 0, Math.PI * 2);
        context.fill();
    }

    texture.update();
    const material = new BABYLON.StandardMaterial(`modern-cover-material-${title.replace(/\W+/g, '-').toLowerCase()}`, scene);
    material.diffuseTexture = texture;
    // The book's front plane is rotated to face the room; compensate for the UV reversal.
    texture.uScale = flipU ? -1 : 1;
    texture.uOffset = flipU ? 1 : 0;
    material.emissiveColor = new BABYLON.Color3(0.16, 0.16, 0.16);
    material.specularColor = BABYLON.Color3.Black();
    material.backFaceCulling = false;
    return material;
}
function filterLibraryShelfGeometry(mesh, removeBookBounds = []) {
    const originalIndices = mesh.getIndices?.();
    const positions = mesh.getVerticesData?.(BABYLON.VertexBuffer.PositionKind);
    const originalSubMeshes = [...(mesh.subMeshes ?? [])];
    const subMaterials = mesh.material?.subMaterials ?? [];
    if (!originalIndices || !positions || !originalSubMeshes.length) return;

    const removeBounds = Array.isArray(removeBookBounds) ? removeBookBounds : (removeBookBounds ? [removeBookBounds] : []);
    const bookPart = /ivory book paper|page edge lines|cloth cover/i;
    const labelPart = /book spine label|book label lettering/i;
    const filtered = [];
    const ranges = [];
    for (const subMesh of originalSubMeshes) {
        const name = subMaterials[subMesh.materialIndex]?.name ?? mesh.material?.name ?? '';
        const removeLabels = labelPart.test(name);
        const removeTargetCover = removeBounds.length > 0 && /^cloth cover 2$/i.test(name);
        const removeTargetBook = removeBounds.length > 0 && bookPart.test(name);
        const removeBrassDecoration = /brushed brass foil/i.test(name);
        const start = filtered.length;
        if (!removeLabels && !removeTargetCover && !removeBrassDecoration) {
            const end = subMesh.indexStart + subMesh.indexCount;
            for (let index = subMesh.indexStart; index < end; index += 3) {
                const triangle = [originalIndices[index], originalIndices[index + 1], originalIndices[index + 2]];
                const center = [0, 0, 0];
                for (const vertexIndex of triangle) {
                    center[0] += positions[vertexIndex * 3] / 3;
                    center[1] += positions[vertexIndex * 3 + 1] / 3;
                    center[2] += positions[vertexIndex * 3 + 2] / 3;
                }
                const insideTarget = removeTargetBook && removeBounds.some((bounds) =>
                    center[0] >= bounds.minX && center[0] <= bounds.maxX
                    && center[1] >= bounds.minY && center[1] <= bounds.maxY
                    && center[2] >= bounds.minZ && center[2] <= bounds.maxZ
                );
                if (!insideTarget) filtered.push(...triangle);
            }
        }
        if (filtered.length > start) ranges.push({ materialIndex: subMesh.materialIndex, indexStart: start, indexCount: filtered.length - start });
    }

    mesh.releaseSubMeshes?.();
    mesh.setIndices(filtered, null, false);
    for (const range of ranges) {
        new BABYLON.SubMesh(range.materialIndex, 0, mesh.getTotalVertices(), range.indexStart, range.indexCount, mesh);
    }
    mesh.refreshBoundingInfo?.(true);
}

function addModernLibraryBookCovers(importedRoot, scene, meshes, shelfKind = 'primary') {
    const oldMetrologyBookBounds = { minX: 1.895, maxX: 2.132, minY: 1.62, maxY: 1.94, minZ: -0.27, maxZ: 0.06 };
    const removedApplicationsBookBounds = { minX: 2.13, maxX: 2.34, minY: 1.63, maxY: 1.91, minZ: -0.31, maxZ: 0.07 };
    const removedBookBounds = [oldMetrologyBookBounds, removedApplicationsBookBounds];
    const scienceShelf = shelfKind === 'science';
    meshes.filter((mesh) => mesh.getTotalVertices?.() > 0).forEach((mesh) => {
        filterLibraryShelfGeometry(mesh, scienceShelf ? [] : removedBookBounds);
    });
    const rows = [
        { y: 1.3925, books: [
            { x: 0, width: 0.22, height: 0.29, title: 'Estatística Básica', category: 'Ciências exatas', route: 'statisticsCollection', accent: '#d06a93', theme: 'statistics' },
            { x: 1.297, width: 0.22, height: 0.29, title: 'HTML', category: 'Desenvolvimento web', route: 'webBook', accent: '#e27557', theme: 'web' },
            { x: 1.531, width: 0.20, height: 0.255, title: 'CSS', category: 'Desenvolvimento web', route: 'webBook', accent: '#4a91e9', theme: 'web' },
            { x: 1.77, width: 0.23, height: 0.27, title: 'JavaScript', category: 'Desenvolvimento web', route: 'webBook', accent: '#e8b54a', theme: 'code' },
            { x: 2.014, width: 0.21, height: 0.30, title: 'React', category: 'Desenvolvimento web', route: 'webBook', accent: '#59c8d5', theme: 'web' },
            { x: 2.238, width: 0.19, height: 0.257, title: 'Angular', category: 'Desenvolvimento web', route: 'webBook', accent: '#d4687f', theme: 'web' },
        ] },
        { y: 1.7725, books: [
            { x: 0, width: 0.22, height: 0.29, title: 'C\u00e1lculo I', category: 'Ciências exatas', route: 'mathematicsCollection', accent: '#6089ee', theme: 'calculus' },
            { x: 0.28, width: 0.27, height: 0.29, title: 'Caderno de Exerc\u00edcios de C\u00e1lculo I', category: 'Ci\u00eancias exatas', route: 'mathematicsCollection', accent: '#9b83f4', theme: 'calculus' },
            { x: 1.297, width: 0.22, height: 0.29, title: 'Python básico', category: 'Programação', route: 'pythonCollection', accent: '#29b99a', theme: 'code' },
            { x: 1.531, width: 0.20, height: 0.255, title: 'Python intermediário', category: 'Programação', route: 'pythonCollection', accent: '#9b83f4', theme: 'code' },
            { x: 1.77, width: 0.23, height: 0.27, title: 'Análise de Dados', category: 'Dados e ciência', route: 'pythonCollection', accent: '#48a7c5', theme: 'data' },
        ] },
    ];

    if (scienceShelf) {
        const exercisePagesMaterial = new BABYLON.StandardMaterial('library-calculus-exercises-pages', scene);
        exercisePagesMaterial.diffuseColor = BABYLON.Color3.FromHexString('#eee7d6');
        exercisePagesMaterial.specularColor = BABYLON.Color3.Black();
        const exercisePages = BABYLON.MeshBuilder.CreateBox('library-calculus-exercises-pages-block', {
            width: 0.27,
            height: 0.29,
            depth: 0.30,
        }, scene);
        exercisePages.parent = importedRoot;
        exercisePages.position.set(0.28, 1.7725, -0.11);
        exercisePages.material = exercisePagesMaterial;
        exercisePages.isPickable = true;
        exercisePages.checkCollisions = false;
        exercisePages.metadata = {
            libraryBookshelfSurface: true,
            libraryBook: 'calculus-exercises',
            libraryBookRoute: 'mathematicsCollection',
        };
    }
    rows.forEach(({ y, books }) => books
        .filter((book) => (book.category === 'Ciências exatas') === scienceShelf)
        .forEach((book) => {
        const material = createModernShelfCoverMaterial(scene, book);
        const cover = BABYLON.MeshBuilder.CreatePlane(`libraryModernCover-${book.title.replace(/\W+/g, '-')}`, {
            width: book.width - 0.008,
            height: book.height - 0.008,
        }, scene);
        cover.parent = importedRoot;
        cover.position.set(book.x, y, -0.264);
        cover.rotation.y = Math.PI;
        cover.material = material;
        cover.isPickable = true;
        cover.checkCollisions = false;
        cover.metadata = {
            libraryBookshelfSurface: true,
            libraryBookCover: book.title,
            ...(book.route ? { libraryBookRoute: book.route } : {}),
        };
    }));
}

function addLibraryBookshelves(scene) {
    const siteAssets = appPath('src/assets/site/');
    const createShelfRoot = (name, x, rotationY) => {
        const root = new BABYLON.TransformNode(name, scene);
        root.position.set(x, 0.08, 0);
        // GLB local X maps to the wall's Z axis; the mirror keeps plaque text legible.
        root.scaling.x = -1;
        root.rotation.y = rotationY;
        return root;
    };
    const shelfRoot = createShelfRoot('libraryBookshelvesRoot', -4.54, -Math.PI / 2);
    const oppositeShelfRoot = createShelfRoot('libraryBookshelvesOppositeRoot', 4.54, Math.PI / 2);

    const bayBottom = 0.145;
    const bayTop = 2.045;
    const bayHeight = (bayTop - bayBottom) / 5;
    const sectionWidth = 5.28 / 3;
    const moduleCenters = {
        // O GLB é espelhado no eixo X pelo root da estante; TI fica em X negativo após a conversão.
        informationTechnology: -sectionWidth,
        exactSciences: 0,
        technicalAreas: sectionWidth,
    };
    const activeBookRows = [
        { section: 'informationTechnology', row: 4, route: 'pythonCollection', widths: [0.19, 0.23, 0.20, 0.22], gaps: [0.258, 0.024, 0.024], heightFactors: [0.78, 0.82, 0.75, 0.88] },
        { section: 'informationTechnology', row: 3, route: 'webBook', widths: [0.22, 0.20, 0.23, 0.21, 0.19] },
        { section: 'technicalAreas', row: 4, route: 'metrologyCollection', routes: ['metrologyCollection', 'metrologyCollection'], widths: [0.28, 0.28], gap: 0.12 },
    ];

    scene.metadata ??= {};
    scene.metadata.libraryBookPicker = { shelfRoot, moduleCenters, bayBottom, bayHeight, bookRestOffset: 0.0375, activeBookRows };
    addLibraryShelfBook(shelfRoot, scene, moduleCenters.technicalAreas - 0.20, bayBottom, bayHeight, {
        route: 'metrologyCollection',
    });
    addLibraryShelfBook(shelfRoot, scene, moduleCenters.technicalAreas + 0.20, bayBottom, bayHeight, {
        bookId: 'python-metrologia',
        theme: 'python',
        route: 'metrologyCollection',
    });
    const manualsCenter = moduleCenters.exactSciences;
    addLibraryShelfBook(shelfRoot, scene, manualsCenter - 0.31, bayBottom, bayHeight, {
        bookId: 'ds360',
        title: 'Gerador DS360',
        theme: 'instrument',
        accent: '#64d3b5',
        coverTheme: 'instrument',
        route: 'manualsCollection',
        width: 0.42,
    });
    addLibraryShelfBook(shelfRoot, scene, manualsCenter + 0.31, bayBottom, bayHeight, {
        bookId: 'python-sonometros',
        title: 'Python para Calibração de Sonômetros',
        accent: '#f1cd74',
        coverTheme: 'code',
        route: 'manualsCollection',
        width: 0.54,
    });

    const loadShelf = (assetName, root, shelfKind) => {
        BABYLON.SceneLoader.ImportMeshAsync('', siteAssets, assetName, scene).then(({ meshes }) => {
            if (scene.isDisposed) return;
            const importedRoot = meshes.find((mesh) => mesh.name === '__root__')
                || meshes.find((mesh) => !mesh.parent);
            if (!importedRoot) throw new Error('O modelo da estante não contém o nó principal do GLB.');
            importedRoot.parent = root;
            addModernLibraryBookCovers(importedRoot, scene, meshes, shelfKind);
            for (const mesh of meshes) {
                const isGeometryMesh = mesh.getTotalVertices?.() > 0;
                mesh.isPickable = isGeometryMesh;
                mesh.checkCollisions = false;
                mesh.receiveShadows = true;
                if (isGeometryMesh) {
                    mesh.metadata = { ...mesh.metadata, libraryBookshelfSurface: true };
                }
            }
        }).catch((error) => {
            if (scene.isDisposed) return;
            console.error('Não foi possível carregar a estante ' + assetName + ':', error);
        });
    };
    loadShelf('library-bookshelves.glb', shelfRoot, 'primary');
    loadShelf('library-bookshelves-opposite.glb', oppositeShelfRoot, 'science');
}

function hasPickActionAtPointer(scene) {
    const pick = scene.pick(
        scene.pointerX,
        scene.pointerY,
        (mesh) => Boolean(mesh?.isPickable && mesh.actionManager?.actions?.some(
            (action) => action.trigger === BABYLON.ActionManager.OnPickTrigger
        ))
    );
    return Boolean(pick?.hit);
}

function findLibraryBookRouteAtPointer(scene) {
    const picker = scene.metadata?.libraryBookPicker;
    if (!picker) return null;

    const picks = scene.multiPick(
        scene.pointerX,
        scene.pointerY,
        (mesh) => Boolean(mesh?.metadata?.libraryBookshelfSurface)
    ) ?? [];
    if (!picks.length) return null;
    const directBookRoute = picks.find((pick) => pick?.hit && pick.pickedMesh?.metadata?.libraryBookRoute)
        ?.pickedMesh.metadata.libraryBookRoute;
    if (directBookRoute) return directBookRoute;

    picker.shelfRoot.computeWorldMatrix(true);
    const inverseShelfMatrix = picker.shelfRoot.getWorldMatrix().clone().invert();
    const points = picks
        .filter((pick) => pick?.hit && pick.pickedPoint)
        .map((pick) => BABYLON.Vector3.TransformCoordinates(pick.pickedPoint, inverseShelfMatrix));
    const board = 0.055;
    let matchedRoute = null;
    for (const { section, row, route, routes, widths, gap: configuredGap, gaps: configuredGaps, heightFactors, centerOffsetX = 0 } of picker.activeBookRows) {
        const gap = configuredGap ?? 0.024;
        const gaps = configuredGaps ?? widths.slice(1).map(() => gap);
        const rowBottom = picker.bayBottom + row * picker.bayHeight;
        const bookBottom = rowBottom - (picker.bookRestOffset ?? 0);
        const rowTop = picker.bayBottom + (row + 1) * picker.bayHeight;
        const availableHeight = rowTop - board * 0.42 - (rowBottom + board * 0.5);
        const heights = heightFactors?.map((factor) => availableHeight * factor) ?? [
            availableHeight * 0.88,
            availableHeight * (0.75 + 0.025 * (row % 2)),
            availableHeight * 0.82,
            availableHeight * 0.91,
            availableHeight * 0.78,
        ];
        const totalWidth = widths.reduce((sum, width) => sum + width, 0) + gaps.reduce((sum, width) => sum + width, 0);
        let cursorX = picker.moduleCenters[section] + centerOffsetX - totalWidth / 2;

        for (const [bookIndex, width] of widths.entries()) {
            const height = heights[bookIndex];
            const centerY = bookBottom + height / 2;
            const hitsBook = points.some((point) =>
                point.x >= cursorX - 0.035 && point.x <= cursorX + width + 0.035
                && point.y >= centerY - height / 2 - 0.035
                && point.y <= centerY + height / 2 + 0.035
            );
            if (hitsBook) matchedRoute = routes?.[bookIndex] ?? route;
            cursorX += width + (gaps[bookIndex] ?? 0);
        }
    }
    return matchedRoute;
}

function createExteriorHousePeek(scene, houseRoot, id) {
    const prefix = `${id}-exteriorPeek`;
    const addBox = (name, dimensions, position, material) => {
        const mesh = BABYLON.MeshBuilder.CreateBox(`${prefix}-${name}`, dimensions, scene);
        mesh.parent = houseRoot;
        mesh.position.set(position.x, position.y, position.z);
        mesh.material = material;
        mesh.isPickable = false;
        return mesh;
    };

    // Aproxima a galeria do vidro para reduzir o recorte nas vistas diagonais.
    const galleryZ = 2.40;
    const interiorWall = new BABYLON.StandardMaterial(`${prefix}-wall`, scene);
    interiorWall.diffuseColor = BABYLON.Color3.FromHexString('#d7d0b8');
    interiorWall.specularColor = BABYLON.Color3.Black();
    addBox('backdrop', { width: 2.34, height: 1.72, depth: 0.045 },
        { x: 0, y: 1.34, z: galleryZ - 0.06 }, interiorWall);

    const floorMaterial = new BABYLON.StandardMaterial(`${prefix}-floor`, scene);
    floorMaterial.diffuseColor = BABYLON.Color3.FromHexString('#b8b5a8');
    floorMaterial.specularColor = BABYLON.Color3.Black();
    addBox('floor', { width: 2.34, height: 0.045, depth: 0.34 },
        { x: 0, y: 0.38, z: galleryZ + 0.10 }, floorMaterial);

    const frameMaterial = new BABYLON.StandardMaterial(`${prefix}-frames`, scene);
    frameMaterial.diffuseColor = BABYLON.Color3.FromHexString('#183b3f');
    frameMaterial.specularColor = BABYLON.Color3.Black();
    ROOM_PORTRAITS[id].forEach((path, index) => {
        // Nesta réplica, o observador olha a galeria a partir do +Z da fachada.
        const x = (1 - index) * 0.63;
        addBox(`portraitFrame${index}`, { width: 0.58, height: 1.12, depth: 0.045 },
            { x, y: 1.36, z: galleryZ }, frameMaterial);
        const material = new BABYLON.StandardMaterial(`${prefix}-portrait${index}`, scene);
        material.diffuseTexture = new BABYLON.Texture(appPath(path), scene);
        material.diffuseColor = BABYLON.Color3.White();
        material.emissiveColor = new BABYLON.Color3(0.28, 0.28, 0.28);
        material.specularColor = BABYLON.Color3.Black();
        material.disableLighting = true;
        const image = BABYLON.MeshBuilder.CreatePlane(`${prefix}-image${index}`, {
            width: 0.52,
            height: 1.06,
        }, scene);
        image.parent = houseRoot;
        image.position.set(x, 1.36, galleryZ + 0.028);
        image.rotation.y = Math.PI;
        image.material = material;
        image.isPickable = false;
    });
}

function addCampusHousesBeyondExit(scene, currentHouse, wallZ, campusToRoomYaw) {
    const siteAssets = appPath('src/assets/site/');
    const houses = CAMPUS_HOUSES.filter(({ id }) => id !== currentHouse.id);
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
            createExteriorHousePeek(scene, root, id);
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
            let checkersGame;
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
            var groundMaterial;
            if (isLibraryRoom) {
                groundMaterial = createLibraryFloorMaterial(scene);
            } else {
                groundMaterial = new BABYLON.StandardMaterial("groundMaterial", scene);
                groundMaterial.diffuseTexture = new BABYLON.Texture("../assets/shared/chao.jpg", scene);
                groundMaterial.diffuseTexture.uScale = 6.5;
                groundMaterial.diffuseTexture.vScale = 6.5;
            }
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
            // Plantas, móveis e computadores decoram o Salão de Jogos.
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


            BABYLON.SceneLoader.ImportMeshAsync('', '', checkersTableSetUrl, scene)
                .then(async ({ meshes }) => {
                    if (scene.isDisposed) return;

                    const importedRoot = meshes[0];
                    if (!importedRoot) throw new Error('O modelo da mesa de damas não tem um nó principal.');

                    // A origem do conjunto fica no piso, no centro da mesa.
                    const checkersTable = new BABYLON.TransformNode('checkersTableSet', scene);
                    checkersTable.position.set(-4.24, 0, 0.55);
                    checkersTable.rotation.y = Math.PI / 2;
                    importedRoot.parent = checkersTable;

                    for (const mesh of meshes) {
                        // As malhas do tabuleiro recebem o clique que abre a partida.
                        // Peças decorativas e móveis seguem sem interceptar a câmera.
                        mesh.isPickable = mesh.name.startsWith('Tabuleiro |');
                        mesh.checkCollisions = false;
                    }

                    const { createCheckersGame } = await import('./checkersGame.js');
                    if (!scene.isDisposed) checkersGame = createCheckersGame({ scene, canvas, meshes });
                })
                .catch((error) => {
                    if (!scene.isDisposed) console.error('Não foi possível carregar a mesa de damas:', error);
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
 
            var paredeMaterial;
            if (isLibraryRoom) {
                paredeMaterial = createLibraryWallMaterial(scene);
            } else {
                paredeMaterial = new BABYLON.StandardMaterial("paredeMaterial", scene);
                paredeMaterial.diffuseTexture = new BABYLON.Texture("../assets/shared/textura_parede.jpg", scene);
                paredeMaterial.diffuseTexture.uScale = 1;
                paredeMaterial.diffuseTexture.vScale = 1;
            }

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
            const currentHouse = CAMPUS_HOUSES.find(({ id }) => id === currentHouseId);
            createRoomExit(scene, paredeMaterial, currentHouse, 'home');

            if (isLibraryRoom) {
                addLibraryBookshelves(scene);
                addLibraryStudyArea(scene);
            }

            const frameMaterial = new BABYLON.StandardMaterial('roomPortraitFrameMaterial', scene);
            frameMaterial.diffuseColor = new BABYLON.Color3(0.12, 0.22, 0.22);
            frameMaterial.specularColor = new BABYLON.Color3(0.35, 0.35, 0.35);

            ROOM_PORTRAITS[currentHouseId].forEach((path, index) => {
                const x = (index - 1) * ROOM_PORTRAIT_SPACING;
                const frame = BABYLON.MeshBuilder.CreateBox(`portraitFrame${index}`, {
                    width: 1.56,
                    height: 2.18,
                    depth: 0.08,
                }, scene);
                frame.position.set(x, 1.53, 4.92);
                frame.material = frameMaterial;
                frame.isPickable = false;

                const material = new BABYLON.StandardMaterial(`portraitMaterial${index}`, scene);
                material.diffuseTexture = new BABYLON.Texture(appPath(path), scene);
                material.specularColor = BABYLON.Color3.Black();

                const picture = BABYLON.MeshBuilder.CreatePlane(`portrait${index}`, {
                    width: 1.42,
                    height: 2.02,
                }, scene);
                picture.position.set(x, 1.53, 4.865);
                picture.material = material;
                picture.isPickable = false;
            });

            var ceilingMaterial;
            if (isLibraryRoom) {
                ceilingMaterial = createLibraryCeilingMaterial(scene);
            } else {
                ceilingMaterial = new BABYLON.StandardMaterial("ceilingMaterial", scene);
                ceilingMaterial.diffuseTexture = new BABYLON.Texture("../assets/shared/teto.jpg", scene);
                ceilingMaterial.diffuseTexture.uScale = 20;
                ceilingMaterial.diffuseTexture.vScale = 20;
            }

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

            // Setas e WASD deslocam o personagem em primeira pessoa.
            var cameraSpeed = 2.8;
            var pressedKeys = new Set();
            var isDragging = false;
            var dragPointerId = null;
            var previousPointerX = null;
            var previousPointerY = null;
            var pendingBookRoute = null;
            let pendingCheckersBoard = false;
            let pendingPickAction = false;
            var bookClickStartX = null;
            var bookClickStartY = null;
            canvas.tabIndex = 0;
            canvas.style.touchAction = "none";
            canvas.style.cursor = "grab";

            var updateRoomCursor = function (event) {
                if (!event || !Number.isFinite(event.clientX) || !Number.isFinite(event.clientY)) {
                    canvas.style.cursor = "grab";
                    return;
                }
                canvas.style.cursor = (
                    findLibraryBookRouteAtPointer(scene)
                    || checkersGame?.hitsBoard(event)
                    || hasPickActionAtPointer(scene)
                )
                    ? "pointer" : "grab";
            };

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
                if (checkersGame?.blocksRoomInput()) return;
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
                pendingBookRoute = null;
                pendingCheckersBoard = false;
                pendingPickAction = false;
                bookClickStartX = null;
                bookClickStartY = null;
                canvas.style.cursor = "grab";
            };
            window.addEventListener("keydown", onKeyDown, { passive: false });
            window.addEventListener("keyup", onKeyUp);
            window.addEventListener("blur", clearPressedKeys);

            // Movimento por tempo de quadro, para a velocidade não depender do computador.
            function updateCameraMovement() {
                if (checkersGame?.blocksRoomInput()) {
                    pressedKeys.clear();
                    camera.cameraDirection.setAll(0);
                    return;
                }
                var delta = Math.min(engine.getDeltaTime() / 1000, 0.05);
                // Calcula os vetores de deslocamento pela orientação atual da camera.
                var yaw = camera.rotation.y;
                var forward = new BABYLON.Vector3(Math.sin(yaw), 0, Math.cos(yaw));
                var side = new BABYLON.Vector3(Math.cos(yaw), 0, -Math.sin(yaw));
                var movement = BABYLON.Vector3.Zero();
                if (pressedKeys.has("ArrowUp") || pressedKeys.has("w")) movement.addInPlace(forward);
                if (pressedKeys.has("ArrowDown") || pressedKeys.has("s")) movement.subtractInPlace(forward);
                if (pressedKeys.has("ArrowLeft") || pressedKeys.has("a")) movement.subtractInPlace(side);
                if (pressedKeys.has("ArrowRight") || pressedKeys.has("d")) movement.addInPlace(side);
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
                if (checkersGame?.isPlaying()) {
                    checkersGame.handleBoardPointer(event);
                    return;
                }
                pendingBookRoute = findLibraryBookRouteAtPointer(scene);
                pendingCheckersBoard = checkersGame?.hitsBoard(event) ?? false;
                pendingPickAction = hasPickActionAtPointer(scene);
                bookClickStartX = event.clientX;
                bookClickStartY = event.clientY;
                canvas.style.cursor = (pendingBookRoute || pendingCheckersBoard || pendingPickAction)
                    ? "pointer" : "grabbing";
                isDragging = true;
                dragPointerId = event.pointerId;
                previousPointerX = event.clientX;
                previousPointerY = event.clientY;
                canvas.focus({ preventScroll: true });
                try { canvas.setPointerCapture(event.pointerId); } catch (_) {}
                event.preventDefault();
            };
            var onPointerMove = function (event) {
                if (checkersGame?.isPlaying()) {
                    checkersGame.updateBoardCursor(event);
                    return;
                }
                if (!isDragging) {
                    updateRoomCursor(event);
                    return;
                }
                if (event.pointerId !== dragPointerId) return;
                if (pendingBookRoute || pendingCheckersBoard || pendingPickAction) {
                    const clickDistance = Math.hypot(
                        event.clientX - bookClickStartX,
                        event.clientY - bookClickStartY
                    );
                    if (clickDistance > 6) {
                        pendingBookRoute = null;
                        pendingCheckersBoard = false;
                        pendingPickAction = false;
                        canvas.style.cursor = "grabbing";
                    }
                }
                var deltaX = Number.isFinite(event.movementX) ? event.movementX : 0;
                if (deltaX === 0 && previousPointerX !== null) deltaX = event.clientX - previousPointerX;
                var deltaY = Number.isFinite(event.movementY) ? event.movementY : 0;
                if (deltaY === 0 && previousPointerY !== null) deltaY = event.clientY - previousPointerY;
                previousPointerX = event.clientX;
                previousPointerY = event.clientY;
                camera.rotation.y -= deltaX * MOUSE_YAW_SENSITIVITY;
                camera.rotation.x = BABYLON.Scalar.Clamp(
                    camera.rotation.x + deltaY * MOUSE_PITCH_SENSITIVITY,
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
                pendingBookRoute = null;
                pendingCheckersBoard = false;
                pendingPickAction = false;
                bookClickStartX = null;
                bookClickStartY = null;
                updateRoomCursor(event);
            };
            var onPointerUp = function (event) {
                if (dragPointerId !== null && event.pointerId !== dragPointerId) return;
                const route = pendingBookRoute;
                const clickedCheckersBoard = pendingCheckersBoard;
                const clickDistance = bookClickStartX === null
                    ? Infinity
                    : Math.hypot(
                        event.clientX - bookClickStartX,
                        event.clientY - bookClickStartY
                    );
                finishPointerDrag(event);
                if (clickedCheckersBoard && clickDistance <= 6 && checkersGame.hitsBoard(event)) {
                    checkersGame.activateBoard();
                } else if (route && clickDistance <= 6) {
                    window.location.href = routeHref(route);
                }
            };
            canvas.addEventListener("pointerdown", onPointerDown);
            canvas.addEventListener("pointermove", onPointerMove);
            canvas.addEventListener("pointerup", onPointerUp);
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
