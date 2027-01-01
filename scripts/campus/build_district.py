"""Build the overlook's optional Xinyi layer offline.

Run with Python 3, shapely 2.1, numpy 2 and mapbox-earcut 2. The GeoJSON
is a tag-filtered snapshot of OSM ways intersecting the 900 m study area.
The second input is prepared from a local BAIMO export by extract_xinyi.py.
Plan geometry is adapted to the miniature valley, not a geographic map.
"""
import json
import math
import random
import struct
from pathlib import Path

import mapbox_earcut
import numpy as np
from shapely import LineString, Point, Polygon, box, unary_union, get_parts

CITY = Path(__file__).resolve().parents[2] / 'public' / 'city'
source = json.loads((CITY / 'xinyi.geojson').read_text())
blocks = json.loads((CITY / 'xinyi-blocks.json').read_text())
rand = random.Random(101)
layout = random.Random(140)
facades = random.Random(793)
ground = -9.6
points, palette, vertices, indices, detail = [], {}, {}, [], []


def linear(c):
    v = c / 255
    return round(65535 * (v / 12.92 if v < .04045 else ((v + .055) / 1.055)**2.4))


def color(pair):
    if pair not in palette:
        palette[pair] = tuple([linear(c) for c in bytes.fromhex(hexes)] + [65535] for hexes in pair)
    return palette[pair]


def vertex(x, z, y, paint):
    key = (round(x, 4), round(z, 4), round(y, 4), paint)
    if key not in vertices:
        vertices[key] = len(points)
        points.append((x, y + ground, z))
    return vertices[key]


def quad(coords, paint, out=indices):
    a, b, c, d = [vertex(*p, paint) for p in coords]
    out.extend([a, b, c, a, c, d])


def flat(poly, y, paint, out=indices):
    for p in get_parts(poly):
        if p.geom_type != 'Polygon' or p.area < .0001:
            continue
        rings = [r.coords[:-1] for r in [p.exterior, *p.interiors]]
        coords = np.concatenate(rings)
        ids = [vertex(x, z, y, paint) for x, z in coords]
        ends = np.cumsum([len(r) for r in rings], dtype=np.uint32)
        out.extend(ids[i] for i in mapbox_earcut.triangulate_float64(coords, ends))


def river(z):
    return 3.9 * math.sin((z - 43) * .224) - .041 * (z - 43)


def edge(z, side):
    return river(z) + side * (3.34 - .024 * (z - 40) + .81), z


# Stay clear of the airport, harbour, wheel, hotel hill and hand-built towers.
area = box(-19, 21, 19, 58.6)
banks = [[edge(z, s) for z in np.arange(20, 60, .5)] for s in [-1, 1]]
channel = Polygon(banks[0] + banks[1][::-1])
landmarks = [box(8.7, 50.2, 20, 60), box(-17.5, 40.36, -9.8, 43.64),
             Point(14.75, 48).buffer(6.55, quad_segs=5)]
for x, z in [(6.55, 55.3), (9.95, 55.3), (-4.48, 50.3), (-9.15, 54.6)]:
    landmarks.append(box(x - 1.83, z - 1.83, x + 1.83, z + 1.83))
land = area - unary_union([channel, *landmarks])
express = LineString([(x, 34.6 + 1.8 * math.cos(.29*x) + .14*x) for x in np.arange(-21, 22, .5)])
reserved = [express.buffer(1.68)]
for z in [43, 59]:
    def approach(dx):
        f = min(1, max(0, (abs(dx) - 5.18) / 7.42))
        bend = -.72 if z == 59 else 1.88 if dx < 0 else -.89
        return river(z) + dx, z + bend * f*f*(3 - 2*f)
    reserved.append(LineString([approach(dx) for dx in np.arange(-13, 14)]).buffer(.92))
reserved.extend([box(12.3, 34, 13.8, 46), box(-13.8, 43.4, -12.3, 50)])
clearance = unary_union(reserved)


