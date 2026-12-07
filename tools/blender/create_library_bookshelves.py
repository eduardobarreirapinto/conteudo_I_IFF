"""Create a realistic three-section library bookshelf, preview, Blender scene and GLB.

Run with Blender 5.x in background mode. The saved .blend keeps separate objects
for editing; the GLB contains only the shelf model, with textures embedded.
"""

from pathlib import Path
import math
import bpy
from mathutils import Matrix, Vector


ROOT = Path(__file__).resolve().parents[2]
ASSETS = ROOT / "src" / "assets" / "site"
AMBIENT = ASSETS / "ambientcg"
OUTPUT_BLEND = ROOT / "tools" / "blender" / "library-bookshelves.blend"
OUTPUT_GLB = ASSETS / "library-bookshelves.glb"
OUTPUT_PREVIEW = ASSETS / "library-bookshelves-preview.png"
OUTPUT_OPPOSITE_BLEND = ROOT / "tools" / "blender" / "library-bookshelves-opposite.blend"
OUTPUT_OPPOSITE_GLB = ASSETS / "library-bookshelves-opposite.glb"
OUTPUT_OPPOSITE_PREVIEW = ASSETS / "library-bookshelves-opposite-preview.png"

SHELF_WIDTH = 5.28
MODULE_WIDTH = SHELF_WIDTH / 3
SHELF_HEIGHT = 2.38
SHELF_DEPTH = 0.50
BOARD = 0.055
FRONT_Y = SHELF_DEPTH / 2
BACK_Y = -SHELF_DEPTH / 2
BOTTOM_Z = 0.08
HEADER_TOP = 2.31
HEADER_BOTTOM = 2.10
BOOK_BAY_BOTTOM = 0.145
BOOK_BAY_TOP = 2.045
BOOK_BAY_COUNT = 5
BOOK_BAY_HEIGHT = (BOOK_BAY_TOP - BOOK_BAY_BOTTOM) / BOOK_BAY_COUNT


def clear_scene():
    bpy.ops.object.select_all(action="SELECT")
    bpy.ops.object.delete(use_global=False)
    for datablocks in (bpy.data.materials, bpy.data.meshes, bpy.data.curves, bpy.data.cameras, bpy.data.lights):
        for block in list(datablocks):
            if block.users == 0:
                datablocks.remove(block)


def collection(name):
    result = bpy.data.collections.new(name)
    bpy.context.scene.collection.children.link(result)
    return result


def move_to_collection(obj, target):
    for existing in list(obj.users_collection):
        existing.objects.unlink(obj)
    target.objects.link(obj)


def material(name, color, roughness=0.7, metallic=0.0):
    mat = bpy.data.materials.new(name)
    mat.diffuse_color = (*color, 1)
    mat.use_nodes = True
    principled = mat.node_tree.nodes.get("Principled BSDF")
    principled.inputs["Base Color"].default_value = (*color, 1)
    principled.inputs["Roughness"].default_value = roughness
    principled.inputs["Metallic"].default_value = metallic
    return mat


def load_image(path, colorspace):
    image = bpy.data.images.load(str(path), check_existing=True)
    image.colorspace_settings.name = colorspace
    image.pack()
    return image


