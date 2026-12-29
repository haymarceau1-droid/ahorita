"""Raccourci : le site se fabrique maintenant avec Node. Équivaut à « node build.mjs »."""
import pathlib, subprocess, sys
sys.exit(subprocess.call(['node', str(pathlib.Path(__file__).parent / 'build.mjs'), *sys.argv[1:]]))
