# Moteur image du reel « Les billes » : Blender Cycles (lancer de rayons, processeur) piloté en Python (paquet pip bpy).
import bpy, json, math, os, random, numpy as np
from mathutils import Vector, Quaternion
ICI = os.path.dirname(os.path.abspath(__file__)); SIM = os.path.join(ICI, '..', 'work', 'sim'); P = json.load(open(ICI + '/profil.json')); R = P['r']

def lin(h):
    h = h.lstrip('#'); c = [int(h[i:i+2], 16) / 255 for i in (0, 2, 4)]
    return tuple(x / 12.92 if x <= .04045 else ((x + .055) / 1.055) ** 2.4 for x in c) + (1,)

_pol = {}
def neuf(largeur=1080, pct=75, spp=24):
    bpy.ops.wm.read_factory_settings(use_empty=True); _pol.clear(); sc = bpy.context.scene; r = sc.render; r.engine = 'CYCLES'; c = sc.cycles; c.device = 'CPU'
    r.resolution_x, r.resolution_y, r.resolution_percentage = round(1080 * pct / 100), round(1920 * pct / 100), 100
    c.samples = spp; c.use_adaptive_sampling = False
    c.use_denoising = True; c.denoiser = 'OPENIMAGEDENOISE'; c.denoising_input_passes = 'RGB_ALBEDO_NORMAL'; c.denoising_prefilter = 'FAST'
    c.max_bounces = 16; c.transmission_bounces = 16; c.diffuse_bounces = 2; c.glossy_bounces = 3; c.transparent_max_bounces = 16
    c.caustics_reflective = False; c.caustics_refractive = False; c.sample_clamp_indirect = 4; c.blur_glossy = .5; c.filter_width = 1.35
    c.seed = 3; r.use_persistent_data = True; r.image_settings.file_format = 'PNG'; r.image_settings.color_depth = '8'; r.image_settings.compression = 30
    sc.view_settings.view_transform = 'Khronos PBR Neutral'; sc.view_settings.exposure = 0
    return sc

def noeuds(nom):
    m = bpy.data.materials.new(nom); m.use_nodes = True; return m, m.node_tree.nodes, m.node_tree.links

def laque(nom, col, rough=.35, coat=.0, coat_rough=.04):
    m, n, l = noeuds(nom); b = n['Principled BSDF']; b.inputs['Base Color'].default_value = lin(col); b.inputs['Roughness'].default_value = rough
    b.inputs['Coat Weight'].default_value = coat; b.inputs['Coat Roughness'].default_value = coat_rough; return m

def papier(nom, col, rough=.6):
    m = laque(nom, col, rough); n, l = m.node_tree.nodes, m.node_tree.links; t = n.new('ShaderNodeTexNoise'); t.inputs['Scale'].default_value = 60; t.inputs['Detail'].default_value = 3
    tc = n.new('ShaderNodeTexCoord'); l.new(tc.outputs['Object'], t.inputs['Vector']); b = n.new('ShaderNodeBump'); b.inputs['Strength'].default_value = .035; b.inputs['Distance'].default_value = .05; l.new(t.outputs[0], b.inputs['Height']); l.new(b.outputs[0], n['Principled BSDF'].inputs['Normal']); return m

def verre(nom='verre', teinte=(1, 1, 1, 1), ombre=.93, sortie=False):
    # verre plein (réfraction vraie) ; les rayons d'ombre le traversent (sinon le contenu devient noir)
    m, n, l = noeuds(nom); b = n['Principled BSDF']; b.inputs['Base Color'].default_value = teinte; b.inputs['Transmission Weight'].default_value = 1; b.inputs['Roughness'].default_value = 0; b.inputs['IOR'].default_value = 1.47
    t = n.new('ShaderNodeBsdfTransparent'); t.inputs[0].default_value = (ombre, ombre, ombre, 1); mx = n.new('ShaderNodeMixShader'); lp = n.new('ShaderNodeLightPath')
    mt = n.new('ShaderNodeMath'); mt.operation = 'MAXIMUM'; l.new(lp.outputs['Is Shadow Ray'], mt.inputs[0]); l.new(lp.outputs['Is Diffuse Ray'], mt.inputs[1])
    mt2 = n.new('ShaderNodeMath'); mt2.operation = 'GREATER_THAN'; mt2.inputs[1].default_value = 8.5 if sortie else 99; l.new(lp.outputs['Ray Depth'], mt2.inputs[0]); mt3 = n.new('ShaderNodeMath'); mt3.operation = 'MAXIMUM'; l.new(mt.outputs[0], mt3.inputs[0]); l.new(mt2.outputs[0], mt3.inputs[1]); l.new(mt3.outputs[0], mx.inputs[0]); l.new(b.outputs[0], mx.inputs[1]); l.new(t.outputs[0], mx.inputs[2]); l.new(mx.outputs[0], n['Material Output'].inputs[0]); return m