def project(points):
    # X grows leftwards in the lookout camera. Compress distances to fit
    # the district and keep the original river running through the scene.
    return [(-(lon - 121.5646) * 100900 * .042, 40 + (lat - 25.0352) * 110775 * .042) for lon, lat in points]


streets, buildings, parks = [], [], []
for feature in source['features']:
    tags, geom = feature['properties'], feature['geometry']['coordinates']
    if 'highway' in tags:
        road = LineString(project(geom)).simplify(.04).intersection(land)
        width = {'secondary': .39, 'tertiary': .28, 'pedestrian': .19}.get(tags['highway'], .17)
        for part in get_parts(road):
            if part.length > .28:
                streets.append((part, width))
    else:
        footprint = Polygon(project(geom[0])).buffer(0).simplify(.065)
        if tags.get('leisure') == 'park':
            parks.append(footprint)
        elif tags.get('building') != 'roof' and feature['id'] not in (383731054, 1159328965):
            height = float(tags.get('height', 3.4 * float(tags.get('building:levels', '0'))))
            buildings.append((footprint, height))

# Connect the miniature bridge ramps to the city and tie short roads
# together at the outer edges, where the original district was cropped.
for coords in [[(-13.04, 44.88), (-13.04, 49.5), (-18, 49.5), (-18, 26)],
               [(13.04, 42.11), (13.04, 34.31), (18, 34.31), (18, 26)]]:
    streets.append((LineString(coords), .27))
asphalt = unary_union([line.buffer(w, quad_segs=2) for line, w in streets]).intersection(land).simplify(.04)
gardens = unary_union(parks).intersection(land)
flat(land, .022, ('b0c7b3', '1a3143'))
flat(gardens, .03, ('75af7b', '17413e'))
flat(asphalt.buffer(.08, join_style='bevel').simplify(.045), .051, ('e8dec9', '475167'))
flat(asphalt, .068, ('8096a7', '293755'))
cream, signal = ('fcf3cb', 'ffe1a0'), ('e96646', 'ff8152')
for street, w in streets:
    if w >= .26:
        flat(street.buffer(.018, cap_style='flat').simplify(.025), .081, ('eee1c5', 'c09861'))
    # Small paired red/cream tail lights, spaced along both carriageways.
    for dist in np.arange(.37, street.length - .2, rand.uniform(.75, 1.35)):
        a, b = [street.interpolate(dist + n) for n in [-.09, .09]]
        dx, dz = b.x - a.x, b.y - a.y
        side = rand.choice([-1, 1])
        def stripe(t, s):
            n = (s + side*w*.52) / .18
            return (a.x + dx*t + dz*n, a.y + dz*t - dx*n, .099)
        quad([stripe(0, -.043), stripe(1, -.043), stripe(1, .043), stripe(0, .043)],
             rand.choice([cream, signal, ('c9ebee', '92cfe2')]))
        if w > .26:
            quad([stripe(-.59, side*w*.33), stripe(.41, side*w*.33),
                  stripe(.41, side*w*.49), stripe(-.59, side*w*.49)], cream, detail)

walls = [
    (('abc6ce', '344465'), ('7594ab', '1f2e4b'), ('dce9e7', '505f80')),
    (('d4cdc1', '434569'), ('a59994', '272e4a'), ('f2e8d4', '646483')),
    (('71a9b7', '234764'), ('498598', '132d48'), ('c2dedc', '45637d')),
    (('e2c5ad', '524763'), ('b2988c', '302e4a'), ('f3dfc1', '796682')),
    (('c4cdd5', '303960'), ('879bb1', '1e2b47'), ('eff4ec', '555c79')),
]
glass = [('60869f', '1d2c48'), ('7b9db1', '849fbe'), ('e2f0e9', 'ffdc96'),
         ('89b8ca', '8ed4f3'), ('729aa9', 'ffb978')]


