"""Build the library study area with two distinct rigged student avatars."""

from pathlib import Path
from mathutils import Matrix, Quaternion, Vector
import bpy
import math
import numpy as np
import textwrap


ROOT = Path(__file__).resolve().parents[2]
BLEND = ROOT / "tools" / "blender" / "library-study-area.blend"
GLB = ROOT / "src" / "assets" / "site" / "library-study-area.glb"
PREVIEW = ROOT / "tools" / "blender" / "library-study-area-preview.png"
ROCKETBOX_MODELS = ROOT / "tools" / "blender" / "source-assets" / "rocketbox"
WOOD_TEXTURES = ROOT / "src" / "assets" / "site" / "ambientcg" / "Wood076"
STUDENT_MODELS = (
    "rocketbox-female-adult-01.vrm",
    "rocketbox-male-adult-04.vrm",
)
FPS = 30
FRAME_END = 120
DESK_TOP_Z = 0.76
DESK_TOP_THICKNESS = 0.075
DESK_SURFACE_Z = DESK_TOP_Z + DESK_TOP_THICKNESS / 2
BOOK_SPREADS = (
    ("OBSERVAR E MEDIR", 26, (
        ("A escala das coisas", (
            "Uma medida começa pela escolha de uma grandeza. Se queremos descrever o comprimento de uma folha, devemos comparar suas dimensões com uma unidade conhecida.",
            "A escala do instrumento determina o menor intervalo que podemos ler. Entre dois traços de uma régua, a posição da extremidade precisa ser estimada.",
            "Medições repetidas costumam apresentar pequenas diferenças. Anotar os valores na ordem em que foram obtidos ajuda a reconhecer padrões.",
        )),
        ("Ler os resultados", (
            "Um gráfico simples ajuda a comparar os valores observados. Cada coluna registra uma leitura, sempre com a mesma unidade no eixo vertical.",
            "Ao registrar o resultado, informe a unidade e descreva de forma breve como o valor foi obtido. Assim outra pessoa pode repetir a observação.",
        )),
    )),
    ("INTRODUÇÃO À ACÚSTICA", 48, (
        ("Quando o ar vibra", (
            "Uma corda esticada põe o ar à sua volta em movimento. Essas variações de pressão viajam até o ouvido, mesmo quando a corda está distante.",
            "A frequência indica quantas oscilações acontecem em um segundo. Em condições semelhantes, vibrações mais rápidas produzem sons mais agudos.",
            "Escute o som de duas cordas, uma curta e outra longa, com a mesma tensão. Compare as alturas e procure explicar o que ouviu.",
        )),
        ("O desenho da onda", (
            "No gráfico, o tempo aparece no eixo horizontal. A distância entre cristas sucessivas representa o período de oscilação.",
            "A amplitude descreve quanto a pressão se afasta do valor de repouso. Quase sempre ela diminui quando nos afastamos da fonte.",
        )),
    )),
)


def clear_scene():
    bpy.ops.object.select_all(action="SELECT")
    bpy.ops.object.delete(use_global=False)
    for collection in list(bpy.data.collections):
        if collection.name != "Collection":
            bpy.data.collections.remove(collection)


def material(name, color, roughness=0.72, metallic=0.0):
    result = bpy.data.materials.new(name)
    result.diffuse_color = (*color, 1.0)
    result.use_nodes = True
    shader = result.node_tree.nodes.get("Principled BSDF")
    shader.inputs["Base Color"].default_value = (*color, 1.0)
    shader.inputs["Roughness"].default_value = roughness
    shader.inputs["Metallic"].default_value = metallic
    return result