def wood_material():
    mat = material("Walnut | Wood076 PBR", (0.27, 0.12, 0.055), roughness=0.48)
    nodes = mat.node_tree.nodes
    links = mat.node_tree.links
    shader = nodes.get("Principled BSDF")
    texcoord = nodes.new("ShaderNodeTexCoord")
    mapping = nodes.new("ShaderNodeMapping")
    mapping.inputs["Scale"].default_value = (1.2, 2.2, 1.0)
    links.new(texcoord.outputs["UV"], mapping.inputs["Vector"])

    color_path = AMBIENT / "Wood076" / "Wood076_1K-JPG_Color.jpg"
    rough_path = AMBIENT / "Wood076" / "Wood076_1K-JPG_Roughness.jpg"
    normal_path = AMBIENT / "Wood076" / "Wood076_1K-JPG_NormalDX.jpg"
    if color_path.exists():
        color = nodes.new("ShaderNodeTexImage")
        color.image = load_image(color_path, "sRGB")
        links.new(mapping.outputs["Vector"], color.inputs["Vector"])
        links.new(color.outputs["Color"], shader.inputs["Base Color"])
    if rough_path.exists():
        rough = nodes.new("ShaderNodeTexImage")
        rough.image = load_image(rough_path, "Non-Color")
        links.new(mapping.outputs["Vector"], rough.inputs["Vector"])
        links.new(rough.outputs["Color"], shader.inputs["Roughness"])
    if normal_path.exists():
        normal = nodes.new("ShaderNodeTexImage")
        normal.image = load_image(normal_path, "Non-Color")
        normal_map = nodes.new("ShaderNodeNormalMap")
        normal_map.inputs["Strength"].default_value = 0.32
        links.new(mapping.outputs["Vector"], normal.inputs["Vector"])
        links.new(normal.outputs["Color"], normal_map.inputs["Color"])
        links.new(normal_map.outputs["Normal"], shader.inputs["Normal"])
    return mat


def cube(name, location, dimensions, mat, target, bevel=0.0):
    bpy.ops.mesh.primitive_cube_add(size=1, location=location)
    obj = bpy.context.object
    obj.name = name
    obj.dimensions = dimensions
    bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)
    if mat:
        obj.data.materials.append(mat)
    if bevel:
        modifier = obj.modifiers.new("Soft finished edges", "BEVEL")
        modifier.width = bevel
        modifier.segments = 2
        modifier.limit_method = "ANGLE"
        modifier.profile = 0.5
        obj.modifiers.new("Weighted corner normals", "WEIGHTED_NORMAL")
    move_to_collection(obj, target)
    return obj


def text_object(name, body, location, size, mat, target, basis, fit_width=None, mirror_compensation_axis=None):
    curve = bpy.data.curves.new(name, type="FONT")
    curve.body = body
    curve.size = size
    curve.align_x = "CENTER"
    curve.align_y = "CENTER"
    curve.extrude = 0
    curve.bevel_depth = 0
    curve.resolution_u = 2
    curve.render_resolution_u = 2
    obj = bpy.data.objects.new(name, curve)
    target.objects.link(obj)
    obj.location = location
    obj.rotation_mode = "QUATERNION"
    obj.rotation_quaternion = Matrix(basis).to_quaternion()
    if mat:
        obj.data.materials.append(mat)
    bpy.context.view_layer.update()
    if fit_width and obj.dimensions.x > fit_width:
        factor = fit_width / obj.dimensions.x
        obj.scale = (factor, factor, factor)
    bpy.context.view_layer.objects.active = obj
    obj.select_set(True)
    bpy.ops.object.convert(target="MESH")
    obj = bpy.context.object
    obj.name = name
    if mirror_compensation_axis is not None:
        obj["mirror_compensation_axis"] = mirror_compensation_axis
    obj.select_set(False)
    return obj


def wrap_spine_title(title, max_chars=11):
    lines = []
    current = ""
    for word in title.split():
        candidate = f"{current} {word}".strip()
        if current and len(candidate) > max_chars:
            lines.append(current)
            current = word
        else:
            current = candidate
    if current:
        lines.append(current)
    return "\n".join(lines)


