"""Offline input to build_district.py. Run once per local BAIMO LAB export.

Usage: python extract_xinyi.py /path/to/site_3d.glb
Input is the 900 m Xinyi square, origin at its centre. The scene units below
are deliberately local. No account data or original download is required by
the renderer. Dependencies: numpy 2 and shapely 2.1.
"""
import json
import struct
import sys
from pathlib import Path

import numpy as np
import shapely as sg

CITY = Path(__file__).resolve().parents[2] / 'public' / 'city'


def read_export(path):
    with open(path, 'rb') as glb:
        magic, version, size, length, kind = struct.unpack('<4sIII4s', glb.read(20))
        if magic != b'glTF' or version != 2 or kind != b'JSON' or size != path.stat().st_size:
            raise ValueError('Expected a complete GLB 2.0 file')
        doc = json.loads(glb.read(length))
        length, kind = struct.unpack('<I4s', glb.read(8))
        if kind != b'BIN\0':
            raise ValueError('Expected embedded geometry')
        data = glb.read(length)

    def attribute(i):
        a = doc['accessors'][i]
        view = doc['bufferViews'][a['bufferView']]
        if a['type'] != 'VEC3' or a['componentType'] != 5126 or view.get('byteStride', 12) != 12:
            raise ValueError('Unsupported BAIMO attribute layout')
        start = view['byteOffset'] + a.get('byteOffset', 0)
        return np.frombuffer(data, '<f4', a['count']*3, start).reshape(-1, 3, 3)

    def faces(layer):
        mesh = next(m for m in doc['meshes'] if m['name'] == layer)
        p, = mesh['primitives']
        if 'indices' in p or p.get('mode', 4) != 4:
            raise ValueError('Expected unindexed triangles')
        return attribute(p['attributes']['POSITION'])

    return faces, doc['asset']['copyright']


def sample_roofs(faces):
    # Use the ordinary buildings only. The campus supplies its own landmark
    # models, river, bridges, flight corridor, and time-dependent lighting.
    ground = faces('00_TERRAIN').reshape(-1, 3)
    if not np.allclose(np.ptp(ground, axis=0)[[0, 2]], [900, 900], atol=.1):
        raise ValueError('Expected the 900 m square')
    terrain = sg.STRtree(sg.points(ground[:, [0, 2]]))
    xyz = faces('10_BLDG').astype(float)
    up = np.cross(xyz[:, 1]-xyz[:, 0], xyz[:, 2]-xyz[:, 0])[:, 1]
    tops = xyz[(up > .1) & (np.ptp(xyz[:, :, 1], axis=1) < .1)]
    levels = tops[:, :, 1].mean(axis=1).round(1)
    for level in np.unique(levels):
        parts = sg.polygons(tops[levels == level][:, :, [0, 2]])
        merged = sg.union_all(parts, grid_size=.05).simplify(1)
        for p in sg.get_parts(merged):
            if p.geom_type != 'Polygon' or p.area < 48:
                continue
            height = level - ground[terrain.nearest(p.centroid), 1]
            if height < 3:
                continue
            # East is screen right. The existing +Z-facing camera looks north.
            ring = [local(x, z) for x, z in p.exterior.coords[:-1]]
            yield [round(float(height), 1), ring]


def local(x, z):
    return [round(-float(x)*.042, 3), round(40-float(z)*.042, 3)]


def sample_trees(faces):
    # Each trunk has an eight-triangle skirt and two cap triangles.
    trunks = faces('04_TREES_TRUNK').reshape(-1, 30, 3)
    extent = np.ptp(trunks, axis=1)
    if extent[:, [0, 2]].max() > 1:
        raise ValueError('Unrecognised tree geometry')
    centers = (trunks.min(axis=1) + trunks.max(axis=1)) * .5
    for (x, _, z), (_, height, _) in zip(centers, extent):
        if height >= 3:
            yield [*local(x, z), round(float(height), 1)]


if __name__ == '__main__':
    faces, attribution = read_export(Path(sys.argv[1]))
    result = dict(source='BAIMO LAB', attribution=attribution,
                  licence='https://opendatacommons.org/licenses/odbl/1-0/',
                  changes='Simplified and scaled to local scene coordinates. Roof heights estimated from terrain.',
                  roofs=list(sample_roofs(faces)), trees=list(sample_trees(faces)))
    print(len(result['roofs']), 'roof sections,', len(result['trees']), 'tree locations')
    (CITY / 'xinyi-blocks.json').write_text(json.dumps(result, ensure_ascii=False, separators=(',', ':'))+'\n')