def textured_wood_material(name):
    """Use the same subtle, matte wood finish as the library shelves."""
    result = bpy.data.materials.new(name)
    result.use_nodes = True
    nodes = result.node_tree.nodes
    links = result.node_tree.links
    shader = nodes.get("Principled BSDF")
    shader.inputs["Roughness"].default_value = 0.58

    coordinates = nodes.new("ShaderNodeTexCoord")
    mapping = nodes.new("ShaderNodeMapping")
    mapping.inputs["Scale"].default_value = (1.4, 1.4, 1.0)
    links.new(coordinates.outputs["UV"], mapping.inputs["Vector"])

    def image_node(filename, label, colorspace):
        image = bpy.data.images.load(str(WOOD_TEXTURES / filename), check_existing=True)
        image.colorspace_settings.name = colorspace
        image.pack()
        node = nodes.new("ShaderNodeTexImage")
        node.label = label
        node.image = image
        node.extension = "REPEAT"
        links.new(mapping.outputs["Vector"], node.inputs["Vector"])
        return node

    color = image_node("Wood076_1K-JPG_Color.jpg", "Walnut grain", "sRGB")
    links.new(color.outputs["Color"], shader.inputs["Base Color"])

    roughness = image_node("Wood076_1K-JPG_Roughness.jpg", "Wood roughness", "Non-Color")
    links.new(roughness.outputs["Color"], shader.inputs["Roughness"])

    normal = image_node("Wood076_1K-JPG_NormalDX.jpg", "Fine wood relief", "Non-Color")
    normal_map = nodes.new("ShaderNodeNormalMap")
    normal_map.inputs["Strength"].default_value = 0.24
    links.new(normal.outputs["Color"], normal_map.inputs["Color"])
    links.new(normal_map.outputs["Normal"], shader.inputs["Normal"])
    return result


def bevelled_box(name, size, location, mat, bevel=0.025):
    bpy.ops.mesh.primitive_cube_add(size=1, location=location)
    obj = bpy.context.object
    obj.name = name
    obj.dimensions = size
    bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)
    obj.data.materials.append(mat)
    if bevel:
        modifier = obj.modifiers.new("Soft manufactured edges", "BEVEL")
        modifier.width = bevel
        modifier.segments = 3
        normal = obj.modifiers.new("Weighted surface normals", "WEIGHTED_NORMAL")
        bpy.context.view_layer.objects.active = obj
        bpy.ops.object.modifier_apply(modifier=modifier.name)
        bpy.ops.object.modifier_apply(modifier=normal.name)
    return obj


def rod(name, start, end, radius, mat, vertices=12):
    start, end = Vector(start), Vector(end)
    direction = end - start
    bpy.ops.mesh.primitive_cylinder_add(
        vertices=vertices, radius=radius, depth=direction.length,
        location=(start + end) / 2,
    )
    obj = bpy.context.object
    obj.name = name
    obj.rotation_mode = "QUATERNION"
    obj.rotation_quaternion = direction.to_track_quat("Z", "Y")
    obj.data.materials.append(mat)
    for face in obj.data.polygons:
        face.use_smooth = True
    return obj


def print_page_text(pixels, text, x, y, size, ink):
    """Rasterize Blender's built-in font directly into the printable paper texture."""
    curve = bpy.data.curves.new("Page print", "FONT")
    curve.body = text
    curve.size = size
    curve.space_line = 1.20
    type_object = bpy.data.objects.new("Page print", curve)
    bpy.context.scene.collection.objects.link(type_object)
    evaluated = type_object.evaluated_get(bpy.context.evaluated_depsgraph_get())
    mesh = evaluated.to_mesh()
    mesh.calc_loop_triangles()
    height, width = pixels.shape[:2]
    mask = np.zeros((height, width), dtype=bool)
    for triangle in mesh.loop_triangles:
        a, b, c = [np.array((mesh.vertices[i].co.x + x, mesh.vertices[i].co.y + y))
                   for i in triangle.vertices]
        left, bottom = np.maximum(0, np.floor(np.minimum(np.minimum(a, b), c))).astype(int)
        right, top = np.minimum((width, height), np.ceil(np.maximum(np.maximum(a, b), c))).astype(int)
        if left >= right or bottom >= top:
            continue
        py, px = np.ogrid[bottom:top, left:right]
        cross = [
            (end[0] - start[0]) * (py + 0.5 - start[1])
            - (end[1] - start[1]) * (px + 0.5 - start[0])
            for start, end in ((a, b), (b, c), (c, a))
        ]
        coverage = (np.minimum.reduce(cross) >= 0) | (np.maximum.reduce(cross) <= 0)
        mask[bottom:top, left:right] |= coverage
    # A faint fringe softens raster stair steps and retains thin type in mipmaps.
    fringe = (np.roll(mask, 1, axis=0) | np.roll(mask, -1, axis=0)
              | np.roll(mask, 1, axis=1) | np.roll(mask, -1, axis=1)) & ~mask
    pixels[fringe, :3] = 0.79 * pixels[fringe, :3] + 0.21 * np.array(ink)
    pixels[mask, :3] = ink
    evaluated.to_mesh_clear()
    bpy.data.objects.remove(type_object, do_unlink=True)
    bpy.data.curves.remove(curve)


