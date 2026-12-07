"""Build two distinct, animated Rocketbox students for the campus scene."""

from pathlib import Path
import math

import bpy
from mathutils import Quaternion, Vector


ROOT = Path(__file__).resolve().parents[2]
SOURCE_ROOT = ROOT / "tools" / "blender" / "source-assets" / "rocketbox" / "campus"
OUTPUT_BLEND = ROOT / "tools" / "blender" / "campus-students.blend"
OUTPUT_PREVIEW = ROOT / "tools" / "blender" / "campus-students-preview.png"
OUTPUTS = (
    ("Aluna campus | Female Adult 02", SOURCE_ROOT / "female-adult-02" / "rocketbox-female-adult-02.vrm",
     ROOT / "src" / "assets" / "site" / "campus-student-female.glb", 0),
    ("Aluno campus | Male Adult 01", SOURCE_ROOT / "male-adult-01" / "rocketbox-male-adult-01.vrm",
     ROOT / "src" / "assets" / "site" / "campus-student-male.glb", 1),
)
FPS = 30
WALK_FRAMES = 34
IDLE_FRAMES = 61
TALK_FRAMES = 61
MAX_TEXTURE_EDGE = 1024


def clear_scene():
    bpy.ops.object.select_all(action="SELECT")
    bpy.ops.object.delete(use_global=False)
    for collection in list(bpy.data.collections):
        if collection.name != "Collection":
            bpy.data.collections.remove(collection)


def import_student(name, source_path):
    if not source_path.exists():
        raise FileNotFoundError(f"Avatar Rocketbox não encontrado: {source_path}")

    before = set(bpy.context.scene.objects)
    bpy.ops.import_scene.gltf(filepath=str(source_path))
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
        raise RuntimeError(f"Não encontrei malha e esqueleto do avatar {source_path.name}.")

    # Mantém a escala humana original e vira o rosto para o eixo frontal +Z do glTF.
    armature.name = f"{name} | rig"
    armature.rotation_mode = "XYZ"
    armature.rotation_euler.z = math.pi
    for obj in imported:
        obj.name = f"{name} | {obj.name}"
        obj.select_set(False)
    resize_textures(imported)
    return armature, imported


def resize_textures(objects):
    materials = {material for obj in objects if obj.type == "MESH"
                 for material in obj.data.materials if material}
    images = {
        node.image
        for material in materials if material.node_tree
        for node in material.node_tree.nodes
        if node.type == "TEX_IMAGE" and node.image
    }
    for image in images:
        width, height = image.size
        largest = max(width, height)
        if largest > MAX_TEXTURE_EDGE:
            factor = MAX_TEXTURE_EDGE / largest
            image.scale(max(1, round(width * factor)), max(1, round(height * factor)))
        if image.packed_file:
            image.pack()


def reset_pose(armature):
    for bone in armature.pose.bones:
        bone.rotation_mode = "QUATERNION"
        bone.rotation_quaternion = Quaternion((1, 0, 0), 0)
        bone.location = (0, 0, 0)
        bone.scale = (1, 1, 1)
    bpy.context.view_layer.update()


def set_bone_rotation(bone, rotation):
    matrix = rotation.to_matrix().to_4x4()
    matrix.translation = bone.head.copy()
    bone.matrix = matrix
    bpy.context.view_layer.update()


def aim_segment(bone, child, desired_direction):
    """Turn a joint toward an armature-space direction without moving its pivot."""
    bpy.context.view_layer.update()
    current = child.head - bone.head
    if current.length < 1e-6:
        return
    swing = current.normalized().rotation_difference(desired_direction.normalized())
    set_bone_rotation(bone, swing @ bone.matrix.to_quaternion())


def create_action(armature, action_name):
    armature.animation_data_create()
    action = bpy.data.actions.new(action_name)
    armature.animation_data.action = action
    return action