def add_shelf_model(model_collection, module_titles, books_by_module):
    wood = wood_material()
    inner_wood = material("Walnut | edge highlights", (0.20, 0.085, 0.035), roughness=0.44)
    brass = material("Brushed brass foil", (0.68, 0.43, 0.16), roughness=0.34, metallic=0.72)
    header_dark = material("Header plaque | deep green", (0.028, 0.13, 0.115), roughness=0.38, metallic=0.12)
    page = material("Ivory book paper", (0.78, 0.71, 0.55), roughness=0.86)
    page_edge = material("Page edge lines", (0.57, 0.48, 0.34), roughness=0.88)
    spine_ink = material("Warm ivory lettering", (0.95, 0.86, 0.64), roughness=0.42, metallic=0.18)
    book_label = material("Book spine label | parchment", (0.82, 0.74, 0.56), roughness=0.76)
    book_ink = material("Book label lettering | dark umber", (0.075, 0.046, 0.026), roughness=0.5)

    cover_colors = [
        (0.018, 0.055, 0.13), (0.025, 0.16, 0.16), (0.26, 0.035, 0.055),
        (0.39, 0.16, 0.025), (0.095, 0.075, 0.19), (0.025, 0.13, 0.075),
        (0.24, 0.055, 0.12), (0.13, 0.075, 0.035), (0.025, 0.10, 0.22),
    ]
    covers = [material(f"Cloth cover {i + 1}", color, roughness=0.62) for i, color in enumerate(cover_colors)]

    # Coordinate basis for labels facing the room (toward Blender +Y).
    # Module plaques read left-to-right; book titles read upward along their spines.
    header_basis = ((-1, 0, 0), (0, 0, 1), (0, 1, 0))

    for module_index, module_title in enumerate(module_titles):
        # Blender's front preview looks from +Y; its image-right axis is -X.
        # Reverse the local placement so the preview reads in the requested order.
        center_x = (1 - module_index) * MODULE_WIDTH
        left = center_x - MODULE_WIDTH / 2
        right = center_x + MODULE_WIDTH / 2
        name = {
            "Tecnologia da Informação": "TI",
            "Ciências Exatas": "Exatas",
            "Áreas Técnicas": "Tecnicas",
            "Manuais": "Manuais",
            "Enem": "Enem",
            "Livre": "Livre",
        }.get(module_title, f"Módulo {module_index + 1}")
        # Carcass, raised plinth, cap and back panel.
        cube(f"{name} | left stile", (left + BOARD / 2, 0, SHELF_HEIGHT / 2), (BOARD, SHELF_DEPTH, SHELF_HEIGHT), wood, model_collection, 0.008)
        cube(f"{name} | right stile", (right - BOARD / 2, 0, SHELF_HEIGHT / 2), (BOARD, SHELF_DEPTH, SHELF_HEIGHT), wood, model_collection, 0.008)
        cube(f"{name} | top cap", (center_x, 0, SHELF_HEIGHT - BOARD / 2), (MODULE_WIDTH, SHELF_DEPTH, BOARD), wood, model_collection, 0.009)
        cube(f"{name} | solid back", (center_x, BACK_Y + BOARD / 2, SHELF_HEIGHT / 2), (MODULE_WIDTH - 2 * BOARD, BOARD, SHELF_HEIGHT - 2 * BOARD), inner_wood, model_collection, 0.004)
        cube(f"{name} | plinth", (center_x, 0.012, BOTTOM_Z / 2), (MODULE_WIDTH, SHELF_DEPTH + 0.035, BOTTOM_Z), inner_wood, model_collection, 0.008)
        cube(f"{name} | plinth brass inlay", (center_x, FRONT_Y + 0.021, 0.045), (MODULE_WIDTH - 0.08, 0.004, 0.006), brass, model_collection, 0.002)

        # Five evenly spaced bays for the requested subjects.
        shelf_zs = [BOTTOM_Z + i * BOOK_BAY_HEIGHT for i in range(1, BOOK_BAY_COUNT)]
        for shelf_index, shelf_z in enumerate(shelf_zs):
            cube(f"{name} | shelf {shelf_index + 1}", (center_x, 0.012, shelf_z), (MODULE_WIDTH - 2 * BOARD, SHELF_DEPTH - 0.025, BOARD), wood, model_collection, 0.006)
            # Fine front lip and recessed brass pin at both ends.
            cube(f"{name} | shelf lip {shelf_index + 1}", (center_x, FRONT_Y + 0.012, shelf_z), (MODULE_WIDTH - 2 * BOARD, 0.018, 0.014), inner_wood, model_collection, 0.003)

        # Framed subject header with inset title and subtle metallic trim.
        header_z = (HEADER_TOP + HEADER_BOTTOM) / 2
        header_height = HEADER_TOP - HEADER_BOTTOM
        cube(f"{name} | header plaque", (center_x, FRONT_Y + 0.008, header_z), (MODULE_WIDTH - 0.11, 0.035, header_height), header_dark, model_collection, 0.018)
        for edge_z in (HEADER_BOTTOM + 0.018, HEADER_TOP - 0.018):
            cube(f"{name} | header foil {edge_z:.2f}", (center_x, FRONT_Y + 0.030, edge_z), (MODULE_WIDTH - 0.17, 0.003, 0.0035), brass, model_collection, 0.001)
        text_object(
            f"{name} | title {module_title}", module_title,
            (center_x, FRONT_Y + 0.030, header_z), 0.13, spine_ink,
            model_collection, header_basis, MODULE_WIDTH - 0.19, mirror_compensation_axis=0
        )

        bay_floor = BOTTOM_Z
        for row in range(BOOK_BAY_COUNT):
            book_titles = books_by_module[module_index].get(row, [])
            if not book_titles:
                continue
            bay_bottom = bay_floor + row * BOOK_BAY_HEIGHT + BOARD * 0.5
            bay_top = bay_floor + (row + 1) * BOOK_BAY_HEIGHT - BOARD * 0.42
            available_h = bay_top - bay_bottom
            base_widths = [0.22, 0.20, 0.23, 0.21, 0.19]
            widths = base_widths[:len(book_titles)]
            gaps = [0.024] * (len(widths) - 1)
            total = sum(widths) + sum(gaps)
            cursor_x = center_x - total / 2
            heights = [
                available_h * 0.88,
                available_h * (0.75 + 0.025 * (row % 2)),
                available_h * 0.82,
                available_h * 0.91,
                available_h * 0.78,
            ]
            heights = heights[:len(book_titles)]
            for book_index, (book_title, width, book_height) in enumerate(zip(book_titles, widths, heights)):
                book_depth = 0.30 + (0.025 if book_index == 0 else 0.0)
                center_book_x = cursor_x + width / 2
                center_book_z = bay_bottom + book_height / 2
                front = FRONT_Y
                back = FRONT_Y - book_depth
                book_center_y = (front + back) / 2
                cover_mat = covers[(module_index * 3 + row + book_index * 2) % len(covers)]
                # Paper block with cloth covers on both sides and visible page edges.
                cube(f"{name} | {book_title} | pages {row}-{book_index}", (center_book_x, book_center_y, center_book_z), (width * 0.84, book_depth * 0.84, book_height * 0.94), page, model_collection, 0.003)
                cube(f"{name} | {book_title} | front board {row}-{book_index}", (center_book_x, front - 0.009, center_book_z), (width, 0.018, book_height), cover_mat, model_collection, 0.004)
                cube(f"{name} | {book_title} | back board {row}-{book_index}", (center_book_x, back + 0.009, center_book_z), (width, 0.018, book_height), cover_mat, model_collection, 0.004)
                cube(f"{name} | {book_title} | spine {row}-{book_index}", (center_book_x, FRONT_Y + 0.004, center_book_z), (width * 0.97, 0.012, book_height * 0.96), cover_mat, model_collection, 0.006)

                # A parchment title cartouche keeps every Portuguese spine title readable.
                label_width = width * 0.84
                label_height = min(0.12, book_height * 0.35)
                label_z = center_book_z
                cube(f"{name} | spine label {row}-{book_index}", (center_book_x, FRONT_Y + 0.015, label_z), (label_width, 0.006, label_height), book_label, model_collection, 0.003)
                wrapped_title = wrap_spine_title(book_title)
                longest_line = max(len(line) for line in wrapped_title.split("\n"))
                title_size = min(0.033, label_width * 0.82 / max(4, longest_line * 0.58))
                text_object(
                    f"{name} | spine title {book_title} {row}-{book_index}", wrapped_title,
                    (center_book_x, FRONT_Y + 0.019, label_z), title_size,
                    book_ink, model_collection, header_basis, label_width * 0.82, mirror_compensation_axis=0
                )
                # Small gold rules at top and foot make each spine read as a bound volume.
                for trim_z in (center_book_z - book_height * 0.39, center_book_z + book_height * 0.39):
                    cube(f"{name} | foil band {row}-{book_index} {trim_z:.2f}", (center_book_x, FRONT_Y + 0.013, trim_z), (width * 0.60, 0.004, 0.006), brass, model_collection, 0.001)
                # Fine paper rules visible at the open outer edge.
                for line in range(3):
                    z = center_book_z - book_height * 0.23 + line * 0.018
                    cube(f"{name} | page rule {row}-{book_index}-{line}", (center_book_x + width * 0.42, FRONT_Y + 0.010, z), (width * 0.035, 0.004, 0.003), page_edge, model_collection, 0.0008)
                cursor_x += width + (gaps[book_index] if book_index < len(gaps) else 0)

    return model_collection