def add_page_figure(pixels, index, x, y, accent):
    pixels[y:y + 142, x:x + 378, :3] *= 0.965
    grid = (0.78, 0.75, 0.68)
    for offset in (33, 61, 89, 117):
        pixels[y + offset:y + offset + 1, x + 24:x + 354, :3] = grid
    pixels[y + 32:y + 122, x + 24:x + 26, :3] = grid
    if index == 1:
        for i, height in enumerate((58, 72, 67, 77, 65, 71)):
            left = x + 50 + i * 49
            pixels[y + 34:y + 34 + height, left:left + 28, :3] = accent
    else:
        columns = np.arange(29, 351)
        wave = np.rint(76 + 34 * np.sin((columns - 29) * 2 * math.pi / 76)).astype(int)
        for offset in range(-2, 3):
            pixels[y + wave + offset, x + columns, :3] = accent


def printed_paper_material(index):
    """Use a packed sRGB image so the ink and paper grain travel with the GLB."""
    chapter, first_page, pages = BOOK_SPREADS[index - 1]
    width, height = 1024, 704
    rng = np.random.default_rng(120 + index)
    v, u = np.ogrid[0:height, 0:width]
    grain = rng.normal(0, 0.011, (height, width))
    fibers = 0.004 * np.sin(0.21 * v + 0.83 * u) + 0.005 * np.sin(v / 29 + u / 43)
    gutter = -0.044 * np.exp(-np.abs(u - 512) / 18)
    pixels = np.ones((height, width, 4), dtype=np.float32)
    paper = (0.88, 0.85, 0.77) if index == 1 else (0.91, 0.88, 0.81)
    pixels[:, :, :3] = np.array(paper) + (grain + fibers + gutter)[:, :, None]
    accent = (0.21, 0.32, 0.32) if index == 1 else (0.32, 0.25, 0.21)
    ink = (0.16, 0.14, 0.12)
    for page, (heading, paragraphs) in enumerate(pages):
        x = 67 + page * 512
        print_page_text(pixels, chapter, x, 638, 13, accent)
        pixels[625:627, x:x + 378, :3] = accent
        print_page_text(pixels, heading, x, 573, 30, ink)
        y = 532
        for paragraph in paragraphs:
            lines = textwrap.wrap(paragraph, width=43)
            print_page_text(pixels, "\n".join(lines), x, y, 16, ink)
            y -= 21 * len(lines) + 17
        if page == 1:
            add_page_figure(pixels, index, x, 150, accent)
            caption = "Figura 1. Leituras de uma medida" if index == 1 else "Figura 2. Oscilação periódica"
            print_page_text(pixels, caption, x, 124, 13, ink)
        print_page_text(pixels, str(first_page + page), x + (0 if page == 0 else 355), 47, 16, accent)
    image = bpy.data.images.new(f"Book {index} | printed spread", width, height, alpha=False)
    image.pixels.foreach_set(pixels.ravel())
    image.update()
    image.pack()
    result = material(f"Book {index} | printed matte paper", paper, 0.94)
    nodes = result.node_tree.nodes
    shader = nodes.get("Principled BSDF")
    shader.inputs["Specular IOR Level"].default_value = 0.21
    texture = nodes.new("ShaderNodeTexImage")
    texture.image = image
    result.node_tree.links.new(texture.outputs["Color"], shader.inputs["Base Color"])
    return result


