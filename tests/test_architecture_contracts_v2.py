# Generated architecture verification baseline V2; see TEST_STRATEGY_V1.md.
# No remote endpoints, accounts, personal data, or hardware are used.
import ast
import json
import math
import re
import shutil
import subprocess
import tempfile
import unittest
import os
from datetime import date, datetime, timezone
from fractions import Fraction
from hashlib import sha256
from html.parser import HTMLParser
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]

class Document(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.ids = []
        self.scripts = []
        self.inline = None
    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if a.get("id"):
            self.ids.append(a["id"])
        if tag == "script" and not a.get("src") and a.get("type","") in ("","module","text/javascript","application/javascript"):
            self.inline = []
    def handle_data(self, data):
        if self.inline is not None:
            self.inline.append(data)
    def handle_endtag(self, tag):
        if tag == "script" and self.inline is not None:
            self.scripts.append("".join(self.inline))
            self.inline = None

def js_check(source, name):
    node = shutil.which("node")
    if not node:
        raise unittest.SkipTest("Node not installed")
    result = subprocess.run([node,"--check",str(source)], capture_output=True, text=True, timeout=30)
    if result.returncode and source.suffix == ".js":
        # A JS source may use ESM without package.json in the isolated fixture.
        with tempfile.TemporaryDirectory() as work:
            copy = Path(work)/"check.mjs"
            copy.write_text(source.read_text(encoding="utf-8"))
            result = subprocess.run([node,"--check",str(copy)], capture_output=True, text=True, timeout=30)
    if result.returncode:
        raise AssertionError(name+": "+result.stderr[-1500:])

def isolated_function(path, name):
    # Execute the unchanged function AST in isolation; explicitly only stdlib
    # or optional numpy globals, with no application startup or external I/O.
    tree = ast.parse(path.read_text(encoding="utf-8"))
    node = next(n for n in tree.body if isinstance(n, ast.FunctionDef) and n.name == name)
    # Ignore framework registration decorators for the isolated function body.
    node.decorator_list = []
    source = ast.Module(body=[ast.ImportFrom(module="__future__",names=[ast.alias(name="annotations")],level=0),node],type_ignores=[])
    env = dict(globals())
    env.update(isfinite=math.isfinite)
    if name in ("sigmoid","compute_shannon_entropy"):
        try: import numpy as np
        except ImportError: raise unittest.SkipTest("NumPy dependency not installed")
        env["np"] = np
    exec(compile(ast.fix_missing_locations(source),str(path),"exec"),env)
    return env[name]

class ArchitectureBaseline(unittest.TestCase):
    def test_html_unique_ids_0(self):
        page=Document(); page.feed((ROOT/'index.html').read_text(encoding="utf-8"))
        duplicates=sorted({x for x in page.ids if page.ids.count(x)>1})
        self.assertEqual(duplicates,[],"Duplicate DOM identifiers break deterministic selectors")

    def test_inline_javascript_0(self):
        page=Document(); page.feed((ROOT/'index.html').read_text(encoding="utf-8"))
        with tempfile.TemporaryDirectory() as folder:
            for i,script in enumerate(page.scripts):
                source=Path(folder)/f"script_{i}.mjs"
                source.write_text(script,encoding="utf-8")
                js_check(source,str(source))

if __name__=="__main__":
    unittest.main(verbosity=2)