def set_texture_material(mat, image_path, uv_scale=(1, 1), roughness=0.9):
    mat = material(mat, (0.78, 0.75, 0.67), roughness=roughness)
    if image_path.exists():
        image = load_image(image_path, "sRGB")
        nodes = mat.node_tree.nodes
        links = mat.node_tree.links
        texture = nodes.new("ShaderNodeTexImage")
        texture.image = image
        mapping = nodes.new("ShaderNodeMapping")
        mapping.inputs["Scale"].default_value = (*uv_scale, 1)
        coords = nodes.new("ShaderNodeTexCoord")
        links.new(coords.outputs["UV"], mapping.inputs["Vector"])
        links.new(mapping.outputs["Vector"], texture.inputs["Vector"])
        links.new(texture.outputs["Color"], nodes.get("Principled BSDF").inputs["Base Color"])
    return mat


def point_at(obj, point):
    obj.rotation_euler = (Vector(point) - obj.location).to_track_quat("-Z", "Y").to_euler()


def build_preview_room(context_collection):
    wall_mat = set_texture_material(
        "Preview | plaster wall", AMBIENT / "Plaster001" / "Plaster001_1K-JPG_Color.jpg", (3.5, 1.2), 0.92
    )
    floor_mat = set_texture_material("Preview | limestone floor", ROOT / "src" / "assets" / "shared" / "chao.jpg", (5, 5), 0.8)
    ceiling_mat = material("Preview | warm ceiling", (0.55, 0.53, 0.47), roughness=0.95)
    cube("Preview wall", (0, -0.34, 1.36), (10.5, 0.20, 2.72), wall_mat, context_collection)
    cube("Preview floor", (0, 1.2, -0.09), (10.5, 10.0, 0.18), floor_mat, context_collection)
    cube("Preview ceiling", (0, 0.8, 2.80), (10.5, 10.0, 0.12), ceiling_mat, context_collection)

    cam_data = bpy.data.cameras.new("Preview camera")
    cam = bpy.data.objects.new("Preview camera", cam_data)
    context_collection.objects.link(cam)
    # This matches the Babylon view from the room side of the left wall.
    # Its horizontal axis makes local +X read left-to-right in the final scene.
    cam.location = (-1.65, 7.25, 2.64)
    point_at(cam, (0.0, 0.0, 1.12))
    cam.data.lens = 48
    bpy.context.scene.camera = cam

    area_data = bpy.data.lights.new("Large softbox", type="AREA")
    area = bpy.data.objects.new("Large softbox", area_data)
    context_collection.objects.link(area)
    area.location = (1.8, 4.2, 4.5)
    area.data.energy = 850
    area.data.shape = "DISK"
    area.data.size = 4.2
    point_at(area, (0, 0.1, 1.0))

    fill_data = bpy.data.lights.new("Warm fill", type="AREA")
    fill = bpy.data.objects.new("Warm fill", fill_data)
    context_collection.objects.link(fill)
    fill.location = (-3.6, 3.0, 2.7)
    fill.data.energy = 470
    fill.data.size = 3.2
    point_at(fill, (0, 0, 1.1))

    scene = bpy.context.scene
    world = bpy.data.worlds.new("Preview studio world") if bpy.data.worlds.get("Preview studio world") is None else bpy.data.worlds["Preview studio world"]
    scene.world = world
    world.use_nodes = True
    world.node_tree.nodes["Background"].inputs["Color"].default_value = (0.38, 0.43, 0.50, 1)
    world.node_tree.nodes["Background"].inputs["Strength"].default_value = 0.62