def add_open_book(cx, cy, index, page_edges):
    width, depth = 0.45, 0.30
    cover_color = (0.053, 0.13, 0.12) if index == 1 else (0.17, 0.059, 0.034)
    cover = material(f"Book {index} | cloth cover", cover_color, 0.84)
    bevelled_box(f"Study desk {index} | book cover", (width + 0.012, depth + 0.01, 0.010),
                 (cx, cy, DESK_SURFACE_Z + 0.005), cover, 0.003)
    vertices, faces = [], []
    segments = 16
    for i in range(segments + 1):
        t = abs(2 * i / segments - 1)
        curvature = 0.010 * math.sin(math.pi * t) ** 0.9 + 0.004 * (1 - t) ** 2
        x = (i / segments - 0.5) * width
        for y in (-depth / 2, depth / 2):
            vertices.append((x, y, DESK_SURFACE_Z + 0.018 + curvature))
        if i < segments:
            faces.append((i * 2, i * 2 + 2, i * 2 + 3, i * 2 + 1))
    mesh = bpy.data.meshes.new(f"Book {index} | curved sheets")
    mesh.from_pydata(vertices, [], faces)
    # Share the furniture UV layer name so merging meshes preserves the spread.
    uv = mesh.uv_layers.new(name="UVMap")
    for polygon in mesh.polygons:
        polygon.use_smooth = True
        for loop in polygon.loop_indices:
            x, y, _ = vertices[mesh.loops[loop].vertex_index]
            uv.data[loop].uv = (0.5 - x / width, 0.5 - y / depth)
    sheets = bpy.data.objects.new(f"Study desk {index} | open book pages", mesh)
    bpy.context.collection.objects.link(sheets)
    sheets.location = (cx, cy, 0)
    mesh.materials.append(printed_paper_material(index))
    mesh.materials.append(page_edges)
    # Solidify creates the exposed paper edges directly under the curved spread.
    edge = sheets.modifiers.new("Page block", "SOLIDIFY")
    edge.thickness = 0.011
    edge.material_offset = 1
    edge.material_offset_rim = 1
    bpy.context.view_layer.objects.active = sheets
    bpy.ops.object.modifier_apply(modifier=edge.name)


def add_table(cx, cy, index, timber, dark_timber, paper, pencil):
    top_z = DESK_TOP_Z
    bevelled_box(f"Study desk {index} | solid walnut top", (2.0, 0.92, DESK_TOP_THICKNESS),
                 (cx, cy, top_z), timber, 0.035)
    bevelled_box(f"Study desk {index} | apron front", (1.82, 0.075, 0.15), (cx, cy - 0.35, top_z - 0.105), dark_timber, 0.012)
    bevelled_box(f"Study desk {index} | apron rear", (1.82, 0.075, 0.15), (cx, cy + 0.35, top_z - 0.105), dark_timber, 0.012)
    for side_x in (-0.86, 0.86):
        for side_y in (-0.34, 0.34):
            bevelled_box(f"Study desk {index} | tapered leg", (0.075, 0.075, 0.69),
                         (cx + side_x, cy + side_y, top_z - 0.385), dark_timber, 0.012)
    book_y = cy + 0.085
    add_open_book(cx, book_y, index, paper)
    rod(f"Study desk {index} | pencil", (cx + 0.34, book_y + 0.06, DESK_SURFACE_Z + 0.006),
        (cx + 0.46, book_y - 0.075, DESK_SURFACE_Z + 0.006), 0.006, pencil, vertices=8)


def add_chair(cx, cy, index, timber, upholstery, facing="front"):
    seat_z = 0.47
    bevelled_box(f"Library chair {index} | upholstered seat", (0.52, 0.48, 0.07),
                 (cx, cy, seat_z), upholstery, 0.035)
    for dx in (-0.205, 0.205):
        for dy in (-0.18, 0.18):
            bevelled_box(f"Library chair {index} | leg", (0.052, 0.052, 0.43),
                         (cx + dx, cy + dy, 0.235), timber, 0.01)
    back_y = cy + (0.215 if facing == "front" else -0.215)
    bevelled_box(f"Library chair {index} | back frame", (0.47, 0.055, 0.56),
                 (cx, back_y, 0.79), timber, 0.025)
    cushion_y = back_y + (-0.035 if facing == "front" else 0.035)
    bevelled_box(f"Library chair {index} | back cushion", (0.39, 0.026, 0.39),
                 (cx, cushion_y, 0.80), upholstery, 0.022)
    bevelled_box(f"Library chair {index} | backrest lower rail", (0.41, 0.06, 0.06),
                 (cx, back_y, 0.60), timber, 0.012)