def bille_opale(nom, fonce, clair, veine, larg=.5):
    # bille de verre opale : volutes étirées et vrillées de trois tons, noyées sous une couche de verre poli
    m, n, l = noeuds(nom); b = n['Principled BSDF']
    tc = n.new('ShaderNodeTexCoord'); oi = n.new('ShaderNodeObjectInfo'); mp = n.new('ShaderNodeMapping'); mp.inputs['Scale'].default_value = (1, 1, .38)
    ad = n.new('ShaderNodeVectorMath'); ad.operation = 'ADD'; sc_ = n.new('ShaderNodeVectorMath'); sc_.operation = 'SCALE'; cb = n.new('ShaderNodeCombineXYZ')
    l.new(oi.outputs['Random'], cb.inputs[0]); l.new(cb.outputs[0], sc_.inputs[0]); sc_.inputs['Scale'].default_value = 40
    l.new(tc.outputs['Object'], mp.inputs[0]); l.new(mp.outputs[0], ad.inputs[0]); l.new(sc_.outputs[0], ad.inputs[1])
    no = n.new('ShaderNodeTexNoise'); no.inputs['Scale'].default_value = 4.6; no.inputs['Detail'].default_value = .6; no.inputs['Distortion'].default_value = 1.5; l.new(ad.outputs[0], no.inputs['Vector'])
    cr = n.new('ShaderNodeValToRGB'); cr.color_ramp.interpolation = 'B_SPLINE'; e = cr.color_ramp.elements; e[0].position = .3; e[0].color = lin(fonce); e[1].position = .5; e[1].color = lin(clair)
    for p, c in ((.60, clair), (.66, veine), (.72, veine), (.80, clair)): x = e.new(p); x.color = lin(c)
    l.new(no.outputs[0], cr.inputs[0]); l.new(cr.outputs[0], b.inputs['Base Color'])
    b.inputs['Roughness'].default_value = .38; b.inputs['Specular IOR Level'].default_value = .3; b.inputs['Coat Weight'].default_value = 1; b.inputs['Coat Roughness'].default_value = .0; b.inputs['Coat IOR'].default_value = 1.62
    return m

def bille_verre(nom, teinte):
    m, n, l = noeuds(nom); b = n['Principled BSDF']; b.inputs['Base Color'].default_value = lin(teinte); b.inputs['Transmission Weight'].default_value = 1; b.inputs['Roughness'].default_value = 0; b.inputs['IOR'].default_value = 1.5
    t = n.new('ShaderNodeBsdfTransparent'); t.inputs[0].default_value = lin(teinte); mx = n.new('ShaderNodeMixShader'); lp = n.new('ShaderNodeLightPath')
    l.new(lp.outputs['Is Shadow Ray'], mx.inputs[0]); l.new(b.outputs[0], mx.inputs[1]); l.new(t.outputs[0], mx.inputs[2]); l.new(mx.outputs[0], n['Material Output'].inputs[0]); return m