def key_bones(armature, bone_names, frame):
    for name in bone_names:
        bone = armature.pose.bones.get(name)
        if bone:
            bone.keyframe_insert(data_path="rotation_quaternion", frame=frame, group=bone.name)
    pelvis = armature.pose.bones.get("Bip01 Pelvis")
    if pelvis:
        pelvis.keyframe_insert(data_path="location", frame=frame, group=pelvis.name)


def apply_walk_pose(armature, phase, style):
    bones = armature.pose.bones
    pelvis = bones.get("Bip01 Pelvis")
    if pelvis:
        # Small vertical rebound keeps the silhouette lively without hopping.
        pelvis.location.z = 0.012 * (0.5 + 0.5 * math.cos(2 * phase))

    animated = ["Bip01 Pelvis", "Bip01 Spine1", "Bip01 Spine2"]
    torso = bones.get("Bip01 Spine1")
    chest = bones.get("Bip01 Spine2")
    if torso:
        torso.rotation_quaternion = Quaternion(Vector((1, 0, 0)), math.radians(1.5 * math.sin(phase)))
    if chest:
        chest.rotation_quaternion = Quaternion(Vector((1, 0, 0)), math.radians(-1.1 * math.sin(phase)))

    for side, offset in (("L", 0), ("R", math.pi)):
        angle = 0.32 * math.sin(phase + offset)
        knee_bend = max(0, math.sin(phase + offset - 0.55)) * 0.48
        thigh = bones.get(f"Bip01 {side} Thigh")
        calf = bones.get(f"Bip01 {side} Calf")
        foot = bones.get(f"Bip01 {side} Foot")
        toe = bones.get(f"Bip01 {side} Toe0")
        if thigh and calf:
            aim_segment(thigh, calf, Vector((0, 0.42 * math.sin(angle), -0.42 * math.cos(angle))))
            animated.extend((thigh.name, calf.name))
        if calf and foot:
            aim_segment(calf, foot, Vector((0, -0.025 + knee_bend * 0.20, -0.40)))
        if foot and toe:
            # Keep the shoe level through the swing instead of lifting the toe.
            toe_direction = Vector((0, 0.17, -0.10))
            aim_segment(foot, toe, toe_direction)
            animated.extend((foot.name, toe.name))

        arm_phase = phase + offset + math.pi
        upper = bones.get(f"Bip01 {side} UpperArm")
        forearm = bones.get(f"Bip01 {side} Forearm")
        hand = bones.get(f"Bip01 {side} Hand")
        side_sign = -1 if side == "L" else 1
        if upper and forearm:
            aim_segment(upper, forearm, Vector((side_sign * 0.04,
                                                0.07 * math.sin(arm_phase), -0.26)))
            animated.extend((upper.name, forearm.name))
        if forearm and hand:
            aim_segment(forearm, hand, Vector((side_sign * 0.025,
                                                -0.035 + 0.045 * math.sin(arm_phase - 0.25), -0.23)))
            animated.append(hand.name)

    bpy.context.view_layer.update()
    return tuple(dict.fromkeys(animated))


def make_walk(armature, variant):
    name = "Walk"
    action = create_action(armature, name)
    keys = ()
    for frame in range(1, WALK_FRAMES + 1):
        reset_pose(armature)
        phase = 2 * math.pi * (frame - 1) / (WALK_FRAMES - 1) + variant * 0.08
        keys = apply_walk_pose(armature, phase, variant)
        key_bones(armature, keys, frame)
    armature.animation_data.action = action
    return action