def tower(poly, h, main=True, floor=.036):
    center = poly.centroid
    paint, shade, roof = rand.choice(walls)
    top = floor + h
    out = indices if main else detail
    if main:
        flat(poly.buffer(.046, join_style='bevel').simplify(.052), .038, ('75948c', '102036'))
    coords = list(poly.exterior.coords)
    style = facades.choice(['strip', 'office', 'apartments']) if h > 1.55 else 'apartments'
    if main and h > 2.3 and poly.area > 1.25:
        paint, shade, roof = walls[2 if facades.random() < .5 else 0]
        style = 'office'
    flat(poly, top, roof, out)
    terrace = main and h > 1.12 and poly.area > .87
    for (x, z), (u, v) in zip(coords, coords[1:]):
        dx, dz = u - x, v - z
        length = math.hypot(dx, dz)
        if length < .001:
            continue
        # Both exterior winding and the outward offset matter at oblique angles.
        normal = -1 if poly.exterior.is_ccw else 1
        nx, nz = -dz * normal / length, dx * normal / length
        quad([(x, z, floor), (u, v, floor), (u, v, top), (x, z, top)], paint if nz - nx < -.2 else shade, out)
        if not main or length < .31 or nz > .45 or (nz > -.25 and nx * center.x > 0):
            continue
        def pane(t, y, depth=.012):
            return (x + dx*t + nx*depth, z + dz*t + nz*depth, y)
        if terrace and length > .57:
            # Recessed glazing behind the window rows. Let the outer wall
            # continue around each corner, including on oblique parcels.
            backing = ('506d83','101c35') if style == 'office' else shade
            quad([pane(.09, .14, .005), pane(.91, .14, .005),
                  pane(.91, top-.086, .005), pane(.09, top-.086, .005)], backing)
        rows = max(1, int(h / .34))
        for row in range(rows):
            y = top - (row+.7) * h / rows
            cols = min(5, max(1, int(length/.38))) if style == 'apartments' or length > 2.9 else 1
            for j in range(cols):
                lit = rand.random() > .51
                col = rand.choice(glass[1:]) if lit else glass[0]
                lo, hi = (j+.11)/cols, (j+.89)/cols
                if cols == 1 and lit and rand.random() > .46:
                    lo = rand.uniform(.08, .55)
                    hi = lo + .24
                thick = .177 if style == 'office' else .117
                quad([pane(lo, y), pane(hi, y), pane(hi, y+thick), pane(lo, y+thick)], col,
                     indices if row % 2 == 0 or lit else detail)
            if terrace and style != 'office' and length > .73 and row % 2 == 0:
                # Projected balcony slab with a lit upper plane and shaded fascia.
                a, b = (.07,.64) if row % 4 else (.35,.92)
                quad([pane(a,y,.014), pane(b,y,.014), pane(b,y,.052), pane(a,y,.052)], roof, detail)
                quad([pane(a,y-.046,.052),pane(b,y-.046,.052),pane(b,y,.052),pane(a,y,.052)], paint)
        if style == 'office' and length > .75 and h > 1.55:
            for u in ((.06, .356, .653, .92) if terrace else (.06, .92)):
                quad([pane(u, floor, .022), pane(u+.024, floor, .022),
                      pane(u+.024, top, .022), pane(u, top, .022)],
                     ('b8dbdf', '6382a1'), detail)
        if length > .56 and h > .7 and nz < -.5:
            # Warm shop canopies over the ground floor.
            quad([pane(.11, .078), pane(.89, .078), pane(.89, .123), pane(.11, .123)], cream, detail)
        if style == 'office' and h > 2:
            quad([pane(.05, top-.09), pane(.95, top-.09), pane(.95, top-.028), pane(.05, top-.028)], cream)
    if main and poly.area > .44:
        # Inset roof mechanical rooms and rooftop terraces.
        inner = poly.buffer(-.16, join_style='mitre')
        if not inner.is_empty:
            if terrace and inner.geom_type == 'Polygon' and inner.area > .23:
                # Set the upper storey back from the measured outline rather
                # than stretching the entire footprint into a uniform prism.
                rise = min(.37, .16 * h)
                ring = list(inner.exterior.coords)
                for a,b in zip(ring,ring[1:]):
                    quad([(*a,top), (*b,top), (*b,top+rise), (*a,top+rise)],
                         ('476576','13263d') if style == 'office' else shade)
                top += rise
                flat(inner, top, ('86ada6','254853') if style == 'apartments' else roof)
            else:
                flat(inner, top+.014, paint, detail)
        x, z = center.coords[0]
        w = min(.33, math.sqrt(poly.area)*.21)
        penthouse = box(x-w, z-w*.72, x+w, z+w*.72)
        if poly.contains(penthouse):
            height = rand.uniform(.10, .31)
            # Ground rooftop equipment on the upper slab or the exposed terrace.
            slab = floor + h if top > floor + h and not inner.contains(penthouse) else top
            tower(penthouse, height + (top - slab), False, slab)