def lames(coul):
    v, f = [], []; n = 26; k = 3
    for a in range(k):
        for i in range(n + 1):
            u = i / n * 2 - 1; larg = .135 * math.sqrt(max(0, 1 - u * u)) ** .8 * (R / .17); an = a * math.pi / k + u * 1.25; z = u * .125 * (R / .17)
            v += [(-larg * math.cos(an), -larg * math.sin(an), z), (larg * math.cos(an), larg * math.sin(an), z)]
        b = a * 2 * (n + 1)
        for i in range(n): f.append((b + 2 * i, b + 2 * i + 1, b + 2 * i + 3, b + 2 * i + 2))
    me = bpy.data.meshes.new('lames'); me.from_pydata(v, [], f); me.shade_smooth(); m = laque('lames', coul, .4); me.materials.append(m); return me

def ajoute(me, nom, mat=None, col=None):
    o = bpy.data.objects.new(nom, me); (col or bpy.context.scene.collection).objects.link(o)
    if mat is not None: me.materials.clear(); me.materials.append(mat)
    return o

def tour(profil, n=160, nom='tour'):
    v, f, m = [], [], len(profil)
    for i in range(n):
        a = i / n * 2 * math.pi
        for r, z in profil: v.append((r * math.cos(a), r * math.sin(a), z))
    for i in range(n):
        for j in range(m - 1):
            a, b = i * m + j, ((i + 1) % n) * m + j; f.append((a, b, b + 1, a + 1))
    me = bpy.data.meshes.new(nom); me.from_pydata(v, [], f); me.validate(); me.shade_smooth(); return me

def lisse(pts, k=7):
    # B-spline cubique : profil sans aucune arête, sinon le verre dessine des filets noirs
    q = [np.array(p, float) for p in pts]; q = [q[0], q[0]] + q + [q[-1], q[-1]]; out = []
    for i in range(len(q) - 3):
        for s in range(k):
            t = s / k; b = ((1 - t) ** 3 / 6, (3 * t ** 3 - 6 * t * t + 4) / 6, (-3 * t ** 3 + 3 * t * t + 3 * t + 1) / 6, t ** 3 / 6)
            a = sum(w * p for w, p in zip(b, q[i:i + 4])); out.append((max(a[0], 0), a[1]))
    out.append(tuple(q[-1])); return out

def bocal(mat, loc=(0, 0, 0), ech=1):
    me = tour(lisse(P['profil']), 160, 'bocal'); o = ajoute(me, 'bocal', mat); o.location = loc; o.scale = (ech,) * 3; return o

def cyclo(mat, y=7, larg=60, ray=4, haut=40, z=0, avant=-40):
    # fond de studio courbe (sol + arrondi + mur)
    pts = [(avant, z)] + [(y - ray + ray * math.sin(a), z + ray - ray * math.cos(a)) for a in np.linspace(0, math.pi / 2, 40)] + [(y, haut)]
    v = [(x, p[0], p[1]) for p in pts for x in (-larg, larg)]; f = [(2 * i, 2 * i + 1, 2 * i + 3, 2 * i + 2) for i in range(len(pts) - 1)]
    me = bpy.data.meshes.new('cyclo'); me.from_pydata(v, [], f); me.shade_smooth(); return ajoute(me, 'cyclo', mat)

def bloc(mat, x, y, z, lx, ly, lz, ar=.06):
    bpy.ops.mesh.primitive_cube_add(size=1); o = bpy.context.object; o.scale = (lx, ly, lz); o.location = (x, y, z); bpy.ops.object.transform_apply(scale=True, location=False)
    b = o.modifiers.new('b', 'BEVEL'); b.width = ar; b.segments = 5; bpy.ops.object.shade_auto_smooth(angle=.6) if hasattr(bpy.ops.object, 'shade_auto_smooth') else None
    for p in o.data.polygons: p.use_smooth = False
    o.data.materials.append(mat); return o