def apply_idle_pose(armature, phase, variant, talking=False):
    bones = armature.pose.bones
    animated = ["Bip01 Pelvis", "Bip01 Spine1", "Bip01 Spine2", "Bip01 Neck", "Bip01 Head"]
    for side in ("L", "R"):
        animated.extend(f"Bip01 {side} {part}" for part in (
            "Thigh", "Calf", "Foot", "Toe0", "UpperArm", "Forearm", "Hand",
        ))
    pelvis = bones.get("Bip01 Pelvis")
    if pelvis:
        pelvis.location.z = 0.002 * math.sin(phase)
    torso = bones.get("Bip01 Spine1")
    chest = bones.get("Bip01 Spine2")
    neck = bones.get("Bip01 Neck")
    head = bones.get("Bip01 Head")
    if torso:
        torso.rotation_quaternion = Quaternion(Vector((1, 0, 0)), math.radians(0.6 * math.sin(phase)))
    if chest:
        chest.rotation_quaternion = Quaternion(Vector((1, 0, 0)), math.radians(0.9 * math.sin(phase + 0.4)))
    if neck:
        neck.rotation_quaternion = Quaternion(Vector((0, 0, 1)), math.radians(1.5 * math.sin(phase * 0.5)))
    if head:
        head.rotation_quaternion = Quaternion(Vector((0, 0, 1)), math.radians(2.8 * math.sin(phase * 0.5 + 0.5)))

    for side in ("L", "R"):
        upper = bones.get(f"Bip01 {side} UpperArm")
        forearm = bones.get(f"Bip01 {side} Forearm")
        hand = bones.get(f"Bip01 {side} Hand")
        side_sign = -1 if side == "L" else 1
        if upper and forearm:
            aim_segment(upper, forearm, Vector((side_sign * 0.04, 0.01 * math.sin(phase), -0.26)))
        if forearm and hand:
            aim_segment(forearm, hand, Vector((side_sign * 0.025, -0.035, -0.23)))

    if talking:
        side = "R" if variant == 0 else "L"
        upper = bones.get(f"Bip01 {side} UpperArm")
        forearm = bones.get(f"Bip01 {side} Forearm")
        hand = bones.get(f"Bip01 {side} Hand")
        side_sign = 1 if side == "R" else -1
        gesture = max(0, math.sin(phase * 0.5 - 0.4))
        if upper and forearm:
            aim_segment(upper, forearm, Vector((side_sign * (0.16 + 0.07 * gesture),
                                                0.12 + 0.08 * gesture, -0.10 + 0.06 * gesture)))
            animated.extend((upper.name, forearm.name))
        if forearm and hand:
            aim_segment(forearm, hand, Vector((side_sign * 0.12, 0.10 + 0.05 * gesture, -0.17)))
            animated.append(hand.name)

    return tuple(dict.fromkeys(animated))


def make_idle(armature, variant, talking=False):
    name = "Talk" if talking else "Idle"
    action = create_action(armature, name)
    end = TALK_FRAMES if talking else IDLE_FRAMES
    keys = ()
    for frame in range(1, end + 1):
        reset_pose(armature)
        phase = 2 * math.pi * (frame - 1) / (end - 1) + variant * 0.45
        keys = apply_idle_pose(armature, phase, variant, talking)
        key_bones(armature, keys, frame)
    armature.animation_data.action = action
    return action


def add_nla_tracks(armature, actions):
    armature.animation_data.action = None
    for action in actions:
        track = armature.animation_data.nla_tracks.new()
        track.name = action.name
        strip = track.strips.new(action.name, 1, action)
        strip.blend_type = "REPLACE"
        strip.extrapolation = "NOTHING"


def export_student(objects, armature, output_path):
    output_path.parent.mkdir(parents=True, exist_ok=True)
    bpy.ops.object.select_all(action="DESELECT")
    for obj in objects:
        obj.select_set(True)
    bpy.context.view_layer.objects.active = armature
    bpy.ops.export_scene.gltf(
        filepath=str(output_path),
        export_format="GLB",
        use_selection=True,
        export_animations=True,
        export_animation_mode="NLA_TRACKS",
        export_morph=False,
        export_yup=True,
        export_image_format="AUTO",
        export_image_quality=88,
        export_force_sampling=True,
    )
    print(f"Saved campus avatar: {output_path}")