def pose_student_reading(armature, cx, cy, reading_index):
    """Place relaxed hands over the tabletop while keeping the rig's joint pivots."""
    armature.location = (cx, cy, 0.565)
    armature.rotation_mode = "QUATERNION"
    armature.rotation_quaternion = Quaternion((0, 0, 1), math.pi)

    for bone in armature.pose.bones:
        bone.rotation_mode = "QUATERNION"
        bone.rotation_quaternion = Quaternion((1, 0, 0), 0)
        bone.location = (0, 0, 0)

    # A modest forward lean makes the seated pose read naturally without
    # changing the face, clothing, or approved character proportions.
    for bone_name, angle in (("Bip01 Spine1", -2), ("Bip01 Spine2", -3)):
        bone = armature.pose.bones.get(bone_name)
        if bone:
            bone.rotation_quaternion = Quaternion((1, 0, 0), math.radians(angle))
    bpy.context.view_layer.update()

    armature_rotation = armature.matrix_world.to_quaternion()

    def set_rotation(bone, rotation):
        matrix = rotation.to_matrix().to_4x4()
        matrix.translation = bone.head.copy()
        bone.matrix = matrix
        bpy.context.view_layer.update()

    def align_segment(bone, child, desired_world_direction):
        """Rotate a segment around its existing pivot; never translate its head."""
        bpy.context.view_layer.update()
        current = child.head - bone.head
        if current.length < 1e-6:
            raise RuntimeError(f"Não foi possível medir o segmento {bone.name}.")
        desired_local = armature_rotation.inverted() @ Vector(desired_world_direction)
        swing = current.normalized().rotation_difference(desired_local.normalized())
        set_rotation(bone, swing @ bone.matrix.to_quaternion())

    # Pitch is expressed around the desk's horizontal axis, independent of
    # the local axes used by each character's imported head and neck bones.
    pitch_axis = armature_rotation.inverted() @ Vector((1, 0, 0))
    head_pitch = 12 if reading_index == 1 else 15
    for bone_name, angle in (("Bip01 Neck", 3), ("Bip01 Head", head_pitch)):
        bone = armature.pose.bones[bone_name]
        set_rotation(bone, Quaternion(pitch_axis, math.radians(angle)) @ bone.matrix.to_quaternion())

    # Rocketbox has disconnected display tails. The child bone's head is the
    # useful joint pivot; rotating around it keeps local translations at zero.
    saved_feet = {}
    for side in ("L", "R"):
        foot = armature.pose.bones.get(f"Bip01 {side} Foot")
        toe = armature.pose.bones.get(f"Bip01 {side} Toe0")
        if foot:
            saved_feet[side] = foot.matrix.to_quaternion()
        if toe:
            saved_feet[f"{side}Toe"] = toe.matrix.to_quaternion()

    for side, world_sign in (("L", 1), ("R", -1)):
        thigh = armature.pose.bones.get(f"Bip01 {side} Thigh")
        calf = armature.pose.bones.get(f"Bip01 {side} Calf")
        foot = armature.pose.bones.get(f"Bip01 {side} Foot")
        toe = armature.pose.bones.get(f"Bip01 {side} Toe0")
        if thigh and calf:
            align_segment(thigh, calf, (world_sign * 0.045, -0.41, -0.065))
        if calf and foot:
            align_segment(calf, foot, (world_sign * 0.018, 0.045, -0.39))
        if foot:
            set_rotation(foot, saved_feet[side])
        if toe:
            set_rotation(toe, saved_feet[f"{side}Toe"])

    def hand_basis(forward, sideward):
        forward = forward.normalized()
        normal = forward.cross(sideward).normalized()
        return Matrix((forward, normal.cross(forward), normal)).transposed()

    for side, world_sign in (("L", 1), ("R", -1)):
        prefix = f"Bip01 {side}"
        upper, forearm, hand, index, middle, little = (
            armature.pose.bones[f"{prefix} {name}"]
            for name in ("UpperArm", "Forearm", "Hand", "Finger1", "Finger2", "Finger4")
        )
        # Solve the elbow from the shoulder and wrist using the actual joint
        # distances rather than the display lengths of the imported bones.
        shoulder = armature.matrix_world @ upper.head
        upper_length = (forearm.head - upper.head).length
        forearm_length = (hand.head - forearm.head).length
        is_nearer_hand = (side == "L") == (reading_index == 1)
        wrist_height = DESK_SURFACE_Z + (0.033 if reading_index == 1 else 0.044)
        wrist = Vector((cx + world_sign * (0.315 if is_nearer_hand else 0.34),
                        cy - (0.30 if is_nearer_hand else 0.345),
                        wrist_height))
        shoulder_to_wrist = wrist - shoulder
        reach = min(shoulder_to_wrist.length, upper_length + forearm_length - 0.005)
        axis = shoulder_to_wrist.normalized()
        bend = Vector((world_sign * 0.57, 0.18, -1.0))
        bend = (bend - axis * bend.dot(axis)).normalized()
        along = (upper_length ** 2 - forearm_length ** 2 + reach ** 2) / (2 * reach)
        elbow = shoulder + axis * along + bend * math.sqrt(max(0, upper_length ** 2 - along ** 2))
        align_segment(upper, forearm, elbow - shoulder)
        align_segment(forearm, hand, shoulder + axis * reach - elbow)

        current = hand_basis(middle.head - hand.head, little.head - index.head)
        world_to_armature = armature_rotation.inverted()
        desired = hand_basis(
            world_to_armature @ Vector((-world_sign * 0.18, -1, -0.04)),
            world_to_armature @ Vector((world_sign, 0, 0.025)),
        )
        rotation = (desired @ current.transposed()).to_quaternion() @ hand.matrix.to_quaternion()
        set_rotation(hand, rotation)
        # The source hands were modeled with a flexed thumb. Uncurl it and
        # relax the outer fingers until their pads meet the rest surface.
        relax_angles = (-25, 0, -4, -2, -8) if reading_index == 1 else (-20, 0, 0, 0, -3)
        for i, angle in enumerate(relax_angles):
            if angle:
                finger = armature.pose.bones[f"{prefix} Finger{i}"]
                set_rotation(finger, Quaternion(pitch_axis, math.radians(angle))
                             @ finger.matrix.to_quaternion())
    bpy.context.view_layer.update()