def texte(s, mat, taille, loc, rot=(math.pi / 2, 0, 0), police='rubik-800', relief=.04, bis=.012, align='CENTER', esp=1.03, inter=.95, sol=None):
    cu = bpy.data.curves.new('t', 'FONT'); cu.body = s
    if police not in _pol: _pol[police] = bpy.data.fonts.load(f'{ICI}/polices/{police}.ttf')
    cu.font = _pol[police]; cu.size = taille; cu.extrude = relief; cu.bevel_depth = bis; cu.offset = -bis * .5; cu.bevel_resolution = 3; cu.align_x = align; cu.align_y = 'CENTER'; cu.space_character = esp; cu.space_line = inter; cu.resolution_u = 16
    o = ajoute(cu, 't'); cu.materials.append(mat); o.location = loc; o.rotation_euler = rot
    if sol is not None: bpy.context.view_layer.update(); o.location.z = sol - min(v[1] for v in o.bound_box)
    return o

def aire(loc, vers, taille, e, col='#ffffff', ty=None, forme='RECTANGLE', etale=math.pi, cam=False):
    L = bpy.data.lights.new('l', 'AREA'); L.shape = forme; L.size = taille; L.size_y = ty or taille; L.energy = e; L.color = lin(col)[:3]; L.spread = etale
    o = bpy.data.objects.new('l', L); bpy.context.scene.collection.objects.link(o); o.location = loc; o.rotation_euler = (Vector(vers) - Vector(loc)).to_track_quat('-Z', 'Y').to_euler(); o.visible_camera = cam; o.visible_glossy = False; o.visible_transmission = cam; return o

def carte(loc, vers, lx, ly, force, col='#FFFFFF'):
    bpy.ops.mesh.primitive_plane_add(size=1); o = bpy.context.object; o.scale = (lx, ly, 1); o.location = loc; o.rotation_euler = (Vector(vers) - Vector(loc)).to_track_quat('Z', 'Y').to_euler()
    m, n, l = noeuds('carte'); e = n.new('ShaderNodeEmission'); e.inputs[0].default_value = lin(col); t = n.new('ShaderNodeTexCoord'); s = n.new('ShaderNodeSeparateXYZ'); l.new(t.outputs['UV'], s.inputs[0])
    mr = n.new('ShaderNodeMapRange'); mr.inputs[3].default_value = force * .45; mr.inputs[4].default_value = force; l.new(s.outputs[1], mr.inputs[0]); l.new(mr.outputs[0], e.inputs[1]); l.new(e.outputs[0], n['Material Output'].inputs[0]); m.cycles.emission_sampling = 'NONE'
    o.data.materials.append(m); o.visible_camera = o.visible_diffuse = o.visible_shadow = o.visible_volume_scatter = False; return o

def monde(col, force, reflets='#ffffff', f_ref=.6):
    # ambiance diffuse douce + environnement de reflets séparé : dégradé de studio, clair en haut, sombre à l'horizon
    w = bpy.data.worlds.new('w'); bpy.context.scene.world = w; w.use_nodes = True; n, l = w.node_tree.nodes, w.node_tree.links
    a = n['Background']; a.inputs[0].default_value = lin(col); a.inputs[1].default_value = force
    b = n.new('ShaderNodeBackground'); b.inputs[1].default_value = f_ref; g = n.new('ShaderNodeTexCoord'); s = n.new('ShaderNodeSeparateXYZ'); cr = n.new('ShaderNodeValToRGB')
    e = cr.color_ramp.elements; e[0].position = .0; e[0].color = lin(col); e[1].position = 1; e[1].color = lin(reflets); x = e.new(.42); x.color = tuple(v * .7 for v in lin(col)[:3]) + (1,)
    l.new(g.outputs['Generated'], s.inputs[0]); mr = n.new('ShaderNodeMapRange'); mr.inputs[1].default_value = -1; mr.inputs[2].default_value = 1; l.new(s.outputs[2], mr.inputs[0]); l.new(mr.outputs[0], cr.inputs[0]); l.new(cr.outputs[0], b.inputs[0])
    lp = n.new('ShaderNodeLightPath'); mx = n.new('ShaderNodeMixShader'); mm = n.new('ShaderNodeMath'); mm.operation = 'MAXIMUM'; l.new(lp.outputs['Is Glossy Ray'], mm.inputs[0]); l.new(lp.outputs['Is Transmission Ray'], mm.inputs[1]); l.new(mm.outputs[0], mx.inputs[0]); l.new(a.outputs[0], mx.inputs[1]); l.new(b.outputs[0], mx.inputs[2]); l.new(mx.outputs[0], n['World Output'].inputs[0])