def height_for(p, metres):
    x, z = p.centroid.coords[0]
    slope = x / (z-16.8)
    if 36 < z < 43 and abs(slope) < .165:
        return min(.85, metres*.041 if metres > 14 else .77)
    preserve = (z < 43 and -.79 < slope < -.32) or (z < 55 and .14 < slope < .74)
    cap = min(1.65 if preserve else 5.5, max(.78, .16 * (z - 17)))
    if z < 37 and .15 < slope < .6:
        cap = 1.64
    # A sliced riverfront footprint must not turn into a needle-like tower.
    if z < 41:
        cap = min(cap, (p.bounds[2]-p.bounds[0])*2.25, math.sqrt(p.area)*2.14)
    return max(.48, min(cap, metres * .041 if metres else rand.uniform(.62, 2.9)))


lots = land - unary_union([asphalt.buffer(.105), clearance, gardens])
inset = lots.buffer(-.024, join_style="mitre")
occupied = []


def place_block(footprint, metres):
    # Fit only the largest contiguous section; never build on water, roads
    # or the land reserved for handcrafted landmarks and bridge approaches.
    parts = [a for a in get_parts(footprint.intersection(lots))
             if a.area > .097 and a.geom_type == 'Polygon']
    if not parts:
        return
    # Simplification can bridge a bend in the bank. Re-clip after it,
    # leaving a small inset for the facade panels and their cornices.
    clipped = max(parts, key=lambda a: a.area).simplify(.069).intersection(inset)
    candidates = [p for p in get_parts(clipped) if p.geom_type == 'Polygon' and p.area > .09]
    if not candidates:
        return
    building = max(candidates, key=lambda a: a.area)
    if building.buffer(-.117).is_empty:
        return
    if any(building.distance(p) < .012 for p in occupied):
        # Detach neighbouring row houses by a narrow seam.
        building = building.buffer(-.018, join_style='mitre')
    if (building.geom_type != 'Polygon' or building.buffer(-.10).is_empty or
            any(building.distance(p) < .012 for p in occupied)):
        return
    occupied.append(building)
    tower(building, height_for(building, metres))


# Prefer measured roof planes; the largest roof on a parcel wins, then
# use mapped OSM footprints where the mesh provides no coverage.
roofs = [(Polygon(ring).buffer(0), height) for height, ring in blocks['roofs']]
for p, metres in sorted(roofs, key=lambda pair: -pair[0].area):
    place_block(p, metres)
recorded = len(occupied)
for p, metres in sorted(buildings, key=lambda pair: -pair[0].area):
    if p.area > .09:
        place_block(p, metres)