def animate_student_reading(armature, student_name, reading_index):
    """Add a quiet breathing loop and one spaced fingertip adjustment."""
    scene = bpy.context.scene
    base_pose = {bone.name: bone.matrix_basis.copy() for bone in armature.pose.bones}
    armature.animation_data_clear()
    armature.animation_data_create()
    armature.animation_data.action = bpy.data.actions.new(f"Library | {student_name} | calm reading")
    chest = armature.pose.bones["Bip01 Spine2"]
    breathing_axis = Vector((1, 0, 0))
    phase = (reading_index - 1) * 0.8
    breath_keys = tuple((frame, 0.004 * math.sin(phase + 2 * math.pi * (frame - 1) / (FRAME_END - 1)))
                        for frame in (1, 30, 60, 90, FRAME_END))
    side = "R" if reading_index == 1 else "L"
    offset = 0 if reading_index == 1 else 43
    fingers = (armature.pose.bones[f"Bip01 {side} Finger21"], armature.pose.bones[f"Bip01 {side} Finger31"])
    animated_bones = [(chest, breathing_axis, breath_keys)]
    for i, finger in enumerate(fingers):
        # Negative world X lifts the fingertip slightly away from the desk.
        finger_axis = (armature.matrix_world @ finger.matrix).to_quaternion().inverted() @ Vector((-1, 0, 0))
        start = 25 + offset + i * 3
        keys = ((1, 0), (start, 0), (start + 9, 0.05 - i * 0.02), (start + 21, 0), (FRAME_END, 0))
        animated_bones.append((finger, finger_axis, keys))
    for bone, axis, keys in animated_bones:
        baseline = base_pose[bone.name].to_quaternion()
        for frame, amount in keys:
            bone.rotation_quaternion = baseline @ Quaternion(axis, amount)
            bone.keyframe_insert(data_path="rotation_quaternion", frame=frame, group=bone.name)
    scene.frame_set(1)
    bpy.context.view_layer.update()