def camera(loc, vers, focale=70, f=None, net=None, roulis=0, haut=0):
    c = bpy.data.cameras.new('c'); o = bpy.data.objects.new('c', c); bpy.context.scene.collection.objects.link(o); bpy.context.scene.camera = o
    c.sensor_fit = 'VERTICAL'; c.sensor_height = 36; c.lens = focale; c.clip_end = 300; c.shift_y = -haut / 1920; vise(o, loc, vers, roulis)
    if f: c.dof.use_dof = True; c.dof.aperture_fstop = f; c.dof.focus_distance = net or (Vector(vers) - Vector(loc)).length; c.dof.aperture_blades = 0
    return o
def vise(o, loc, vers, roulis=0):
    o.location = loc; q = (Vector(vers) - Vector(loc)).to_track_quat('-Z', 'Y'); o.rotation_mode = 'QUATERNION'; o.rotation_quaternion = q @ Quaternion((0, 0, 1), roulis)

class Billes:
    def __init__(s, nom, mats, loc=(0, 0, 0), ech=1, choix=None, chat=(), part=.3):
        s.meta = json.load(open(f'{SIM}/{nom}.json')); k = s.meta['billes']; s.a = np.fromfile(f'{SIM}/{nom}.bin', dtype='f4').reshape(-1, k, 7); s.loc = Vector(loc); s.ech = ech
        bpy.ops.mesh.primitive_uv_sphere_add(segments=64, ring_count=32, radius=R); o = bpy.context.object; bpy.ops.object.shade_smooth(); me = o.data; me.materials.append(mats[0]); bpy.data.objects.remove(o); s.o = []
        rr = random.Random(5)
        for i in range(k):
            b = ajoute(me, f'b{i}'); b.rotation_mode = 'QUATERNION'; b.material_slots[0].link = 'OBJECT'; b.material_slots[0].material = mats[choix(i) if choix else rr.randrange(len(mats))]; b.scale = (ech,) * 3; s.o.append(b)
        s.lam = {}
        if chat:
            vc = bille_verre('vc', '#FFFFFF'); ml = [lames(c) for c in chat]
            for i, b in enumerate(s.o):
                if rr.random() < part: b.material_slots[0].material = vc; e = ajoute(ml[rr.randrange(len(ml))], f'l{i}'); e.parent = b; s.lam[i] = e
        s.flou = []
    def pose(s, f, flou=True):
        for b in s.flou: b.animation_data_clear()
        s.flou = []; f = min(max(int(f), 0), len(s.a) - 1); n = 0; sc = bpy.context.scene; sc.frame_set(f + 10)
        av, ap = s.a[max(f - 1, 0)], s.a[min(f + 1, len(s.a) - 1)]
        for i, (b, v) in enumerate(zip(s.o, s.a[f])):
            b.hide_render = bool(np.isnan(v[0]) or v[2] < -30)
            if i in s.lam: s.lam[i].hide_render = b.hide_render
            if b.hide_render: continue
            loc = s.loc + Vector(v[:3].tolist()) * s.ech; b.location = loc; b.rotation_quaternion = v[3:].tolist(); n += 1
            if flou and not np.isnan(av[i][0]):
                d0, d1 = (v[:3] - av[i][:3]) * s.ech, (ap[i][:3] - v[:3]) * s.ech
                if max(np.abs(d0).max(), np.abs(d1).max()) > .03:   # flou de bougé photographique, seulement sur ce qui file
                    for df, q in ((-1, loc - Vector(d0.tolist())), (1, loc + Vector(d1.tolist())), (0, loc)): b.location = q; b.keyframe_insert('location', frame=f + 10 + df)
                    s.flou.append(b)
        sc.render.use_motion_blur = bool(s.flou); sc.render.motion_blur_shutter = .32; sc.frame_set(f + 10); return n

def rend(sc, chemin):
    sc.render.filepath = chemin; bpy.ops.render.render(write_still=True)