count = len(occupied)
vacant = lots - unary_union(occupied).buffer(.09)
for i in range(4200):
    x, z = layout.uniform(-18.6, 18.6), layout.uniform(21.8, 58)
    if abs(x) > (z-15)*.85 + 2:
        continue
    w, d = (layout.uniform(.26, .54), layout.uniform(.24, .48)) if i > 1800 else (layout.uniform(.34, .95), layout.uniform(.31, .94))
    p = box(x-w, z-d, x+w, z+d)
    if vacant.contains(p) and inset.contains(p) and not any(p.distance(other) < .135 for other in occupied[count:]):
        occupied.append(p)
        tower(p, height_for(p, layout.uniform(18, 108)))
infill = len(occupied)-count
# A small stepped podium, an arcade and a plaza in front of 101.
# All sit on the foreground side of the flight corridor.
rand.seed(1001)
plaza = box(4.9, 51.28, 8.73, 54.6) - channel
flat(plaza, .112, ('b9b8b3', '2d405b'))
for x, a, w, h in [(7.96, 52.35, .65, 1.4), (6.48, 52.77, .64, .83), (8.12, 50.28, .42, 1.04)]:
    p = box(x-w, a-.61, x+w, a+.61)
    if land.covers(p) and all(p.distance(other) > .025 for other in occupied):
        tower(p, h)
        occupied.append(p)
        flat(p.buffer(-.15), h+.06, ('86b9ac','296261'))
# Position the larger trees first. A single small faceted crown replaces
# each trunk, branches and leaves at the viewing distances of the terrace.
green = (land - unary_union([asphalt.buffer(.06), *occupied, clearance])).buffer(-.129)
canopy = []
for x, z, stem in sorted(blocks['trees'], key=lambda pt: -pt[2]):
    if abs(x) > (z-16)*.84+1.8 or not green.contains(Point(x, z)):
        continue
    if any((a-x)**2 + (b-z)**2 < .46**2 for a, b in canopy):
        continue
    canopy.append((x, z))
    r = min(.226, .095 + .013*stem)
    h = r*2.05
    leaf, tops = rand.choice([(('438361', '103c3e'), ('78ad6d','29614a')),
                              (('357465','103744'), ('609a6d','1c5150'))])
    arc = [(x + math.cos(i*math.pi/3)*r, z + math.sin(i*math.pi/3)*r) for i in range(6)]
    def tip(p):
        return (x + .71*(p[0]-x), z + .71*(p[1]-z), h*.77)
    for a, b in zip(arc, arc[1:]+arc[:1]):
        quad([(*a, .043), (*b, .043), tip(b), tip(a)], leaf)
        indices.extend([vertex(*tip(a), tops), vertex(*tip(b), tops), vertex(x, z, h, tops)])

# Street-level arcades link small blocks to the pavement. Avoid the
# roadway, the original piers and other buildings when widening a plinth.
walkable = land - unary_union([asphalt.buffer(.07), clearance])
for i, p in enumerate(occupied):
    x, z = p.centroid.coords[0]
    if z > 46 or abs(x) > 12 or p.area > 2.4 or z < 25:
        continue
    pad = p.buffer(.26, join_style='mitre').intersection(walkable)
    if pad.geom_type != 'Polygon' or pad.area < .25:
        continue
    flat(pad.simplify(.055), .045, ('d7c9b7', '3a455e'), detail)
    if p.area >= 1.36 or len(p.exterior.coords) > 11:
        continue
    storefront = p.buffer(.086, join_style='mitre')
    if not walkable.contains(storefront) or any(
            other.distance(p) < .19 for j, other in enumerate(occupied) if i != j):
        continue
    height = .26 + .058 * (i%3)
    flat(storefront, height, ('e3ddd2', '525b73'))
    corners = list(storefront.exterior.coords)
    for a,b in zip(corners, corners[1:]):
        quad([(*a,.048),(*b,.048),(*b,height),(*a,height)], ('608396','243954'))
        if a[1] + b[1] > 2*z + .04:
            continue
        def arcade(t, y):
            return (a[0]+(b[0]-a[0])*t, a[1]+(b[1]-a[1])*t-.008, y)
        quad([arcade(.08,.09),arcade(.92,.09),arcade(.92,.185),arcade(.08,.185)],
             ('c1d6dc', 'fab873') if i%3 else ('98b8c6','8dc5dc'))
        quad([arcade(0,height-.09),arcade(1,height-.09),arcade(1,height-.02),arcade(0,height-.02)],
             [('c77651','ee9962'), ('427c79','4d938b'), ('e0ab5b','dcac69')][i%3])