def save_and_export(model_collection, output_blend, output_glb, output_preview):
    scene = bpy.context.scene
    scene.render.engine = "CYCLES"
    scene.cycles.samples = 32
    scene.cycles.use_denoising = True
    scene.render.resolution_x = 1600
    scene.render.resolution_y = 1000
    scene.render.resolution_percentage = 100
    scene.render.image_settings.file_format = "PNG"
    scene.render.filepath = str(output_preview)
    scene.view_settings.view_transform = "AgX"
    scene.render.image_settings.color_mode = "RGBA"
    scene.render.film_transparent = False

    # Preview and save before applying the Babylon handedness compensation.
    scene.render.filepath = str(output_preview)
    bpy.ops.render.render(write_still=True)
    bpy.ops.wm.save_as_mainfile(filepath=str(output_blend))

    # The Babylon root mirrors the shelf's width axis to keep the final room-side
    # ordering while retaining a front normal toward the room. Reflect each text
    # glyph around its own width axis as well so letters remain unmirrored.
    for obj in model_collection.objects:
        axis = obj.get("mirror_compensation_axis")
        if axis is None or obj.type != "MESH":
            continue
        obj.data = obj.data.copy()
        for vertex in obj.data.vertices:
            vertex.co[axis] *= -1

    # Join the shelf into a compact mesh for fast loading in Babylon; the saved
    # .blend remains the editable version with all the individual parts.
    bpy.ops.object.select_all(action="DESELECT")
    export_objects = list(model_collection.objects)
    for obj in export_objects:
        obj.select_set(True)
    active = next((obj for obj in export_objects if obj.name.endswith("| top cap")), export_objects[0])
    bpy.context.view_layer.objects.active = active
    bpy.ops.object.join()
    active.name = "library-bookshelves-model"
    bpy.context.scene.cursor.location = (0, 0, 0)
    bpy.ops.object.origin_set(type="ORIGIN_CURSOR")
    active.select_set(True)
    bpy.ops.export_scene.gltf(
        filepath=str(output_glb),
        export_format="GLB",
        use_selection=True,
        export_apply=True,
        export_yup=True,
        export_materials="EXPORT",
        export_cameras=False,
        export_lights=False,
        export_texcoords=True,
        export_normals=True,
        # Babylon derives the tangent frame from UVs for this static normal map.
        export_tangents=False,
        export_image_format="JPEG",
        export_image_quality=86,
    )

    bpy.ops.object.select_all(action="DESELECT")