def add_preview_rig(objects):
    preview = bpy.data.collections.new("Preview only | not exported")
    bpy.context.scene.collection.children.link(preview)

    bpy.ops.mesh.primitive_plane_add(size=7, location=(0, 0, -0.025))
    ground = bpy.context.object
    ground.name = "Preview ground | not exported"
    ground.data.materials.append(make_material("Preview ground", (0.21, 0.23, 0.22), 0.9))
    move_to_collection(ground, preview)

    bpy.ops.object.camera_add(location=(0, -5.5, 1.55))
    camera = bpy.context.object
    camera.name = "Preview camera | not exported"
    camera.rotation_euler = (Vector((0, -0.1, 0.93)) - camera.location).to_track_quat("-Z", "Y").to_euler()
    camera.data.lens = 50
    move_to_collection(camera, preview)

    for name, location, energy, size in (
        ("Preview key | not exported", (-3.0, -2.2, 4.5), 720, 3.0),
        ("Preview fill | not exported", (3.2, -1.4, 3.4), 460, 3.5),
        ("Preview rim | not exported", (0.0, 2.5, 3.8), 600, 2.5),
    ):
        bpy.ops.object.light_add(type="AREA", location=location)
        light = bpy.context.object
        light.name = name
        light.data.energy = energy
        light.data.shape = "DISK"
        light.data.size = size
        light.rotation_euler = (Vector((0, 0, 0.9)) - light.location).to_track_quat("-Z", "Y").to_euler()
        move_to_collection(light, preview)

    scene = bpy.context.scene
    scene.camera = camera
    scene.render.engine = "CYCLES"
    scene.cycles.samples = 16
    scene.render.resolution_x = 960
    scene.render.resolution_y = 720
    scene.render.resolution_percentage = 100
    scene.render.image_settings.file_format = "PNG"
    scene.render.filepath = str(OUTPUT_PREVIEW)
    scene.view_settings.view_transform = "AgX"
    scene.world.color = (0.11, 0.13, 0.15)

    # Place the two distinct students together only in the Blender contact sheet.
    for index, (armature, imported) in enumerate(objects):
        armature.location.x = (-0.95 if index == 0 else 0.95)
        for track in armature.animation_data.nla_tracks:
            track.mute = True
        armature.animation_data.action = None
    scene.frame_set(16)
    return preview


def make_material(name, color, roughness=0.8):
    mat = bpy.data.materials.new(name)
    mat.diffuse_color = (*color, 1)
    shader = mat.node_tree.nodes.get("Principled BSDF")
    shader.inputs["Base Color"].default_value = (*color, 1)
    shader.inputs["Roughness"].default_value = roughness
    return mat


def move_to_collection(obj, collection):
    for current in list(obj.users_collection):
        current.objects.unlink(obj)
    collection.objects.link(obj)


def main():
    clear_scene()
    scene = bpy.context.scene
    scene.render.fps = FPS
    scene.frame_start = 1
    scene.frame_end = max(IDLE_FRAMES, TALK_FRAMES)

    students = []
    for variant, (name, source_path, output_path, style) in enumerate(OUTPUTS):
        armature, objects = import_student(name, source_path)
        actions = (
            make_walk(armature, style),
            make_idle(armature, style),
            make_idle(armature, style, talking=True),
        )
        add_nla_tracks(armature, actions)
        students.append((armature, objects, output_path))

    # Each avatar is exported separately so Babylon can create multiple instances
    # without ever showing the same person twice at the same time.
    scene.frame_set(1)
    for armature, objects, output_path in students:
        export_student(objects, armature, output_path)

    # Keep the editable Blender source and a visual reference beside the script.
    for index, (armature, _objects, _output_path) in enumerate(students):
        armature.location.x = (-0.95 if index == 0 else 0.95)
    add_preview_rig([(armature, objects) for armature, objects, _output_path in students])
    for index, (armature, _objects, _output_path) in enumerate(students):
        reset_pose(armature)
        apply_walk_pose(armature, math.pi / 2 + index * 0.18, index)
    bpy.ops.wm.save_as_mainfile(filepath=str(OUTPUT_BLEND))
    bpy.ops.render.render(write_still=True)
    print(f"Saved editable Blender scene: {OUTPUT_BLEND}")
    print(f"Rendered avatar preview: {OUTPUT_PREVIEW}")


if __name__ == "__main__":
    main()