# The lower promenade runs alongside the quay and connects to the stop
# under the viaduct. Use the same palette for path lights on both banks.
paths = [
    [(4.48,31.89),(5.91,31.91),(7.38,31.93),(8.83,31.95),(10.8,32)],
    [(4.46,31.91),(3.32,31.95),(2.15,31.95),(1.81,32.3),(1.07,33.12)],
    [(-6.65,29.5),(-6.72,30.12),(-6.02,31.28),(-6.64,32.19),(-7.97,32.5),(-8.3,34.1)],
    [(8.6,44),(8.47,45.6),(8.61,47.16),(8.06,48.15),(7.67,49.24),(6.95,50.26)],
]
pedestrian = (land - unary_union(occupied).buffer(.032)) - asphalt
for line in paths:
    path = LineString(line)
    flat(path.buffer(.087, quad_segs=2).intersection(pedestrian), .061, ('e8d6b8', '6b6464'))
    for s in np.arange(.35, path.length, .61):
        p = path.interpolate(s)
        x,z = p.x+.108, p.y-.081
        if pedestrian.contains(Point(x,z)):
            flat(box(x-.042,z-.048,x+.042,z+.048), .091, cream)
# Low riverfront shade trees and the planted strip below the hotel.
rand.seed(821)
planted = (land - unary_union([asphalt, *occupied, *[LineString(line).buffer(.105) for line in paths]])).buffer(-.115)
for x,z in [(x, z) for x in (5.14, 5.51, 5.93, 6.31, 6.7, 7.09, 7.5, 7.9) for z in (30.47, 33.56)] + [
        (edge(z, s)[0] + .34*s, z) for s in (1,-1) for z in np.arange(30, 51, .49)]:
    if not planted.contains(Point(x,z)) or any((a-x)**2+(b-z)**2 < .13 for a,b in canopy):
        continue
    radius = rand.uniform(.13,.194)
    h = radius*rand.uniform(1.44,2.12)
    ring = [(x+math.cos(a*math.pi/3)*radius, z+math.sin(a*math.pi/3)*radius) for a in range(6)]
    for a,b in zip(ring,ring[1:]+ring[:1]):
        def slope(pt):
            return (x+(pt[0]-x)*.7,z+(pt[1]-z)*.7,h)
        foliage = ('408666','143b40') if a[0] > x else ('529661','17443f')
        quad([(*a,.07),(*b,.07),slope(b),slope(a)],foliage)
        top = ('83b661','26604e')
        indices.extend([vertex(*slope(a),top),vertex(*slope(b),top),vertex(x,z,h+.065,top)])

# Stone quay, path lights and short water highlights on either bank.
for side in [-1, 1]:
    for i in range(72):
        z = 22 + i*.5
        def quay(j, inset, y):
            x, t = edge(z + j*.5, side)
            return (x - inset*side, t, y)
        quad([quay(0,.78,.12), quay(1,.78,.12), quay(1,.96,.12), quay(0,.96,.12)],
             ('d8d3bd', '45546f'))
        if i % 2:
            continue
        x, _ = edge(z, side)
        x -= side*.89
        quad([(x-.016,z,.12), (x+.016,z,.12), (x+.016,z,.353), (x-.016,z,.353)],
             ('5d7d8c', '6685a6'))
        quad([(x-.047,z,.323), (x+.047,z,.323), (x+.047,z,.405), (x-.047,z,.405)], cream)
        for j, t in enumerate([.16,.34,.48]):
            w = .115 - .024*j
            flat(box(x-side*t-w,z-.047,x-side*t+w,z+.047), .114,
                 [('9ed8d9','daaa78'), ('8fd0d2','948e7c'), ('7bc9d3','6c8182')][j])