def main():
    ASSETS.mkdir(parents=True, exist_ok=True)
    OUTPUT_BLEND.parent.mkdir(parents=True, exist_ok=True)
    shelf_variants = (
        {
            "blend": OUTPUT_BLEND,
            "glb": OUTPUT_GLB,
            "preview": OUTPUT_PREVIEW,
            "titles": ["Tecnologia da Informação", "Manuais", "Áreas Técnicas"],
            "books": [
                {
                    4: ["Python básico", "Python intermediário", "Análise de Dados", "Metrologia", "Aplicações"],
                    3: ["HTML", "CSS", "JavaScript", "React", "Angular"],
                },
                {},
                {},
            ],
        },
        {
            "blend": OUTPUT_OPPOSITE_BLEND,
            "glb": OUTPUT_OPPOSITE_GLB,
            "preview": OUTPUT_OPPOSITE_PREVIEW,
            # This wall is viewed from the opposite direction, so reverse the
            # source order to present Enem / Ciências Exatas / Livre in-room.
            "titles": ["Livre", "Ciências Exatas", "Enem"],
            "books": [
                {},
                {
                    4: ["Matemática para medir"],
                    3: ["Estatística Básica"],
                },
                {},
            ],
        },
    )

    for variant in shelf_variants:
        clear_scene()
        model_collection = collection("Library Bookshelves | GLB model")
        context_collection = collection("Preview room | visual framing")
        add_shelf_model(model_collection, variant["titles"], variant["books"])
        build_preview_room(context_collection)
        save_and_export(model_collection, variant["blend"], variant["glb"], variant["preview"])
        print(f"CREATED_BLEND={variant['blend']}")
        print(f"CREATED_GLB={variant['glb']}")
        print(f"CREATED_PREVIEW={variant['preview']}")


if __name__ == "__main__":
    main()