def import_study_student(cx, cy, name, model_filename, reading_index):
    """Import one licensed Rocketbox student and adapt it to the reading area."""
    model_path = ROCKETBOX_MODELS / model_filename
    if not model_path.exists():
        raise FileNotFoundError(f"Rocketbox student model not found: {model_path}")

    before = set(bpy.context.scene.objects)
    bpy.ops.import_scene.gltf(filepath=str(model_path))
    imported = list(set(bpy.context.scene.objects) - before)
    helpers = [obj for obj in imported if obj.name.startswith("Icosphere")
               or any(collection.name == "glTF_not_exported" for collection in obj.users_collection)]
    for obj in helpers:
        bpy.data.objects.remove(obj, do_unlink=True)
    imported = [obj for obj in imported if obj not in helpers]

    armature = next((obj for obj in imported if obj.type == "ARMATURE"), None)
    body = next((obj for obj in imported if obj.type == "MESH"
                 and any(modifier.type == "ARMATURE" for modifier in obj.modifiers)), None)
    if armature is None or body is None:
        raise RuntimeError(f"Não encontrei a malha e o esqueleto do modelo {model_filename}.")

    pose_student_reading(armature, cx, cy, reading_index)
    animate_student_reading(armature, name, reading_index)
    for obj in imported:
        obj.name = f"{name} | {obj.name}"
    armature.name = f"{name} | rig de leitura"
    return imported



def merge_meshes_by_animation_parent():
    """Reduce draw calls while keeping animated body sections separate."""
    groups = {}
    for obj in bpy.context.scene.objects:
        if (obj.type == "MESH"
                and obj.parent_type != "BONE"
                and not any(modifier.type == "ARMATURE" for modifier in obj.modifiers)):
            parent_key = obj.parent.name if obj.parent else "__static_furniture_and_legs__"
            groups.setdefault(parent_key, []).append(obj)

    for key, objects in groups.items():
        if len(objects) < 2:
            continue
        bpy.ops.object.select_all(action="DESELECT")
        for obj in objects:
            obj.select_set(True)
        bpy.context.view_layer.objects.active = objects[0]
        bpy.ops.object.join()
        objects[0].name = f"Library study geometry | {key}"


def setup_render(asset_objects):
    preview_collection = bpy.data.collections.new("Preview only")
    bpy.context.scene.collection.children.link(preview_collection)
    bpy.ops.mesh.primitive_plane_add(size=16, location=(0, 0, -0.04))
    ground = bpy.context.object
    ground.name = "Preview ground (not exported)"
    ground.data.materials.append(material("Warm studio ground", (0.27, 0.25, 0.21), 0.94))
    for collection in list(ground.users_collection):
        collection.objects.unlink(ground)
    preview_collection.objects.link(ground)

    bpy.ops.object.camera_add(location=(0.0, -6.2, 3.0))
    camera = bpy.context.object
    camera.name = "Preview camera (not exported)"
    direction = Vector((0.0, -0.9, 0.95)) - camera.location
    camera.rotation_euler = direction.to_track_quat("-Z", "Y").to_euler()
    camera.data.lens = 36
    camera.data.dof.use_dof = False
    for collection in list(camera.users_collection):
        collection.objects.unlink(camera)
    preview_collection.objects.link(camera)

    for name, location, power, size in [
        ("Preview key light", (-3.3, 0.5, 6.0), 1100, 4.0),
        ("Preview fill light", (3.5, 1.5, 4.2), 650, 3.5),
        ("Preview back light", (0.0, -3.0, 4.5), 800, 3.0),
    ]:
        bpy.ops.object.light_add(type="AREA", location=location)
        light = bpy.context.object
        light.name = name
        light.data.energy = power
        light.data.shape = "DISK"
        light.data.size = size
        light.rotation_euler = (Vector((0, -0.5, 0.7)) - light.location).to_track_quat("-Z", "Y").to_euler()
        for collection in list(light.users_collection):
            collection.objects.unlink(light)
        preview_collection.objects.link(light)

    scene = bpy.context.scene
    scene.camera = camera
    scene.render.engine = "CYCLES"
    scene.cycles.samples = 20
    scene.render.resolution_x = 1280
    scene.render.resolution_y = 800
    scene.render.resolution_percentage = 100
    scene.render.image_settings.file_format = "PNG"
    scene.render.filepath = str(PREVIEW)
    scene.render.film_transparent = False
    scene.world.color = (0.12, 0.13, 0.15)
    scene.view_settings.view_transform = "AgX"
    scene.frame_set(30)
    bpy.ops.render.render(write_still=True)

    # Preview-only camera, lights, and ground stay out of the editable asset GLB.
    bpy.ops.object.select_all(action="DESELECT")
    for obj in asset_objects:
        obj.select_set(True)
    bpy.context.view_layer.objects.active = asset_objects[0]