print(f'{recorded} BAIMO, {count-recorded} OSM, {infill} infill, {len(streets)-2} streets, {len(canopy)} trees')
assert all(land.covers(p) and not p.intersects(clearance) for p in occupied)
assert abs(sum(p.area for p in occupied) - unary_union(occupied).area) < 1e-6

# Indexed GLB with baked flat shading, a second set of night colours and
# a short draw range for small screens. No textures or runtime GIS dependency.
binary, views, accessors = bytearray(), [], []


def accessor(data, component, kind, **extra):
    views.append(dict(buffer=0, byteOffset=len(binary), byteLength=data.nbytes))
    if kind == 'VEC3':
        views[-1].update(byteStride=8, target=34962)
    accessors.append(dict(bufferView=len(views)-1, componentType=component, count=len(data), type=kind, **extra))
    binary.extend(data.tobytes())
    binary.extend(bytes(-len(binary) % 4))
    return len(accessors)-1


# Short positions with 1/1000 scene-unit resolution. Padding gives each
# three-component vertex the four-byte alignment required by glTF.
origin = [0, ground, 40]
xyz = np.rint((np.asarray(points) - origin) * 1000)
assert np.isfinite(xyz).all() and abs(xyz).max() < 32768
# Discard sub-pixel slivers that collapse when the positions are packed.
def triangles(order):
    ids = np.asarray(order).reshape(-1, 3)
    a, b, c = xyz[ids].transpose(1, 0, 2)
    valid = np.any(np.cross(b - a, c - a) != 0, axis=1)
    return ids[valid].flatten().tolist()


indices, detail = triangles(indices), triangles(detail)
print(f'{len(vertices)} vertices, {len(indices)//3} core + {len(detail)//3} optional triangles')
xyz = np.pad(xyz.astype('<i2'), ((0, 0), (0, 1)))
colors = np.asarray([color(key[3]) for key in vertices], dtype='<u2')
assert len(points) < 65535
attrs = {
    'POSITION': accessor(xyz, 5122, 'VEC3', min=xyz.min(axis=0)[:3].tolist(), max=xyz.max(axis=0)[:3].tolist()),
    'COLOR_0': accessor(np.rint(colors[:,0]/257).astype('uint8'), 5121, 'VEC4', normalized=True),
    '_NIGHT': accessor(colors[:, 1], 5123, 'VEC4', normalized=True),
}
order = accessor(np.array(indices + detail, dtype='<u2'), 5123, 'SCALAR')
unlit = 'KHR_materials_unlit'
model = dict(
    asset={'version': '2.0', 'copyright': 'BAIMO LAB. ' + blocks['attribution']},
    scene=0, scenes=[dict(nodes=[0])],
    nodes=[dict(name='Xinyi', mesh=0, translation=origin, scale=[.001]*3, extras=dict(coreIndices=len(indices)))],
    meshes=[dict(primitives=[dict(attributes=attrs, indices=order, material=0)])],
    materials=[dict(doubleSided=True, extensions={unlit: {}})], extensionsUsed=[unlit, 'KHR_mesh_quantization'],
    extensionsRequired=['KHR_mesh_quantization'],
    buffers=[dict(byteLength=len(binary))], bufferViews=views, accessors=accessors,
)
doc = json.dumps(model, separators=(',', ':')).encode()
doc += b' ' * (-len(doc) % 4)
with (CITY / 'xinyi.glb').open('wb') as glb:
    glb.write(struct.pack('<4sII', b'glTF', 2, 28 + len(doc) + len(binary)))
    glb.write(struct.pack('<I4s', len(doc), b'JSON') + doc)
    glb.write(struct.pack('<I4s', len(binary), b'BIN\0') + binary)