def main():
    clear_scene()
    GLB.parent.mkdir(parents=True, exist_ok=True)
    PREVIEW.parent.mkdir(parents=True, exist_ok=True)
    missing_models = [filename for filename in STUDENT_MODELS if not (ROCKETBOX_MODELS / filename).exists()]
    if missing_models:
        raise FileNotFoundError(f"Rocketbox student models not found: {', '.join(missing_models)}")

    walnut = textured_wood_material("Walnut | softly grained matte finish")
    walnut_edge = material("Walnut | dark end grain", (0.105, 0.042, 0.021), 0.58)
    upholstery = material("Chair | muted teal woven fabric", (0.055, 0.18, 0.18), 0.96)
    page = material("Book | exposed edge of paper", (0.66, 0.60, 0.48), 0.94)
    pencil = material("Pencil | graphite blue", (0.11, 0.14, 0.17), 0.52, 0.08)
    # Two parallel study tables leave a clear center aisle and preserve the bookcase wall.
    table_positions = [(-1.62, -0.91), (1.62, -0.91)]
    asset_objects = []
    for index, (cx, cy) in enumerate(table_positions, start=1):
        before = set(bpy.context.scene.objects)
        add_table(cx, cy, index, walnut, walnut_edge, page, pencil)
        # Keep one chair at each occupied desk; the old second, empty chair
        # blocked the seated students from the doorway and side views.
        add_chair(cx, -0.25, f"{index}A", walnut, upholstery, "front")
        asset_objects.extend(set(bpy.context.scene.objects) - before)

    asset_objects.extend(import_study_student(
        -1.62, -0.25, "Aluna universitária | leitura", STUDENT_MODELS[0], 1
    ))
    asset_objects.extend(import_study_student(
        1.62, -0.25, "Aluno universitário | leitura", STUDENT_MODELS[1], 2
    ))
    merge_meshes_by_animation_parent()
    asset_objects = list(bpy.context.scene.objects)

    scene = bpy.context.scene
    scene.render.fps = FPS
    scene.frame_start = 1
    scene.frame_end = FRAME_END
    scene.frame_set(1)

    # Save the complete editable Blender scene, including its camera and preview lights.
    setup_render(asset_objects)
    bpy.ops.wm.save_as_mainfile(filepath=str(BLEND))

    # GLB contains only the furniture and the two original study characters.
    bpy.ops.export_scene.gltf(
        filepath=str(GLB),
        export_format="GLB",
        use_selection=True,
        export_animations=True,
        export_animation_mode="ACTIVE_ACTIONS",
        export_apply=True,
        export_yup=True,
        export_image_format="AUTO",
    )
    print(f"Saved editable scene: {BLEND}")
    print(f"Saved Babylon asset: {GLB}")
    print(f"Rendered preview: {PREVIEW}")


if __name__ == "__main__":
    main()
